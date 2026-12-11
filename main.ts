const fs=require('fs'),src=fs.globSync('/input/*')[0]
fs.writeFileSync(src.replace(/in/g,'out'),(fs.readFileSync(src)+'').replace(/^[^\n]*\n/,'').replace(/(.)\1*/g,r=>r.length+r[0]))
