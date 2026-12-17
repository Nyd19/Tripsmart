const http=require('http'),fs=require('fs'),path=require('path');const root='/tmp/tsweb';
http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(p)||fs.statSync(p).isDirectory())p=path.join(root,'index.html');
const ext=path.extname(p);const t={'.js':'text/javascript','.html':'text/html','.png':'image/png','.json':'application/json'}[ext]||'application/octet-stream';r.setHeader('Content-Type',t);fs.createReadStream(p).pipe(r);}).listen(8099);
