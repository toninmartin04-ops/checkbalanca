# CheckPrev · Manutenção Preventiva

App web (HTML + CSS + JavaScript puro, sem build) para acompanhar a manutenção preventiva de **Balança**, **Tombador** e **Armazém**.

Cada equipamento tem um desenho clicável com seus componentes (cancela, fim de curso, batente, header, mangueiras, mola do portão...). Em cada peça fica registrado **quando foi a última troca, quem fez e quando vence a próxima**.

---

## 1. Rodar agora

```text
Abra o arquivo index.html no navegador.
```

Já funciona, sem instalar nada. Nesse modo os dados ficam salvos **somente neste navegador** (`localStorage`).

Na primeira tela escolha seu nome e digite o PIN (padrão **1234**).

### Logins que já vêm configurados

| Nome | Cargo | PIN |
|---|---|---|
| Horácio | Encarregado (admin) | 1234 |
| Orlando | Mecânico | 1234 |
| Lucas | Mecânico | 1234 |
| Bruno | Mecânico | 1234 |

> Troque os PINs em `assets/js/config.js` antes de publicar.

### Testar com dados de exemplo

Na tela inicial, se ainda não houver registros, clique em **“Carregar dados de exemplo”** (só aparece no modo local). Isso cria um histórico fictício para você ver o app cheio.

---

## 2. Publicar no GitHub Pages (grátis)

1. Crie um repositório no GitHub (ex.: `checkprev`).
2. Envie os arquivos (na raiz do repositório, com `index.html` na primeira pasta):

```bash
git init
git add .
git commit -m "CheckPrev - manutencao preventiva"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/checkprev.git
git push -u origin main
```

3. No GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
4. Em 1–2 minutos o app estará em:

```text
https://SEU-USUARIO.github.io/checkprev/
```

> O arquivo `.nojekyll` já está incluído para o GitHub não processar os arquivos com Jekyll.

---

## 3. Banco de dados: Firebase (recomendado)

**Por que Firebase e não Vercel?**
O Vercel é ótimo para hospedar o site, mas o banco dele (Postgres/KV) precisa de um backend/API com chaves secretas. O **Firebase Firestore** é acessado direto pelo navegador com regras de segurança — perfeito para um app estático no GitHub Pages.

### Passo a passo

1. Acesse <https://console.firebase.google.com> e crie um projeto (pode desativar o Google Analytics).
2. **Build → Firestore Database → Criar banco de dados**.
   - Local: escolha a região mais próxima (ex.: `southamerica-east1`).
   - Modo: **produção**.
3. **Build → Authentication → Começar → Sign-in method → Anônimo → Ativar**.
4. **Configurações do projeto (engrenagem) → Seus apps → `</>` (Web)**.
   - Dê um nome (ex.: `checkprev`) e registre.
   - Copie o objeto `firebaseConfig`.
5. Abra `assets/js/firebase-config.js` e cole os valores:

```js
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "checkprev-xxxx.firebaseapp.com",
  projectId: "checkprev-xxxx",
  storageBucket: "checkprev-xxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

6. **Firestore → Regras**: cole o conteúdo de `firebase/firestore.rules` e clique em **Publicar**.
7. Suba o site em HTTPS (GitHub Pages). Abra o app: o selo no topo deve mostrar **Firebase**.

> Em `file://` o Firebase não funciona (precisa de HTTPS ou `localhost`). Sem configurar, o app continua no modo local.

### Regras de segurança

O arquivo `firebase/firestore.rules`:

- exige login anônimo para ler/gravar;
- valida os campos do registro;
- bloqueia qualquer outra coleção.

Isso impede que alguém de fora escreva no seu banco. Para segurança real de **quem** pode apagar, o próximo passo é usar Firebase Authentication com e-mail/senha em vez do login por PIN (veja a seção 6).

---

## 4. O que o app faz

- **Home**: visão geral (em dia / atenção / atrasados / sem registro), prioridades e últimas manutenções.
- **Setores**: mapa clicável da balança (com as duas torres), do tombador e do armazém.
- **Equipamento**: vista 3D/2D com pinos numerados + ficha de cada componente.
- **Registro**: tipo (troca / manutenção / inspeção), data, observação e responsável automático.
- **Histórico**: filtros por setor, busca, exclusão (somente admin) e exportação CSV.
- **Status automático** por intervalo de dias:
  - verde = em dia
  - amarelo = passou de 75% do prazo
  - vermelho = venceu
  - cinza = nunca registrado

---

## 5. Personalizar

### Equipe e PINs
`assets/js/config.js`:

```js
usuarios: [
  { id: "horacio", nome: "Horácio", cargo: "Encarregado", pin: "1234", admin: true, cores: ["#ffd27d", "#f59e0b"] }
]
```

### Setores, equipamentos e peças
`assets/js/data.js`. Cada componente tem:

```js
{ id: "...", nome: "Fim de curso", cat: "Elétrico", intervalo: 180, desc: "..." }
```

`intervalo` = prazo da preventiva em dias. Para adicionar uma peça, copie um objeto e troque o `id`.

### Usar uma foto real do equipamento
1. Coloque a imagem em `assets/img/` (ex.: `balanca.jpg`).
2. No setor/equipamento em `data.js`, adicione:

```js
foto: "assets/img/balanca.jpg",
pontos: [
  { id: "bal-cancela-entrada", px: 18, py: 28 },
  { id: "bal-cancela-saida",   px: 82, py: 28 },
  { id: "bal-plataforma",      px: 50, py: 55 }
]
```

`px`/`py` são porcentagens da imagem (0 a 100). O app troca o desenho pela foto automaticamente e mantém os pinos clicáveis.

---

## 6. Estrutura

```text
index.html
manifest.webmanifest
.nojekyll
assets/
  icon.svg
  css/styles.css
  js/config.js            <- equipe, PINs, regras do app
  js/firebase-config.js   <- credenciais do Firebase (opcional)
  js/data.js              <- setores, equipamentos e componentes
  js/diagrams.js          <- desenhos SVG
  js/store.js             <- localStorage / Firestore
  js/app.js               <- telas, rotas e modais
firebase/firestore.rules
```

### Backup
No modo Firebase os dados ficam no Firestore (exportável em **Firestore → Exportar**). No modo local, use **Histórico → Exportar CSV** para guardar uma cópia.

---

## 7. Próximos passos possíveis

- Firebase Auth com e-mail/senha e permissões por cargo.
- Fotos reais dos equipamentos.
- Anexar foto da peça trocada.
- Notificação de preventiva vencida (Cloud Functions / e-mail).
- Leitura de QR Code no equipamento.

---

Feito para uso interno da equipe de manutenção. Dúvidas de configuração? Os arquivos estão comentados linha a linha.
