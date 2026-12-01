/delete(script.js|Each label must be 1 to 24)
/replace(script.js|need(Array.isArray(v) && v.length <= 10, 'Labels must be a list of up to 10 words.');|need(Array.isArray(v) && v.length <= 10, 'Labels must be a list of up to 10 words.');\n    v.forEach((s) => need(typeof s === 'string' && /^[A-Za-z0-9][A-Za-z0-9 _-]{0,23}$/.test(s), 'Labels may use letters, numbers, spaces, _ or - (up to 24).'));)
