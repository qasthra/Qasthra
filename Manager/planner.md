# Read-only credibility % for authors (no arrows), title takes the free space so vote, % and i stay at the far right
/replace(script.js|if (can) h.appendChild(mkVote()); h.appendChild(ib); sc.appendChild(h);|if (can) h.appendChild(mkVote()); else if (x.mine && x.votes != null) { const rp = el('span', 'qd-rp', pct(x)); rp.setAttribute('aria-label', 'Credibility'); h.appendChild(rp); } h.appendChild(ib); sc.appendChild(h);)
/replace(style.css|.qd-dt{font:inherit}|.qd-dt{font:inherit}\n.qd-h .qd-ct{flex:1 1 auto;min-width:0}\n.qd-rp{flex:none;display:inline-flex;align-items:center;height:30px;color:var(--gray);font:600 13px/1 var(--font)})
# Cache refreshes after 5 minutes
/replace(script.js|TTL = 3600000|TTL = 300000)
# Votes: accept either row or list from the server and log failures instead of failing silently
/replace(script.js|if (!r.error && r.data) { x.votes = r.data.votes; x.credibility = r.data.credibility; x.my_vote = r.data.my_vote; paintV(c, x); } } catch (err) {}|const d = Array.isArray(r.data) ? r.data[0] : r.data; if (!r.error && d) { x.votes = d.votes; x.credibility = d.credibility; x.my_vote = d.my_vote; paintV(c, x); } else console.error('vote_qasdat', r.error); } catch (err) { console.error('vote_qasdat', err); })
