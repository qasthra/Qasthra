# Show the first find() cards immediately instead of waiting for the gen request
/replace(script.js|first.forEach(pre); ready.push(...first); pump();|first.forEach(pre); ready.push(...first); flush(); pump();)
