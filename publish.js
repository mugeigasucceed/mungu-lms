// Run:  node publish.js ../private-key.pem     then: git add . && git commit -m update && git push
const fs=require('fs'),crypto=require('crypto'),vm=require('vm');
const key=process.argv[2];if(!key){console.log('Give the path to private-key.pem');process.exit(1)}
const files={};for(const n of ['shell.html','lms.html']){files[n]=fs.readFileSync('app/'+n,'utf8');
 for(const m of files[n].matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1],{filename:n})}
const b=Buffer.from(JSON.stringify({v:Math.floor(Date.now()/1000),files}));
fs.writeFileSync('bundle.json',b);fs.writeFileSync('bundle.sig',crypto.sign(null,b,fs.readFileSync(key)).toString('base64'));
console.log('Signed. Now commit and push.');
