const http=require('http'),fs=require('fs'),path=require('path');
const F=path.join(__dirname,'scores.json'),PORT=process.env.PORT||8000;
const rd=()=>{try{return JSON.parse(fs.readFileSync(F,'utf8'))}catch(e){return[]}};
http.createServer((q,r)=>{
 const u=q.url.split('?')[0];
 if(u==='/api/scores'&&q.method==='GET'){r.setHeader('Content-Type','application/json');return r.end(JSON.stringify(rd()))}
 if(u==='/api/scores'&&q.method==='POST'){let b='';q.on('data',c=>{b+=c;if(b.length>2000)q.destroy()});q.on('end',()=>{try{const e=JSON.parse(b),
  row={n:String(e.n||'Pilot').slice(0,14),score:Math.max(0,Math.min(1e6,+e.score|0)),dist:+e.dist|0,time:+e.time|0};
  const a=rd();a.push(row);a.sort((x,y)=>y.score-x.score);fs.writeFileSync(F,JSON.stringify(a.slice(0,50)));r.end('{"ok":true}')}catch(x){r.statusCode=400;r.end('{}')}});return}
 const f=path.join(__dirname,u==='/'?'index.html':u);
 if(!f.startsWith(__dirname)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end('not found')}
 r.setHeader('Content-Type',{'.html':'text/html','.js':'text/javascript'}[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)
}).listen(PORT,'0.0.0.0',()=>console.log('DOOMSDAY RECON running -> http://localhost:'+PORT+'  (other devices on your network: http://<your-ip>:'+PORT+')'));
