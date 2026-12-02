# Welcome card: remove the one-way "gone" flag so it returns on blank tabs
/replace(script.js|let gone = 0; const drop|const drop)
/replace(script.js|{ if (gone) return; if (c && !c.classList|{ if (c && !c.classList)
/replace(script.js|if (q('.sc', v)) { gone = 1; drop(c); }|if (q('.sc', v)) drop(c);)
# Notifications: tap any row to mark it read (works with or without db), old branch removed
/replace(script.js|document.addEventListener('click', async (e) => { if (!window.db|document.addEventListener('click', async (e) => { if (!e.target.closest) return; const row = e.target.closest('[data-nt] .qn-i'); if (row && !e.target.closest('[data-nt] [data-qn]')) { const n0 = rows.find((x) => x.id === row.dataset.nid); if (n0 && !n0.read) { n0.read = true; draw(); if (!n0.tmp && window.db) { try { await window.db.from('notifications').update({ read: true }).eq('id', n0.id); } catch (x) {} } } return; } if (!window.db)
/replace(script.js|if (!b) { if (it && it.classList.contains('un')) { const n = rows.find((x) => x.id === it.dataset.nid); if (n) { n.read = true; draw(); await window.db.from('notifications').update({ read: true }).eq('id', n.id); } } return; }|if (!b) return;)
/replace(style.css|.qn-i.un{box-shadow:inset 3px 0 0 var(--mono)}|.qn-i.un{box-shadow:inset 3px 0 0 var(--mono);cursor:pointer})
# Qastdat mobile: stack and center the & fields under the # tags
/replace(style.css|.qd-fd{justify-content:flex-end;margin-left:auto}|.qd-fd{justify-content:flex-end;margin-left:auto}\n@media (max-width:560px){.qd-mt{flex-direction:column;align-items:center;gap:4px;text-align:center}.qd-tg,.qd-fd{justify-content:center}.qd-fd{margin-left:0}})
# Qastdat mobile: date centered above the revolver, text fades out before it
/replace(style.css|.qd-dt{color:var(--gray);font:500 14px/1 var(--font)}|.qd-dt{color:var(--gray);font:500 14px/1 var(--font)}\n@media (max-width:560px){.qd-ft{bottom:76px;height:auto;justify-content:center}.qd-sc{padding-bottom:120px;-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 112px),transparent calc(100% - 92px));mask-image:linear-gradient(to bottom,#000 calc(100% - 112px),transparent calc(100% - 92px))}})
