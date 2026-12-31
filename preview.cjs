const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',woff2:'font/woff2',txt:'text/plain; charset=utf-8'};
const files=['index.html','remote.js','shows.js','lights.js','style.css','bold.woff2','neon.woff2','neon-OFL.txt','bold-OFL.txt'];
http.createServer((req,res)=>{
 const file=req.url.split('?')[0].slice(1)||'index.html';
 if(!files.includes(file)){res.writeHead(404);return res.end()}
 fs.readFile(path.join(__dirname,file),(err,body)=>{
  if(err){res.writeHead(404);return res.end()}
  res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-cache'});
  res.end(body);
 });
}).listen(18277,'127.0.0.1',()=>console.log('http://127.0.0.1:18277/'));
