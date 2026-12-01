# Open CDN connections early so the blocking scripts load sooner
/replace(index.html|<link rel="preconnect" href="https://upload.wikimedia.org" crossorigin>|<link rel="preconnect" href="https://upload.wikimedia.org" crossorigin>\n<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>\n<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>)
