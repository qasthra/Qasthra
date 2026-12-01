# Sign-in card: replace Google/Apple line with short GitHub notice
/replace(script.js|<p>Google and Apple sign-in are not supported. Qasthra stands on its own foundations and technologies.</p>|<p>GitHub is a trademark of GitHub, Inc. Qasthra is not affiliated with or endorsed by GitHub.</p>)
# Landing page: remove notice
/replace(script.js|\n<p class="land-tm">GitHub is a trademark of GitHub, Inc. Qasthra is an independent project and is not affiliated with, endorsed by, or sponsored by GitHub, Inc.</p>|)
# Remove its leftover CSS
/replace(style.css|.land-tm{margin:0;padding:0 clamp(20px,5vw,48px) 20px;text-align:center;color:var(--gray);font:500 11px/1.5 var(--font)}body[data-view] .land-tm{display:none}|)
