// Zero-dependency static server (local preview + any Node host). Vercel serves the same files directly.
const http=require('http'),fs=require('fs'),path=require('path');
const PORT=process.env.PORT||3000, HOST='0.0.0.0';
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon'};
http.createServer((req,res)=>{
  let url=decodeURIComponent((req.url||'/').split('?')[0]);
  if(url==='/')url='/index.html';
  const file=path.join(__dirname,url);
  if(!file.startsWith(__dirname)){res.writeHead(403);return res.end('Forbidden')}
  fs.readFile(file,(err,data)=>{
    if(err){ // SPA fallback
      fs.readFile(path.join(__dirname,'index.html'),(e2,d2)=>{res.writeHead(e2?404:200,{'Content-Type':MIME['.html']});res.end(e2?'Not found':d2)});
      return;
    }
    res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
    res.end(data);
  });
}).listen(PORT,HOST,()=>console.log(`StudyRays clone listening on http://${HOST}:${PORT}`));
