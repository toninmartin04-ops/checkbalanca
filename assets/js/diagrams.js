/* =========================================================
   DIAGRAMAS (SVG gerados em JS)
   ---------------------------------------------------------
   Cada cena recebe os pinos (pontos) e o status de cada
   componente para colorir os números.
   ========================================================= */
window.Diagramas = (function () {

  const COR = {
    ok: "#34d399",
    atencao: "#fbbf24",
    atrasado: "#fb7185",
    sem: "#94a3b8"
  };

  function svg(vb, inner, label, fit) {
    const box = vb.length === 4
      ? vb[0] + " " + vb[1] + " " + vb[2] + " " + vb[3]
      : "0 0 " + vb[0] + " " + vb[1];
    return '<svg viewBox="' + box + '" preserveAspectRatio="xMidYMid ' + (fit || "meet") + '" role="img" aria-label="' + (label || "Diagrama do equipamento") + '">' + inner + "</svg>";
  }

  function pins(lista, status, attr) {
    if (!lista || !lista.length) return "";
    return '<g class="pin-layer">' + lista.map(function (p, i) {
      const st = (status && status[p.id]) || "sem";
      const halo = st === "atrasado"
        ? '<circle class="pin-halo" r="16" fill="none" stroke="' + COR.atrasado + '" stroke-width="2"></circle>'
        : "";
      return '<g class="pin ' + st + '" data-' + attr + '="' + p.id + '" transform="translate(' + p.x + "," + p.y + ')" tabindex="0" role="button" aria-label="Componente ' + (i + 1) + '">'
        + '<circle class="pin-hit" r="22"></circle>'
        + '<circle class="pin-ring" r="17"></circle>'
        + halo
        + '<circle class="pin-dot" r="12" fill="' + COR[st] + '"></circle>'
        + '<text y="4.6" text-anchor="middle">' + (i + 1) + "</text>"
        + "</g>";
    }).join("") + "</g>";
  }

  /* =========================================================
     1. BALANÇA — vista superior com as duas torres
     ========================================================= */
  function cenaBalanca(o) {
    const inner = `
    <defs>
      <linearGradient id="blRoad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#252e39"/><stop offset=".55" stop-color="#1b232c"/><stop offset="1" stop-color="#212a35"/>
      </linearGradient>
      <linearGradient id="blSteel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4a5b6f"/><stop offset="1" stop-color="#2c3846"/>
      </linearGradient>
      <pattern id="blPlate" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="14" height="14" fill="#33404f"/>
        <path d="M0 7h14M7 0v14" stroke="#3f4e5f" stroke-width="1"/>
      </pattern>
      <radialGradient id="blGlow" cx=".5" cy="0" r="1">
        <stop offset="0" stop-color="#f5a623" stop-opacity=".14"/><stop offset="1" stop-color="#f5a623" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="blCab" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f1f5f9"/><stop offset="1" stop-color="#c8d4e1"/>
      </linearGradient>
    </defs>

    <rect width="1000" height="520" fill="#0a1016"/>
    <rect width="1000" height="520" fill="url(#blGlow)"/>

    <!-- pista -->
    <rect y="150" width="1000" height="240" fill="url(#blRoad)"/>
    <rect y="146" width="1000" height="5" fill="#2e3b49"/>
    <rect y="389" width="1000" height="4" fill="#283442"/>
    <line x1="0" y1="270" x2="1000" y2="270" stroke="#3a4654" stroke-width="3" stroke-dasharray="26 26"/>

    <!-- sombra da plataforma -->
    <ellipse cx="500" cy="345" rx="230" ry="60" fill="#000" opacity=".28"/>

    <!-- balança -->
    <rect x="318" y="170" width="364" height="200" rx="5" fill="#222c37" stroke="#3c4b5d" stroke-width="2"/>
    <rect x="332" y="184" width="336" height="172" rx="3" fill="url(#blPlate)" stroke="#4c5d71"/>
    <rect x="318" y="166" width="364" height="7" rx="2" fill="#f5a623"/>
    <rect x="318" y="367" width="364" height="7" rx="2" fill="#f5a623"/>
    <g fill="#5b6e84">
      <circle cx="328" cy="180" r="3"/><circle cx="672" cy="180" r="3"/>
      <circle cx="328" cy="360" r="3"/><circle cx="672" cy="360" r="3"/>
    </g>
    <text x="500" y="158" text-anchor="middle" font-size="10.5" letter-spacing="2.6" fill="#7d8fa3" font-family="Inter,sans-serif" font-weight="600">BALANÇA RODOVIÁRIA · 80 t</text>

    <!-- rampas -->
    <rect x="242" y="184" width="76" height="172" fill="#1d2630" stroke="#35424f" stroke-width="1.5"/>
    <rect x="682" y="184" width="76" height="172" fill="#1d2630" stroke="#35424f" stroke-width="1.5"/>
    <g stroke="#4a5a6d" stroke-width="2" opacity=".65">
      <path d="M252 300h56M252 320h56M252 340h56M692 300h56M692 320h56M692 340h56"/>
    </g>
    <path d="M300 270l-18 0m6-7l-8 7 8 7" stroke="#f5a623" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M700 270l18 0m-6-7l8 7-8 7" stroke="#f5a623" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- caminhão (vista superior) -->
    <g>
      <rect x="348" y="203" width="258" height="134" rx="7" fill="#dfe7ef" stroke="#a9b7c6" stroke-width="1.5"/>
      <g stroke="#c2cedb" stroke-width="1.4" opacity=".9">
        <path d="M364 208v124M380 208v124M396 208v124M412 208v124M428 208v124M444 208v124M460 208v124M476 208v124M492 208v124M508 208v124M524 208v124M540 208v124M556 208v124M572 208v124M588 208v124"/>
      </g>
      <rect x="600" y="211" width="68" height="118" rx="11" fill="url(#blCab)" stroke="#a9b7c6" stroke-width="1.5"/>
      <rect x="644" y="221" width="17" height="98" rx="4" fill="#33465b"/>
      <rect x="606" y="222" width="8" height="18" rx="2" fill="#9fb0c3"/>
      <rect x="606" y="300" width="8" height="18" rx="2" fill="#9fb0c3"/>
      <g fill="#0e1620" stroke="#384758" stroke-width="1">
        <rect x="376" y="194" width="30" height="11" rx="3"/>
        <rect x="376" y="335" width="30" height="11" rx="3"/>
        <rect x="422" y="194" width="30" height="11" rx="3"/>
        <rect x="422" y="335" width="30" height="11" rx="3"/>
        <rect x="558" y="194" width="30" height="11" rx="3"/>
        <rect x="558" y="335" width="30" height="11" rx="3"/>
        <rect x="612" y="198" width="26" height="11" rx="3"/>
        <rect x="612" y="331" width="26" height="11" rx="3"/>
      </g>
    </g>

    <!-- torre entrada -->
    <g>
      <ellipse cx="205" cy="166" rx="38" ry="13" fill="#000" opacity=".4"/>
      <rect x="184" y="122" width="42" height="46" rx="6" fill="#f97316" stroke="#b84508" stroke-width="1.6"/>
      <rect x="184" y="122" width="42" height="8" rx="3" fill="#ffb877"/>
      <rect x="193" y="132" width="24" height="24" rx="3" fill="#22262b" stroke="#0e1116"/>
      <g transform="rotate(3.5 205 150)">
        <rect x="197" y="140" width="16" height="222" rx="7" fill="#eef2f7" stroke="#b7c4d2" stroke-width="1.4"/>
        <g fill="#ef4444">
          <rect x="197" y="152" width="16" height="26"/>
          <rect x="197" y="204" width="16" height="26"/>
          <rect x="197" y="256" width="16" height="26"/>
          <rect x="197" y="308" width="16" height="26"/>
        </g>
        <rect x="197" y="352" width="16" height="8" rx="2" fill="#1e293b"/>
      </g>
      <circle cx="205" cy="146" r="14" fill="#22262b" stroke="#0b1118" stroke-width="2"/>
      <circle cx="205" cy="146" r="5" fill="#5b6675"/>
      <text x="205" y="104" text-anchor="middle" font-size="11" letter-spacing="2.4" fill="#93a3b7" font-family="Inter,sans-serif" font-weight="700">ENTRADA</text>
    </g>

    <!-- torre saída -->
    <g>
      <ellipse cx="795" cy="166" rx="38" ry="13" fill="#000" opacity=".4"/>
      <rect x="774" y="122" width="42" height="46" rx="6" fill="#f97316" stroke="#b84508" stroke-width="1.6"/>
      <rect x="774" y="122" width="42" height="8" rx="3" fill="#ffb877"/>
      <rect x="783" y="132" width="24" height="24" rx="3" fill="#22262b" stroke="#0e1116"/>
      <g transform="rotate(-3.5 795 150)">
        <rect x="787" y="140" width="16" height="222" rx="7" fill="#eef2f7" stroke="#b7c4d2" stroke-width="1.4"/>
        <g fill="#ef4444">
          <rect x="787" y="152" width="16" height="26"/>
          <rect x="787" y="204" width="16" height="26"/>
          <rect x="787" y="256" width="16" height="26"/>
          <rect x="787" y="308" width="16" height="26"/>
        </g>
        <rect x="787" y="352" width="16" height="8" rx="2" fill="#1e293b"/>
      </g>
      <circle cx="795" cy="146" r="14" fill="#22262b" stroke="#0b1118" stroke-width="2"/>
      <circle cx="795" cy="146" r="5" fill="#5b6675"/>
      <text x="795" y="104" text-anchor="middle" font-size="11" letter-spacing="2.4" fill="#93a3b7" font-family="Inter,sans-serif" font-weight="700">SAÍDA</text>
    </g>

    <!-- indicador de peso -->
    <g>
      <rect x="700" y="404" width="62" height="54" rx="5" fill="#1b2530" stroke="#3b4c60" stroke-width="1.5"/>
      <rect x="708" y="412" width="46" height="22" rx="3" fill="#081813" stroke="#1f6f57"/>
      <text x="731" y="427" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#34d399">0 kg</text>
      <circle cx="716" cy="445" r="3.5" fill="#475569"/>
      <circle cx="731" cy="445" r="3.5" fill="#475569"/>
      <circle cx="746" cy="445" r="3.5" fill="#475569"/>
      <path d="M700 431h-24" stroke="#3f5064" stroke-width="3"/>
    </g>`;

    return svg([0, 62, 1000, 414], inner + pins(o.pontos, o.status, o.attr || "ativo"), "Balança rodoviária com cancelas de entrada e saída", o.fit);
  }

  /* =========================================================
     2. PLATAFORMA DA BALANÇA (iso)
     ========================================================= */
  function cenaPlataforma(o) {
    const inner = `
    <defs>
      <linearGradient id="pfTop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#55677c"/><stop offset=".55" stop-color="#3e4e60"/><stop offset="1" stop-color="#2f3c4b"/>
      </linearGradient>
      <pattern id="pfPlate" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="15" height="15" fill="none"/>
        <path d="M0 7.5h15M7.5 0v15" stroke="#66798f" stroke-width="1" opacity=".45"/>
      </pattern>
      <linearGradient id="pfSide" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2a3644"/><stop offset="1" stop-color="#1b242f"/>
      </linearGradient>
      <radialGradient id="pfGlow" cx=".5" cy=".2" r=".85">
        <stop offset="0" stop-color="#60a5fa" stop-opacity=".10"/><stop offset="1" stop-color="#60a5fa" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="pfCab" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#243140"/><stop offset="1" stop-color="#16202b"/>
      </linearGradient>
    </defs>

    <rect width="1000" height="520" fill="#0a1016"/>
    <rect width="1000" height="520" fill="url(#pfGlow)"/>
    <ellipse cx="475" cy="455" rx="345" ry="40" fill="#000" opacity=".45"/>

    <!-- chão -->
    <g stroke="#1d2731" stroke-width="1" opacity=".7">
      <path d="M0 470h1000M0 495h1000M0 520h1000"/>
    </g>

    <!-- deck -->
    <polygon points="140,320 470,190 810,320 470,450" fill="url(#pfTop)" stroke="#6b7f95" stroke-width="2.5"/>
    <polygon points="140,320 470,190 810,320 470,450" fill="url(#pfPlate)"/>
    <polygon points="140,320 470,450 470,494 140,364" fill="url(#pfSide)" stroke="#28323f" stroke-width="1.5"/>
    <polygon points="470,450 810,320 810,364 470,494" fill="url(#pfSide)" stroke="#28323f" stroke-width="1.5"/>

    <!-- vigas -->
    <g stroke="#28323f" stroke-width="5" opacity=".55">
      <path d="M305 256L640 386M635 256L300 386"/>
    </g>
    <g stroke="#f5a623" stroke-width="5" opacity=".55">
      <path d="M140 320L470 190M470 190L810 320"/>
    </g>

    <!-- células de carga -->
    <g>
      <ellipse cx="212" cy="356" rx="22" ry="10" fill="#101820"/>
      <rect x="190" y="336" width="44" height="20" rx="4" fill="#3d4d5f" stroke="#5d7288"/>
      <ellipse cx="212" cy="336" rx="22" ry="10" fill="#586c82"/>
      <ellipse cx="212" cy="336" rx="11" ry="5" fill="#2b3846"/>
      <path d="M212 346v-34" stroke="#1f6f57" stroke-width="2" stroke-dasharray="3 3"/>
    </g>
    <g>
      <ellipse cx="742" cy="356" rx="22" ry="10" fill="#101820"/>
      <rect x="720" y="336" width="44" height="20" rx="4" fill="#3d4d5f" stroke="#5d7288"/>
      <ellipse cx="742" cy="336" rx="22" ry="10" fill="#586c82"/>
      <ellipse cx="742" cy="336" rx="11" ry="5" fill="#2b3846"/>
      <path d="M742 346v-30" stroke="#1f6f57" stroke-width="2" stroke-dasharray="3 3"/>
    </g>

    <!-- caixa de junção -->
    <g>
      <rect x="676" y="426" width="58" height="38" rx="5" fill="#24303e" stroke="#4d6278" stroke-width="1.5"/>
      <circle cx="690" cy="438" r="4" fill="#334155" stroke="#5b7189"/>
      <circle cx="690" cy="452" r="4" fill="#334155" stroke="#5b7189"/>
      <path d="M692 436c26 6 44 26 58 44" stroke="#2dd4bf" stroke-width="2" fill="none" stroke-dasharray="4 4" opacity=".8"/>
      <text x="706" y="450" font-family="JetBrains Mono,monospace" font-size="7" fill="#7d92a8">CX-1</text>
    </g>

    <!-- indicador -->
    <g>
      <rect x="864" y="438" width="6" height="42" fill="#31404f"/>
      <rect x="818" y="358" width="80" height="84" rx="7" fill="url(#pfCab)" stroke="#46607a" stroke-width="1.6"/>
      <rect x="828" y="368" width="60" height="34" rx="3" fill="#07130f" stroke="#1f6f57"/>
      <text x="858" y="390" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" fill="#34d399" font-weight="700">0 kg</text>
      <g fill="#3f5368">
        <circle cx="834" cy="416" r="5"/><circle cx="850" cy="416" r="5"/><circle cx="866" cy="416" r="5"/>
        <rect x="826" y="428" width="64" height="8" rx="3"/>
      </g>
      <path d="M818 400c-20 2-32 22-34 46" stroke="#1f6f57" stroke-width="2" fill="none" stroke-dasharray="4 4"/>
    </g>

    <!-- aterramento -->
    <g>
      <path d="M858 442v20" stroke="#34d399" stroke-width="2.4"/>
      <path d="M844 462h28M848 469h20M853 476h10" stroke="#34d399" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
    </g>`;

    return svg([0, 150, 1000, 370], inner + pins(o.pontos, o.status, o.attr || "comp"), "Plataforma da balança com células de carga e indicador", o.fit);
  }

  /* =========================================================
     3. CANCELA (2.5D)
     ========================================================= */
  function cenaCancela(o) {
    const inner = `
    <defs>
      <linearGradient id="cnFront" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fd9a45"/><stop offset=".35" stop-color="#f97316"/><stop offset="1" stop-color="#e05e0c"/>
      </linearGradient>
      <linearGradient id="cnSideG" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#c2410c"/><stop offset="1" stop-color="#8f2f07"/>
      </linearGradient>
      <linearGradient id="cnTopG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffc38a"/><stop offset="1" stop-color="#f97316"/>
      </linearGradient>
      <linearGradient id="cnArm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f1f5f9"/><stop offset="1" stop-color="#d3dce6"/>
      </linearGradient>
      <radialGradient id="cnKnob" cx=".35" cy=".3" r=".85">
        <stop offset="0" stop-color="#5b6675"/><stop offset=".55" stop-color="#252f3d"/><stop offset="1" stop-color="#0c1218"/>
      </radialGradient>
      <radialGradient id="cnGlow" cx=".42" cy=".08" r=".95">
        <stop offset="0" stop-color="#f97316" stop-opacity=".16"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="cnArmClip"><rect x="296" y="131" width="414" height="36" rx="5"/></clipPath>
      <filter id="cnShadow" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="12" stdDeviation="13" flood-color="#000" flood-opacity=".5"/>
      </filter>
    </defs>

    <rect width="800" height="470" fill="#0a1016"/>
    <rect width="800" height="470" fill="url(#cnGlow)"/>

    <!-- piso -->
    <rect y="392" width="800" height="78" fill="#0c1219"/>
    <path d="M0 392h800" stroke="#1e2833" stroke-width="1.5"/>
    <g stroke="#151e28" stroke-width="1">
      <path d="M0 470L240 392M160 470L330 392M340 470L450 392M520 470L560 392M700 470L660 392"/>
    </g>
    <ellipse cx="400" cy="396" rx="330" ry="22" fill="#000" opacity=".45"/>

    <!-- poste de comando: sinaleira + botoeira -->
    <g>
      <rect x="48" y="392" width="56" height="9" rx="2" fill="#2b3a49"/>
      <rect x="70" y="262" width="16" height="132" fill="#46586c" stroke="#5b7189" stroke-width="1.2"/>
      <rect x="52" y="198" width="54" height="66" rx="7" fill="#1b2530" stroke="#4a5f76" stroke-width="1.4"/>
      <circle cx="79" cy="214" r="6.4" fill="#ef4444"/>
      <circle cx="79" cy="231" r="6.4" fill="#f59e0b" opacity=".3"/>
      <circle cx="79" cy="248" r="6.4" fill="#22c55e" opacity=".3"/>
      <rect x="58" y="292" width="42" height="52" rx="6" fill="#1b2530" stroke="#4a5f76" stroke-width="1.3"/>
      <circle cx="79" cy="308" r="7" fill="#22c55e" stroke="#166534" stroke-width="2"/>
      <circle cx="79" cy="328" r="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
      <path d="M64 380h30" stroke="#8fa3b8" stroke-width="2" opacity=".5"/>
    </g>

    <!-- cancela Toledo Prix -->
    <g filter="url(#cnShadow)">
      <polygon points="295,118 325,101 325,365 295,382" fill="url(#cnSideG)"/>
      <polygon points="140,118 170,101 325,101 295,118" fill="url(#cnTopG)"/>
      <rect x="140" y="118" width="155" height="264" fill="url(#cnFront)"/>
      <rect x="140" y="118" width="4" height="264" fill="#ffb877" opacity=".65"/>
      <!-- capo / tampa superior -->
      <polygon points="130,112 160,94 336,94 306,112" fill="#ffb877"/>
      <rect x="130" y="112" width="176" height="18" rx="2" fill="#f97316"/>
      <polygon points="306,112 336,94 336,112 306,130" fill="#b84508"/>
      <rect x="130" y="129" width="176" height="3" fill="#8f2f07" opacity=".6"/>
      <!-- porta unica -->
      <rect x="158" y="238" width="120" height="126" rx="5" fill="#fb8a2e" stroke="#b84508" stroke-width="1.6"/>
      <rect x="165" y="245" width="106" height="112" rx="3" fill="none" stroke="#d96212" stroke-width="1"/>
      <g fill="#8f2f07">
        <circle cx="171" cy="251" r="2"/><circle cx="265" cy="251" r="2"/>
        <circle cx="171" cy="351" r="2"/><circle cx="265" cy="351" r="2"/>
      </g>
      <circle cx="218" cy="292" r="4.2" fill="#7c2d12"/>
      <rect x="215.6" y="296" width="4.8" height="13" rx="2.4" fill="#7c2d12"/>
      <!-- tampa redonda do motor -->
      <circle cx="190" cy="184" r="24" fill="url(#cnKnob)" stroke="#0b1118" stroke-width="2"/>
      <ellipse cx="183" cy="176" rx="7" ry="4.5" fill="#8b98a8" opacity=".28"/>
      <g fill="#b84508">
        <circle cx="152" cy="134" r="2.2"/><circle cx="283" cy="134" r="2.2"/>
        <circle cx="152" cy="160" r="2.2"/><circle cx="283" cy="160" r="2.2"/>
      </g>
      <rect x="160" y="216" width="60" height="12" rx="2" fill="#9a3412" opacity=".55"/>
      <rect x="295" y="252" width="12" height="24" rx="2" fill="#6b7c90"/>
      <rect x="295" y="330" width="12" height="24" rx="2" fill="#6b7c90"/>
      <rect x="132" y="382" width="171" height="14" rx="3" fill="#7c2d12"/>
      <rect x="132" y="382" width="171" height="4" fill="#9a3412"/>
    </g>

    <!-- braco de 4 m -->
    <g transform="rotate(0.7 300 149)" filter="url(#cnShadow)">
      <rect x="296" y="131" width="414" height="36" rx="5" fill="url(#cnArm)" stroke="#b8c4d2" stroke-width="1.4"/>
      <g clip-path="url(#cnArmClip)" fill="#e11d2e">
        <rect x="336" y="131" width="48" height="36"/>
        <rect x="432" y="131" width="48" height="36"/>
        <rect x="528" y="131" width="48" height="36"/>
        <rect x="624" y="131" width="48" height="36"/>
      </g>
      <rect x="686" y="131" width="24" height="36" rx="3" fill="#1f2937"/>
      <rect x="296" y="131" width="414" height="36" rx="5" fill="none" stroke="#94a3b8" stroke-width="1"/>
      <path d="M302 163h402" stroke="#1f2937" stroke-width="3" opacity=".5"/>
    </g>

    <!-- batente -->
    <g>
      <rect x="700" y="182" width="26" height="210" fill="#3d4e61" stroke="#566b81" stroke-width="1.3"/>
      <rect x="686" y="166" width="54" height="18" rx="5" fill="#111827" stroke="#2b3a49"/>
      <g fill="#6b7c90"><circle cx="707" cy="196" r="2.4"/><circle cx="719" cy="196" r="2.4"/></g>
      <rect x="690" y="386" width="46" height="8" rx="2" fill="#2b3a49"/>
    </g>

    <!-- fim de curso -->
    <g>
      <rect x="246" y="340" width="38" height="28" rx="3" fill="#ea6a14" stroke="#9a3412" stroke-width="1.3"/>
      <g fill="#8f2f07"><circle cx="253" cy="347" r="1.8"/><circle cx="277" cy="347" r="1.8"/><circle cx="253" cy="361" r="1.8"/></g>
    </g>

    <!-- fotocelula -->
    <g>
      <rect x="752" y="222" width="14" height="170" fill="#3d4e61" stroke="#566b81" stroke-width="1.2"/>
      <rect x="736" y="186" width="46" height="42" rx="9" fill="#1b2530" stroke="#4a5f76" stroke-width="1.4"/>
      <circle cx="759" cy="207" r="10" fill="#ef4444"/>
      <circle cx="759" cy="207" r="16" fill="#ef4444" opacity=".16"/>
      <rect x="744" y="386" width="30" height="8" rx="2" fill="#2b3a49"/>
    </g>

    <!-- fiacao -->
    <g stroke="#3f5064" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M150 382v-14h-8"/>
      <path d="M150 372c-30 14-52 14-64 6" stroke-dasharray="6 6" opacity=".8"/>
      <path d="M200 402c150 26 380 26 548 2" stroke-dasharray="6 7" opacity=".65"/>
    </g>

    <!-- articulacao / graxa -->
    <g>
      <circle cx="306" cy="166" r="4.6" fill="#fbbf24" stroke="#0a1016" stroke-width="1.5"/>
      <circle cx="306" cy="178" r="3.6" fill="#fbbf24" stroke="#0a1016" stroke-width="1.5" opacity=".85"/>
      <rect x="298" y="138" width="14" height="30" rx="3" fill="#334155" opacity=".9"/>
    </g>`;

    return svg([0, 60, 800, 400], inner + pins(o.pontos, o.status, o.attr || "comp"), "Cancela Toledo Prix em perspectiva", o.fit);
  }
  function cenaTombador(o) {
    const inner = `
    <defs>
      <linearGradient id="tbDeck" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5a6d83"/><stop offset="1" stop-color="#33414f"/>
      </linearGradient>
      <linearGradient id="tbChrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c3cfdb"/><stop offset=".45" stop-color="#8b9cb0"/><stop offset=".6" stop-color="#e2e8f0"/><stop offset="1" stop-color="#77899d"/>
      </linearGradient>
      <linearGradient id="tbHpu" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2c3846"/><stop offset="1" stop-color="#1a242f"/>
      </linearGradient>
      <radialGradient id="tbGlow" cx=".5" cy=".1" r=".9">
        <stop offset="0" stop-color="#34d399" stop-opacity=".12"/><stop offset="1" stop-color="#34d399" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <rect width="1000" height="520" fill="#0a1016"/>
    <rect width="1000" height="520" fill="url(#tbGlow)"/>
    <rect y="462" width="1000" height="58" fill="#0b1118"/>
    <path d="M0 462h1000" stroke="#1e2833" stroke-width="1.5"/>

    <!-- base de concreto -->
    <polygon points="90,452 910,452 934,486 66,486" fill="#1c2531" stroke="#2f3f50" stroke-width="1.5"/>
    <g stroke="#28323f" stroke-width="1" opacity=".8">
      <path d="M200 452v34M340 452v34M480 452v34M620 452v34M760 452v34"/>
    </g>

    <!-- central hidráulica -->
    <g>
      <rect x="78" y="322" width="152" height="124" rx="6" fill="url(#tbHpu)" stroke="#4a5f76" stroke-width="1.6"/>
      <rect x="92" y="336" width="124" height="18" rx="3" fill="#0f1720" opacity=".45"/>
      <rect x="94" y="366" width="28" height="62" rx="3" fill="#0b1a16" stroke="#2f4a3f"/>
      <rect x="97" y="396" width="22" height="29" rx="2" fill="#f59e0b" opacity=".55"/>
      <circle cx="160" cy="382" r="16" fill="#25313f" stroke="#546a82" stroke-width="1.5"/>
      <path d="M160 368v16l11 7" stroke="#94a3b8" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <g fill="#334155" stroke="#546a82">
        <circle cx="186" cy="404" r="7"/><circle cx="204" cy="404" r="7"/>
      </g>
      <!-- motor -->
      <rect x="108" y="258" width="86" height="60" rx="6" fill="#3a4a5c" stroke="#546a82" stroke-width="1.5"/>
      <g stroke="#22303d" stroke-width="2.5"><path d="M118 266v44M128 266v44M138 266v44M148 266v44M158 266v44M168 266v44M178 266v44"/></g>
      <rect x="146" y="248" width="12" height="12" fill="#546a82"/>
      <rect x="196" y="274" width="10" height="30" rx="2" fill="#2b3846"/>
      <!-- manifold -->
      <rect x="214" y="342" width="40" height="58" rx="4" fill="#334155" stroke="#5b7189" stroke-width="1.3"/>
      <g fill="#0f1720"><rect x="222" y="352" width="24" height="6" rx="2"/><rect x="222" y="366" width="24" height="6" rx="2"/><rect x="222" y="380" width="24" height="6" rx="2"/></g>
      <circle cx="246" cy="330" r="11" fill="#1f2b38" stroke="#5b7189" stroke-width="1.3"/>
      <path d="M246 330l6-5" stroke="#94a3b8" stroke-width="2"/>
      <!-- filtro -->
      <rect x="58" y="352" width="20" height="46" rx="5" fill="#2b3846" stroke="#546a82" stroke-width="1.3"/>
      <rect x="58" y="352" width="20" height="9" rx="3" fill="#546a82"/>
      <path d="M78 366h18" stroke="#546a82" stroke-width="4"/>
    </g>

    <!-- mangueiras -->
    <g fill="none" stroke-linecap="round">
      <path d="M246 392c70 40 200 52 340 46" stroke="#0f1720" stroke-width="11"/>
      <path d="M246 392c70 40 200 52 340 46" stroke="#3f5064" stroke-width="5" stroke-dasharray="14 4"/>
      <path d="M240 406c90 34 210 40 330 30" stroke="#0f1720" stroke-width="9" opacity=".85"/>
      <path d="M240 406c90 34 210 40 330 30" stroke="#344455" stroke-width="4"/>
    </g>

    <!-- plataforma -->
    <g>
      <polygon points="230,360 862,232 862,264 230,392" fill="url(#tbDeck)" stroke="#7d92a8" stroke-width="1.6"/>
      <path d="M230 360L862 232" stroke="#a9bbcd" stroke-width="3"/>
      <g stroke="#26313e" stroke-width="3" opacity=".55">
        <path d="M320 377l6 24M410 362l6 24M500 346l6 24M590 330l6 24M680 315l6 24M770 299l6 24"/>
      </g>
      <g stroke="#3d4d5f" stroke-width="2" opacity=".8">
        <path d="M262 356l626-127"/>
      </g>
      <!-- header -->
      <polygon points="848,228 882,222 882,286 848,292" fill="#66798f" stroke="#a9bbcd" stroke-width="1.6"/>
      <g fill="#2b3846"><circle cx="858" cy="242" r="3"/><circle cx="870" cy="240" r="3"/><circle cx="858" cy="262" r="3"/><circle cx="870" cy="260" r="3"/></g>
    </g>

    <!-- caminhão (silhueta) -->
    <g opacity=".28" fill="none" stroke="#d7e2ee" stroke-width="2" stroke-dasharray="8 6">
      <polygon points="312,322 812,220 812,268 312,370"/>
      <path d="M812 220l38-8v52l-38 8"/>
      <circle cx="372" cy="350" r="16"/><circle cx="640" cy="295" r="16"/><circle cx="742" cy="274" r="16"/>
    </g>

    <!-- cilindros -->
    <g>
      <line x1="596" y1="452" x2="664" y2="366" stroke="url(#tbChrome)" stroke-width="26" stroke-linecap="round"/>
      <line x1="664" y1="366" x2="720" y2="292" stroke="#cfdae6" stroke-width="12" stroke-linecap="round"/>
      <line x1="596" y1="452" x2="664" y2="366" stroke="#6d8199" stroke-width="26" stroke-linecap="round" opacity=".25"/>
      <circle cx="596" cy="452" r="14" fill="#334155" stroke="#7d92a8" stroke-width="2"/>
      <circle cx="720" cy="292" r="9" fill="#334155" stroke="#7d92a8" stroke-width="2"/>
      <line x1="688" y1="452" x2="740" y2="382" stroke="#8b9cb0" stroke-width="20" stroke-linecap="round" opacity=".55"/>
      <line x1="740" y1="382" x2="784" y2="320" stroke="#b9c7d6" stroke-width="9" stroke-linecap="round" opacity=".55"/>
    </g>

    <!-- pino do pivô -->
    <g>
      <circle cx="242" cy="378" r="22" fill="#334155" stroke="#8ea3b8" stroke-width="3"/>
      <circle cx="242" cy="378" r="8" fill="#1b242f" stroke="#5b7189" stroke-width="2"/>
      <path d="M242 356v44M220 378h44" stroke="#4d6278" stroke-width="2" opacity=".7"/>
    </g>

    <!-- escora / calços -->
    <g>
      <rect x="788" y="292" width="20" height="160" fill="#2f3d4c" stroke="#4d6278" stroke-width="1.4"/>
      <path d="M800 340l-26 62M800 366l-26 46" stroke="#4d6278" stroke-width="3" opacity=".7"/>
      <rect x="286" y="404" width="54" height="22" rx="3" fill="#f5a623"/>
      <g fill="#1a1204" opacity=".85"><rect x="298" y="404" width="9" height="22"/><rect x="318" y="404" width="9" height="22"/></g>
      <rect x="744" y="416" width="46" height="20" rx="3" fill="#f5a623"/>
      <g fill="#1a1204" opacity=".85"><rect x="755" y="416" width="8" height="20"/><rect x="772" y="416" width="8" height="20"/></g>
    </g>

    <!-- fim de curso -->
    <g>
      <rect x="250" y="296" width="34" height="24" rx="3" fill="#1b2530" stroke="#465a6f" stroke-width="1.2"/>
      <path d="M284 308l14-8" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="300" cy="298" r="4" fill="#f5a623"/>
      <rect x="262" y="320" width="8" height="34" fill="#334155"/>
    </g>`;

    return svg([0, 140, 1000, 380], inner + pins(o.pontos, o.status, o.attr || "comp"), "Tombador com plataforma basculante e conjunto hidráulico", o.fit);
  }

  /* =========================================================
     5. ARMAZÉM (portão, doca e elétrica)
     ========================================================= */
  function cenaArmazem(o) {
    const inner = `
    <defs>
      <linearGradient id="azWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#263340"/><stop offset="1" stop-color="#19232e"/>
      </linearGradient>
      <pattern id="azRib" width="24" height="10" patternUnits="userSpaceOnUse">
        <path d="M12 0v10" stroke="#2f3e4e" stroke-width="2"/>
      </pattern>
      <linearGradient id="azPanel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5f7489"/><stop offset=".45" stop-color="#465a6e"/><stop offset="1" stop-color="#37485a"/>
      </linearGradient>
      <radialGradient id="azLight" cx=".5" cy="0" r="1">
        <stop offset="0" stop-color="#fde68a" stop-opacity=".22"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="azDock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3b4a5b"/><stop offset="1" stop-color="#232e3a"/>
      </linearGradient>
      <linearGradient id="azPan" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2b3947"/><stop offset="1" stop-color="#1a242f"/>
      </linearGradient>
    </defs>

    <rect width="1000" height="560" fill="#080d13"/>
    <rect width="1000" height="560" fill="url(#azLight)"/>
    <rect y="470" width="1000" height="90" fill="#0b1118"/>
    <path d="M0 470h1000" stroke="#1c2531" stroke-width="1.5"/>

    <!-- parede -->
    <rect x="90" y="80" width="820" height="390" fill="url(#azWall)" stroke="#33424f" stroke-width="1.5"/>
    <rect x="90" y="80" width="820" height="390" fill="url(#azRib)" opacity=".65"/>
    <rect x="70" y="64" width="860" height="18" rx="3" fill="#384756"/>
    <rect x="70" y="82" width="860" height="6" fill="#141c24"/>

    <!-- vão do portão -->
    <rect x="360" y="230" width="280" height="240" fill="#070c11"/>
    <g fill="#16212c" opacity=".85">
      <rect x="382" y="404" width="58" height="66"/><rect x="440" y="418" width="62" height="52"/>
      <rect x="520" y="396" width="70" height="74"/><rect x="596" y="420" width="30" height="50"/>
      <rect x="380" y="452" width="236" height="8"/>
    </g>

    <!-- painéis do portão (aberto) -->
    <g>
      <g fill="url(#azPanel)" stroke="#26313d" stroke-width="1.4">
        <rect x="360" y="112" width="280" height="27" rx="2"/>
        <rect x="360" y="142" width="280" height="27" rx="2"/>
        <rect x="360" y="172" width="280" height="27" rx="2"/>
        <rect x="360" y="202" width="280" height="27" rx="2"/>
      </g>
      <g stroke="#8da1b6" stroke-width="1" opacity=".35">
        <path d="M360 120h280M360 150h280M360 180h280M360 210h280"/>
      </g>
      <g fill="#1b2733" opacity=".6">
        <rect x="360" y="136" width="280" height="3"/><rect x="360" y="166" width="280" height="3"/><rect x="360" y="196" width="280" height="3"/>
      </g>
    </g>

    <!-- eixo de torção / mola -->
    <g>
      <rect x="356" y="206" width="288" height="7" rx="3" fill="#8b9cb0"/>
      <rect x="356" y="206" width="288" height="3" rx="1.5" fill="#c3cfdb" opacity=".6"/>
      <g stroke="#dbe4ee" stroke-width="2.4" opacity=".9">
        <path d="M378 206c0-9 8-9 8 0s8 9 8 0 8-9 8 0 8 9 8 0 8-9 8 0 8 9 8 0 8-9 8 0 8 9 8 0"/>
        <path d="M556 206c0-9 8-9 8 0s8 9 8 0 8-9 8 0 8 9 8 0 8-9 8 0 8 9 8 0 8-9 8 0 8 9 8 0"/>
      </g>
      <g fill="#334155" stroke="#63788f">
        <rect x="380" y="200" width="12" height="20" rx="3"/>
        <rect x="556" y="200" width="12" height="20" rx="3"/>
      </g>
      <!-- motor / automação -->
      <rect x="640" y="186" width="58" height="42" rx="5" fill="#2a3542" stroke="#546a82" stroke-width="1.4"/>
      <g stroke="#1a242f" stroke-width="2"><path d="M650 192v30M658 192v30M666 192v30M674 192v30M682 192v30"/></g>
      <rect x="640" y="196" width="6" height="22" fill="#546a82"/>
      <!-- fim de curso -->
      <rect x="700" y="196" width="26" height="20" rx="2" fill="#1b2530" stroke="#465a6f" stroke-width="1.2"/>
      <path d="M726 206h10" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
    </g>

    <!-- trilhos -->
    <g>
      <rect x="348" y="232" width="13" height="238" fill="#3a4a5c" stroke="#546a82" stroke-width="1.2"/>
      <rect x="639" y="232" width="13" height="238" fill="#3a4a5c" stroke="#546a82" stroke-width="1.2"/>
      <g fill="#5b7189">
        <rect x="351" y="300" width="7" height="16" rx="2"/><rect x="351" y="360" width="7" height="16" rx="2"/>
        <rect x="642" y="300" width="7" height="16" rx="2"/><rect x="642" y="360" width="7" height="16" rx="2"/>
      </g>
    </g>

    <!-- cabos de aço -->
    <g stroke="#a9b8c8" stroke-width="2" fill="none">
      <path d="M366 232v206"/>
      <path d="M634 232v206"/>
    </g>
    <g fill="#546a82">
      <rect x="360" y="430" width="13" height="18" rx="2"/>
      <rect x="627" y="430" width="13" height="18" rx="2"/>
    </g>

    <!-- fotocélulas -->
    <g>
      <rect x="324" y="418" width="10" height="42" fill="#334155"/>
      <rect x="316" y="404" width="26" height="18" rx="4" fill="#1b2530" stroke="#465a6f" stroke-width="1.2"/>
      <circle cx="329" cy="413" r="4.5" fill="#ef4444"/>
      <rect x="666" y="418" width="10" height="42" fill="#334155"/>
      <rect x="658" y="404" width="26" height="18" rx="4" fill="#1b2530" stroke="#465a6f" stroke-width="1.2"/>
      <circle cx="671" cy="413" r="4.5" fill="#ef4444"/>
      <path d="M342 413h316" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="5 5" opacity=".5"/>
    </g>

    <!-- doca -->
    <g>
      <polygon points="300,470 700,470 722,514 278,514" fill="url(#azDock)" stroke="#465a6f" stroke-width="1.5"/>
      <polygon points="360,470 640,470 660,502 340,502" fill="#4b5f74" stroke="#6d8199" stroke-width="1.4"/>
      <path d="M360 470h280" stroke="#8ea3b8" stroke-width="2"/>
      <g stroke="#6d8199" stroke-width="1.5" opacity=".7"><path d="M388 474v24M440 474v26M500 474v27M560 474v26M612 474v24"/></g>
      <g fill="#0e1620" stroke="#2b3a49">
        <rect x="296" y="438" width="34" height="46" rx="4"/>
        <rect x="670" y="438" width="34" height="46" rx="4"/>
      </g>
      <path d="M278 508h444" stroke="#f5a623" stroke-width="2" stroke-dasharray="14 10" opacity=".6"/>
    </g>

    <!-- sinaleira de doca -->
    <g>
      <rect x="700" y="306" width="34" height="56" rx="6" fill="#1b2530" stroke="#465a6f" stroke-width="1.3"/>
      <circle cx="717" cy="322" r="8" fill="#ef4444" opacity=".9"/>
      <circle cx="717" cy="346" r="8" fill="#22c55e" opacity=".28"/>
      <path d="M700 334h-8" stroke="#465a6f" stroke-width="3"/>
    </g>

    <!-- cadeia / calço -->
    <g>
      <path d="M756 436c8 10 -8 18 0 28s-8 18 0 28" stroke="#64748b" stroke-width="3" fill="none"/>
      <polygon points="786,492 816,492 824,508 778,508" fill="#f5a623" stroke="#b45309" stroke-width="1.2"/>
      <g fill="#1a1204" opacity=".8"><rect x="796" y="492" width="7" height="16"/><rect x="810" y="492" width="7" height="16"/></g>
    </g>

    <!-- quadro elétrico -->
    <g>
      <rect x="806" y="252" width="80" height="150" rx="6" fill="url(#azPan)" stroke="#4d6278" stroke-width="1.6"/>
      <rect x="814" y="260" width="64" height="134" rx="3" fill="none" stroke="#3a4a5c"/>
      <g fill="#1a242f" stroke="#5b7189">
        <rect x="822" y="272" width="48" height="10" rx="2"/>
        <rect x="822" y="288" width="48" height="10" rx="2"/>
        <rect x="822" y="304" width="48" height="10" rx="2"/>
        <rect x="822" y="330" width="48" height="10" rx="2"/>
        <rect x="822" y="346" width="48" height="10" rx="2"/>
      </g>
      <g fill="#f5a623" opacity=".8">
        <rect x="826" y="274" width="4" height="6"/><rect x="836" y="274" width="4" height="6"/>
        <rect x="826" y="290" width="4" height="6"/><rect x="836" y="290" width="4" height="6"/>
      </g>
      <rect x="874" y="330" width="5" height="18" rx="2" fill="#8ea3b8"/>
      <rect x="840" y="380" width="46" height="9" rx="2" fill="#2b3a49"/>
      <text x="846" y="388" font-family="JetBrains Mono,monospace" font-size="6.5" fill="#8ea3b8">QG-01</text>
    </g>

    <!-- eletrodutos -->
    <g stroke="#3c4c5f" stroke-width="5" fill="none" stroke-linecap="round">
      <path d="M846 252v-60h66v248"/>
    </g>
    <g stroke="#546a82" stroke-width="1.5" fill="none" stroke-dasharray="3 5" opacity=".6">
      <path d="M846 252v-60h66v248"/>
    </g>

    <!-- luminárias -->
    <g>
      <path d="M200 84v22" stroke="#334155" stroke-width="3"/>
      <path d="M170 106h60l-8 16h-44z" fill="#2b3947" stroke="#4d6278" stroke-width="1.2"/>
      <ellipse cx="200" cy="122" rx="22" ry="5" fill="#fde68a"/>
      <ellipse cx="200" cy="122" rx="30" ry="8" fill="#fde68a" opacity=".18"/>
      <path d="M172 124h56l60 320H112z" fill="url(#azLight)" opacity=".9"/>
    </g>
    <g opacity=".7">
      <path d="M780 84v22" stroke="#334155" stroke-width="3"/>
      <path d="M750 106h60l-8 16h-44z" fill="#2b3947" stroke="#4d6278" stroke-width="1.2"/>
      <ellipse cx="780" cy="122" rx="22" ry="5" fill="#fde68a"/>
      <ellipse cx="780" cy="122" rx="30" ry="8" fill="#fde68a" opacity=".16"/>
    </g>`;

    return svg([0, 50, 1000, 490], inner + pins(o.pontos, o.status, o.attr || "comp"), "Armazém com portão seccional, doca de carga e quadro elétrico", o.fit);
  }

  /* =========================================================
     FOTO REAL (opcional)
     Basta adicionar "foto: 'assets/img/arquivo.jpg'" no setor/
     equipamento e usar px/py em % nos pinos.
     ========================================================= */
  function buildFoto(o) {
    const pinsHtml = (o.pontos || []).map(function (p, i) {
      const st = (o.status && o.status[p.id]) || "sem";
      const x = p.px != null ? p.px : p.x;
      const y = p.py != null ? p.py : p.y;
      return '<button class="pin-ph ' + st + '" style="left:' + x + "%;top:" + y + "%;--sc:" + COR[st] + '" data-' + (o.attr || "comp") + '="' + p.id + '" aria-label="Componente ' + (i + 1) + '">' + (i + 1) + "</button>";
    }).join("");
    return '<div class="photo-scene" style="background-image:url(\'' + o.foto + '\')">' + pinsHtml + "</div>";
  }

  /* =========================================================
     API
     ========================================================= */
  const CENAS = {
    balanca: cenaBalanca,
    plataforma: cenaPlataforma,
    cancela: cenaCancela,
    tombador: cenaTombador,
    armazem: cenaArmazem
  };

  function build(nome, opts) {
    opts = opts || {};
    const fn = CENAS[nome] || CENAS.cancela;
    return fn({
      pontos: opts.pontos || [],
      status: opts.status || {},
      attr: opts.attr || "comp",
      fit: opts.fit
    });
  }

  // escolhe foto real (se houver) ou desenho
  function render(obj, opts) {
    opts = opts || {};
    if (obj && obj.foto) {
      return buildFoto({
        foto: obj.foto,
        pontos: opts.pontos || obj.pontos || [],
        status: opts.status || {},
        attr: opts.attr || "comp"
      });
    }
    return build(obj && obj.diagrama, opts);
  }
  return { build: build, render: render, cores: COR };
})();
