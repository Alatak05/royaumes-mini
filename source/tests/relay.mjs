import * as A from 'aedes'; import { WebSocketServer, createWebSocketStream } from 'ws'; import http from 'http'; import fs from 'fs';
const cut=[];const T={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css'};
http.createServer((q,r)=>{if(q.url==='/__cut'){cut[0]();return r.end()}const p=q.url.split('?')[0],f='site'+(p==='/'?'/index.html':p);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[f.split('.').pop()]||'text/plain'});r.end(d)})}).listen(8000);
for(const port of [9001,9002]){const a=A.Aedes.createBroker?await A.Aedes.createBroker():new A.Aedes();const socks=[];const s=http.createServer();new WebSocketServer({server:s,handleProtocols:()=>'mqtt'}).on('connection',w=>{socks.push(w);a.handle(createWebSocketStream(w))});s.listen(port);cut.push(()=>{s.close();socks.forEach(w=>w.terminate())})}
console.log('ok');
