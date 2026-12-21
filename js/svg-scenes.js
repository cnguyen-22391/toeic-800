// Clean vector SVG scene renderer for TOEIC Part 1 Photographs
window.ToeicScenes = (function () {
  const palettes = {
    office: { bg: '#e0f2fe', floor: '#cbd5e1', accent: '#2563eb', warm: '#f59e0b' },
    meeting: { bg: '#ede9fe', floor: '#cbd5e1', accent: '#7c3aed', warm: '#10b981' },
    cafe: { bg: '#fef3c7', floor: '#d6d3d1', accent: '#b45309', warm: '#059669' },
    warehouse: { bg: '#f1f5f9', floor: '#94a3b8', accent: '#ea580c', warm: '#0284c7' },
    street: { bg: '#dbeafe', floor: '#94a3b8', accent: '#16a34a', warm: '#eab308' },
    airport: { bg: '#e0e7ff', floor: '#cbd5e1', accent: '#4f46e5', warm: '#0ea5e9' },
    library: { bg: '#fef9c3', floor: '#d6d3d1', accent: '#92400e', warm: '#2563eb' },
    lab: { bg: '#ecfeff', floor: '#cbd5e1', accent: '#0891b2', warm: '#10b981' },
    store: { bg: '#fce7f3', floor: '#e2e8f0', accent: '#db2777', warm: '#2563eb' },
    park: { bg: '#dcfce7', floor: '#86efac', accent: '#15803d', warm: '#f59e0b' }
  };

  function render(sceneType, caption) {
    const p = palettes[sceneType] || palettes.office;
    const inner = getArtwork(sceneType, p);
    return `
      <svg viewBox="0 0 440 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TOEIC Part 1 Photograph">
        <defs>
          <linearGradient id="bg_${sceneType}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.bg}" />
            <stop offset="100%" stop-color="#ffffff" />
          </linearGradient>
        </defs>
        <rect width="440" height="240" rx="10" fill="url(#bg_${sceneType})" />
        <rect y="178" width="440" height="62" fill="${p.floor}" opacity="0.55" />
        ${inner}
        <rect x="12" y="12" width="118" height="24" rx="12" fill="rgba(15,23,42,0.72)" />
        <text x="71" y="28" text-anchor="middle" fill="#fff" font-size="11" font-weight="700" font-family="sans-serif">PHOTOGRAPH</text>
        ${caption ? `<rect x="12" y="206" width="416" height="24" rx="6" fill="rgba(15,23,42,0.68)" />
        <text x="220" y="222" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="600" font-family="sans-serif">${caption}</text>` : ''}
      </svg>
    `;
  }

  function person(x, y, shirtColor, seated) {
    const legY = seated ? y + 42 : y + 58;
    return `
      <circle cx="${x}" cy="${y}" r="14" fill="#fcd34d" stroke="#1e293b" stroke-width="2" />
      <path d="M${x - 16} ${y + 38} Q${x} ${y + 14} ${x + 16} ${y + 38} L${x + 14} ${legY} L${x - 14} ${legY} Z" fill="${shirtColor}" stroke="#1e293b" stroke-width="2" />
    `;
  }

  function getArtwork(type, p) {
    switch (type) {
      case 'meeting':
        return `
          <rect x="140" y="34" width="160" height="72" rx="4" fill="#fff" stroke="#334155" stroke-width="2.5" />
          <polyline points="158,88 188,68 220,76 262,48 282,54" fill="none" stroke="${p.accent}" stroke-width="3.5" />
          <rect x="90" y="142" width="260" height="20" rx="6" fill="#78350f" />
          <rect x="115" y="162" width="14" height="36" fill="#451a03" />
          <rect x="311" y="162" width="14" height="36" fill="#451a03" />
          ${person(140, 108, '#2563eb', true)}
          ${person(220, 104, '#7c3aed', true)}
          ${person(300, 108, '#059669', true)}
          <rect x="180" y="130" width="32" height="12" rx="2" fill="#e2e8f0" stroke="#334155" />
          <rect x="240" y="130" width="32" height="12" rx="2" fill="#e2e8f0" stroke="#334155" />
        `;
      case 'warehouse':
        return `
          <rect x="40" y="45" width="90" height="133" fill="none" stroke="#475569" stroke-width="3" />
          <line x1="40" y1="90" x2="130" y2="90" stroke="#475569" stroke-width="3" />
          <line x1="40" y1="134" x2="130" y2="134" stroke="#475569" stroke-width="3" />
          <rect x="50" y="56" width="30" height="32" fill="#d97706" stroke="#78350f" stroke-width="1.5" />
          <rect x="88" y="56" width="32" height="32" fill="#b45309" stroke="#78350f" stroke-width="1.5" />
          <rect x="52" y="100" width="36" height="32" fill="#d97706" stroke="#78350f" stroke-width="1.5" />
          <rect x="260" y="128" width="46" height="44" fill="#d97706" stroke="#78350f" stroke-width="2" />
          <rect x="312" y="136" width="42" height="36" fill="#b45309" stroke="#78350f" stroke-width="2" />
          ${person(200, 104, '#ea580c', false)}
          <rect x="186" y="88" width="28" height="8" rx="4" fill="#facc15" stroke="#1e293b" stroke-width="1.5" />
          <rect x="218" y="124" width="20" height="26" rx="2" fill="#fff" stroke="#334155" stroke-width="1.5" />
        `;
      case 'cafe':
        return `
          <rect x="30" y="116" width="170" height="62" rx="4" fill="#78350f" />
          <rect x="50" y="82" width="46" height="34" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2" />
          <circle cx="132" cy="106" r="10" fill="#fff" stroke="#334155" stroke-width="2" />
          ${person(110, 74, '#059669', false)}
          <rect x="255" y="144" width="120" height="12" rx="4" fill="#92400e" />
          <rect x="308" y="156" width="14" height="38" fill="#78350f" />
          ${person(280, 106, '#2563eb', true)}
          ${person(350, 106, '#db2777', true)}
          <rect x="300" y="130" width="26" height="14" rx="2" fill="#e2e8f0" stroke="#334155" />
        `;
      case 'airport':
        return `
          <rect x="70" y="34" width="300" height="58" rx="6" fill="#1e293b" />
          <text x="90" y="56" fill="#38bdf8" font-size="11" font-weight="700" font-family="monospace">FLIGHT   GATE   STATUS</text>
          <text x="90" y="76" fill="#facc15" font-size="11" font-family="monospace">VN204     B12   BOARDING</text>
          ${person(140, 112, '#4f46e5', false)}
          <rect x="164" y="142" width="26" height="36" rx="4" fill="#0f172a" />
          <line x1="177" y1="126" x2="177" y2="142" stroke="#334155" stroke-width="3" />
          ${person(290, 112, '#0ea5e9', false)}
          <rect x="314" y="146" width="28" height="32" rx="4" fill="#e11d48" />
        `;
      case 'library':
        return `
          <rect x="36" y="42" width="120" height="136" fill="#78350f" rx="3" />
          <rect x="46" y="52" width="14" height="28" fill="#ef4444" />
          <rect x="64" y="52" width="14" height="28" fill="#3b82f6" />
          <rect x="82" y="52" width="14" height="28" fill="#10b981" />
          <rect x="100" y="52" width="14" height="28" fill="#f59e0b" />
          <rect x="46" y="94" width="14" height="28" fill="#8b5cf6" />
          <rect x="64" y="94" width="14" height="28" fill="#06b6d4" />
          <rect x="210" y="140" width="180" height="14" rx="4" fill="#92400e" />
          ${person(260, 102, '#2563eb', true)}
          ${person(340, 102, '#059669', true)}
          <rect x="285" y="126" width="30" height="14" fill="#fff" stroke="#334155" />
        `;
      case 'lab':
        return `
          <rect x="60" y="136" width="320" height="16" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
          <rect x="100" y="98" width="20" height="38" rx="4" fill="#38bdf8" opacity="0.7" stroke="#0369a1" stroke-width="2" />
          <rect x="130" y="108" width="16" height="28" rx="4" fill="#34d399" opacity="0.7" stroke="#047857" stroke-width="2" />
          <rect x="295" y="88" width="54" height="44" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2" />
          <polyline points="304,116 316,102 328,112 340,96" fill="none" stroke="#34d399" stroke-width="2.5" />
          ${person(215, 96, '#ffffff', false)}
        `;
      case 'store':
        return `
          <rect x="35" y="50" width="150" height="120" rx="4" fill="#fff" stroke="#cbd5e1" stroke-width="2" />
          <rect x="50" y="68" width="34" height="34" rx="4" fill="#f472b6" />
          <rect x="94" y="68" width="34" height="34" rx="4" fill="#60a5fa" />
          <rect x="138" y="68" width="34" height="34" rx="4" fill="#34d399" />
          <rect x="50" y="114" width="122" height="16" rx="4" fill="#fbbf24" />
          ${person(250, 106, '#db2777', false)}
          ${person(335, 106, '#2563eb', false)}
        `;
      case 'park':
        return `
          <circle cx="84" cy="84" r="38" fill="#22c55e" />
          <rect x="78" y="116" width="12" height="62" fill="#78350f" />
          <circle cx="364" cy="76" r="42" fill="#16a34a" />
          <rect x="358" y="112" width="12" height="66" fill="#78350f" />
          <rect x="160" y="146" width="120" height="12" rx="3" fill="#92400e" />
          <rect x="172" y="158" width="8" height="24" fill="#451a03" />
          <rect x="260" y="158" width="8" height="24" fill="#451a03" />
          ${person(210, 108, '#2563eb', true)}
          ${person(250, 108, '#f59e0b', true)}
        `;
      case 'street':
        return `
          <rect x="40" y="42" width="90" height="136" fill="#cbd5e1" stroke="#64748b" stroke-width="2" />
          <rect x="56" y="60" width="22" height="26" fill="#38bdf8" />
          <rect x="92" y="60" width="22" height="26" fill="#38bdf8" />
          <rect x="300" y="56" width="100" height="122" fill="#e2e8f0" stroke="#64748b" stroke-width="2" />
          <rect x="155" y="136" width="96" height="34" rx="10" fill="#2563eb" />
          <circle cx="176" cy="172" r="10" fill="#0f172a" />
          <circle cx="230" cy="172" r="10" fill="#0f172a" />
          ${person(275, 112, '#16a34a', false)}
        `;
      default: // office
        return `
          <rect x="52" y="42" width="110" height="72" rx="4" fill="#bae6fd" stroke="#64748b" stroke-width="2" />
          <line x1="107" y1="42" x2="107" y2="114" stroke="#64748b" stroke-width="2" />
          <rect x="115" y="142" width="210" height="16" rx="4" fill="#92400e" />
          <rect x="132" y="158" width="12" height="36" fill="#78350f" />
          <rect x="296" y="158" width="12" height="36" fill="#78350f" />
          <rect x="225" y="106" width="56" height="34" rx="3" fill="#0f172a" stroke="#334155" stroke-width="2" />
          <rect x="248" y="140" width="10" height="6" fill="#334155" />
          ${person(180, 104, '#2563eb', true)}
          <rect x="142" y="128" width="28" height="14" rx="2" fill="#fff" stroke="#334155" />
        `;
    }
  }

  return { render };
})();
