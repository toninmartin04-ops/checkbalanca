/* =========================================================
   STORE — camada de dados
   ---------------------------------------------------------
   • Sem FIREBASE_CONFIG preenchido  -> localStorage
   • Com FIREBASE_CONFIG preenchido  -> Cloud Firestore
   A interface é a mesma nos dois modos.
   ========================================================= */
window.Store = (function () {

  const LS_KEY = "checkprev.registros.v1";
  const FB_VER = "10.12.5";

  let mode = "local";
  let cache = [];
  let listeners = [];
  let db = null;
  let fb = null;        // módulos do firebase
  let unsub = null;
  let initError = null;

  function hasFirebase() {
    const f = window.FIREBASE_CONFIG || {};
    return !!(f.apiKey && f.projectId && f.appId);
  }

  function sort(list) {
    return list.slice().sort(function (a, b) {
      const d = String(b.data || "").localeCompare(String(a.data || ""));
      if (d !== 0) return d;
      return String(b.criadoEm || "").localeCompare(String(a.criadoEm || ""));
    });
  }

  function uid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function emit() {
    listeners.forEach(function (fn) {
      try { fn(); } catch (e) { console.error(e); }
    });
  }

  function loadLocal() {
    try {
      cache = sort(JSON.parse(localStorage.getItem(LS_KEY) || "[]"));
    } catch (e) {
      cache = [];
    }
  }

  function saveLocal() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(cache)); }
    catch (e) { console.warn("Não foi possível salvar no navegador", e); }
  }

  async function initFirebase() {
    const cfg = window.FIREBASE_CONFIG;
    const appMod = await import("https://www.gstatic.com/firebasejs/" + FB_VER + "/firebase-app.js");
    const fsMod = await import("https://www.gstatic.com/firebasejs/" + FB_VER + "/firebase-firestore.js");
    const authMod = await import("https://www.gstatic.com/firebasejs/" + FB_VER + "/firebase-auth.js");

    const app = appMod.initializeApp(cfg);
    fb = {
      fs: fsMod,
      db: fsMod.getFirestore(app)
    };
    db = fb.db;

    try {
      await authMod.signInAnonymously(authMod.getAuth(app));
    } catch (e) {
      console.warn("[CheckPrev] Login anônimo indisponível. Habilite Authentication > Anônimo no Firebase.", e);
    }

    return new Promise(function (resolve, reject) {
      let first = true;
      const col = fsMod.collection(db, "registros");
      unsub = fsMod.onSnapshot(col,
        function (snap) {
          cache = sort(snap.docs.map(function (d) {
            const v = d.data();
            v.id = d.id;
            return v;
          }));
          if (first) { first = false; mode = "firebase"; resolve(); }
          emit();
        },
        function (err) {
          console.error("[CheckPrev] Firestore:", err);
          initError = err;
          if (first) { first = false; reject(err); }
        }
      );
    });
  }

  async function init() {
    if (hasFirebase()) {
      try {
        await initFirebase();
        return mode;
      } catch (e) {
        initError = e;
        console.warn("[CheckPrev] Usando modo local.", e);
        mode = "local";
        loadLocal();
        emit();
        return mode;
      }
    }
    loadLocal();
    mode = "local";
    emit();
    return mode;
  }

  function records() { return cache.slice(); }

  async function add(rec) {
    const doc = Object.assign({}, rec, {
      id: rec.id || uid(),
      criadoEm: rec.criadoEm || new Date().toISOString()
    });

    if (mode === "firebase" && fb) {
      const clean = Object.assign({}, doc);
      delete clean.id;
      const ref = await fb.fs.addDoc(fb.fs.collection(db, "registros"), clean);
      // o onSnapshot atualiza a lista
      return Object.assign(doc, { id: ref.id });
    }

    cache = sort(cache.concat([doc]));
    saveLocal();
    emit();
    return doc;
  }

  async function addMany(list) {
    const base = Date.now();
    const docs = list.map(function (r, i) {
      return Object.assign({}, r, {
        id: uid(),
        criadoEm: new Date(base - i * 1000).toISOString()
      });
    });
    if (mode === "firebase" && fb) {
      for (const d of docs) {
        const clean = Object.assign({}, d);
        delete clean.id;
        await fb.fs.addDoc(fb.fs.collection(db, "registros"), clean);
      }
      return docs;
    }
    cache = sort(cache.concat(docs));
    saveLocal();
    emit();
    return docs;
  }

  async function remove(id) {
    if (mode === "firebase" && fb) {
      await fb.fs.deleteDoc(fb.fs.doc(db, "registros", id));
      return;
    }
    cache = cache.filter(function (r) { return r.id !== id; });
    saveLocal();
    emit();
  }

  function onChange(fn) {
    listeners.push(fn);
    return function () {
      listeners = listeners.filter(function (x) { return x !== fn; });
    };
  }

  function clearLocal() {
    if (mode !== "local") return;
    cache = [];
    saveLocal();
    emit();
  }

  function status() {
    return { mode: mode, error: initError };
  }

  return {
    init: init,
    records: records,
    add: add,
    addMany: addMany,
    remove: remove,
    onChange: onChange,
    clearLocal: clearLocal,
    status: status
  };
})();
