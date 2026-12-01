# 1. Tab strip: fade the right edge instead of a hard cut
/replace(style.css|.qb-strip{flex:1;min-width:0;align-self:stretch;display:flex;align-items:flex-end;gap:2px;overflow-x:auto;scrollbar-width:none}|.qb-strip{flex:1;min-width:0;align-self:stretch;display:flex;align-items:flex-end;gap:2px;overflow-x:auto;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent)})
# 2. (+) button: no outline or box in any state, drop old hover background
/replace(style.css|.qb-worlds>.qb-ic[data-a="add"]:hover:not(:disabled){opacity:1;background:color-mix(in srgb,var(--gray) 22%,transparent)}|)
/replace(style.css|.qb-worlds>.qb-ic[data-a="add"]:focus{background:transparent;opacity:.7;transition:none;|.qb-worlds>.qb-ic[data-a="add"]:focus,.qb-worlds>.qb-ic[data-a="add"]:focus-visible{background:transparent;outline:0;box-shadow:none;opacity:.7;transition:none;)
# 3. Welcome card: once a search replaced it, do not bring it back
/replace(script.js|const drop = (el) => {|let gone = 0; const drop = (el) => {)
/replace(script.js|if (blank()) { if (c && !c.classList.contains('out')) return;|if (blank()) { if (gone) return; if (c && !c.classList.contains('out')) return;)
/replace(script.js|} else { if (q('.sc', v)) drop(c);|} else { if (q('.sc', v)) { gone = 1; drop(c); })
