# worlds_open: composite conflict key
/replace(script.js|await window.db.from('worlds_open').upsert(rows, { onConflict: 'id' });|await window.db.from('worlds_open').upsert(rows, { onConflict: 'user_id,id' });)

# Tabs now use the 16-character ID, then remove the old 8-character generator
/replace(script.js|const nw = () => ({ id: uid(),|const nw = () => ({ id: uidL(),)
/replace(script.js|const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (x) => (x % 36).toString(36)).join(''); const uidL|const uidL)
