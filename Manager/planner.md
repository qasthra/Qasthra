# Key-lost banner removed: the notice is now a temporary (in-memory, not saved) item in the notifications panel
/delete(crypt.js|const note = () => { try {)
/replace(crypt.js|    start();\n    if (lost) note();|    window.QCRYPT.lost = lost;\n    start();)
/replace(script.js|let rows = [], uid = null, ch = null, busy = false;|let rows = [], TMP = [], uid = null, ch = null, busy = false;)
/replace(script.js|busy = false; draw(); };|busy = false; mix(); draw(); };)
/replace(script.js|rows = rows.filter((x) => x.id !== n0.id); draw();|rows = rows.filter((x) => x.id !== n0.id); TMP = TMP.filter((x) => x.id !== n0.id); draw();)
/replace(script.js|window.QNOTIF = { html: html, reload: load };|const mix = () => { rows = TMP.concat(rows.filter((x) => !x.tmp)); }; const add = (t, b) => { TMP.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), kind: 'local', title: t, body: b, read: false, created_at: new Date().toISOString(), tmp: 1 }); mix(); draw(); }; window.QNOTIF = { html: html, reload: load, add: add }; if (window.QCRYPT && window.QCRYPT.lost) { window.QCRYPT.lost = 0; add('Encryption key lost', 'A new key was created and unreadable data was cleared.'); })
