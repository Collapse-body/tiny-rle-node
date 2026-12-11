f=require('fs')
f.writeFileSync((i=f.globSync('/input/*')[0]).replace(/in/g,'out'),(f.readFileSync(i)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))