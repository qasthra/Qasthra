# Prefetch the next page's list (data only) so scrolling never waits on the network
/replace(script.js|if (!r.length ? true : page >= 20) end = true;|if (!r.length ? true : page >= 20) end = true; if (!end) get(t, term, page);)
# Decode each image before fading it in
/replace(script.js|i.onload = () => { i.classList.add('on'); };|i.onload = () => { (i.decode ? i.decode() : Promise.resolve()).catch(() => {}).then(() => { i.classList.add('on'); }); };)
