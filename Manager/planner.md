# Drift: limit only fast downward flings near the loaded end; upward is free. End loader after card 1.
/replace(script.js|v = Math.abs(y - ly) / Math.max(1, nt - lt); ly = y; lt = nt;|v = (y - ly) / Math.max(1, nt - lt); ly = y; lt = nt;)
/replace(script.js|if (v > 2.2 && !frz && (busy|if (v > 3 && bd.scrollHeight - y - bd.clientHeight < bd.clientHeight && !frz && (busy)
/replace(script.js|frz = 0; }, 160);|frz = 0; }, 120);)
/replace(script.js|const STEP = 120;|const STEP = 90;)
/replace(script.js|w.insertBefore(c, ld.parentNode === w ? ld : null); if (ready.length) drip = setTimeout(place, STEP);|w.insertBefore(c, ld.parentNode === w ? ld : null); if (!ended) w.appendChild(ld); if (ready.length) drip = setTimeout(place, w.children.length < 3 ? 40 : STEP);)
/replace(script.js|more(); else ld.remove();|more(); else if (!drip) ld.remove();)
/replace(script.js|cool = Date.now() + 1500;|cool = Date.now() + 500;)
