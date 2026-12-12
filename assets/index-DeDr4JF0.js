const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./vent-a-main-MSzRcZuZ.js","./pageAudio-_aeQsCcH.js","./vent-a-main-BfhRPefI.css","./main-CS7zBLML.js","./main-DRdAGTsZ.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=e(o);fetch(o.href,i)}})();const _="modulepreload",C=function(r,t){return new URL(r,t).href},v={},b=function(t,e,n){let o=Promise.resolve();if(e&&e.length>0){let a=function(s){return Promise.all(s.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const l=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),w=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));o=a(e.map(s=>{if(s=C(s,n),s in v)return;v[s]=!0;const d=s.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!n)for(let m=l.length-1;m>=0;m--){const h=l[m];if(h.href===s&&(!d||h.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${s}"]${u}`))return;const c=document.createElement("link");if(c.rel=d?"stylesheet":_,d||(c.as="script"),c.crossOrigin="",c.href=s,w&&c.setAttribute("nonce",w),document.head.appendChild(c),d)return new Promise((m,h)=>{c.addEventListener("load",m),c.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${s}`)))})}))}function i(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return o.then(a=>{for(const l of a||[])l.status==="rejected"&&i(l.reason);return t().catch(i)})},x="site-notice-style",P=`
  .site-notice { position: fixed; left: 50%; bottom: max(12px, env(safe-area-inset-bottom)); transform: translateX(-50%);
    z-index: 1500; display: flex; align-items: center; gap: 12px; max-width: calc(100vw - 32px); box-sizing: border-box;
    padding: 8px 8px 8px 14px; border-radius: 8px; background: #0b0f1f; border: 1px solid #2c3966; color: #e8ecf8;
    font: 500 14px/1.35 'Barlow', 'Segoe UI', system-ui, sans-serif; box-shadow: 0 6px 24px rgba(0,0,0,.45); }
  .site-notice button { flex: none; font: 600 14px/1 'Barlow', 'Segoe UI', system-ui, sans-serif; height: 30px; padding: 0 12px;
    border-radius: 6px; border: 0; cursor: pointer; background: #1c2546; color: #c9d2ee; }
  .site-notice button.primary { background: #86a8ff; color: #0b0f1f; }
  .site-notice button:hover, .site-notice button:focus-visible { outline: 2px solid #b8c8ff; outline-offset: 1px; }
  @media (prefers-reduced-motion: no-preference) {
    .site-notice { animation: site-notice-in .18s ease-out; }
    @keyframes site-notice-in { from { opacity: 0; transform: translate(-50%, 8px); } }
  }
`;let p=null;function A(r,t={}){if(typeof document>"u")return()=>{};if(!document.getElementById(x)){const a=document.createElement("style");a.id=x,a.textContent=P,document.head.appendChild(a)}p==null||p.remove();const e=document.createElement("div");e.className="site-notice",e.setAttribute("role","status"),t.testid&&(e.dataset.testid=t.testid);const n=document.createElement("span");n.textContent=r,e.appendChild(n);const o=()=>{e.remove(),p===e&&(p=null)};if(t.action){const a=document.createElement("button");a.type="button",a.className="primary",a.textContent=t.action.label,a.addEventListener("click",t.action.onAction),e.appendChild(a)}const i=document.createElement("button");return i.type="button",i.textContent=t.action?"Later":"OK",i.addEventListener("click",o),e.appendChild(i),document.body.appendChild(e),p=e,t.durationMs&&setTimeout(o,t.durationMs),o}function B(r,t,e){r.waiting&&t()&&e(r.waiting),r.addEventListener("updatefound",()=>{const n=r.installing;n&&n.addEventListener("statechange",()=>{n.state==="installed"&&t()&&e(n)})})}function T(r,t,e){let n=!1;t.addEventListener("controllerchange",()=>{n||(n=!0,e())}),r.postMessage({type:"SKIP_WAITING"})}const k="New version available — reload when ready.";function I(){if(typeof navigator>"u"||!("serviceWorker"in navigator))return;const r=navigator.serviceWorker,t=()=>{r.register("./sw.js",{scope:"./"}).then(e=>{B(e,()=>r.controller!==null,n=>A(k,{testid:"update-banner",action:{label:"Reload",onAction:()=>T(n,r,()=>window.location.reload())}}))}).catch(e=>console.warn("[sw] registration failed:",e))};document.readyState==="complete"?t():window.addEventListener("load",t,{once:!0})}const $="https://docs.google.com/forms/d/e/1FAIpQLSeBBZ2bEabevA76hEys-cqTTsZBdrjYEEyi3cbt34UPlN941Q/viewform",O="entry.2467891";function U(){const r=`Page: ${location.href} | ${screen.width}x${screen.height} screen, ${innerWidth}x${innerHeight} window | ${navigator.userAgent}`,t=new URLSearchParams({usp:"pp_url",[O]:r});return`${$}?${t}`}const R="topbar-slot",N=`
  @font-face { font-family: 'Barlow'; font-weight: 600; font-display: swap; src: url('fonts/barlow-600.woff2') format('woff2'); }
  @font-face { font-family: 'Barlow'; font-weight: 400; font-display: swap; src: url('fonts/barlow-400.woff2') format('woff2'); }
  @font-face { font-family: 'Barlow Semi Condensed'; font-weight: 700; font-display: swap; src: url('fonts/barlow-semi-condensed-700.woff2') format('woff2'); }
  :root { --topbar-h: 32px; }
  html, body { height: 100%; }
  body.has-topbar { box-sizing: border-box; padding-top: calc(var(--topbar-h) + env(safe-area-inset-top)) !important; }
  .topbar { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; box-sizing: border-box;
    height: calc(var(--topbar-h) + env(safe-area-inset-top)); padding: env(safe-area-inset-top) max(12px, env(safe-area-inset-right)) 0 max(12px, env(safe-area-inset-left));
    display: flex; align-items: center; gap: 4px; background: #0b0f1f; border-bottom: 1px solid #222b4d;
    font: 600 14px/1 'Barlow', 'Segoe UI', system-ui, sans-serif; color: #c9d2ee; }
  .topbar a, .topbar button { color: #c9d2ee; text-decoration: none; background: none; border: 0; font: inherit;
    padding: 0 10px; height: 28px; display: inline-flex; align-items: center; border-radius: 6px; cursor: pointer; white-space: nowrap; }
  .topbar a:hover, .topbar button:hover, .topbar a:focus-visible, .topbar button:focus-visible { background: #1c2546; color: #fff; outline: none; }
  .topbar .title { flex: 1; min-width: 0; text-align: center; color: #8d98bd; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .topbar .right { display: flex; align-items: center; gap: 2px; }
  @media (max-width: 560px) { .topbar .title, .topbar .wide { display: none; } }
  .rotate-note { display: none; }
  @media (orientation: portrait) and (max-width: 700px) {
    .rotate-note { display: flex; position: fixed; inset: 0; z-index: 2000; flex-direction: column; align-items: center;
      justify-content: center; gap: 16px; padding: 24px; box-sizing: border-box; background: #0f1530; color: #e8ecf8;
      font: 18px/1.5 'Barlow', 'Segoe UI', system-ui, sans-serif; text-align: center; }
    .rotate-note strong { font: 700 24px/1.2 'Barlow Semi Condensed', 'Barlow', system-ui, sans-serif; }
    .rotate-note svg { width: 72px; height: 72px; color: #86a8ff; }
    .rotate-note a { color: #b8c8ff; }
  }
`;function y(r){const t=document.createElement("style");t.textContent=N,document.head.appendChild(t),document.body.classList.add("has-topbar");const e=document.createElement("nav");e.className="topbar",e.setAttribute("aria-label","Simulator"),e.innerHTML=`
    <a href="./" data-testid="switch-ventilator">&larr; Ventilators</a>
    <span class="title">${r}</span>
    <span class="right">
      <span id="${R}" class="right"></span>
      <a href="${U()}" target="_blank" rel="noopener" class="wide">Spot an error?</a>
      <a href="legal.html">Terms</a>
    </span>`,document.body.appendChild(e);const n=document.createElement("div");n.className="rotate-note",n.setAttribute("role","alert"),n.innerHTML=`
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="6" y="14" width="36" height="20" rx="3"/><path d="M37 19v10"/><path d="M14 8c4-3 9-4 14-2"/><path d="M28 6l-1 4 4 1"/></svg>
    <strong>Turn your phone sideways</strong>
    <div>The ventilator needs a landscape screen. A tablet or laptop gives the best view.</div>
    <a href="./">&larr; Back to ventilators</a>`,document.body.appendChild(n)}const g={pb980:"a",servo:"b"};function M(r,t,e){const n=new URLSearchParams(t);let o=n.get("vent"),i=null;const a=o!==null&&Object.prototype.hasOwnProperty.call(g,o)?g[o]:void 0;return a!==void 0&&(o=a,n.set("vent",a),i=`${r}?${n.toString()}${e}`),{vent:o==="a"||o==="b"?o:null,params:n,replaceUrl:i}}function V(r){try{for(const[t,e]of Object.entries(g)){const n=`${t}.alarmMute`,o=r.getItem(n);if(o===null)continue;const i=`vent-${e}.alarmMute`;r.getItem(i)===null&&r.setItem(i,o),r.removeItem(n)}}catch{}}const{vent:E,params:j,replaceUrl:S}=M(window.location.pathname,window.location.search,window.location.hash);S!==null&&window.history.replaceState(window.history.state,"",S);try{V(window.localStorage)}catch{}const L=j.get("chrome")!=="screen";E==="a"?(L&&y("Critical Care Ventilator A"),b(()=>import("./vent-a-main-MSzRcZuZ.js"),__vite__mapDeps([0,1,2]),import.meta.url)):E==="b"?(L&&y("Critical Care Ventilator B"),b(()=>import("./main-CS7zBLML.js"),__vite__mapDeps([3,1,4]),import.meta.url)):b(()=>import("./startPage-CBY3_zjy.js"),[],import.meta.url).then(r=>r.mountStartPage());I();export{R as T,U as r,A as s};
