# index.html: load three.js with a plain script tag, fix CSP hashes
/replace(index.html|<script>if(location.hash.indexOf('sign')<0&&location.hash.indexOf('dash')<0)document.write('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>')</script>|<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>)
/replace(index.html| 'sha256-+WKtNKsf/NrUYveKpkHxvaTlWImYoev6z0meXp/7Ilo='|)
/replace(index.html|sha256-YFGi/mz/r2ZamOarnidksX2p7zCMPbq5lNt9pHjpRHI=|sha256-jHc+NSEoHNm9JutCzDnaHfq9oOT4itgn958TlLqWaIs=)
