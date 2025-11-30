// tools/make-bookmarklet.js
const fs = require("fs");

const HOST = process.argv[2] || "https://your-domain.github.io/bobbys-hub/";

const snippet = `(function(){
if(window.__bobbysHubInjected){window.__bobbysHubInjected.focus();return;}
window.__bobbysHubInjected = true;

var overlay=document.createElement('div');
Object.assign(overlay.style,{position:'fixed',left:0,top:0,width:'100%',height:'100%',background:'rgba(0,0,0,0.35)',zIndex:2147483647,display:'flex',alignItems:'center',justifyContent:'center'});
overlay.id='bobbysHubOverlay';

var box=document.createElement('div');
Object.assign(box.style,{width:'900px',maxWidth:'95%',height:'700px',maxHeight:'95%',background:'#0d1117',overflow:'hidden',borderRadius:'10px',boxShadow:'0 10px 40px rgba(0,0,0,0.6)'});

var iframe=document.createElement('iframe');
iframe.src='${HOST}';
Object.assign(iframe.style,{width:'100%',height:'100%',border:0,background:'#0d1117'});

window.addEventListener('message',function(e){
  if(e.data && e.data.type==='bobbys-hub-close'){
    document.body.removeChild(overlay);
    window.__bobbysHubInjected=false;
  }
});

overlay.addEventListener('click',function(e){
  if(e.target===overlay){
    document.body.removeChild(overlay);
    window.__bobbysHubInjected=false;
  }
});

box.appendChild(iframe);
overlay.appendChild(box);
document.body.appendChild(overlay);
})();`;

const encoded = "javascript:" + encodeURIComponent(snippet);

fs.writeFileSync("bookmarklet.txt", encoded);
console.log("Bookmarklet written to bookmarklet.txt");

