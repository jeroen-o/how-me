(function(){var H="75181fa3b93572ab156c2b7966d451f7aae37fcd8a2d1681164d40cab6024db6",K="vipgate",d=document.documentElement,cbs=[],pw=null;
try{pw=sessionStorage.getItem(K)}catch(e){}
window.vipGate=function(cb){if(pw)cb(pw);else cbs.push(cb)};
if(pw)return;
d.style.visibility="hidden";
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
function build(){var o=document.createElement("div");o.setAttribute("style","visibility:visible;position:fixed;inset:0;z-index:2147483647;background:#031932;color:#fff;display:grid;place-items:center;padding:16px;font:16px/1.5 system-ui,-apple-system,Segoe UI,Arial,sans-serif");
o.innerHTML='<form style="width:100%;max-width:22rem;display:flex;flex-direction:column;gap:.8rem"><div style="font-weight:800;font-size:1.4rem">VIP Congres 2027</div><label for="vipgate-pw">Deze site is afgeschermd. Vul het wachtwoord in.</label><input id="vipgate-pw" type="password" autocomplete="current-password" style="font:inherit;padding:.6rem .7rem;border-radius:6px;border:1px solid #c7d8eb;color:#04182e;background:#fff"><button type="submit" style="font:inherit;font-weight:700;padding:.6rem;border-radius:6px;border:0;background:#cdb936;color:#031932;cursor:pointer">Openen</button><div id="vipgate-msg" role="alert" style="min-height:1.5em;color:#f0dc8a"></div></form>';
document.body.appendChild(o);var i=o.querySelector("input"),m=o.querySelector("#vipgate-msg");i.focus();
o.querySelector("form").addEventListener("submit",function(e){e.preventDefault();var v=i.value.trim().toLowerCase();
if(!window.crypto||!crypto.subtle){m.textContent="Open deze pagina via https.";return}
crypto.subtle.digest("SHA-256",new TextEncoder().encode(v)).then(function(b){if(hex(b)===H){pw=v;try{sessionStorage.setItem(K,v)}catch(e){}o.remove();d.style.visibility="";cbs.forEach(function(c){c(v)})}else{m.textContent="Onjuist wachtwoord.";i.select()}})})}
if(document.body)build();else document.addEventListener("DOMContentLoaded",build)})();
