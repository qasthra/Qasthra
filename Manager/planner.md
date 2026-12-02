# Read-only credibility % for everyone who cannot vote (guests, signed out, authors)
/replace(script.js|else if (x.mine && x.votes != null) {|else if (x.votes != null) {)
