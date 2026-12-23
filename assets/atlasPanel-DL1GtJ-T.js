import{V as zs,u as ee,H as va,I as Ua,t as sa,d as Fs}from"./sprites-B7P4Ya6z.js";import{dg as Ot,dh as tn,di as Fe,dj as Sn,c8 as an,A as fe,dk as Mn,dl as In,dm as Tn,dn as Xa,dp as Re,dq as wa,dr as xn,cr as Va,cq as ja,a3 as Qa,$ as Se,bq as Ln,I as na,cG as Pn,ds as Ns,dt as Ws,du as Os,d6 as _n,db as En,dv as Cn,dw as $e,aq as Ka,dx as Kt,dy as qn,af as Ja,b7 as Rn,B as An,c3 as Bn,R as es,a1 as Jt,au as qe,dz as Zs,Z as ea,cw as ts,dA as Hs,dB as as,dC as zn,dD as Fn,L as Ds,E as Nn,bQ as Wn,dE as Ys}from"./shared-D6QZjVfH.js";import{m as r,q as g,H as sn,d as te,B as ka,x as Nt,C as $t,E as nn,J as oa,A as ss,K as ns,M as On,N as Zn,F as Hn}from"./modals-loXA8VVK.js";const Ta=""+new URL("lutik-world-map-PNxH1icp.webp",import.meta.url).href,on=""+new URL("region-heartland-valleys-D-P_gr93.webp",import.meta.url).href,Dn=1312,Yn=720,Sa=1640,Ma=900,Gn={heartland_valleys:on};if(typeof Image<"u")for(const t of[Ta,on]){const o=new Image;o.decoding="async",o.src=t,typeof o.decode=="function"&&o.decode().catch(()=>{})}function Un(t,o=null,c=null){const i=y=>{const b=Fe[y];return!!(b&&b.zoneIds.some(n=>t.has(n)))},e=[...Ot].sort((y,b)=>y.id===c?1:b.id===c?-1:0).map(y=>{const b=tn[y.id];if(!b||b.length<3)return"";const n=b.map(([a,R])=>`${a},${R}`).join(" "),O=c===y.id,w=i(y.id);return`<polygon class="${["wm-region-poly",O?"is-selected":"",w?"is-discovered":"is-undiscovered"].filter(Boolean).join(" ")}" data-region-poly="${y.id}" points="${n}" style="--region-accent:${y.accentColor};" role="button" tabindex="-1" aria-label="${y.name} Territory" />`}).join("");return`
    <img class="worldmap-parchment-img" src="${Ta}" alt="" draggable="false" decoding="sync" />
    <div class="worldmap-parchment-vignette" aria-hidden="true"></div>
    <svg class="worldmap-regions-svg" viewBox="0 0 ${Dn} ${Yn}" preserveAspectRatio="none">
      ${e}
    </svg>
  `}function Xn(t,o,c=null){const i=Gn[t.id];let s="";if(i)s=`<img class="worldmap-parchment-img" src="${i}" alt="" draggable="false" decoding="sync" />`;else if(t.cropBox){const{x0:e,y0:y,span:b}=t.cropBox,n=(1e4/b).toFixed(3),O=(-e*100/b).toFixed(3),w=(-y*100/b).toFixed(3);s=`<img class="worldmap-parchment-img is-region-crop" src="${Ta}" alt="" draggable="false" decoding="sync" style="width:${n}%; height:${n}%; left:${O}%; top:${w}%;" />`}else s=`<img class="worldmap-parchment-img" src="${Ta}" alt="" draggable="false" decoding="sync" />`;return`
    ${s}
    <div class="worldmap-parchment-vignette" aria-hidden="true"></div>
  `}function Gs(t,o){return t==="town"||o==="valenhold"||o==="heartland_valleys"?`<svg viewBox="0 0 16 16" class="wm-stud-svg" aria-hidden="true">
      <path d="M8 1.4L9.7 6.3L14.6 8L9.7 9.7L8 14.6L6.3 9.7L1.4 8L6.3 6.3Z" fill="currentColor" />
    </svg>`:t==="region"?`<svg viewBox="0 0 16 16" class="wm-stud-svg" aria-hidden="true">
      <path d="M8 1.8L13.8 8L8 14.2L2.2 8Z" fill="none" stroke="currentColor" stroke-width="1.8" />
      <circle cx="8" cy="8" r="2.5" fill="currentColor" />
    </svg>`:t==="skilling"?`<svg viewBox="0 0 16 16" class="wm-stud-svg" aria-hidden="true">
      <path d="M8 2.4L13.6 8L8 13.6L2.4 8Z" fill="none" stroke="currentColor" stroke-width="2" />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
    </svg>`:`<svg viewBox="0 0 16 16" class="wm-stud-svg" aria-hidden="true">
    <circle cx="8" cy="8" r="3.4" fill="currentColor" />
  </svg>`}function ls(t,o){const s=Sa-112,e=Ma-84,y=Math.max(5,Math.min(s/Math.max(1,t),e/Math.max(1,o))),b=y*t,n=y*o,O=(Sa-b)/2,w=(Ma-n)/2;return{canvasW:Sa,canvasH:Ma,mapW:t,mapH:o,tilePx:y,offsetX:O,offsetY:w,gridPxW:b,gridPxH:n}}function vt(t,o,c){const i=t.offsetX+(o+.5)*t.tilePx,s=t.offsetY+(c+.5)*t.tilePx;return{leftPct:Math.max(1.8,Math.min(98.2,i/t.canvasW*100)),topPct:Math.max(2.5,Math.min(97.5,s/t.canvasH*100))}}const Us=new Map;function Ye(t,o){let c=t*374761393+o*668265263^1540483477;return c=(c^c>>>13)*1274126177,((c^c>>>16)>>>0)/4294967295}function Vn(t){const o=t.toLowerCase();return o.includes("frost")||o.includes("glacier")||o.includes("snow")?{kind:"alpine",paperInner:"#ece8dc",paperMid:"#ddd8c8",paperOuter:"#bfb8a4",cliffTop:"#9aa7b4",cliffFace:"#687686",cliffStroke:"rgba(42, 54, 68, 0.84)",cliffCap:"#eef3f7",waterDeep:"#6a96ae",waterMid:"#7da8be",waterShoal:"#acd0dc",waterShoreStroke:"rgba(42, 72, 92, 0.78)",treeBaseA:"#4d7360",treeBaseB:"#3e6150",treeHi:"#dfe9ec",treeStroke:"rgba(30, 48, 42, 0.76)",treeStyle:"pine"}:o.includes("desert")||o.includes("mirage")||o.includes("dune")||o.includes("sunscorch")?{kind:"desert",paperInner:"#f1dfc0",paperMid:"#e3caa0",paperOuter:"#c6a471",cliffTop:"#ba7e4d",cliffFace:"#8c532e",cliffStroke:"rgba(72, 36, 16, 0.84)",cliffCap:"#d9a471",waterDeep:"#6199a4",waterMid:"#78aeb8",waterShoal:"#b3d4cf",waterShoreStroke:"rgba(48, 82, 88, 0.74)",treeBaseA:"#6c8d45",treeBaseB:"#597a37",treeHi:"#9db863",treeStroke:"rgba(44, 58, 22, 0.74)",treeStyle:"palm"}:o.includes("obsidian")||o.includes("caldera")||o.includes("ashen")||o.includes("ruins")?{kind:"volcanic",paperInner:"#e4d3b8",paperMid:"#d3be9c",paperOuter:"#b49a74",cliffTop:"#6b5e58",cliffFace:"#433834",cliffStroke:"rgba(34, 24, 20, 0.88)",cliffCap:"#8a7a70",waterDeep:"#687b86",waterMid:"#7a8e99",waterShoal:"#a3b3b8",waterShoreStroke:"rgba(46, 56, 62, 0.76)",treeBaseA:"#6b604a",treeBaseB:"#574d3b",treeHi:"#8a7b5e",treeStroke:"rgba(42, 32, 22, 0.8)",treeStyle:"scorched"}:o.includes("crypt")||o.includes("depths")||o.includes("catacomb")||o.includes("tomb")||o.includes("void")?{kind:"crypt",paperInner:"#e1d4bb",paperMid:"#cfbe9f",paperOuter:"#ae9a78",cliffTop:"#7e766b",cliffFace:"#524b43",cliffStroke:"rgba(38, 32, 26, 0.86)",cliffCap:"#9a9183",waterDeep:"#628394",waterMid:"#7698a8",waterShoal:"#a2bec8",waterShoreStroke:"rgba(40, 62, 74, 0.78)",treeBaseA:"#607354",treeBaseB:"#4f6145",treeHi:"#7e936d",treeStroke:"rgba(34, 46, 28, 0.78)",treeStyle:"deciduous"}:o.includes("starlight")||o.includes("lunar")?{kind:"starlight",paperInner:"#e8dfc9",paperMid:"#d8ccb0",paperOuter:"#b8a888",cliffTop:"#7f899c",cliffFace:"#535d70",cliffStroke:"rgba(34, 42, 58, 0.84)",cliffCap:"#adb8cc",waterDeep:"#5d7ea6",waterMid:"#7294ba",waterShoal:"#a5c0d8",waterShoreStroke:"rgba(38, 58, 86, 0.78)",treeBaseA:"#547c74",treeBaseB:"#446b64",treeHi:"#88b3a8",treeStroke:"rgba(26, 52, 48, 0.76)",treeStyle:"deciduous"}:{kind:"heartland",paperInner:"#efe1c1",paperMid:"#e0cca2",paperOuter:"#c3a877",cliffTop:"#8e846f",cliffFace:"#635947",cliffStroke:"rgba(48, 36, 22, 0.84)",cliffCap:"#a7b57a",waterDeep:"#6c98ab",waterMid:"#82abb9",waterShoal:"#b2cfd5",waterShoreStroke:"rgba(48, 76, 88, 0.78)",treeBaseA:"#6c8b4e",treeBaseB:"#5c7a42",treeHi:"#96b16f",treeStroke:"rgba(38, 52, 24, 0.76)",treeStyle:"deciduous"}}function jn(t,o,c,i){t.save(),t.translate(o,c),t.strokeStyle="rgba(72, 46, 22, 0.62)",t.fillStyle="rgba(72, 46, 22, 0.56)",t.lineWidth=1.4,t.beginPath(),t.arc(0,0,i*.82,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(0,0,i*.64,0,Math.PI*2),t.stroke();for(let s=0;s<4;s++)t.save(),t.rotate(s*Math.PI/2+Math.PI/4),t.beginPath(),t.moveTo(0,-i*.72),t.lineTo(i*.13,0),t.lineTo(0,i*.12),t.lineTo(-i*.13,0),t.closePath(),t.fillStyle="rgba(110, 74, 34, 0.42)",t.fill(),t.restore();for(let s=0;s<4;s++)t.save(),t.rotate(s*Math.PI/2),t.beginPath(),t.moveTo(0,-i),t.lineTo(i*.21,0),t.lineTo(0,i*.16),t.closePath(),t.fillStyle=s===0?"rgba(138, 44, 22, 0.86)":"rgba(66, 38, 16, 0.76)",t.fill(),t.beginPath(),t.moveTo(0,-i),t.lineTo(-i*.21,0),t.lineTo(0,i*.16),t.closePath(),t.fillStyle="rgba(235, 218, 182, 0.86)",t.fill(),t.stroke(),t.restore();t.fillStyle="rgba(62, 36, 14, 0.85)",t.font="bold 12px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText("N",0,-i-9),t.font="bold 9px Georgia, serif",t.fillStyle="rgba(62, 36, 14, 0.62)",t.fillText("S",0,i+8),t.fillText("E",i+8,0),t.fillText("W",-i-9,0),t.restore()}function Qn(t,o,c,i,s){const e=c+o.x*s,y=i+o.y*s,b=o.w*s,n=o.h*s,O=s*.16,w=e-O*.6,N=y-O,a=b+O*1.2,R=n+O*1.15;t.save(),t.fillStyle="rgba(42, 24, 10, 0.28)",t.beginPath(),t.roundRect(w+s*.18,N+s*.22,a,R,4),t.fill(),t.fillStyle="#a89274",t.strokeStyle="#362110",t.lineWidth=1.6,t.beginPath(),t.roundRect(e,y,b,n,3),t.fill(),t.stroke();let q="#a65432",I="#7c381f",_="#3f2210",f="#e3c083";switch(o.kind){case"cottage_bank":q="#d8c59e",I="#b0996e",_="#5b4118",f="#f5d26b";break;case"cottage_forge":q="#69625d",I="#48423f",_="#29221e",f="#d97706";break;case"cottage_thatch":q="#cfa356",I="#a67b34",_="#4a3112",f="#f2d699";break;case"cottage_sanctuary":q="#4c826a",I="#325c4a",_="#1e3a2e",f="#e8d49c";break;case"tower_wizard":q="#3c5ea8",I="#253c73",_="#19264a",f="#93c5fd";break;case"cottage_pet_sanctuary":q="#688c52",I="#496938",_="#2c4020",f="#dfd29c";break;case"cottage_shop":q="#b85a3a",I="#8b3e24",_="#471e11",f="#f5d59c";break;case"cottage_salon":q="#8f4f7d",I="#69345c",_="#3b1933",f="#f5c2d9";break;case"cottage_library":q="#7b3c42",I="#56242a",_="#331216",f="#e6c278";break;case"fortress_knight":q="#8f897e",I="#69635a",_="#332e29",f="#dc2626";break;case"tower_archery":q="#87603c",I="#5f4124",_="#362210",f="#b91c1c";break}if(o.kind==="tower_wizard"){const S=e+b*.5,v=y+n*.44,E=Math.min(b,n)*.58;t.fillStyle=I,t.beginPath(),t.arc(S,v,E,0,Math.PI*2),t.fill(),t.fillStyle=q,t.beginPath(),t.arc(S-E*.14,v-E*.14,E*.82,0,Math.PI*2),t.fill(),t.strokeStyle=_,t.lineWidth=1.8,t.beginPath(),t.arc(S,v,E,0,Math.PI*2),t.stroke(),t.strokeStyle=f,t.lineWidth=1.3,t.beginPath(),t.arc(S,v,E*.45,0,Math.PI*2),t.stroke(),t.fillStyle="#fef08a",t.beginPath(),t.arc(S,v,Math.max(2.6,s*.14),0,Math.PI*2),t.fill()}else if(o.kind==="fortress_knight"){t.fillStyle=q,t.strokeStyle=_,t.lineWidth=1.8,t.beginPath(),t.roundRect(w,N,a,R,2),t.fill(),t.stroke(),t.fillStyle=I,t.fillRect(w+s*.34,N+s*.32,a-s*.68,R-s*.64),t.strokeStyle="rgba(40, 34, 28, 0.5)",t.lineWidth=1,t.strokeRect(w+s*.34,N+s*.32,a-s*.68,R-s*.64);const S=s*.48;for(const[K,Z]of[[w-2,N-2],[w+a-S+2,N-2],[w-2,N+R-S+2],[w+a-S+2,N+R-S+2]])t.fillStyle="#aba498",t.fillRect(K,Z,S,S),t.strokeStyle=_,t.lineWidth=1.4,t.strokeRect(K,Z,S,S);const v=w+a*.5,E=N+R*.5;t.fillStyle=f,t.beginPath(),t.moveTo(v-4,E-5),t.lineTo(v+6,E-1),t.lineTo(v-4,E+3),t.closePath(),t.fill(),t.strokeStyle="#fde68a",t.lineWidth=1,t.stroke()}else{const S=N+R*.48;t.fillStyle=q,t.fillRect(w,N,a,S-N),t.fillStyle=I,t.fillRect(w,S,a,N+R-S),t.strokeStyle="rgba(30, 18, 8, 0.2)",t.lineWidth=.9;const v=Math.max(5,s*.34);for(let E=w+v;E<w+a-2;E+=v)t.beginPath(),t.moveTo(E,N+1),t.lineTo(E,N+R-1),t.stroke();if(t.strokeStyle=_,t.lineWidth=1.7,t.strokeRect(w,N,a,R),t.strokeStyle=f,t.lineWidth=2.1,t.beginPath(),t.moveTo(w+s*.22,S),t.lineTo(w+a-s*.22,S),t.stroke(),o.kind==="cottage_bank"){const E=w+a*.5;t.fillStyle="#e5b84b",t.strokeStyle="#5c3c0e",t.lineWidth=1.5,t.beginPath(),t.arc(E,S,s*.42,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="#fef3c7",t.beginPath(),t.arc(E-s*.1,S-s*.1,s*.14,0,Math.PI*2),t.fill()}else if(o.kind==="cottage_forge"){const E=w+s*.35,K=N+s*.25,Z=s*.42;t.fillStyle="#4a3a30",t.strokeStyle="#1f1611",t.lineWidth=1.2,t.fillRect(E,K,Z,Z),t.strokeRect(E,K,Z,Z),t.fillStyle="#f97316",t.fillRect(E+2,K+2,Z-4,Z-4)}else if(o.kind==="cottage_shop"){const E=Math.max(4,s*.24),K=6,Z=(a-4)/K;for(let P=0;P<K;P++)t.fillStyle=P%2===0?"#dc2626":"#fef3c7",t.fillRect(w+2+P*Z,N+R-E,Z,E);t.strokeStyle="#471e11",t.lineWidth=1,t.strokeRect(w+2,N+R-E,a-4,E)}else if(o.kind==="cottage_library"){const E=w+a*.5;t.fillStyle="#f5d07a",t.strokeStyle="#451a1d",t.lineWidth=1.3,t.fillRect(E-s*.28,S-s*.24,s*.56,s*.48),t.strokeRect(E-s*.28,S-s*.24,s*.56,s*.48)}else if(o.kind==="tower_archery"){const E=w+a*.5;t.fillStyle="#dc2626",t.beginPath(),t.moveTo(E,S-6),t.lineTo(E+10,S-2),t.lineTo(E,S+2),t.closePath(),t.fill(),t.strokeStyle="#362210",t.lineWidth=1.2,t.beginPath(),t.moveTo(E,S-7),t.lineTo(E,S+5),t.stroke()}else if(o.kind==="cottage_sanctuary"){const E=w+a*.5;t.fillStyle="#fde68a",t.fillRect(E-1.5,S-5,3,10),t.fillRect(E-5,S-1.5,10,3)}}const k=Math.max(6,s*.55),h=Math.max(3,s*.2);t.fillStyle="#fbbf24",t.strokeStyle="#451a03",t.lineWidth=1.1,t.fillRect(e+b*.5-k*.5,y+n-h*.45,k,h),t.strokeRect(e+b*.5-k*.5,y+n-h*.45,k,h),t.restore()}function ln(t,o){const c=`${t.id}:${t.width}x${t.height}:${o.canvasW}x${o.canvasH}:v2`,i=Us.get(c);if(i)return i;const s=document.createElement("canvas");s.width=o.canvasW,s.height=o.canvasH;const e=s.getContext("2d");if(!e)return s;const y=o.canvasW,b=o.canvasH,n=Vn(t.id),O=e.createRadialGradient(y*.5,b*.48,90,y*.5,b*.5,y*.65);O.addColorStop(0,n.paperInner),O.addColorStop(.68,n.paperMid),O.addColorStop(1,n.paperOuter),e.fillStyle=O,e.fillRect(0,0,y,b),e.save();for(let m=0;m<56;m++){const d=Ye(m,11)*y,p=Ye(m,29)*b,L=46+Ye(m,47)*105,W=e.createRadialGradient(d,p,4,d,p,L);W.addColorStop(0,m%2===0?"rgba(130, 92, 42, 0.055)":"rgba(255, 248, 230, 0.065)"),W.addColorStop(1,"rgba(130, 92, 42, 0)"),e.fillStyle=W,e.fillRect(d-L,p-L,L*2,L*2)}e.restore(),e.save(),e.strokeStyle="rgba(102, 72, 36, 0.09)",e.lineWidth=1;for(let m=140;m<y;m+=180)e.beginPath(),e.moveTo(m,18),e.lineTo(m,b-18),e.stroke();for(let m=130;m<b;m+=150)e.beginPath(),e.moveTo(18,m),e.lineTo(y-18,m),e.stroke();e.restore(),e.strokeStyle="rgba(72, 44, 18, 0.72)",e.lineWidth=2.6,e.strokeRect(14,14,y-28,b-28),e.strokeStyle="rgba(92, 58, 25, 0.45)",e.lineWidth=1.1,e.strokeRect(21,21,y-42,b-42);const{offsetX:w,offsetY:N,tilePx:a,gridPxW:R,gridPxH:q}=o;e.save(),e.shadowColor="rgba(54, 32, 12, 0.28)",e.shadowBlur=14,e.fillStyle="#c8b48a",e.fillRect(w-4,N-4,R+8,q+8),e.restore();const I=t.tiles,_=t.height,f=t.width,k=t.id==="valenhold",h=(m,d)=>{if(!k)return!1;for(const p of zs)if(m>=p.x&&m<p.x+p.w&&d>=p.y&&d<p.y+p.h)return!0;return!1},S=(m,d)=>d<0||d>=_||m<0||m>=f?"":I[d]?.[m]??"",v=(m,d,p)=>{const L=Ye(d,p);switch(m){case"grass":return L>.68?"#c3cf9a":L>.34?"#ccd7a6":"#bac690";case"path":return L>.5?"#e4cf9f":"#dac390";case"stone":return L>.5?"#ccc2ad":"#c0b59e";case"water":return S(d-1,p)!=="water"||S(d+1,p)!=="water"||S(d,p-1)!=="water"||S(d,p+1)!=="water"?n.waterShoal:L>.5?n.waterMid:n.waterDeep;case"bridge":return"#9b6738";case"wall":return"#856b52";case"cliff":return n.cliffTop;case"tree":return n.kind==="alpine"?"#e0e3dc":n.kind==="desert"?"#e2ca94":n.kind==="volcanic"?"#8f8273":"#b8c48f";case"fountain":return"#c8beaa";case"sand":return L>.5?"#e8d19b":"#dec58b";case"snow":return L>.5?"#edf0eb":"#e2e6df";case"ice":return L>.5?"#b9daea":"#abd0e3";case"floor_crypt":return L>.5?"#9e9587":"#938a7c";case"floor_sanctum":return L>.5?"#7e6f78":"#73646d";case"lava_crack":return"#633528";default:return"#d2c7a8"}};for(let m=0;m<_;m++){const d=I[m];if(d)for(let p=0;p<f;p++){const L=d[p],W=w+p*a,B=N+m*a;e.fillStyle=v(L,p,m),e.fillRect(W,B,a+.65,a+.65)}}for(let m=0;m<_;m++){const d=I[m];if(d)for(let p=0;p<f;p++){const L=d[p],W=w+p*a,B=N+m*a,Q=W+a*.5,Y=B+a*.5,ne=Ye(p,m);if(L==="grass")if(ne>.72){e.strokeStyle="rgba(84, 106, 52, 0.34)",e.lineWidth=Math.max(.8,a*.055);const C=W+a*(.25+Ye(p+5,m)*.5),V=B+a*(.45+Ye(p,m+9)*.35);e.beginPath(),e.moveTo(C-a*.1,V),e.lineTo(C-a*.14,V-a*.18),e.moveTo(C,V+1),e.lineTo(C+a*.02,V-a*.22),e.moveTo(C+a*.1,V),e.lineTo(C+a*.16,V-a*.16),e.stroke()}else ne<.07&&(e.fillStyle=Ye(p*3,m)>.5?"rgba(234, 179, 8, 0.55)":"rgba(239, 108, 128, 0.45)",e.beginPath(),e.arc(Q+(ne-.03)*a*3,Y,Math.max(1.2,a*.08),0,Math.PI*2),e.fill());else if(L==="stone"||L==="floor_crypt"||L==="floor_sanctum"){if(e.strokeStyle=L==="stone"?"rgba(112, 96, 72, 0.24)":"rgba(42, 34, 30, 0.32)",e.lineWidth=.85,e.strokeRect(W+.5,B+.5,a-1,a-1),a>=14){const C=B+a*.5,V=W+a*((p+m)%2===0?.48:.65);e.beginPath(),e.moveTo(W+1,C),e.lineTo(W+a-1,C),e.moveTo(V,B+1),e.lineTo(V,C),e.stroke()}}else if(L==="sand")ne>.72&&(e.strokeStyle="rgba(166, 124, 66, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(W+a*.12,Y+a*.1),e.quadraticCurveTo(Q,Y-a*.14,W+a*.88,Y+a*.06),e.stroke());else if(L==="snow"||L==="ice")L==="ice"&&ne>.55?(e.strokeStyle="rgba(240, 250, 255, 0.65)",e.lineWidth=1,e.beginPath(),e.moveTo(W+a*.2,B+a*.75),e.lineTo(W+a*.72,B+a*.22),e.stroke()):L==="snow"&&ne>.76&&(e.strokeStyle="rgba(148, 168, 184, 0.34)",e.lineWidth=1,e.beginPath(),e.moveTo(W+a*.16,Y),e.quadraticCurveTo(Q,Y+a*.14,W+a*.84,Y-a*.04),e.stroke());else if(L==="water"){e.strokeStyle=n.waterShoreStroke,e.lineWidth=Math.max(1.2,a*.1);const C=(V,J)=>{const oe=S(V,J);return oe!==""&&oe!=="water"&&oe!=="bridge"};C(p,m-1)&&(e.beginPath(),e.moveTo(W,B+.6),e.lineTo(W+a,B+.6),e.stroke()),C(p,m+1)&&(e.beginPath(),e.moveTo(W,B+a-.6),e.lineTo(W+a,B+a-.6),e.stroke()),C(p-1,m)&&(e.beginPath(),e.moveTo(W+.6,B),e.lineTo(W+.6,B+a),e.stroke()),C(p+1,m)&&(e.beginPath(),e.moveTo(W+a-.6,B),e.lineTo(W+a-.6,B+a),e.stroke()),ne>.7&&(e.strokeStyle="rgba(238, 248, 252, 0.45)",e.lineWidth=1,e.beginPath(),e.moveTo(W+a*.18,Y),e.quadraticCurveTo(Q,Y-a*.12,W+a*.82,Y),e.stroke())}else if(L==="path"){e.strokeStyle="rgba(112, 80, 42, 0.44)",e.lineWidth=Math.max(1,a*.065);const C=(V,J)=>{const oe=S(V,J);return oe==="grass"||oe==="sand"||oe==="snow"||oe==="tree"};C(p,m-1)&&(e.beginPath(),e.moveTo(W,B+.6),e.lineTo(W+a,B+.6),e.stroke()),C(p,m+1)&&(e.beginPath(),e.moveTo(W,B+a-.6),e.lineTo(W+a,B+a-.6),e.stroke()),C(p-1,m)&&(e.beginPath(),e.moveTo(W+.6,B),e.lineTo(W+.6,B+a),e.stroke()),C(p+1,m)&&(e.beginPath(),e.moveTo(W+a-.6,B),e.lineTo(W+a-.6,B+a),e.stroke()),ne>.74&&(e.fillStyle="rgba(128, 92, 48, 0.3)",e.fillRect(W+a*.3,B+a*.45,Math.max(1.5,a*.08),Math.max(1.5,a*.08)))}else if(L==="bridge"){const C=S(p-1,m)==="bridge"||S(p+1,m)==="bridge";e.strokeStyle="rgba(66, 38, 16, 0.62)",e.lineWidth=1;const V=Math.max(3,Math.round(a/5.5));for(let J=1;J<V;J++){const oe=J/V;e.beginPath(),C?(e.moveTo(W+a*oe,B+1),e.lineTo(W+a*oe,B+a-1)):(e.moveTo(W+1,B+a*oe),e.lineTo(W+a-1,B+a*oe)),e.stroke()}e.strokeStyle="rgba(48, 26, 10, 0.85)",e.lineWidth=1.6,S(p,m-1)==="water"&&(e.beginPath(),e.moveTo(W,B+.8),e.lineTo(W+a,B+.8),e.stroke()),S(p,m+1)==="water"&&(e.beginPath(),e.moveTo(W,B+a-.8),e.lineTo(W+a,B+a-.8),e.stroke()),S(p-1,m)==="water"&&(e.beginPath(),e.moveTo(W+.8,B),e.lineTo(W+.8,B+a),e.stroke()),S(p+1,m)==="water"&&(e.beginPath(),e.moveTo(W+a-.8,B),e.lineTo(W+a-.8,B+a),e.stroke())}else if(L==="cliff"){const C=S(p,m+1)!==""&&S(p,m+1)!=="cliff",V=C?a*.44:a*.28;e.fillStyle=n.cliffFace,e.fillRect(W,B+a-V,a+.5,V+.5),e.fillStyle=n.cliffCap,e.fillRect(W+1,B+1,a-2,Math.max(2.2,a*.24)),e.strokeStyle=n.cliffStroke,e.lineWidth=1;const J=Math.max(2,Math.round(a/8));for(let oe=0;oe<J;oe++){const st=W+a*((oe+.5)/J);e.beginPath(),e.moveTo(st,B+a-V),e.lineTo(st+(ne-.5)*2.5,B+a-1),e.stroke()}C&&(e.fillStyle="rgba(42, 28, 14, 0.22)",e.fillRect(W,B+a,a,Math.max(2.5,a*.22))),S(p+1,m)!==""&&S(p+1,m)!=="cliff"&&(e.fillStyle="rgba(42, 28, 14, 0.16)",e.fillRect(W+a,B,Math.max(2,a*.16),a))}else if(L==="wall"&&!h(p,m))e.fillStyle="#735a42",e.fillRect(W+1,B+1,a-2,a-2),e.fillStyle="rgba(232, 214, 182, 0.22)",e.fillRect(W+1,B+1,a-2,Math.max(2,a*.22)),e.strokeStyle="rgba(46, 28, 13, 0.85)",e.lineWidth=1.25,e.strokeRect(W+.5,B+.5,a-1,a-1),S(p,m+1)!=="wall"&&(e.fillStyle="rgba(38, 22, 10, 0.22)",e.fillRect(W+1,B+a,a-1,Math.max(2.5,a*.2)));else if(L==="fountain")e.fillStyle="rgba(42, 26, 12, 0.22)",e.beginPath(),e.arc(Q+1.5,Y+1.8,a*.5,0,Math.PI*2),e.fill(),e.fillStyle="#ebe0c6",e.strokeStyle="#4a331d",e.lineWidth=1.4,e.beginPath(),e.arc(Q,Y,a*.48,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#4ea5c7",e.beginPath(),e.arc(Q,Y,a*.35,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(236, 250, 255, 0.72)",e.lineWidth=1,e.beginPath(),e.arc(Q,Y,a*.2,0,Math.PI*2),e.stroke(),e.fillStyle="#f0f9ff",e.beginPath(),e.arc(Q,Y,Math.max(1.8,a*.1),0,Math.PI*2),e.fill();else if(L==="lava_crack")e.strokeStyle="#ea580c",e.lineWidth=Math.max(2.2,a*.22),e.beginPath(),e.moveTo(W+a*.16,B+a*.22),e.lineTo(Q,Y),e.lineTo(W+a*.84,B+a*.78),e.stroke(),e.strokeStyle="#fde047",e.lineWidth=Math.max(1,a*.09),e.stroke();else if(L==="tree"){const C=(Ye(p+3,m)-.5)*a*.18,V=(Ye(p,m+7)-.5)*a*.18,J=a*(.45+ne*.12);e.fillStyle="rgba(46, 32, 16, 0.22)",e.beginPath(),e.arc(Q+C+1.8,Y+V+2.2,J,0,Math.PI*2),e.fill(),n.treeStyle==="pine"?(e.fillStyle=ne>.5?n.treeBaseA:n.treeBaseB,e.strokeStyle=n.treeStroke,e.lineWidth=1.1,e.beginPath(),e.moveTo(Q+C,Y+V-J*1.15),e.lineTo(Q+C+J*.95,Y+V+J*.82),e.lineTo(Q+C-J*.95,Y+V+J*.82),e.closePath(),e.fill(),e.stroke(),e.fillStyle=n.treeHi,e.beginPath(),e.moveTo(Q+C,Y+V-J*1.1),e.lineTo(Q+C+J*.42,Y+V-J*.18),e.lineTo(Q+C-J*.42,Y+V-J*.18),e.closePath(),e.fill()):(e.fillStyle=ne>.5?n.treeBaseA:n.treeBaseB,e.beginPath(),e.arc(Q+C,Y+V,J,0,Math.PI*2),e.fill(),e.fillStyle=n.treeHi,e.beginPath(),e.arc(Q+C-J*.24,Y+V-J*.24,J*.54,0,Math.PI*2),e.fill(),e.strokeStyle=n.treeStroke,e.lineWidth=Math.max(.95,a*.07),e.beginPath(),e.arc(Q+C,Y+V,J,0,Math.PI*2),e.stroke())}}}if(k)for(const m of zs)Qn(e,m,w,N,a);const E=Sn(t.id);if(E&&E.length>0){e.save();for(const m of E){const d=w+(m.x+.5)*a,p=N+(m.y+.5)*a;switch(m.kind){case"fence_h":e.strokeStyle="#6b4222",e.lineWidth=Math.max(1.8,a*.12),e.beginPath(),e.moveTo(w+m.x*a,p+a*.2),e.lineTo(w+(m.x+1)*a,p+a*.2),e.stroke();break;case"rock":e.fillStyle="#8b8378",e.strokeStyle="#474038",e.lineWidth=1,e.beginPath(),e.ellipse(d,p,a*.3,a*.22,.2,0,Math.PI*2),e.fill(),e.stroke();break;case"stump":e.fillStyle="#8c6239",e.strokeStyle="#472c14",e.lineWidth=1,e.beginPath(),e.arc(d,p,a*.2,0,Math.PI*2),e.fill(),e.stroke();break;case"brazier":e.fillStyle="#3b281a",e.beginPath(),e.arc(d,p,Math.max(2.4,a*.15),0,Math.PI*2),e.fill(),e.fillStyle="#fb923c",e.beginPath(),e.arc(d,p,Math.max(1.4,a*.085),0,Math.PI*2),e.fill();break;case"arcane_crystal":e.fillStyle="#38bdf8",e.strokeStyle="#1e3a8a",e.lineWidth=1,e.beginPath(),e.moveTo(d,p-a*.24),e.lineTo(d+a*.16,p),e.lineTo(d,p+a*.24),e.lineTo(d-a*.16,p),e.closePath(),e.fill(),e.stroke();break;case"archery_target":e.fillStyle="#fef3c7",e.strokeStyle="#b91c1c",e.lineWidth=1.4,e.beginPath(),e.arc(d,p,Math.max(3,a*.19),0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#dc2626",e.beginPath(),e.arc(d,p,Math.max(1.3,a*.08),0,Math.PI*2),e.fill();break;case"supply_crates":e.fillStyle="#a4713b",e.strokeStyle="#4a2b10",e.lineWidth=1,e.fillRect(d-a*.2,p-a*.16,a*.4,a*.32),e.strokeRect(d-a*.2,p-a*.16,a*.4,a*.32);break;case"mine_rail_h":e.strokeStyle="#524944",e.lineWidth=1.2,e.beginPath(),e.moveTo(w+m.x*a,p-2),e.lineTo(w+(m.x+1)*a,p-2),e.moveTo(w+m.x*a,p+2),e.lineTo(w+(m.x+1)*a,p+2),e.stroke();break;case"ore_minecart":e.fillStyle="#57534e",e.strokeStyle="#1c1917",e.lineWidth=1.2,e.fillRect(d-a*.26,p-a*.18,a*.52,a*.36),e.strokeRect(d-a*.26,p-a*.18,a*.52,a*.36),e.fillStyle="#d97706",e.fillRect(d-a*.16,p-a*.1,a*.32,a*.16);break;case"flowers_gold":case"flowers_red":case"flowers_blue":e.fillStyle=m.kind==="flowers_gold"?"rgba(234, 179, 8, 0.72)":m.kind==="flowers_red"?"rgba(225, 29, 72, 0.65)":"rgba(59, 130, 246, 0.65)",e.beginPath(),e.arc(d-2,p,1.8,0,Math.PI*2),e.arc(d+2.5,p-1.5,1.6,0,Math.PI*2),e.arc(d+.5,p+2.2,1.5,0,Math.PI*2),e.fill();break}}e.restore()}for(const m of t.obelisks??[]){const d=w+(m.x+.5)*a,p=N+(m.y+.5)*a;e.save(),e.fillStyle="rgba(56, 189, 248, 0.18)",e.beginPath(),e.arc(d,p,Math.max(8,a*.62),0,Math.PI*2),e.fill(),e.fillStyle="#38bdf8",e.strokeStyle="#1e3a8a",e.lineWidth=1.5,e.beginPath(),e.moveTo(d,p-a*.42),e.lineTo(d+a*.26,p),e.lineTo(d,p+a*.42),e.lineTo(d-a*.26,p),e.closePath(),e.fill(),e.stroke(),e.restore()}for(const m of t.shrines??[]){const d=w+(m.x+.5)*a,p=N+(m.y+.5)*a;e.save(),e.fillStyle="rgba(250, 204, 21, 0.2)",e.beginPath(),e.arc(d,p,Math.max(8,a*.62),0,Math.PI*2),e.fill(),e.fillStyle="#facc15",e.strokeStyle="#78350f",e.lineWidth=1.5,e.beginPath(),e.arc(d,p,Math.max(4.5,a*.32),0,Math.PI*2),e.fill(),e.stroke(),e.restore()}e.strokeStyle="rgba(64, 39, 17, 0.85)",e.lineWidth=2.4,e.strokeRect(w,N,R,q),jn(e,56,b-56,24);const K=10,Z=Math.min(180,Math.max(64,a*K)),P=y-40-Z,A=b-34;return e.save(),e.fillStyle="rgba(62, 36, 14, 0.72)",e.strokeStyle="rgba(62, 36, 14, 0.8)",e.lineWidth=1.2,e.fillRect(P,A,Z*.5,4),e.fillStyle="rgba(244, 232, 200, 0.85)",e.fillRect(P+Z*.5,A,Z*.5,4),e.strokeRect(P,A,Z,4),e.fillStyle="rgba(62, 36, 14, 0.78)",e.font="bold 11px Georgia, serif",e.textAlign="center",e.textBaseline="bottom",e.fillText(`${K} Paces`,P+Z*.5,A-3),e.restore(),Us.set(c,s),s}function Kn(t){if(typeof document>"u")return;const o=ls(t.width,t.height);ln(t,o)}function Jn(t){const o=[];for(const i of t){let s=!1;for(const e of o){if(e.templateId!==i.templateId)continue;const y=e.xs.reduce((n,O)=>n+O,0)/e.xs.length,b=e.ys.reduce((n,O)=>n+O,0)/e.ys.length;if(Math.hypot(i.x-y,i.y-b)<=14){e.xs.push(i.x),e.ys.push(i.y),s=!0;break}}s||o.push({templateId:i.templateId,xs:[i.x],ys:[i.y]})}return o.map(i=>{const s=i.xs.reduce((n,O)=>n+O,0)/i.xs.length,e=i.ys.reduce((n,O)=>n+O,0)/i.ys.length;let y=2.4;for(let n=0;n<i.xs.length;n++)y=Math.max(y,Math.hypot(i.xs[n]-s,i.ys[n]-e)+1.8);const b=an[i.templateId];return{templateId:i.templateId,name:b?.name??i.templateId.replace(/_/g," "),level:b?.level??1,cx:s,cy:e,radiusTiles:Math.min(7.5,y),count:i.xs.length}})}function eo(t,o,c,i,s){const e=Math.max(5.5,Math.min(9.5,s*.42));let y="#4d7c0f";const b="#fef3c7";switch(o.kind){case"fishing_spot":y="#0284c7";break;case"campfire":y="#ea580c";break;case"anvil":y="#57534e";break;case"ore_vein":y="#b45309";break;case"herb_patch":y="#15803d";break;case"rune_altar":case"rune_essence_rock":y="#6d28d9";break;case"cauldron":y="#0f766e";break;case"tree":y="#3f6212";break}t.save(),t.fillStyle="rgba(28, 16, 6, 0.34)",t.beginPath(),t.arc(c+1,i+1.5,e,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(c,i,e,0,Math.PI*2),t.fillStyle=y,t.fill(),t.lineWidth=1.6,t.strokeStyle=b,t.stroke(),t.fillStyle="#fef9c3",t.strokeStyle="#fef9c3",t.lineWidth=1.25;const n=e*.56;o.kind==="fishing_spot"?(t.beginPath(),t.ellipse(c-n*.12,i,n*.72,n*.44,0,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(c+n*.45,i),t.lineTo(c+n*.98,i-n*.48),t.lineTo(c+n*.98,i+n*.48),t.closePath(),t.fill()):o.kind==="ore_vein"?(t.beginPath(),t.moveTo(c,i-n*.92),t.lineTo(c+n*.78,i-n*.12),t.lineTo(c+n*.45,i+n*.82),t.lineTo(c-n*.45,i+n*.82),t.lineTo(c-n*.78,i-n*.12),t.closePath(),t.fill()):o.kind==="campfire"?(t.beginPath(),t.moveTo(c,i-n*.96),t.quadraticCurveTo(c+n*.82,i+n*.05,c,i+n*.88),t.quadraticCurveTo(c-n*.82,i+n*.05,c,i-n*.96),t.fill()):o.kind==="anvil"?(t.fillRect(c-n*.85,i-n*.45,n*1.7,n*.42),t.fillRect(c-n*.35,i-n*.05,n*.7,n*.55),t.fillRect(c-n*.65,i+n*.44,n*1.3,n*.32)):o.kind==="herb_patch"?(t.beginPath(),t.arc(c,i-n*.36,n*.38,0,Math.PI*2),t.arc(c-n*.42,i+n*.24,n*.36,0,Math.PI*2),t.arc(c+n*.42,i+n*.24,n*.36,0,Math.PI*2),t.fill()):o.kind==="rune_altar"||o.kind==="rune_essence_rock"?(t.beginPath(),t.moveTo(c,i-n*.95),t.lineTo(c+n*.75,i),t.lineTo(c,i+n*.95),t.lineTo(c-n*.75,i),t.closePath(),t.fill()):o.kind==="cauldron"?(t.beginPath(),t.arc(c,i+n*.16,n*.68,0,Math.PI),t.fill(),t.fillRect(c-n*.72,i-n*.18,n*1.44,n*.36),t.beginPath(),t.arc(c-n*.22,i-n*.52,n*.22,0,Math.PI*2),t.arc(c+n*.28,i-n*.64,n*.18,0,Math.PI*2),t.fill()):(t.beginPath(),t.moveTo(c,i-n*.92),t.lineTo(c+n*.75,i+n*.38),t.lineTo(c-n*.75,i+n*.38),t.closePath(),t.fill(),t.fillRect(c-n*.2,i+n*.36,n*.4,n*.48)),t.restore()}function to(t,o,c){const i=ls(o.width,o.height);(t.width!==i.canvasW||t.height!==i.canvasH)&&(t.width=i.canvasW,t.height=i.canvasH);const s=t.getContext("2d");if(!s)return i;const e=ln(o,i);s.clearRect(0,0,i.canvasW,i.canvasH),s.drawImage(e,0,0);const{offsetX:y,offsetY:b,tilePx:n}=i,O=o.portals.filter(R=>R.style==="door"),w=c.subAreas.length>=8,a=c.subAreas.filter(R=>!O.some(q=>Math.hypot(q.x-R.x,q.y-.55-R.y)<3)).map(R=>({sa:R,sx:y+(R.x+.5)*n,sy:b+(R.y+.5)*n,hasTag:!!(R.tag&&!w)}));if(c.spawns&&c.spawns.length>0){const R=Jn(c.spawns),q=[];for(const I of R){const _=y+(I.cx+.5)*n,f=b+(I.cy+.5)*n,k=Math.max(24,I.radiusTiles*n*.72),h=Math.max(18,I.radiusTiles*n*.55),S=!!o.isSafeZone;s.save(),s.fillStyle=S?"rgba(120, 74, 24, 0.08)":"rgba(153, 27, 27, 0.08)",s.strokeStyle=S?"rgba(120, 74, 24, 0.34)":"rgba(153, 27, 27, 0.32)",s.lineWidth=1.5,s.setLineDash([5,4]),s.beginPath(),s.ellipse(_,f,k,h,0,0,Math.PI*2),s.fill(),s.stroke(),s.setLineDash([]);let v=f;for(const K of a)Math.abs(_-K.sx)<125&&Math.abs(v-K.sy)<(K.hasTag?42:28)&&(v=K.sy+(K.hasTag?34:22));for(const K of q)Math.abs(_-K.x)<120&&Math.abs(v-K.y)<18&&(v=K.y+18);v=Math.max(b+14,Math.min(b+i.gridPxH-14,v)),q.push({x:_,y:v});const E=`${I.name} · Lv.${I.level}`;s.font='700 12px Georgia, "Times New Roman", serif',s.textAlign="center",s.textBaseline="middle",s.lineWidth=3.6,s.strokeStyle="rgba(246, 236, 210, 0.94)",s.strokeText(`⚔ ${E}`,_,v),s.fillStyle=S?"#78350f":"#7f1d1d",s.fillText(`⚔ ${E}`,_,v),s.restore()}}for(const R of o.resourceNodes??[]){const q=y+(R.x+.5)*n,I=b+(R.y+.5)*n;eo(s,R,q,I,n)}for(const R of o.npcs??[]){const q=y+(R.x+.5)*n,I=b+(R.y+.5)*n,_=Math.max(5.5,Math.min(8.5,n*.36)),f=c.npcQuestKinds?.[R.id]??null;s.save(),s.beginPath(),s.arc(q,I,_,0,Math.PI*2),s.fillStyle=f==="main"?"#eab308":f==="turnin"?"#16a34a":"#92400e",s.fill(),s.lineWidth=1.8,s.strokeStyle="#fef3c7",s.stroke(),s.restore()}if(c.highlightSubArea){const R=y+(c.highlightSubArea.x+.5)*n,q=b+(c.highlightSubArea.y+.5)*n;s.save(),s.beginPath(),s.arc(R,q,Math.max(30,n*2.3),0,Math.PI*2),s.fillStyle="rgba(250, 204, 21, 0.18)",s.fill(),s.setLineDash([7,4]),s.lineWidth=2.6,s.strokeStyle="#b45309",s.stroke(),s.restore()}s.save(),s.font=w?'italic 700 15px Georgia, "Times New Roman", serif':'italic 700 19px Georgia, "Times New Roman", serif',s.textAlign="center",s.textBaseline="middle";for(const{sa:R,sx:q,sy:I,hasTag:_}of a){const f=!!(c.highlightSubArea&&c.highlightSubArea.name.toLowerCase()===R.name.toLowerCase());s.lineWidth=f?6:4.5,s.strokeStyle=f?"rgba(254, 240, 138, 0.96)":"rgba(246, 236, 210, 0.9)",s.strokeText(R.name,q,I),s.fillStyle=f?"#7c2d12":"rgba(46, 24, 9, 0.9)",s.fillText(R.name,q,I),_&&R.tag&&(s.save(),s.font="700 11px ui-monospace, SFMono-Regular, Menlo, monospace",s.lineWidth=3.2,s.strokeStyle="rgba(246, 236, 210, 0.9)",s.strokeText(R.tag,q,I+16),s.fillStyle="rgba(92, 54, 22, 0.86)",s.fillText(R.tag,q,I+16),s.restore())}return s.restore(),i}const rn=1312,cn=720,ao=rn/cn,ge=1,aa=.65,Ia=3.6,so=3,no=3.15,oo=.78,io=1.12,Xs=1.42,lo=1.08,ro=1.06,co=1.65,po=1.6,uo=3.35,mo=3.5;function ve(t,o,c){return Math.max(o,Math.min(c,t))}function go(t,o,c=ao){const i=Math.max(1,t),s=Math.max(1,o);return i/s>=c?{baseW:s*c,baseH:s}:{baseW:i,baseH:i/c}}function Vs(t,o,c,i){if(t>=o&&t<=c)return t;if(i<=0)return ve(t,o,c);const s=t<o?o-t:t-c,e=i*(1-Math.exp(-s/i));return t<o?o-e:c+e}function wt(t,o,c,i,s,e,y,b={}){const n=!!b.allowElastic,O=b.minScale??(n?aa:ge),w=b.maxScale??Ia,N=ve(Number.isFinite(s)?s:1,O,w),a=Number.isFinite(e)?e:.5,R=Number.isFinite(y)?y:.5,q=Math.max(1,c*N),I=Math.max(1,i*N);let _=.5,f=.5;if(q>t+.5){const S=t*.5/q;_=S,f=1-S}let k=.5,h=.5;if(I>o+.5){const S=o*.5/I;k=S,h=1-S}if(n){const S=Math.min(.16,t*.14/q),v=Math.min(.16,o*.14/I);return{scale:N,fx:Vs(a,_,f,S),fy:Vs(R,k,h,v)}}return{scale:N,fx:ve(a,_,f),fy:ve(R,k,h)}}function Wt(t,o,c,i,s,e,y){const b=c*s,n=i*s,O=t*.5-e*b,w=o*.5-y*n,N=ve(1/Math.pow(Math.max(.75,s),.72),.46,1.06);return{tx:O,ty:w,pinScale:N,canPanX:b>t+1,canPanY:n>o+1}}function os(t,o,c,i,s,e,y,b,n){const{tx:O,ty:w}=Wt(t,o,c,i,s,e,y),N=(b-O)/Math.max(1,c*s),a=(n-w)/Math.max(1,i*s);return{mx:N,my:a}}function fo(t,o,c,i,s,e,y){return{vx:t+e*c*s,vy:o+y*i*s}}function js(t){const o=ve(t.progress,0,1),c=1-Math.pow(1-o,3),i=o*o*(3-2*o),s=t.direction==="in"?1.24:.8,e=t.outgoingStartScale*(1+(s-1)*c),y=ve(1-Math.max(0,(o-.5)/.5),0,1),b=t.direction==="in"?.86:1.18,n=t.isLivePinch?t.incomingTargetScale:t.incomingTargetScale*(b+(1-b)*c),O=ve(i,0,1),w=ve((o-.16)/.84,0,1);return{outgoingScale:e,outgoingOpacity:y,incomingScale:n,incomingOpacity:O,pinOpacity:w}}function ta(t,o,c,i,s,e,y,b,n){const O=Math.max(.1,y),w=b-s*c*O,N=n-e*i*O,a=(t*.5-w)/Math.max(1,c*O),R=(o*.5-N)/Math.max(1,i*O);return{scale:O,fx:a,fy:R}}function yo(t,o,c){let i=!1;for(let s=0,e=c.length-1;s<c.length;e=s++){const y=c[s][0],b=c[s][1],n=c[e][0],O=c[e][1];b>o!=O>o&&t<(n-y)*(o-b)/(O-b||1e-9)+y&&(i=!i)}return i}function dn(t,o,c){const i=ve(t,0,1)*rn,s=ve(o,0,1)*cn;for(const b of Ot){const n=tn[b.id];if(n&&n.length>=3&&yo(i,s,n))return b}let e=c&&Fe[c]||Ot[0],y=Number.POSITIVE_INFINITY;for(const b of Ot){const n=b.continentX/100-t,O=b.continentY/100-o,w=n*n+O*O;w<y&&(y=w,e=b)}return e}function bo(t,o,c){if(t.cropBox){const{x0:y,y0:b,span:n}=t.cropBox,O=(o*100-y)/Math.max(1,n),w=(c*100-b)/Math.max(1,n);return{fx:ve(O,.14,.86),fy:ve(w,.14,.86)}}const i=t.zoneIds.map(y=>fe[y]).filter(y=>!!y);if(i.length===0)return{fx:.5,fy:.5};let s=i[0],e=Number.POSITIVE_INFINITY;for(const y of i){const b=y.mapX/100-o,n=y.mapY/100-c,O=b*b+n*n;O<e&&(e=O,s=y)}return{fx:ve(s.regionX/100,.16,.84),fy:ve(s.regionY/100,.16,.84)}}function pn(t,o,c,i={}){const s=t.zoneIds.map(n=>fe[n]).filter(n=>!!(n&&(!i.validZoneIds||i.validZoneIds.has(n.id)))),e=s.length>0?s:t.zoneIds.map(n=>fe[n]).filter(n=>!!n);let y=e[0]??fe.valenhold,b=Number.POSITIVE_INFINITY;for(const n of e){const O=n.regionX/100-o,w=n.regionY/100-c;let N=Math.hypot(O,w);i.preferredZoneId&&n.id===i.preferredZoneId&&(N-=.045),N<b&&(b=N,y=n)}return y}function ho(t){const{layer:o,regionId:c,zoneId:i,scale:s,focusX:e,focusY:y,trigger:b,selectedRegionId:n,selectedZoneId:O,currentZoneId:w,validZoneIds:N}=t,a=Fe[c]??Ot[0],R=fe[i]??fe[a.zoneIds[0]??"valenhold"];if(b==="continuous"||b==="button_in"){if(o==="continent"&&s>=so){const q=b==="button_in"&&n&&Fe[n]?Fe[n]:dn(e,y,c),I=b==="button_in"?{fx:.5,fy:.5}:bo(q,e,y),_=(w&&q.zoneIds.includes(w)?w:null)??q.zoneIds.find(f=>!N||N.has(f))??q.zoneIds[0]??"valenhold";return{nextLayer:"region",nextRegionId:q.id,nextZoneId:_,nextScale:b==="button_in"?ge:lo,nextFocusX:I.fx,nextFocusY:I.fy,direction:"in"}}if(o==="region"&&s>=no){const q=O&&a.zoneIds.includes(O)?O:w&&a.zoneIds.includes(w)?w:null,I=pn(a,e,y,{preferredZoneId:b==="button_in"?q:null,validZoneIds:N});return{nextLayer:"zone",nextRegionId:a.id,nextZoneId:I.id,nextScale:b==="button_in"?ge:ro,nextFocusX:.5,nextFocusY:.5,direction:"in"}}}if(b==="continuous"||b==="button_out"){if(!(b==="button_out"?s<=io:s<=oo))return null;if(o==="zone")return{nextLayer:"region",nextRegionId:a.id,nextZoneId:R.id,nextScale:b==="button_out"?ge:co,nextFocusX:b==="button_out"?.5:ve(R.regionX/100,.14,.86),nextFocusY:b==="button_out"?.5:ve(R.regionY/100,.14,.86),direction:"out"};if(o==="region")return{nextLayer:"continent",nextRegionId:a.id,nextZoneId:R.id,nextScale:b==="button_out"?ge:po,nextFocusX:b==="button_out"?.5:ve(a.continentX/100,.14,.86),nextFocusY:b==="button_out"?.5:ve(a.continentY/100,.14,.86),direction:"out"}}return null}function Qs(){return{mode:"idle",dragTouchId:null,pinchIds:null,reanchored:!1}}function is(t,o){if(o.length===0)return{mode:"idle",dragTouchId:null,pinchIds:null,reanchored:t.mode!=="idle"};if(o.length===1){const e=o[0],y=t.mode!=="pan"||t.dragTouchId!==e.id;return{mode:"pan",dragTouchId:e.id,pinchIds:null,reanchored:y}}const c=o[0],i=o[1],s=t.mode==="pinch"&&t.pinchIds!==null&&t.pinchIds[0]===c.id&&t.pinchIds[1]===i.id;return{mode:"pinch",dragTouchId:null,pinchIds:[c.id,i.id],reanchored:!s}}function Ks(t,o,c,i,s,e,y,b,n){const O=Math.max(1,c*s),w=Math.max(1,i*s);let N=.5,a=.5;if(O>t+.5){const h=t*.5/O;N=h,a=1-h}let R=.5,q=.5;if(w>o+.5){const h=o*.5/w;R=h,q=1-h}let I=-b/O,_=-n/w;(e<N&&I<0||e>a&&I>0||N===a)&&(I*=.32),(y<R&&_<0||y>q&&_>0||R===q)&&(_*=.32);const f=Math.min(.16,t*.14/O),k=Math.min(.16,o*.14/w);return{fx:ve(e+I,N-f,a+f),fy:ve(y+_,R-k,q+k)}}function $a(t,o){const c=Mn(o.player),i=In(o.player),s=Tn(o.player,o.serverNow),e=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:5px;">
      <button type="button" class="talents-tab-btn${r.codexTab==="bestiary"?" active":""}" data-codex-tab="bestiary">
        ${ee("scroll","px-icon-xs")} Bestiary (${c.discoveredCount}/${c.totalCount})
      </button>
      <button type="button" class="talents-tab-btn${r.codexTab==="rates"?" active":""}" data-codex-tab="rates">
        ${ee("sparkle","px-icon-xs")} Rarity &amp; Rates
      </button>
    </div>
  `;if(r.codexTab==="bestiary"){const w=[{id:"all",label:"All"},{id:"meadows",label:"Meadows"},{id:"briarwood_thicket",label:"Briarwood"},{id:"goblin_outpost",label:"Goblin Camp"},{id:"sunken_catacombs",label:"Catacombs"},{id:"ruins",label:"Ruins"},{id:"ashen_citadel",label:"Citadel"},{id:"sunscorched_dunes",label:"Dunes"},{id:"mirage_canyon",label:"Mirage"},{id:"frostpeak_summit",label:"Frostpeak"},{id:"glacier_ridge",label:"Glacier"},{id:"obsidian_caldera",label:"Caldera"},{id:"caldera_core",label:"Core"},{id:"pq",label:"Dungeons"},{id:"world_boss",label:"World Boss"}],N=r.bestiarySearch.trim().toLowerCase(),a=i.filter(f=>r.bestiaryZoneFilter!=="all"&&f.primaryZoneTag!==r.bestiaryZoneFilter?!1:N?f.research.hasIdentity?f.name.toLowerCase().includes(N)||f.zoneLabel.toLowerCase().includes(N)||f.combatRole.toLowerCase().includes(N)||f.research.hasWeaknesses&&[...f.weaknessProfile.weaknesses,...f.weaknessProfile.resistances].some(h=>{const S=Xa[h];return S.label.toLowerCase().includes(N)||S.shortLabel.toLowerCase().includes(N)})?!0:f.drops.some(k=>k.itemRevealed&&k.name.toLowerCase().includes(N)):!1:!0),R=(f,k)=>{const h=i.find(K=>K.templateId===f);if(!h)return;r.selectedBestiaryId=f;const S=o.getMonsterIconUrl(h.sprite),v=h.research;let E="";if(!v.hasIdentity)E=`
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="bestiary-detail-avatar" style="width:44px; height:44px; flex-shrink:0;">
              <img src="${S}" alt="Unknown creature" class="bestiary-detail-sprite is-mystery" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:var(--ink-muted);">???</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="lvl-tag bestiary-tag-locked">Lv.?</span>
                <span class="bestiary-style-pill bestiary-tag-locked">Unrecorded</span>
              </div>
            </div>
          </div>
          <div class="bestiary-mastery-row" style="font-size:0.66rem;">
            <span>Research: <strong style="color:var(--ink-muted);">0 / ${Re}</strong> (0%)</span>
            <span style="color:var(--ink-muted);">No Data Recorded</span>
          </div>
          <div class="skill-xp-track bestiary-research-track" style="margin:2px 0 6px;">
            <div class="skill-xp-fill" style="width:0%; background:linear-gradient(90deg,#f59e0b,#fde047);"></div>
          </div>
          <div class="bestiary-locked-dossier">
            <div class="bestiary-locked-title">Field Research Milestones (0 → ${Re} Kills)</div>
            <div class="bestiary-locked-row"><span>${$e.identity} kill</span><span>Appearance, Name, Level &amp; Zone</span></div>
            <div class="bestiary-locked-row"><span>${$e.powerLevel}–${$e.vitals} kills</span><span>Power Level, HP / ATK / DEF &amp; +3% Gold</span></div>
            <div class="bestiary-locked-row"><span>${$e.weaknesses} kills</span><span>Combat Weaknesses (+15%) &amp; Resistances</span></div>
            <div class="bestiary-locked-row"><span>${$e.dropsStart}–${$e.dropsFull} kills</span><span>Progressive Drop Table Discovery</span></div>
            <div class="bestiary-locked-row"><span>${$e.ratesStart}–${Re} kills</span><span>Special Traits &amp; Exact Drop % Rates</span></div>
          </div>
          <div class="bestiary-locked-hint">Defeat this creature in the wild to begin recording Bestiary data.</div>`;else{const K=h.bonus.tier>0?"★".repeat(h.bonus.tier)+"☆".repeat(4-h.bonus.tier):"",Z=Cn(h.powerLevel,s),P=h.bonus.tier>0?`+${Math.round((h.bonus.goldMult-1)*100)}% Gold${h.bonus.dropMult>1?` • +${Math.round((h.bonus.dropMult-1)*100)}% Drops`:""}`:"10 kills → +3% Gold",A=v.hasPowerLevel?`<span class="bestiary-power-pill" style="border-color:${Z.color}66; color:${Z.color};" title="Monster Power Level ${h.powerLevel} vs your Hero Power Level ${s} (${Z.label})">PL ${h.powerLevel} • ${Z.label}</span>`:`<span class="bestiary-power-pill bestiary-tag-locked" title="Defeat ${$e.powerLevel} to measure Power Level">PL ???</span>`,m=v.hasVitals?`<span>${ee("heart","px-icon-xs")} ${h.maxHp} HP • ${ee("sword_cross","px-icon-xs")} ${h.attack} ATK • ${ee("shield","px-icon-xs")} ${h.defense} DEF</span>`:`<span class="bestiary-lock-inline">Combat Vitals (HP / ATK / DEF) unlock at ${$e.vitals} kills</span>`,d=v.hasPowerLevel?`<span>${ee("coin","px-icon-xs")} ${h.goldMin}–${h.goldMax}g • ${ee("sparkle","px-icon-xs")} ${h.xpReward} XP • Your PL: ${s}</span>`:`<span class="bestiary-lock-inline">Power Level &amp; XP/Gold rewards unlock at ${$e.powerLevel} kills</span>`;let p="";if(v.hasWeaknesses){const B=h.weaknessProfile.weaknesses.map(ne=>{const C=Xa[ne];return`<span class="bestiary-affinity-pill" style="color:${C.color}; border-color:${C.color}55; background:${C.bg};">${g(C.label)} +15%</span>`}).join(""),Q=h.weaknessProfile.resistances.map(ne=>{const C=Xa[ne];return`<span class="bestiary-affinity-pill is-resist" style="border-color:${C.color}44;">${g(C.shortLabel)} -10%</span>`}).join(""),Y=v.hasBehavior?`<div class="bestiary-behavior-list">${h.behaviorNotes.map(ne=>`<div class="bestiary-behavior-line">• ${g(ne)}</div>`).join("")}</div>`:`<div class="bestiary-lock-inline" style="margin-top:3px;">Special attacks &amp; combat cadence unlock at ${$e.behavior} kills</div>`;p=`
            <div class="bestiary-intel-box">
              <div class="bestiary-affinity-row">
                <span class="bestiary-affinity-lbl">Weak:</span>
                <div class="bestiary-affinity-pills">${B}</div>
                ${Q?`<span class="bestiary-affinity-lbl" style="margin-left:4px;">Resist:</span><div class="bestiary-affinity-pills">${Q}</div>`:""}
              </div>
              <div class="bestiary-tactic-tip">${g(h.weaknessProfile.tacticTip)}</div>
              ${Y}
            </div>`}else p=`
            <div class="bestiary-intel-box is-locked">
              <span class="bestiary-lock-inline">Weaknesses, Resistances &amp; Tactics unlock at ${$e.weaknesses} kills (${$e.weaknesses-h.kills} to go)</span>
            </div>`;let L="";if(!v.hasDropsStarted)L=`
            <div class="bestiary-drops-wrap">
              <div class="item-stats-line" style="font-weight:700; color:var(--ink-muted); margin-bottom:3px;">Drop Table — Locked</div>
              <div class="bestiary-lock-inline">Defeat ${$e.dropsStart} to begin cataloging drops (${$e.dropsStart-h.kills} to go). Exact % rates calibrate from ${$e.ratesStart} → ${Re} kills.</div>
            </div>`;else{const B=v.isComplete?`Drop Table (${h.drops.length} entries • 100% Calibrated)`:`Drop Table (${v.revealedDropItems}/${h.drops.length} items • ${v.revealedDropRates}/${h.drops.length} exact %)`,Q=h.drops.map(Y=>{if(!Y.itemRevealed)return`
                  <span class="codex-drop-pill is-locked-drop" title="Defeat more of this creature (up to ${$e.dropsFull} kills) to uncover remaining drops">
                    <span class="codex-drop-mystery-badge">?</span>
                    <span style="color:var(--ink-muted);">??? <strong>?%</strong></span>
                  </span>`;const ne=Se[Y.rarity].color,C=sa(Y.templateId),V=nn(Y.templateId),J=Y.rateRevealed?`<strong style="color:${ne}">${Y.chancePct}%</strong>`:`<strong style="color:var(--ink-muted);" title="Reach ${$e.ratesStart}–${Re} kills to calibrate exact drop %">?%</strong>`,oe=Y.rateRevealed?`${Y.name} (${V.label}) — ${Y.chancePct}% drop rate (${Se[Y.rarity].label}+)`:`${Y.name} (${V.label}) — Drop rate calibrating (reach ${Re} kills for all exact %)`;return`
                <span class="codex-drop-pill" style="border-color:${ne}55;" title="${g(oe)}">
                  <img src="${C}" alt="" class="codex-drop-icon" draggable="false" />
                  <span>${g(Y.name)} ${J}${Y.obtainedBefore?" ✓":""}</span>
                  ${$t(Y.templateId,o.player,{mini:!0})}
                </span>`}).join("");L=`
            <div class="bestiary-drops-wrap" style="margin-top:2px;">
              <div class="item-stats-line" style="font-weight:700; color:var(--gold-bright); margin-bottom:4px;">${B}</div>
              <div class="codex-drop-list">${Q||'<span style="color:var(--ink-muted)">Gold coins only</span>'}</div>
            </div>`}const W=v.isComplete?'<div class="bestiary-next-intel is-complete">✓ Complete Archive — All stats, weaknesses &amp; exact drop rates unlocked!</div>':`<div class="bestiary-next-intel">Next Intel (${v.nextUnlockKills} kills): <strong>${g(v.nextUnlockLabel??"")}</strong> <span>(${Math.max(1,(v.nextUnlockKills??1)-h.kills)} to go)</span></div>`;E=`
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="bestiary-detail-avatar" style="width:44px; height:44px; flex-shrink:0;">
              <img src="${S}" alt="${g(h.name)}" class="bestiary-detail-sprite" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:var(--gold-bright);">${g(h.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="lvl-tag">Lv.${h.level}</span>
                <span class="bestiary-style-pill">${g(h.combatStyle)}</span>
                ${A}
              </div>
            </div>
          </div>
          <div class="bestiary-mastery-row" style="font-size:0.65rem;">
            <span>Research: <strong style="color:var(--gold-bright);">${Math.min(h.kills,Re)}/${Re}</strong> (${v.pct}%)${h.kills>Re?` • ${h.kills} slain`:""}${K?` • <span style="color:#fde68a;">${K}</span>`:""}</span>
            <span style="color:#86efac;">${P}</span>
          </div>
          <div class="skill-xp-track bestiary-research-track" style="margin:2px 0 3px;">
            <div class="skill-xp-fill" style="width:${v.pct}%; background:${v.isComplete?"linear-gradient(90deg,#fbbf24,#fef08a)":"linear-gradient(90deg,#f59e0b,#fde047)"};"></div>
            <span class="bestiary-track-tick" style="left:10%;"></span>
            <span class="bestiary-track-tick" style="left:25%;"></span>
            <span class="bestiary-track-tick" style="left:50%;"></span>
          </div>
          ${W}
          <div class="equip-tooltip-stats bestiary-vitals-box">
            <div>${ee("pin","px-icon-xs")} ${g(h.zoneLabel)} • <span style="color:var(--ink-muted);">${g(h.combatRole)}</span></div>
            <div>${m}</div>
            <div>${d}</div>
          </div>
          ${p}
          ${L}`}oa({owner:"codex",key:`bestiary:${f}`,anchorEl:k,html:E,borderColor:v.isComplete?"#fbbf24":"#e5b864",preferredSide:"right",wide:!0,ariaLabel:v.hasIdentity?h.name:"Unrecorded Creature",bindEvents:K=>{K.querySelector("[data-close-tt]")?.addEventListener("click",()=>{te("codex")})}})},q=w.map(f=>`<button type="button" class="bestiary-filter-chip${r.bestiaryZoneFilter===f.id?" active":""}" data-bestiary-zone="${f.id}">${f.label}</button>`).join(""),I=a.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; grid-column:1 / -1; margin:8px 0;">No researched creatures or revealed drops match "${g(r.bestiarySearch)}".</p>`:a.map(f=>{const k=o.getMonsterIconUrl(f.sprite),h=r.activeEquipTooltipOwner==="codex"&&r.selectedBestiaryId===f.templateId,S=f.research,v=S.hasIdentity,E=f.bonus.tier>0?"★".repeat(f.bonus.tier)+"☆".repeat(4-f.bonus.tier):"",K=v?S.isComplete?"★★★★ 100%":E?`${E} ${S.pct}%`:`${S.stageLabel} • ${S.pct}%`:"0% • Unknown",Z=v?`${f.name} (Lv.${f.level}) • Research ${S.pct}% (${f.kills}/${Re} kills)`:"Unrecorded creature — defeat in the wild to begin Bestiary research";return`
                <button
                  type="button"
                  class="bestiary-icon-card${h?" is-selected":""}${v?"":" is-undiscovered"}${S.isComplete?" is-mastered":""}"
                  data-bestiary-id="${f.templateId}"
                  data-tt-anchor="1"
                  data-tt-owner="codex"
                  title="${g(Z)}"
                >
                  <img src="${k}" alt="${v?g(f.name):"Unknown creature"}" class="bestiary-sprite-img" draggable="false" />
                  <span class="bestiary-card-lv${v?"":" is-unknown"}">${v?`Lv.${f.level}`:"Lv.?"}</span>
                  <span class="bestiary-card-name${v?"":" is-unknown"}">${v?g(f.name):"???"}</span>
                  <span class="bestiary-card-stars${v?"":" is-unknown"}">${K}</span>
                  <span class="bestiary-card-meter"><span class="bestiary-card-meter-fill${S.isComplete?" is-complete":""}" style="width:${S.pct}%;"></span></span>
                </button>`}).join("");t.innerHTML=`
      ${e}
      <div class="bestiary-summary-strip">
        <span>Discovered: <strong style="color:var(--gold-bright);">${c.discoveredCount}/${c.totalCount}</strong></span>
        <span>Complete (100): <strong style="color:#86efac;">${c.masteredCount}</strong></span>
        <span>Archive: <strong style="color:#fde68a;">${c.avgResearchPct}%</strong></span>
        <span>Slain: <strong>${c.totalKills}</strong></span>
      </div>
      <div class="ge-toolbar" style="margin-bottom:4px;">
        <input id="bestiary-search-input" class="ge-search-input" type="search" placeholder="Search researched monsters, weaknesses, or drops..." value="${g(r.bestiarySearch)}" />
      </div>
      <div class="bestiary-filter-row is-scroll-strip">${q}</div>
      <div class="compact-inspector-hint" style="margin:3px 0 5px; padding:3px 7px;">0 kills = no data • Hunt to 100 kills for Power, Weaknesses &amp; exact %.</div>
      <div class="bestiary-icon-grid">${I}</div>
    `,sn(t,"codex");const _=t.querySelector("#bestiary-search-input");if(_?.addEventListener("input",()=>{r.bestiarySearch=_.value,te("codex"),$a(t,o);const f=t.querySelector("#bestiary-search-input");f&&(f.focus(),f.setSelectionRange(f.value.length,f.value.length))}),t.querySelectorAll("[data-codex-tab]").forEach(f=>{f.addEventListener("click",()=>{te("codex"),r.codexTab=f.dataset.codexTab,$a(t,o)})}),t.querySelectorAll("[data-bestiary-zone]").forEach(f=>{f.addEventListener("click",()=>{te("codex"),r.bestiaryZoneFilter=f.dataset.bestiaryZone??"all",$a(t,o)})}),t.querySelectorAll("[data-bestiary-id]").forEach(f=>{f.addEventListener("click",()=>{const k=f.dataset.bestiaryId??"";k&&(r.activeEquipTooltipOwner==="codex"&&r.activeEquipTooltipKey===`bestiary:${k}`?te("codex"):R(k,f))})}),r.activeEquipTooltipOwner==="codex"&&r.selectedBestiaryId){const f=t.querySelector(`[data-bestiary-id="${r.selectedBestiaryId}"]`);f?R(r.selectedBestiaryId,f):te("codex")}return}const y=Wn.map(w=>{const N=Se[w];return`
      <tr>
        <td style="color:${N.color}; font-weight:700;">${N.label}</td>
        <td>${N.weight}%</td>
        <td>${Math.round(N.statMultiplier*100)}%</td>
        <td>+${N.bonusAffixCount} random affixes</td>
      </tr>`}).join(""),b=i.filter(w=>w.research.hasDropsStarted),n=b.map(w=>{const N=w.drops.filter(R=>R.itemRevealed).map(R=>{const q=Se[R.rarity].color,I=sa(R.templateId),_=R.rateRevealed?`<strong style="color:${q}">${R.chancePct}%</strong>`:'<strong style="color:var(--ink-muted);">?%</strong>';return`<span class="codex-drop-pill" style="border-color:${q}44;"><img src="${I}" alt="" class="codex-drop-icon" draggable="false" /><span>${g(R.name)} ${_}${R.obtainedBefore?" ✓":""}</span>${$t(R.templateId,o.player,{mini:!0})}</span>`}),a=w.drops.length-N.length;return a>0&&N.push(`<span class="codex-drop-pill is-locked-drop"><span class="codex-drop-mystery-badge">?</span><span style="color:var(--ink-muted);">+${a} uncataloged</span></span>`),`
        <tr>
          <td>
            <strong>${g(w.name)}</strong>${w.isBoss?` ${ee("crown","px-icon-xs")}`:""}
            <br/>
            <span style="color:var(--ink-muted)">Lv.${w.level} • PL ${w.powerLevel} • Research ${w.research.pct}% (${Math.min(w.kills,Re)}/${Re})</span>
          </td>
          <td><div class="codex-drop-list">${N.join("")}</div></td>
        </tr>`}).join(""),O=b.length===0?`<div class="bestiary-intel-box is-locked" style="margin-top:6px;">
           <div style="font-weight:700; color:var(--gold-bright); margin-bottom:2px;">No Creature Drop Archives Yet</div>
           <div class="bestiary-lock-inline">Defeat ${$e.dropsStart}+ of any creature to start recording its drops here. Exact % drop rates calibrate between ${$e.ratesStart} and ${Re} kills!</div>
         </div>`:`<table class="codex-table">
           <thead><tr><th>Researched Creature</th><th>Cataloged Drops</th></tr></thead>
           <tbody>${n}</tbody>
         </table>`;t.innerHTML=`
    ${e}
    <div>
      <h3 class="section-heading">Item Rarity Drop Weights</h3>
      <table class="codex-table">
        <thead><tr><th>Rarity</th><th>Base Weight</th><th>Stat Scale</th><th>Bonus Rolls</th></tr></thead>
        <tbody>${y}</tbody>
      </table>
    </div>
    <div>
      <h3 class="section-heading">Researched Monster Drop Archive (${b.length}/${i.length})</h3>
      ${O}
    </div>
  `,t.querySelectorAll("[data-codex-tab]").forEach(w=>{w.addEventListener("click",()=>{r.codexTab=w.dataset.codexTab,$a(t,o)})})}function Ft(t,o){const{player:c,market:i,compactPhone:s,serverNow:e}=o,y=i?.listings??[],b=i?.myListings??[],n=i?.buyOrders??[],O=i?.myBuyOrders??[],w=i?.mailbox??[],N=i?.recentSales??[],a=i?.priceStats??{},R=P=>{if(!P)return"72h";const A=Math.max(0,P-e),m=Math.ceil(A/36e5);return m<=1?"<1h left":`${m}h left`},q=P=>{const A=a[P];return A?`<span class="item-rarity-pill" style="color:#93c5fd; border-color:rgba(147,197,253,0.4);" title="Rolling 60-sale median ${A.medianUnitPrice.toLocaleString()}g, avg ${A.avgUnitPrice.toLocaleString()}g (${A.volume} sold)">Med ${A.medianUnitPrice.toLocaleString()}g</span>`:""},I=`
    <div class="talents-tabs" role="tablist">
      <button type="button" class="talents-tab-btn${r.marketTab==="browse"?" active":""}" data-ge-tab="browse" id="tab-ge-browse">
        Browse (${y.length})
      </button>
      <button type="button" class="talents-tab-btn${r.marketTab==="buy_orders"?" active":""}" data-ge-tab="buy_orders" id="tab-ge-buy-orders">
        Buy Orders (${n.length})
      </button>
      <button type="button" class="talents-tab-btn${r.marketTab==="sell"?" active":""}" data-ge-tab="sell" id="tab-ge-sell">
        Sell (${b.length}/${wa})
      </button>
      <button type="button" class="talents-tab-btn${r.marketTab==="mailbox"?" active":""}" data-ge-tab="mailbox" id="tab-ge-mailbox">
        Mailbox${w.length>0?` <span class="tab-badge-gold">${w.length}</span>`:" (0)"}
      </button>
      <button type="button" class="talents-tab-btn${r.marketTab==="recent"?" active":""}" data-ge-tab="recent" id="tab-ge-recent">
        Sales (${N.length})
      </button>
    </div>
  `;let _=null;const f=P=>{const A=P.trim().toLowerCase(),m=y.filter(d=>{if(r.marketCategoryFilter!=="all"&&d.category!==r.marketCategoryFilter)return!1;if(r.marketClassOnly){const p=na[d.item.templateId],L=d.item.classRestriction??p?.classRestriction;if(L&&L!==c.classId)return!1}return!(A&&!d.item.name.toLowerCase().includes(A)&&!d.sellerName.toLowerCase().includes(A))}).sort((d,p)=>r.marketSort==="price_asc"?d.priceGold-p.priceGold:r.marketSort==="price_desc"?p.priceGold-d.priceGold:(p.listedAt??0)-(d.listedAt??0));return m.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No active listings match this filter. List an item under Sell or post a Buy Order!</p>':m.map(d=>{const p=d.item,L=Se[p.rarity],W=p.upgradeLevel>0?` +${p.upgradeLevel}`:"",B=p.quantity>1?` ×${p.quantity}`:"",Q=p.kind==="equipment"?Ka(p):void 0,Y=d.sellerId===c.id,ne=c.gold>=d.priceGold,C=r.activeEquipTooltipOwner==="market"&&r.inspectedMarketListingId===d.id,V=!s&&p.kind==="equipment"&&p.slot?ka(c,Q,p.slot,!0):"";return`
          <div class="ge-listing-card${C?" is-selected":""}" style="border-color:${C?"#ffe07d":`${L.color}55`};">
            <button
              type="button"
              class="ge-listing-inspect-btn"
              data-ge-inspect="${d.id}"
              data-tt-anchor="1"
              data-tt-owner="market"
              title="Tap to inspect full item stats"
            >
              ${Nt(p.templateId,p.rarity,{upgradeLevel:p.upgradeLevel,quantity:p.quantity,compact:!0,viewerClassId:c.classId})}
            </button>
            <div class="ge-listing-info" data-ge-inspect="${d.id}" style="cursor:pointer;">
              <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                <strong style="color:${L.color}">${g(p.name)}${W}${B}</strong>
                ${$t(p,c)}
                ${q(p.templateId)}
              </div>
              <span class="ge-listing-sub">${p.kind==="equipment"?ss(Q??{}):g(p.description)}</span>
              ${V}
              <span class="ge-listing-seller">Seller: <strong>${g(d.sellerName)}</strong>${Y?" (You)":""} • ${R(d.expiresAt)}</span>
            </div>
            <div class="ge-listing-actions">
              <span class="ge-price-tag">${d.priceGold.toLocaleString()}g</span>
              ${Y?`<button type="button" class="btn-secondary btn-xs" data-ge-cancel="${d.id}">Cancel</button>`:`<button type="button" class="btn-primary btn-xs" data-ge-buy="${d.id}" data-ge-price="${d.priceGold}" ${ne?"":"disabled"}>Buy</button>`}
            </div>
          </div>`}).join("")};let k="",h=null;if(r.marketTab==="browse"){_=(m,d)=>{const p=y.find(V=>V.id===m);if(!p)return;r.inspectedMarketListingId=p.id;const L=p.item,W=Se[L.rarity],B=L.kind==="equipment"?Ka(L):void 0,Q=L.kind==="equipment"&&L.slot?ka(c,B,L.slot,!1):"",Y=p.sellerId===c.id,ne=c.gold>=p.priceGold,C=`
        <div class="equip-tooltip-head">
          ${Nt(L.templateId,L.rarity,{upgradeLevel:L.upgradeLevel,quantity:L.quantity,compact:!0,viewerClassId:c.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${W.color}">${g(L.name)}${L.upgradeLevel>0?` +${L.upgradeLevel}`:""}${L.quantity>1?` ×${L.quantity}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${W.color};">${W.label}</span>
              ${$t(L,c)}
              ${On(L)}
              ${q(L.templateId)}
            </div>
          </div>
        </div>
        ${B?`<div class="equip-tooltip-stats">${ss(B)}</div>`:`<div class="equip-tooltip-stats">${g(L.description)}</div>`}
        ${Zn(L,!1)}
        ${Q}
        <div style="font-size:0.68rem; color:var(--ink-muted); margin-top:2px;">
          Seller: <strong>${g(p.sellerName)}</strong> • Price: <strong style="color:var(--gold-bright);">${p.priceGold.toLocaleString()}g</strong> • ${R(p.expiresAt)}
        </div>
        <div class="equip-tooltip-actions">
          ${Y?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-tt-cancel">Cancel Listing</button>':`<button type="button" class="btn-primary btn-xs" id="btn-ge-tt-buy" data-ge-price="${p.priceGold}" ${ne?"":"disabled"}>Buy (${p.priceGold.toLocaleString()}g)</button>`}
        </div>`;oa({owner:"market",key:`ge-browse:${p.id}`,anchorEl:d,html:C,borderColor:W.color,preferredSide:"right",wide:!0,ariaLabel:L.name,bindEvents:V=>{V.querySelector("[data-close-tt]")?.addEventListener("click",()=>{te("market")}),V.querySelector("#btn-ge-tt-cancel")?.addEventListener("click",()=>{te("market"),o.send({type:"market_cancel",listingId:p.id})});const J=V.querySelector("#btn-ge-tt-buy");J?.addEventListener("click",()=>{if(p.priceGold>=250&&J.dataset.confirmed!=="1"){J.dataset.confirmed="1",J.textContent=`Confirm ${p.priceGold.toLocaleString()}g?`,J.classList.add("btn-danger");return}te("market"),o.send({type:"market_buy",listingId:p.id})})}})};const P=xn.map(m=>`<button type="button" class="hs-cat-pill${r.marketCategoryFilter===m.id?" active":""}" data-ge-cat="${m.id}">${g(m.label)}</button>`).join(""),A=[{id:"newest",label:"Newest"},{id:"price_asc",label:"Price ↑"},{id:"price_desc",label:"Price ↓"}].map(m=>`<button type="button" class="hs-cat-pill${r.marketSort===m.id?" active":""}" data-ge-sort="${m.id}">${m.label}</button>`).join("");k=`
      <div class="ge-toolbar">
        <input id="ge-search-input" class="ge-search-input" type="search" placeholder="Search item or seller..." value="${g(r.marketSearchQuery)}" />
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${P}</div>
      <div class="ge-sort-row">
        <div class="ge-sort-pills">${A}</div>
        <button type="button" class="hs-cat-pill${r.marketClassOnly?" active":""}" id="btn-ge-class-only" title="Hide gear restricted to other classes">My Class</button>
      </div>
      <div id="ge-listings-wrap" class="ge-list">${f(r.marketSearchQuery)}</div>
    `}else if(r.marketTab==="buy_orders"){const P=Object.values(na).filter(C=>C.kind!=="quest").sort((C,V)=>C.name.localeCompare(V.name)),A=r.marketBuyOrderSearch.trim().toLowerCase(),m=A?P.filter(C=>C.name.toLowerCase().includes(A)||C.id.toLowerCase().includes(A)):P,d=m.find(C=>C.id===r.marketBuyOrderTemplateId)??m[0]??P[0];d&&r.marketBuyOrderTemplateId!==d.id&&(r.marketBuyOrderTemplateId=d.id);const p=d?a[d.id]:void 0,L=d?.stackable?Math.max(1,Math.min(99,r.marketBuyOrderQty)):1,W=Math.max(1,Math.floor(Number(r.marketBuyOrderPrice)||1)),B=L*W,Q=!!d&&O.length<Kt&&c.gold>=B,Y=O.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active Buy Orders (${Kt} slots free).</p>`:O.map(C=>{const V=Se[C.rarity]??Se.common;return`
                <div class="ge-listing-card" style="border-color:${V.color}55;">
                  ${Nt(C.templateId,C.rarity,{quantity:C.quantity-C.filledQuantity,compact:!0,viewerClassId:c.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${V.color}">${g(C.itemName)}</strong>
                      <span class="item-rarity-pill">${C.filledQuantity}/${C.quantity} filled</span>
                    </div>
                    <span class="ge-listing-sub">Max <strong style="color:var(--gold-bright)">${C.maxUnitPrice.toLocaleString()}g</strong> ea • Escrow: ${C.escrowedGold.toLocaleString()}g • ${R(C.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel-order="${C.id}">Cancel</button>
                </div>`}).join(""),ne=n.length===0?'<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No standing Buy Orders yet. Post a bid above — matching listings auto-fill instantly!</p>':n.slice(0,20).map(C=>{const V=Se[C.rarity]??Se.common,J=Math.max(1,C.quantity-C.filledQuantity);return`
                <div class="ge-sale-row">
                  <img src="${sa(C.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${V.color}; font-size:0.76rem;">${g(C.itemName)} ×${J}</strong>
                    <div style="font-size:0.65rem; color:var(--ink-muted);">Buyer: ${g(C.buyerName)} • ${R(C.expiresAt)}</div>
                  </div>
                  <span class="ge-price-tag">${C.maxUnitPrice.toLocaleString()}g/ea</span>
                </div>`}).join("");k=`
      <div class="pq-card" style="margin-bottom:8px;">
        <div class="pq-card-head">
          <strong>Post Buy Order (72h Escrow)</strong>
          <span class="item-rarity-pill">${O.length}/${Kt}</span>
        </div>
        <div style="font-size:0.7rem; color:var(--ink-muted); margin-bottom:6px;">
          Matches cheaper Sell listings immediately and refunds any price savings! Unfilled bids auto-refund after 72h.
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <input id="ge-bo-search" class="ge-search-input" type="search" placeholder="Filter item catalog..." value="${g(r.marketBuyOrderSearch)}" />
          <select id="ge-bo-select" style="width:100%; padding:6px 8px; border-radius:6px; background:rgba(16,13,10,0.85); border:1px solid rgba(229,190,106,0.35); color:#f4ecdf; font-size:0.78rem;">
            ${m.slice(0,120).map(C=>`<option value="${g(C.id)}"${d?.id===C.id?" selected":""}>${g(C.name)}${a[C.id]?` (Med ${a[C.id].medianUnitPrice}g)`:""}</option>`).join("")}
          </select>
          <div class="ge-sell-controls">
            <label class="ge-field">
              <span>Qty${d?.stackable?" (1-99)":" (1)"}</span>
              <input id="ge-bo-qty" type="number" min="1" max="${d?.stackable?99:1}" value="${L}" ${d?.stackable?"":"disabled"} />
            </label>
            <label class="ge-field">
              <span>Max Gold / Unit</span>
              <input id="ge-bo-price" type="number" min="1" max="9999999" value="${g(r.marketBuyOrderPrice)}" />
            </label>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap; font-size:0.7rem; color:var(--ink-muted);">
            <span id="ge-bo-escrow-preview">Escrow Total: <strong style="color:var(--gold-bright);">${B.toLocaleString()}g</strong>${p?` • Recent Med: ${p.medianUnitPrice.toLocaleString()}g`:""}</span>
            <button type="button" class="btn-primary btn-xs" id="btn-ge-post-buy-order" ${Q?"":"disabled"}>Post Buy Order</button>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Your Buy Orders (${O.length}/${Kt})</h3>
        <div class="ge-list">${Y}</div>
      </div>
      <div>
        <h3 class="section-heading">Realm Open Bids (${n.length})</h3>
        <div class="ge-list">${ne}</div>
      </div>
    `}else if(r.marketTab==="sell"){const P=c.inventory.filter(d=>!d.locked);h=(d,p)=>{const L=a[d.templateId];if(r.selectedSellItemId!==d.id){r.selectedSellItemId=d.id;const we=L?.medianUnitPrice??Math.max(10,d.sellValue*3);r.selectedSellUnitPrice=we,r.selectedSellPrice=String(we*Math.max(1,d.quantity)),r.selectedSellQty=d.quantity}const B=!!(na[d.templateId]?.stackable&&d.quantity>1),Q=Math.max(1,Math.floor(Number(r.selectedSellPrice)||1)),{feeGold:Y,sellerNetGold:ne}=Ys(Q),C=Se[d.rarity],V=d.kind==="equipment"?Ka(d):void 0,J=d.kind==="equipment"&&d.slot?ka(c,V,d.slot,!0):"",oe=n.filter(we=>we.templateId===d.templateId&&we.buyerId!==c.id).sort((we,Le)=>Le.maxUnitPrice-we.maxUnitPrice)[0],st=`
        <div class="equip-tooltip-head">
          ${Nt(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,quantity:d.quantity,compact:!0,viewerClassId:c.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${C.color}">${g(d.name)}${d.upgradeLevel>0?` +${d.upgradeLevel}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${$t(d,c)}
              <span class="item-rarity-pill">Vendor ${d.sellValue}g</span>
              ${L?`<span class="item-rarity-pill" style="color:#93c5fd;">Med ${L.medianUnitPrice.toLocaleString()}g (${L.volume} sold)</span>`:""}
            </div>
          </div>
        </div>
        ${V?`<div class="equip-tooltip-stats">${ss(V)}</div>`:""}
        ${J}
        ${oe?`<div style="font-size:0.68rem; color:#86efac; margin-top:2px;">Top Buy Order: <strong>${oe.maxUnitPrice.toLocaleString()}g/ea</strong> (×${oe.quantity-oe.filledQuantity}) — pricing ≤ that fills instantly!</div>`:""}
        <div style="font-size:0.66rem; color:var(--ink-muted);">5% GE fee on sales ≥ 20g • Expires in 72h</div>
        <div class="ge-sell-controls" style="margin-top:2px;">
          ${B?`<label class="ge-field"><span>Qty (1-${d.quantity})</span><input id="ge-sell-qty" type="number" min="1" max="${d.quantity}" value="${Math.min(d.quantity,Math.max(1,r.selectedSellQty))}" /></label>`:""}
          <label class="ge-field">
            <span>Total Price (Gold)</span>
            <input id="ge-sell-price" type="number" min="1" max="9999999" value="${g(r.selectedSellPrice)}" />
          </label>
        </div>
        <div id="ge-fee-preview" style="font-size:0.68rem; color:var(--ink-muted);">
          Estimated payout: <strong style="color:#6ee787;">+${ne.toLocaleString()}g</strong>${Y>0?` (after ${Y.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}
        </div>
        <div class="equip-tooltip-actions">
          ${oe?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-bid">Match Top Bid</button>':""}
          ${L?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-median">Match Med</button>':""}
          <button type="button" class="btn-primary btn-xs" id="btn-ge-list-submit" ${b.length>=wa?"disabled":""}>
            List on Exchange
          </button>
        </div>`;oa({owner:"market",key:`ge-sell:${d.id}`,anchorEl:p,html:st,borderColor:C.color,preferredSide:"right",wide:!0,ariaLabel:`List ${d.name}`,bindEvents:we=>{we.querySelector("[data-close-tt]")?.addEventListener("click",()=>{te("market")});const Le=we.querySelector("#ge-sell-price"),Pe=we.querySelector("#ge-sell-qty"),Ge=()=>{const ie=we.querySelector("#ge-fee-preview");if(ie){const Me=Math.max(1,Math.floor(Number(r.selectedSellPrice)||1)),kt=Ys(Me);ie.innerHTML=`Estimated payout: <strong style="color:#6ee787;">+${kt.sellerNetGold.toLocaleString()}g</strong>${kt.feeGold>0?` (after ${kt.feeGold.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}`}};Le?.addEventListener("input",()=>{r.selectedSellPrice=Le.value;const ie=Pe?Math.max(1,Math.floor(Number(Pe.value)||1)):Math.max(1,d.quantity),Me=Math.max(1,Math.floor(Number(Le.value)||1));r.selectedSellUnitPrice=Me/ie,Ge()}),Pe?.addEventListener("input",()=>{const ie=Math.min(d.quantity,Math.max(1,Math.floor(Number(Pe.value)||1)));if(r.selectedSellQty=ie,Le&&r.selectedSellUnitPrice>0){const Me=Math.max(1,Math.round(r.selectedSellUnitPrice*ie));r.selectedSellPrice=String(Me),Le.value=String(Me),Ge()}}),we.querySelector("#btn-ge-match-bid")?.addEventListener("click",()=>{if(!oe||!Le)return;const ie=Pe?Math.min(d.quantity,Math.max(1,Math.floor(Number(Pe.value)||1))):d.quantity;r.selectedSellUnitPrice=oe.maxUnitPrice;const Me=Math.max(1,oe.maxUnitPrice*ie);r.selectedSellPrice=String(Me),Le.value=String(Me),Ge()}),we.querySelector("#btn-ge-match-median")?.addEventListener("click",()=>{if(!L||!Le)return;const ie=Pe?Math.min(d.quantity,Math.max(1,Math.floor(Number(Pe.value)||1))):d.quantity;r.selectedSellUnitPrice=L.medianUnitPrice;const Me=Math.max(1,L.medianUnitPrice*ie);r.selectedSellPrice=String(Me),Le.value=String(Me),Ge()}),we.querySelector("#btn-ge-list-submit")?.addEventListener("click",()=>{const ie=Math.floor(Number(Le?.value??r.selectedSellPrice)),Me=Pe?Math.floor(Number(Pe.value)):void 0;te("market"),o.send({type:"market_list_item",itemId:d.id,priceGold:ie,quantity:Me})})}})};const A=b.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active listings yet (${wa} slots free).</p>`:b.map(d=>{const p=Se[d.item.rarity],L=d.item.quantity>1?` ×${d.item.quantity}`:"",W=d.item.upgradeLevel>0?` +${d.item.upgradeLevel}`:"";return`
                <div class="ge-listing-card" style="border-color:${p.color}55;">
                  ${Nt(d.item.templateId,d.item.rarity,{upgradeLevel:d.item.upgradeLevel,quantity:d.item.quantity,compact:!0,viewerClassId:c.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${p.color}">${g(d.item.name)}${W}${L}</strong>
                      ${$t(d.item,c)}
                    </div>
                    <span class="ge-listing-sub">Listed for <strong style="color:var(--gold-bright)">${d.priceGold.toLocaleString()}g</strong> • ${R(d.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel="${d.id}">Cancel</button>
                </div>`}).join("");k=`
      <div>
        <h3 class="section-heading">List Item from Backpack</h3>
        ${P.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:6px 0;">No unlocked items in your Backpack to list. Unlock items in Bag to trade them.</p>':`
          <div class="compact-inspector-hint" style="margin-bottom:6px;">Tap any unlocked Backpack item below to see Price Guide &amp; list it.</div>
          <div class="compact-icon-grid" style="margin-bottom:8px;">
            ${P.map(d=>{const p=Se[d.rarity],L=nn(d),W=r.activeEquipTooltipOwner==="market"&&r.selectedSellItemId===d.id;return`
                  <button
                    type="button"
                    class="compact-icon-tile${W?" is-selected":""}"
                    data-ge-pick="${d.id}"
                    data-tt-anchor="1"
                    data-tt-owner="market"
                    data-base-border-color="${p.color}"
                    style="border-color:${W?"#ffe07d":p.color};"
                    title="${g(d.name)} • ${g(L.label)}"
                  >
                    <img src="${sa(d.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${d.upgradeLevel>0?`<span class="compact-tile-upg">+${d.upgradeLevel}</span>`:""}
                    ${d.quantity>1?`<span class="compact-tile-qty">×${d.quantity}</span>`:Hn(d,c.classId,"is-br")}
                  </button>`}).join("")}
          </div>`}
      </div>
      <div>
        <h3 class="section-heading">Your Active Listings (${b.length}/${wa})</h3>
        <div class="ge-list">${A}</div>
      </div>
    `}else if(r.marketTab==="mailbox"){const P=w.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">Your Grand Exchange Mailbox is empty. Gold from sales, filled Buy Orders &amp; 72h returns arrive here!</p>':w.map(A=>{const m=A.kind==="sale_gold"||A.kind==="buy_order_refund",d=A.kind==="sale_gold"?`${ee("coin","px-icon-xs")} +${(A.gold??0).toLocaleString()}g Sale Payout`:A.kind==="buy_order_refund"?`${ee("coin","px-icon-xs")} +${(A.gold??0).toLocaleString()}g Buy Order Refund`:A.kind==="buy_order_item"?`${ee("crate","px-icon-xs")} Bought: ${g(A.item?.name??"Item")}${(A.item?.quantity??1)>1?` ×${A.item.quantity}`:""}`:`${ee("crate","px-icon-xs")} Returned: ${g(A.item?.name??"Item")}`;return`
                <div class="ge-listing-card">
                  <div class="ge-listing-info">
                    <strong style="color:${m?"#fde047":"#7dd3fc"};">${d}</strong>
                    <span class="ge-listing-sub">${g(A.summary)}</span>
                  </div>
                  <button type="button" class="btn-primary btn-xs" data-ge-claim="${A.id}">Claim</button>
                </div>`}).join("");k=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Sales &amp; Buy Orders complete even while offline!</span>
        <button type="button" class="btn-primary btn-xs" id="btn-ge-claim-all" ${w.length===0?"disabled":""}>Claim All (${w.length})</button>
      </div>
      <div class="ge-list">${P}</div>
    `}else k=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Recent completed Realm trades (powers Price Guide)</span>
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="ge-list">${N.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No completed Grand Exchange trades recorded yet.</p>':N.map(A=>{const m=Se[A.rarity]??Se.common;return`
                <div class="ge-sale-row">
                  <img src="${sa(A.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${m.color}; font-size:0.78rem;">${g(A.itemName)}${A.quantity>1?` ×${A.quantity}`:""}</strong>
                    <div style="font-size:0.66rem; color:var(--ink-muted);">${g(A.sellerName)} → ${g(A.buyerName)}</div>
                  </div>
                  <span class="ge-price-tag">${A.priceGold.toLocaleString()}g</span>
                </div>`}).join("")}</div>
    `;t.innerHTML=`
    <div class="ge-gold-strip">
      <span>${ee("npc_exchange_clerk","px-icon-sm")} <strong>Clerk Aurelia's Grand Exchange</strong></span>
      <span style="color:var(--gold-bright); font-weight:700;">${ee("coin","px-icon-xs")} ${c.gold.toLocaleString()}g</span>
    </div>
    ${I}
    ${k}
  `,sn(t,"market"),t.querySelectorAll("[data-ge-tab]").forEach(P=>{P.addEventListener("click",()=>{te("market"),r.marketTab=P.dataset.geTab,Ft(t,o)})}),t.querySelectorAll("[data-ge-cat]").forEach(P=>{P.addEventListener("click",()=>{te("market"),r.marketCategoryFilter=P.dataset.geCat??"all",Ft(t,o)})}),t.querySelectorAll("[data-ge-sort]").forEach(P=>{P.addEventListener("click",()=>{te("market"),r.marketSort=P.dataset.geSort??"newest",Ft(t,o)})}),t.querySelector("#btn-ge-class-only")?.addEventListener("click",()=>{te("market"),r.marketClassOnly=!r.marketClassOnly,Ft(t,o)});const S=P=>{P.querySelectorAll("[data-ge-buy]").forEach(A=>{A.addEventListener("click",()=>{const m=A.dataset.geBuy,d=Number(A.dataset.gePrice??0);if(m){if(d>=250&&A.dataset.confirmed!=="1"){A.dataset.confirmed="1",A.textContent=`Confirm ${d.toLocaleString()}g?`,A.classList.add("btn-danger");return}te("market"),o.send({type:"market_buy",listingId:m})}})}),P.querySelectorAll("[data-ge-cancel]").forEach(A=>{A.addEventListener("click",()=>{const m=A.dataset.geCancel;m&&(te("market"),o.send({type:"market_cancel",listingId:m}))})}),P.querySelectorAll("[data-ge-inspect]").forEach(A=>{A.addEventListener("click",()=>{const m=A.dataset.geInspect;if(!m||!_)return;const d=A.closest(".ge-listing-card")?.querySelector("button[data-ge-inspect]")??A;r.activeEquipTooltipOwner==="market"&&r.activeEquipTooltipKey===`ge-browse:${m}`?te("market"):_(m,d)})})};S(t);const v=t.querySelector("#ge-search-input");v?.addEventListener("input",()=>{r.marketSearchQuery=v.value;const P=t.querySelector("#ge-listings-wrap");P&&(P.innerHTML=f(r.marketSearchQuery),S(P))});const E=t.querySelector("#ge-bo-search");E?.addEventListener("input",()=>{r.marketBuyOrderSearch=E.value,Ft(t,o);const P=t.querySelector("#ge-bo-search");P&&(P.focus(),P.setSelectionRange(P.value.length,P.value.length))});const K=t.querySelector("#ge-bo-select");K?.addEventListener("change",()=>{r.marketBuyOrderTemplateId=K.value;const P=a[K.value];P&&(r.marketBuyOrderPrice=String(P.medianUnitPrice)),Ft(t,o)});const Z=()=>{const P=t.querySelector("#ge-bo-qty"),A=t.querySelector("#ge-bo-price"),m=t.querySelector("#ge-bo-escrow-preview"),d=t.querySelector("#btn-ge-post-buy-order"),p=Math.max(1,Math.min(99,Math.floor(Number(P?.value)||1))),L=Math.max(1,Math.floor(Number(A?.value)||1));r.marketBuyOrderQty=p,r.marketBuyOrderPrice=A?.value??String(L);const W=p*L,B=a[r.marketBuyOrderTemplateId];m&&(m.innerHTML=`Escrow Total: <strong style="color:var(--gold-bright);">${W.toLocaleString()}g</strong>${B?` • Recent Med: ${B.medianUnitPrice.toLocaleString()}g`:""}`),d&&(d.disabled=O.length>=Kt||c.gold<W)};if(t.querySelector("#ge-bo-qty")?.addEventListener("input",Z),t.querySelector("#ge-bo-price")?.addEventListener("input",Z),t.querySelector("#btn-ge-post-buy-order")?.addEventListener("click",()=>{const P=K?.value??r.marketBuyOrderTemplateId,A=Math.max(1,Math.floor(Number(t.querySelector("#ge-bo-qty")?.value)||1)),m=Math.max(1,Math.floor(Number(t.querySelector("#ge-bo-price")?.value)||1));o.send({type:"market_place_buy_order",templateId:P,quantity:A,maxUnitPrice:m})}),t.querySelectorAll("[data-ge-cancel-order]").forEach(P=>{P.addEventListener("click",()=>{const A=P.dataset.geCancelOrder;A&&o.send({type:"market_cancel_buy_order",orderId:A})})}),t.querySelector("#btn-ge-refresh")?.addEventListener("click",()=>{o.send({type:"market_query"})}),t.querySelectorAll("[data-ge-pick]").forEach(P=>{P.addEventListener("click",()=>{const A=P.dataset.gePick,m=c.inventory.find(d=>d.id===A&&!d.locked);!m||!h||(r.activeEquipTooltipOwner==="market"&&r.activeEquipTooltipKey===`ge-sell:${A}`?te("market"):h(m,P))})}),t.querySelector("#btn-ge-claim-all")?.addEventListener("click",()=>{o.send({type:"market_claim"})}),t.querySelectorAll("[data-ge-claim]").forEach(P=>{P.addEventListener("click",()=>{const A=P.dataset.geClaim;A&&o.send({type:"market_claim",mailboxId:A})})}),r.marketTab==="sell"&&r.activeEquipTooltipOwner==="market"&&r.selectedSellItemId&&h){const P=!!document.activeElement?.closest("#equip-stat-tooltip"),A=c.inventory.find(m=>m.id===r.selectedSellItemId&&!m.locked);if(!A)te("market");else if(!P){const m=t.querySelector(`[data-ge-pick="${r.selectedSellItemId}"]`);m?h(A,m):te("market")}}else if(r.marketTab==="browse"&&r.activeEquipTooltipOwner==="market"&&r.inspectedMarketListingId&&_){const P=t.querySelector(`button[data-ge-inspect="${r.inspectedMarketListingId}"]`);P?_(r.inspectedMarketListingId,P):te("market")}}function So(t,o){const{player:c,compactPhone:i,canAssignSlayerTask:s}=o,e=c.skills.slayer??{level:1,xp:0,xpToNext:100},y=Math.min(100,Math.round(e.xp/Math.max(1,e.xpToNext)*100)),b=c.slayerPoints??0,n=c.slayerStreak??0,O=c.slayerCompletedTotal??0,w=c.slayerBlockedMonsters??[],N=new Set(c.slayerUnlocks??[]),a=c.slayerTask??null,R=c.equipment.helm?.templateId,q=R==="slayer_helm_obsidian"?{name:"Obsidian Slayer Helm",bonus:"+22% DMG & +14% CRIT"}:R==="slayer_helm_imbued"?{name:"Imbued Slayer Warhelm",bonus:"+18% DMG & +12% CRIT"}:R==="slayer_helm"?{name:"Black Slayer Helm",bonus:"+15% DMG & +10% CRIT"}:null,I=o.getNpcSpriteUrl("npc_slayer"),_=n%10===9?"Next task: 5× Streak Bonus!":n%5===4?"Next task: 3× Streak Bonus!":"5th task = 3× • 10th task = 5× Pts";let f="";if(a){const v=Math.min(100,Math.round(a.killed/Math.max(1,a.required)*100)),E=Math.max(0,a.required-a.killed);f=`
      <div class="slayer-task-card is-active">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">${a.isBossTask?"BOSS SLAYER CONTRACT • 2× PTS":"ACTIVE SLAYER CONTRACT"}${a.extended?" • EXTENDED":""}</span>
            <strong class="slayer-task-title">${ee(a.isBossTask?"crown":"npc_slayer_master","px-icon-sm")} Slay ${a.required} ${g(a.monsterName)}</strong>
            <div class="slayer-task-zone">Hunting Ground: <strong>${g(a.zoneName)}</strong> • ${E} remaining</div>
          </div>
          <span class="slayer-count-pill">${a.killed} / ${a.required}</span>
        </div>
        <div class="skill-xp-track" style="margin:6px 0;">
          <div class="skill-xp-fill" style="width:${v}%; background: linear-gradient(90deg, #e11d48, #fb7185);"></div>
        </div>
        ${q?`<div class="slayer-helm-active-note">${ee("sword_cross","px-icon-xs")} ${g(q.name)} Active: <strong>${g(q.bonus)}</strong> against ${g(a.monsterName)}!</div>`:N.has("slayer_helm")||N.has("imbued_slayer_helm")||N.has("obsidian_slayer_helm")?'<div class="slayer-helm-hint-note">Tip: Equip your Slayer Helm for bonus damage &amp; crit on this task.</div>':""}
        <div class="item-actions" style="margin-top:6px;">
          <button
            type="button"
            class="btn-secondary btn-xs"
            id="btn-slayer-skip"
            ${!s||b<Ns?"disabled":""}
            title="${s?"Reroll task without breaking your streak":"Talk to Vex the Slayer Master in Valenhold Haven to skip and receive a new task"}"
          >
            ${s?`Skip Task (${Ns} pts)`:"Skip Task (Talk to Vex)"}
          </button>
          <button type="button" class="btn-danger btn-xs" id="btn-slayer-block" ${b<Ws||w.length>=Os?"disabled":""} title="Permanently block this monster from future assignments">
            Block Monster (${Ws} pts)
          </button>
        </div>
      </div>`}else f=`
      <div class="slayer-task-card is-empty">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">NO ACTIVE CONTRACT</span>
            <strong class="slayer-task-title">${s?"Ready for your next hunt?":"Visit Vex the Slayer Master"}</strong>
            <div class="slayer-task-zone">${s?"Vex assigns monsters scaled to your Hero &amp; Slayer level.":"Speak with Vex the Slayer Master in Valenhold Haven to start a new Slayer task."}</div>
          </div>
          ${s?'<button type="button" class="btn-primary" id="btn-slayer-assign">Get Slayer Task</button>':`<span class="slayer-npc-required-pill" title="Talk to Vex the Slayer Master in Valenhold Haven to get tasks">${ee("npc_slayer_master","px-icon-xs")} Talk to Vex in Valenhold</span>`}
        </div>
      </div>`;const k=w.length>0?`
        <div class="slayer-block-bar">
          <span class="section-heading" style="margin:0;">Blocked List (${w.length}/${Os})</span>
          <div class="slayer-block-chips">
            ${w.map(v=>{const E=an[v]?.name??v;return`<button type="button" class="slayer-block-chip" data-slayer-unblock="${v}" title="Click to unblock ${g(E)}">${g(E)} ✕</button>`}).join("")}
          </div>
        </div>`:"",h=_n.map(v=>{const E=N.has(v.id);return`
      <div class="slayer-unlock-card${E?" is-owned":""}">
        <div class="slayer-unlock-top">
          <div>
            <strong>${g(v.name)}</strong>
            <span class="slayer-unlock-badge">${g(v.badge)}</span>
          </div>
          ${E?'<span class="diary-claimed-tag">Unlocked ✓</span>':`<button type="button" class="btn-primary btn-xs" data-slayer-unlock="${v.id}" ${b<v.cost?"disabled":""}>Unlock (${v.cost} pts)</button>`}
        </div>
        ${i?"":`<div class="item-stats-line">${g(v.description)}</div>`}
      </div>`}).join(""),S=En.map(v=>{const E=na[v.templateId];if(!E)return"";const K=E.defaultRarity??(v.templateId==="safe_charm"?"rare":"uncommon"),Z=Se[K],P=!!(v.requiresUnlock&&!N.has(v.requiresUnlock)),A=!P&&b>=v.pointCost,m=E.kind==="equipment"&&E.slot&&E.baseStats?ka(c,E.baseStats,E.slot,i):"";return`
      <div class="item-card item-card-with-sprite" style="border-color:${Z.color}55;">
        ${Nt(v.templateId,K,{compact:!0,viewerClassId:c.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${Z.color}">${g(E.name)}</span>
            <span class="item-card-pills">
              ${$t(E,c)}
              <span class="item-rarity-pill" style="color:#fb7185;">${v.pointCost} Pts</span>
            </span>
          </div>
          <div class="item-stats-line">${g(v.note)}</div>
          ${m}
          <div class="item-actions">
            <button type="button" class="btn-secondary btn-xs" data-slayer-buy="${v.templateId}" ${A?"":"disabled"}>
              ${P?`${ee("lock","px-icon-xs")} Unlock Mastery First`:`Redeem (${v.pointCost} pts)`}
            </button>
          </div>
        </div>
      </div>`}).join("");t.innerHTML=`
    <div class="slayer-hero-banner">
      ${I?`<img src="${I}" alt="Vex" class="slayer-vex-portrait" draggable="false" />`:""}
      <div class="slayer-hero-meta">
        <div class="slayer-hero-top">
          <strong>Slayer Lv.${e.level}</strong>
          <span class="slayer-pts-pill">${ee("npc_slayer_master","px-icon-xs")} ${b} Slayer Pts</span>
        </div>
        <div class="skill-xp-track" style="margin:3px 0;">
          <div class="skill-xp-fill" style="width:${y}%; background: linear-gradient(90deg, #be123c, #fb7185);"></div>
        </div>
        <div class="slayer-stats-sub">
          <span>XP ${e.xp}/${e.xpToNext}</span>
          <span>•</span>
          <span>Streak: <strong>${n}</strong></span>
          <span>•</span>
          <span>Done: <strong>${O}</strong></span>
        </div>
        ${i?"":`<div class="slayer-milestone-hint">${_}</div>`}
      </div>
    </div>

    ${f}
    ${k}

    <div>
      <h3 class="section-heading">Slayer Mastery Unlocks</h3>
      <div style="display:flex; flex-direction:column; gap:6px;">${h}</div>
    </div>

    <div>
      <h3 class="section-heading">Vex's Slayer Point Rewards</h3>
      <div style="display:flex; flex-direction:column; gap:7px;">${S}</div>
    </div>
  `,t.querySelector("#btn-slayer-assign")?.addEventListener("click",()=>{o.send({type:"slayer_assign_task"})}),t.querySelector("#btn-slayer-skip")?.addEventListener("click",()=>{o.send({type:"slayer_skip_task"})}),t.querySelector("#btn-slayer-block")?.addEventListener("click",()=>{o.send({type:"slayer_block_task"})}),t.querySelectorAll("[data-slayer-unblock]").forEach(v=>{v.addEventListener("click",()=>{const E=v.dataset.slayerUnblock;E&&o.send({type:"slayer_unblock_monster",monsterTemplateId:E})})}),t.querySelectorAll("[data-slayer-unlock]").forEach(v=>{v.addEventListener("click",()=>{const E=v.dataset.slayerUnlock;E&&o.send({type:"slayer_buy_unlock",unlockId:E})})}),t.querySelectorAll("[data-slayer-buy]").forEach(v=>{v.addEventListener("click",()=>{const E=v.dataset.slayerBuy;E&&o.send({type:"slayer_buy_reward",templateId:E})})})}const Js=new Set(Object.keys(qe)),en=new WeakMap;function Mo(t,o){const c=en.get(t);if(c&&t.querySelector("#wm-scroll-wrap")){c.ctx=o,c.syncView(!1);return}t.innerHTML=`
    <div class="worldmap-viewport-stage" id="wm-scroll-wrap">
      <div class="worldmap-canvas worldmap-outgoing-canvas" id="wm-outgoing" aria-hidden="true" hidden></div>
      <div class="worldmap-canvas" id="wm-canvas" role="region" aria-label="World Map"></div>
      <div class="worldmap-pin-layer" id="wm-pin-layer"></div>

      <div class="wm-hud-top-left" id="wm-hud-top-left"></div>
      <div class="wm-hud-top-center" id="wm-hud-top-center"></div>

      <div class="wm-hud-top-right" role="toolbar" aria-label="Map Controls">
        <button
          type="button"
          class="wm-overlay-btn wm-close-btn"
          id="btn-wm-close"
          aria-label="Close World Map"
          title="Close Map (Esc / M)"
        >✕</button>
        <div class="wm-zoom-stack" role="group" aria-label="Map Zoom Controls">
          <button
            type="button"
            class="wm-overlay-btn wm-zoom-step-btn"
            id="btn-wm-zoom-in"
            aria-label="Zoom In"
            title="Zoom In"
          >+</button>
          <button
            type="button"
            class="wm-overlay-btn wm-zoom-step-btn"
            id="btn-wm-zoom-out"
            aria-label="Zoom Out"
            title="Zoom Out"
          >−</button>
        </div>
      </div>

      <div class="wm-hud-bottom-left" id="wm-hud-bottom-left"></div>
      <div class="wm-hud-bottom-plaque" id="wm-hud-bottom-plaque"></div>
    </div>
  `;const i=t.querySelector("#wm-scroll-wrap"),s=t.querySelector("#wm-outgoing"),e=t.querySelector("#wm-canvas"),y=t.querySelector("#wm-pin-layer"),b=t.querySelector("#wm-hud-top-left"),n=t.querySelector("#wm-hud-top-center"),O=t.querySelector("#wm-hud-bottom-left"),w=t.querySelector("#wm-hud-bottom-plaque"),N=t.querySelector("#btn-wm-close"),a=t.querySelector("#btn-wm-zoom-in"),R=t.querySelector("#btn-wm-zoom-out");let q=o,I=Math.max(ge,Math.min(Ia,r.worldMapZoom||1)),_=Number.isFinite(r.worldMapFocusX)?r.worldMapFocusX:.5,f=Number.isFinite(r.worldMapFocusY)?r.worldMapFocusY:.5,k=1312,h=720,S=1312,v=720,E=0,K=0,Z=[],P=null,A=null,m=null,d=null,p=0,L=!1,W=!1,B=null,Q=null,Y=!1,ne=0,C=0,V=0,J=0,oe=0,st="",we="",Le="",Pe=null,Ge=0,ie=Qs(),Me=0,kt=0,Zt=0,Ht=0,Dt=0,nt=0,ot=0,it=!1,Yt=!1,lt=0,St=0,rs=1,xa=.5,La=.5,Pa=0,cs=0,ds=0,Mt=null,ps=0,us=0,ia=0,la=0,ra=0,It=0,Tt=0,xt=!1;const un=340,Gt=()=>ie.mode!=="idle"||Mt!==null,Lt=()=>performance.now()<Ge,_e=l=>{r.worldMapInteracting=l},Oe=()=>r.worldMapLayer??"region",Ze=l=>l==="continent"?uo:l==="region"?mo:Ia,Ae=(l=!0)=>{if(S=Math.max(1,i.clientWidth||window.innerWidth||1312),v=Math.max(1,i.clientHeight||window.innerHeight||720),l){const T=i.getBoundingClientRect();E=T.left,K=T.top}const $=go(S,v);k=$.baseW,h=$.baseH;const u=`${k.toFixed(2)}px`,x=`${h.toFixed(2)}px`;e.style.width!==u&&(e.style.width=u),e.style.height!==x&&(e.style.height=x),s.style.width!==u&&(s.style.width=u),s.style.height!==x&&(s.style.height=x)},mn=l=>{const $=Oe(),u=$==="zone"&&l>=Ia-.04,x=$==="continent"&&l<=ge+.02;m!==u&&(m=u,a.disabled=u),d!==x&&(d=x,R.disabled=x)},_a=(l,$,u)=>{const x=Wt(S,v,k,h,l,$,u);e.style.transform=`translate3d(${x.tx.toFixed(2)}px, ${x.ty.toFixed(2)}px, 0) scale(${l.toFixed(4)})`;for(let U=0;U<Z.length;U++){const G=Z[U],j=fo(x.tx,x.ty,k,h,l,G.mx,G.my);G.el.style.transform=`translate3d(${j.vx.toFixed(1)}px, ${j.vy.toFixed(1)}px, 0) translate(-50%, ${G.anchorY})`}const T=l>1.03||x.canPanX||x.canPanY;P!==T&&(P=T,i.classList.toggle("is-zoomed",T),e.classList.toggle("is-zoomed",T),y.classList.toggle("is-zoomed",T));const H=l>=1.28;A!==H&&(A=H,y.classList.toggle("is-detail-zoom",H)),mn(l)},ms=()=>{Q=null,s.hidden=!0,s.innerHTML="",s.style.opacity="",e.style.opacity="",y.style.opacity=""},Ue=(l=!0)=>{B=null,Y=!1,ne=0,C=0,!l&&Q&&ms(),!Gt()&&!Q&&_e(!1)},gs=l=>{if(p=0,!i.isConnected){_e(!1);return}let $=!1;if(B){const x=Math.min(1,Math.max(0,(l-B.startAt)/Math.max(1,B.durationMs))),T=1-Math.pow(1-x,3);I=B.fromScale+(B.toScale-B.fromScale)*T,_=B.fromFx+(B.toFx-B.fromFx)*T,f=B.fromFy+(B.toFy-B.fromFy)*T,r.worldMapZoom=I,r.worldMapFocusX=_,r.worldMapFocusY=f,L=!0,W=!1,x>=1?(B=null,!Gt()&&!Y&&!Q&&_e(!1)):$=!0}if(Y){const x=Math.min(32,Math.max(1,l-V));V=l;const T=Math.pow(.92,x/16);if(ne*=T,C*=T,Math.hypot(ne,C)<.018)Y=!1,!Gt()&&!Q&&_e(!1);else{const H=_,U=f,G=wt(S,v,k,h,I,_-ne*x/Math.max(1,k*I),f-C*x/Math.max(1,h*I),{allowElastic:!1,minScale:ge,maxScale:Ze(Oe())});_=G.fx,f=G.fy,r.worldMapFocusX=_,r.worldMapFocusY=f,Math.abs(_-H)<1e-5&&(ne*=.35),Math.abs(f-U)<1e-5&&(C*=.35),L=!0,W=!1,$=!0}}let u=I;if(Q){const x=Q,T=Math.min(1,Math.max(0,(l-x.startAt)/Math.max(1,x.durationMs))),H=js({progress:T,direction:x.direction,outgoingStartScale:x.outStartScale,incomingTargetScale:x.isLivePinch?I:x.inTargetScale,isLivePinch:x.isLivePinch}),U=Wt(S,v,k,h,H.outgoingScale,x.outFx,x.outFy);s.style.transform=`translate3d(${U.tx.toFixed(2)}px, ${U.ty.toFixed(2)}px, 0) scale(${H.outgoingScale.toFixed(4)})`,s.style.opacity=H.outgoingOpacity.toFixed(3),u=H.incomingScale,e.style.opacity=H.incomingOpacity.toFixed(3),y.style.opacity=H.pinOpacity.toFixed(3),L=!0,T>=1?(ms(),u=I,!Gt()&&!Y&&!B&&_e(!1)):$=!0}if(L){L=!1;const x=Oe(),T=W,H=wt(S,v,k,h,I,_,f,{allowElastic:T,minScale:T?aa:ge,maxScale:Ze(x)});I=H.scale,_=H.fx,f=H.fy,r.worldMapZoom=I,r.worldMapFocusX=_,r.worldMapFocusY=f,_a(Q?u:I,_,f)}$&&(p=requestAnimationFrame(gs))},rt=(l=!1)=>{L=!0,W=l,p||(p=requestAnimationFrame(gs))},Ea=(l=!1)=>{if(!i.isConnected)return;(S<=1||v<=1)&&Ae(!0);const $=Oe(),u=wt(S,v,k,h,I,_,f,{allowElastic:l,minScale:l?aa:ge,maxScale:Ze($)});I=u.scale,_=u.fx,f=u.fy,r.worldMapZoom=I,r.worldMapFocusX=_,r.worldMapFocusY=f,_a(I,_,f)},Xe=(l,$,u,x=240)=>{const T=Oe(),H=wt(S,v,k,h,l,$,u,{allowElastic:!1,minScale:ge,maxScale:Ze(T)});Y=!1,B={startAt:performance.now(),durationMs:x,fromScale:I,fromFx:_,fromFy:f,toScale:H.scale,toFx:H.fx,toFy:H.fy},_e(!0),rt(!1)},gn=()=>{if(!e.firstElementChild)return null;s.innerHTML="";const l=e.querySelector("#wm-zone-canvas");if(l&&l.width>0&&l.height>0){const $=document.createElement("canvas");$.className="worldmap-zone-canvas",$.width=l.width,$.height=l.height,$.getContext("2d")?.drawImage(l,0,0),s.appendChild($)}else{const $=e.querySelector(".worldmap-parchment-img");if(!$)return null;s.appendChild($.cloneNode(!0));const u=e.querySelector(".worldmap-parchment-vignette");u&&s.appendChild(u.cloneNode(!0))}return s.hidden=!1,{outStartScale:I,outFx:_,outFy:f}},Ca=l=>!!(l&&(l.startsWith("valenhold_")||Ds[l])),Ke=l=>l.startsWith("valenhold_")?"valenhold":Ds[l]??l,ct=()=>{const{player:l}=q,$=Ca(l.zoneId),u=Ke(l.zoneId),x=Ja(u);r.worldMapLayer||(r.worldMapLayer="region",r.worldMapRegionId=x.id,r.worldMapZoneViewId=fe[u]?u:"valenhold");const T=r.worldMapRegionId&&Fe[r.worldMapRegionId]||x,H=r.worldMapZoneViewId&&qe[r.worldMapZoneViewId]?r.worldMapZoneViewId:T.zoneIds.find(U=>!!qe[U])??"valenhold";return{isValenholdInterior:$,effectiveMapZoneId:u,currentRegion:x,activeRegion:T,activeZoneId:H,activeLayer:r.worldMapLayer}},qa=l=>{const $=Ke(l),u=qe[$]?.map??qe.valenhold?.map,x=u?.portals.find(T=>T.targetZoneId===l);return x?{x:x.x,y:x.y}:{x:u?.spawnX??22,y:u?.spawnY??17}},fn=()=>{const{isValenholdInterior:l,effectiveMapZoneId:$,currentRegion:u,activeRegion:x,activeZoneId:T,activeLayer:H}=ct();if(H==="continent"){const G=(r.selectedWorldMapRegionId?Fe[r.selectedWorldMapRegionId]:null)??u;return{fx:G.continentX/100,fy:G.continentY/100}}if(H==="region"){const U=r.selectedWorldMapZoneId&&x.zoneIds.includes(r.selectedWorldMapZoneId)?fe[r.selectedWorldMapZoneId]:null,G=x.zoneIds.includes($)?fe[$]:fe[T],j=U??G;if(j)return{fx:j.regionX/100,fy:j.regionY/100}}else if(H==="zone"&&Pe&&$===T){const U=l?qa(q.player.zoneId):{x:q.player.x,y:q.player.y},G=vt(Pe,U.x,U.y);return{fx:G.leftPct/100,fy:G.topPct/100}}return{fx:.5,fy:.5}},Ve=(l,$={})=>{te("world_map"),Ue(!1);const u=$.swapDir?gn():null;if(r.worldMapLayer=l,r.selectedWorldMapRegionId=null,$.regionId&&Fe[$.regionId]&&(r.worldMapRegionId=$.regionId),$.zoneId&&fe[$.zoneId]&&(r.worldMapZoneViewId=$.zoneId,r.worldMapRegionId=Ja($.zoneId).id),$.subArea!==void 0?r.worldMapSubAreaHighlight=$.subArea:l!=="zone"&&(r.worldMapSubAreaHighlight=null),I=$.scale??ge,_=$.fx??.5,f=$.fy??.5,r.worldMapZoom=I,r.worldMapFocusX=_,r.worldMapFocusY=f,r.worldMapLastTransitionAt=performance.now(),dt(!1),u&&$.swapDir){const x=wt(S,v,k,h,I,_,f,{allowElastic:!!$.isLivePinch,minScale:$.isLivePinch?aa:ge,maxScale:Ze(l)});I=x.scale,_=x.fx,f=x.fy,Q={startAt:performance.now(),durationMs:$.isLivePinch?220:320,direction:$.swapDir,outStartScale:u.outStartScale,outFx:u.outFx,outFy:u.outFy,inTargetScale:I,isLivePinch:!!$.isLivePinch},_e(!0);const T=js({progress:0,direction:Q.direction,outgoingStartScale:Q.outStartScale,incomingTargetScale:Q.inTargetScale,isLivePinch:Q.isLivePinch}),H=Wt(S,v,k,h,T.outgoingScale,u.outFx,u.outFy);s.style.transform=`translate3d(${H.tx.toFixed(2)}px, ${H.ty.toFixed(2)}px, 0) scale(${T.outgoingScale.toFixed(4)})`,s.style.opacity="1",e.style.opacity="0",y.style.opacity="0",_a(T.incomingScale,_,f),rt(!!$.isLivePinch)}},fs=(l,$,u)=>{St=Math.max(18,u),rs=I;const x=os(S,v,k,h,I,_,f,l,$);xa=x.mx,La=x.my},ca=(l,$,u,x,T)=>{const H=performance.now();if(x==="continuous"&&H-r.worldMapLastTransitionAt<un)return!1;const U=ct(),G=ho({layer:U.activeLayer,regionId:U.activeRegion.id,zoneId:U.activeZoneId,scale:l,focusX:$,focusY:u,trigger:x,selectedRegionId:r.selectedWorldMapRegionId,selectedZoneId:r.selectedWorldMapZoneId,currentZoneId:U.effectiveMapZoneId,validZoneIds:Js});return G?(Ve(G.nextLayer,{regionId:G.nextRegionId,zoneId:G.nextZoneId,scale:G.nextScale,fx:G.nextFocusX,fy:G.nextFocusY,swapDir:G.direction,isLivePinch:!!T}),T&&fs(T.midX,T.midY,T.dist),!0):!1},Ra=(l,$)=>{const{player:u,parties:x,friends:T,serverNow:H,worldBoss:U,miniEvent:G}=q,j=fe[l];if(!j)return;const Te=new Set(u.discoveredZones??["valenhold"]);Te.add("valenhold"),fe[u.zoneId]&&Te.add(u.zoneId);const ye=Ke(u.zoneId),He=!fe[ye],Ie=Math.max(0,Math.ceil(((u.fastTravelReadyAt??0)-H)/1e3));r.selectedWorldMapZoneId=l;const Je=Te.has(j.id),Ee=!!(j.requiresQuestUnlock&&!es(u,j.requiresQuestUnlock)),xe=ye===j.id,ce=ye==="valenhold"?0:Hs,Et=!He&&!xe&&Je&&!Ee&&Ie===0&&(ce===0||u.gold>=ce);let Be=g(`Fast Travel (${ce===0?"Free":`${ce}g`})`);He?Be="Exit Dungeon First":xe?Be="Current Zone":Ee?Be=`${ee("lock","px-icon-xs")} Quest Sealed`:Je?Ie>0&&(Be=`Waystone (${Ie}s)`):Be="Walk Here Once";const Xt=u.partyId?x.find(le=>le.id===u.partyId)??null:null,et=[];if(Xt)for(const le of Xt.members){if(le.id===u.id)continue;Ke(le.zoneId)===j.id&&et.push(le.name)}const Vt=T.filter(le=>le.online&&le.zoneId&&Ke(le.zoneId)===j.id),Oa=u.slayerTask&&u.slayerTask.killed<u.slayerTask.required?u.slayerTask.zoneId:null;let De="";if(U&&U.zoneId===j.id)if(U.state==="active"){const le=Math.max(0,Math.ceil((U.expiresAt-H)/1e3)),tt=Math.max(0,Math.min(100,Math.round(U.hp/Math.max(1,U.maxHp)*100)));De=`<div class="wm-wb-callout is-active">${ee("crown","px-icon-sm")} <strong>WORLD BOSS LIVE:</strong> ${g(U.bossName)} (Lv.${U.level}) • ${tt}% HP • ${Math.floor(le/60)}m ${le%60}s left</div>`}else if(U.state==="upcoming"){const le=Math.max(0,Math.ceil((U.startsAt-H)/1e3));De=`<div class="wm-wb-callout">${ee("crown","px-icon-sm")} <strong>WORLD BOSS ARRIVING IN ${le}s:</strong> ${g(U.bossName)} (Lv.${U.level})</div>`}else{const le=Math.max(0,Math.ceil((U.nextSpawnAt-H)/1e3)),tt=Math.floor(le/60),jt=le%60;De=`<div class="wm-wb-callout" style="opacity:0.85;">${ee("crown","px-icon-sm")} Next World Boss: <strong>${g(U.bossName)}</strong> in ${tt}m ${String(jt).padStart(2,"0")}s</div>`}let ut="";if(G&&G.state==="active"&&G.zoneId===j.id){const le=Math.max(0,Math.ceil((G.endsAt-H)/1e3));ut=`<div class="wm-event-callout" style="border-color:${G.accentColor}88;">${ee(ns(G.skill),"px-icon-sm")} <strong style="color:${G.accentColor};">${g(G.name)} LIVE:</strong> +${G.bonusXpPct}% ${g(G.skill.toUpperCase())} XP • ${Math.floor(le/60)}m ${String(le%60).padStart(2,"0")}s left</div>`}const ue=q.activeWaypointZoneId===j.id,ke=q.onSetWaypoint&&!xe?`<button type="button" class="btn-secondary btn-xs" id="btn-set-waypoint">${ue?"✕ Waypoint":"✦ Waypoint"}</button>`:"",Za=!!qe[j.id]?'<button type="button" class="btn-secondary btn-xs wm-drill-btn" id="btn-view-zone-map">Zoom to Zone →</button>':"",ua=`
      <div class="equip-tooltip-title-row">
        <strong style="color:${j.accentColor}; font-size:0.84rem;">${g(j.name)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="equip-tooltip-badges">
        ${j.era?`<span class="item-rarity-pill" style="color:${j.accentColor}; border-color:${j.accentColor}66;">Era ${j.era}</span>`:""}
        <span class="item-rarity-pill">${g(j.levelLabel)}</span>
        ${xe?'<span class="item-rarity-pill" style="color:#6ee787;">You Are Here</span>':""}
        ${ue?'<span class="item-rarity-pill" style="color:#38bdf8; border-color:rgba(56,189,248,0.55);">✦ Waypoint</span>':""}
      </div>
      <div class="equip-tooltip-stats">${g(j.subtitle)}</div>
      <div class="worldmap-activities" style="margin:2px 0;">
        ${j.activities.map(le=>`<span class="worldmap-act-chip">${g(le)}</span>`).join("")}
      </div>
      ${De}
      ${ut}
      ${Vt.length>0?`<div style="font-size:0.68rem; color:#5eead4;">Friends Online Here: <strong>${g(Vt.map(le=>le.name).join(", "))}</strong></div>`:""}
      ${et.length>0?`<div style="font-size:0.68rem; color:#6ee787;">Party Allies Here: <strong>${g(et.join(", "))}</strong></div>`:""}
      ${Oa===j.id&&u.slayerTask?`<div style="font-size:0.68rem; color:#fda4af;">${ee("npc_slayer_master","px-icon-xs")} Active Slayer Target: <strong>${g(u.slayerTask.monsterName)} (${u.slayerTask.killed}/${u.slayerTask.required})</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${Za}
        ${ke}
        <button type="button" class="btn-primary btn-xs" id="btn-fast-travel" ${Et?"":"disabled"}>
          ${Be}
        </button>
      </div>`;oa({owner:"world_map",key:`worldmap:${l}`,anchorEl:$,html:ua,borderColor:j.accentColor,preferredSide:"right",wide:!0,ariaLabel:j.name,bindEvents:le=>{le.querySelector("[data-close-tt]")?.addEventListener("click",()=>{te("world_map")}),le.querySelector("#btn-view-zone-map")?.addEventListener("click",()=>{Ve("zone",{zoneId:j.id,subArea:null,swapDir:"in"})}),le.querySelector("#btn-set-waypoint")?.addEventListener("click",()=>{te("world_map"),q.onSetWaypoint?.(ue?null:j.id)}),le.querySelector("#btn-fast-travel")?.addEventListener("click",()=>{te("world_map"),q.send({type:"fast_travel",targetZoneId:j.id})})}})},ys=l=>l.replace(/_/g," ").replace(/\b\w/g,$=>$.toUpperCase()),bs=(l,$,u,x,T,H)=>{if(r.activeEquipTooltipOwner==="world_map"&&r.activeEquipTooltipKey===l){te("world_map");return}const U=`
      <div class="equip-tooltip-title-row">
        <strong style="color:${T}; font-size:0.82rem;">${g($)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="equip-tooltip-badges">
        <span class="item-rarity-pill" style="color:${T}; border-color:${T}66;">${g(u)}</span>
      </div>
      <div class="equip-tooltip-stats">${x}</div>`;oa({owner:"world_map",key:l,anchorEl:H,html:U,borderColor:T,preferredSide:"right",ariaLabel:$,bindEvents:G=>{G.querySelector("[data-close-tt]")?.addEventListener("click",()=>{te("world_map")})}})},dt=(l=!1,$)=>{const{player:u,parties:x,friends:T,nearbyPlayers:H,serverNow:U,worldBoss:G,miniEvent:j,compactPhone:Te}=q,ye=new Set(u.discoveredZones??["valenhold"]);ye.add("valenhold"),fe[u.zoneId]&&ye.add(u.zoneId);const{isValenholdInterior:He,effectiveMapZoneId:Ie,currentRegion:Je,activeRegion:Ee,activeZoneId:xe,activeLayer:ce}=ct(),Et=!fe[Ie],Be=fe[xe]??fe.valenhold,Xt=u.partyId?x.find(M=>M.id===u.partyId)??null:null,et=new Map,Vt=new Set;if(Xt)for(const M of Xt.members){if(M.id===u.id)continue;Vt.add(M.id);const z=Ke(M.zoneId),X=et.get(z)??[];X.push(M.name),et.set(z,X)}const Oa=T.filter(M=>M.online),De=new Map;for(const M of Oa){const z=M.zoneId?Ke(M.zoneId):"";if(!z)continue;const X=De.get(z)??[];X.push(M),De.set(z,X)}const ut=r.locatedFriendName?.trim().toLowerCase()??null,ue=ut?T.find(M=>M.name.toLowerCase()===ut)??null:null,ke=ue&&ue.online&&ue.zoneId?Ke(ue.zoneId):null,Ct=!!(ke&&fe[ke]),Za=Ct&&ke?Ja(ke).id:null,ua=M=>{if(!M.online||!M.zoneId)return null;if(Ca(M.zoneId))return qa(M.zoneId);if(M.zoneId===u.zoneId&&M.playerId){const X=H.find(F=>F.id===M.playerId);if(X)return{x:X.x,y:X.y}}if(typeof M.x=="number"&&typeof M.y=="number")return{x:M.x,y:M.y};const z=qe[M.zoneId];return z?{x:z.map.spawnX,y:z.map.spawnY}:null},le=u.slayerTask&&u.slayerTask.killed<u.slayerTask.required?u.slayerTask.zoneId:null,tt=G&&(G.state==="active"||G.state==="upcoming")?G.zoneId:null,jt=j&&j.state==="active"?j.zoneId:null,Ts=M=>{const z=M==="npc_job_instructor"?Nn(u.classId):M;for(const[X,F]of Object.entries(ea))if(F.npcs.some(ae=>ae.id===z))return X.startsWith("valenhold_")?"valenhold":X;return null},je=Rn(u);let at=null,Ha="";if(je){const M=An(u,je.id);if(M.status==="not_started")at=Ts(je.startNpcId)??(je.startZoneId.startsWith("valenhold_")?"valenhold":je.startZoneId),Ha=`${je.name} — Speak to ${je.startNpcName}`;else if(M.status==="in_progress"){const z=je.stages[M.stage],X=z?.objective;X&&(Ha=`${je.name} — ${z.objectiveLabel}`,X.kind==="talk_npc"||X.kind==="deliver_item"?at=Ts(X.npcId)??"valenhold":X.kind==="upgrade_item"||X.kind==="complete_pq"?at="valenhold":"zoneId"in X&&X.zoneId&&(at=X.zoneId.startsWith("valenhold_")?"valenhold":X.zoneId))}}const xs=M=>{const X=[...ea[M]?.npcs??[]];if(M==="valenhold")for(const[he,pe]of Object.entries(ea))he.startsWith("valenhold_")&&X.push(...pe.npcs);let F=!1,ae=!1,re=!1,de=!1,be=!1;for(const he of X){const pe=Jt(u,he.id);pe&&(pe.storyLine==="main"&&pe.kind==="turnin"?F=!0:pe.storyLine==="main"&&pe.kind==="available"?ae=!0:pe.kind==="turnin"?re=!0:pe.kind==="available"&&pe.storyLine==="hunt"?de=!0:pe.kind==="available"&&(be=!0))}return F?"main_turnin":ae?"main_avail":re?"turnin":de?"hunt":be?"avail":at===M?"main_obj":null},Ls=M=>{switch(M){case"main_turnin":return'<span class="wm-badge wm-badge-main" title="Main Story Turn-In Ready">★?</span>';case"main_avail":return'<span class="wm-badge wm-badge-main" title="Main Story Available">★!</span>';case"turnin":return'<span class="wm-badge wm-badge-turnin" title="Quest Turn-In Ready">?</span>';case"hunt":return'<span class="wm-badge wm-badge-hunt" title="Hunting Bounty Available">!</span>';case"avail":return'<span class="wm-badge wm-badge-quest" title="Quest Available">!</span>';case"main_obj":return`<span class="wm-badge wm-badge-main" title="${g(Ha||"Main Story Objective")}">★</span>`;default:return""}},Da=Math.max(0,Math.ceil(((u.homeTeleportReadyAt??0)-U)/1e3)),ma=Math.max(0,Math.ceil(((u.fastTravelReadyAt??0)-U)/1e3)),Ya=u.inventory.find(M=>M.templateId==="town_return_scroll"),Ps=Bn(u,"town_return_scroll"),_s=`${ce}:${Ee.id}:${xe}`;_s!==st&&(I=Math.max(ge,Math.min(Ze(ce),r.worldMapZoom||1)),_=Number.isFinite(r.worldMapFocusX)?r.worldMapFocusX:.5,f=Number.isFinite(r.worldMapFocusY)?r.worldMapFocusY:.5,st=_s);const Es=Array.from(ye).sort().join(",");let ga="",mt="",qt="",Ga="",fa=`Continent of ${as} World Map`,Rt=null,ya={},At=null;Pe=null;const ze=ce==="continent"&&r.selectedWorldMapRegionId?Fe[r.selectedWorldMapRegionId]??null:null;if(ce==="continent"){fa=`Continent of ${as} — 7 Regions`;const M=ze?.id??Je.id;if(mt=`continent:${Es}:${M}:${ze?.id??""}`,mt!==we&&(ga=Un(ye,M,ze?.id??null)),qt=Ot.map(z=>{const X=z.zoneIds.map(se=>fe[se]).filter(Boolean),F=Je.id===z.id,ae=ze?.id===z.id,de=z.zoneIds.filter(se=>ye.has(se)).length>0,be=z.zoneIds.reduce((se,me)=>se+(et.get(me)?.length??0),0),he=z.zoneIds.reduce((se,me)=>se+(De.get(me)?.length??0),0),pe=Za===z.id&&!!ue?.online,Qe=!!(tt&&z.zoneIds.includes(tt)),Bt=!!(jt&&z.zoneIds.includes(jt)),zt=!!(at&&z.zoneIds.includes(at)),ft=!!(q.activeWaypointZoneId&&z.zoneIds.includes(q.activeWaypointZoneId)),yt=!!(le&&z.zoneIds.includes(le)),bt=["main_turnin","main_avail","turnin","hunt","avail","main_obj"];let Ne=null;for(const se of z.zoneIds){const me=xs(se);me&&(!Ne||bt.indexOf(me)<bt.indexOf(Ne))&&(Ne=me)}const ht=[pe?`<span class="wm-badge wm-badge-friend" title="Located Friend: ${g(ue.name)}">${g(ue.name)}</span>`:"",F?`<span class="wm-badge wm-badge-you" title="You are in ${g(z.name)}">YOU</span>`:"",ft?'<span class="wm-badge wm-badge-waypoint" title="Active Waypoint">✦</span>':"",Qe?`<span class="wm-badge wm-badge-wb" title="World Boss: ${g(G.bossName)}">${ee("crown","px-icon-xs")}</span>`:"",Bt?`<span class="wm-badge wm-badge-event" title="World Event">${ee(ns(j.skill),"px-icon-xs")}</span>`:"",be>0?`<span class="wm-badge wm-badge-party" title="${be} party allies">P×${be}</span>`:"",!pe&&he>0?`<span class="wm-badge wm-badge-friend" title="${he} online friend(s)">F×${he}</span>`:"",yt?`<span class="wm-badge wm-badge-slayer" title="Slayer Task">${ee("npc_slayer_master","px-icon-xs")}</span>`:"",Ls(Ne)].filter(Boolean).join(""),Qt=Gs(z.id==="heartland_valleys"?"town":"region",z.id),D=`${z.levelLabel} • ${X.length} ${X.length===1?"Map":"Maps"}`;return`
          <button
            type="button"
            class="worldmap-node wm-region-node${F?" is-current":""}${ae?" is-selected":""}${zt?" is-main-story":""}${Qe?" is-wb-zone":""}${pe?" is-friend-located":""}${de?"":" is-undiscovered"}"
            data-map-region="${z.id}"
            data-pin-x="${z.continentX}"
            data-pin-y="${z.continentY}"
            data-pin-anchor="-44%"
            style="--zone-accent:${z.accentColor};"
            title="${g(z.name)} — ${g(z.subtitle)} (Pinch or double-tap to zoom in)"
          >
            ${ht?`<span class="worldmap-node-badges">${ht}</span>`:""}
            <span class="worldmap-pin-medallion">${Qt}</span>
            <span class="worldmap-ribbon wm-region-ribbon">
              <span class="worldmap-node-name">${g(z.name)}</span>
              <span class="worldmap-region-sub">${g(D)}</span>
            </span>
          </button>`}).join(""),ze){const z=ze.zoneIds.length,X=Te?`${ze.levelLabel} • ${z} ${z===1?"Map":"Maps"}`:`${ze.eraLabel} • ${ze.levelLabel} • ${z} ${z===1?"Map":"Maps"}`;Ga=`
          <div class="wm-region-plaque" style="--region-accent:${ze.accentColor};">
            <div class="wm-region-plaque-info">
              <span class="wm-region-plaque-swatch" aria-hidden="true"></span>
              <div class="wm-region-plaque-text">
                <span class="wm-region-plaque-title">${g(ze.name)}</span>
                <span class="wm-region-plaque-meta">${g(X)}</span>
              </div>
            </div>
            <div class="wm-region-plaque-actions">
              <button type="button" class="wm-region-enter-btn" id="btn-wm-enter-region" data-enter-region="${ze.id}">
                Zoom In ▸
              </button>
              <button type="button" class="wm-region-close-btn" id="btn-wm-deselect-region" aria-label="Clear highlight" title="Clear highlight">✕</button>
            </div>
          </div>`}}else if(ce==="region"){fa=`${Ee.name} Territory Map`;const M=Ee.zoneIds.map(F=>fe[F]).filter(Boolean);mt=`region:${Ee.id}:${Es}`,mt!==we&&(ga=Xn(Ee,ye,null));const z=M.map(F=>{const ae=Ie===F.id,re=r.activeEquipTooltipOwner==="world_map"&&r.selectedWorldMapZoneId===F.id,de=ye.has(F.id),be=!!(F.requiresQuestUnlock&&!es(u,F.requiresQuestUnlock)),he=et.get(F.id)??[],pe=De.get(F.id)??[],Qe=!!(ue?.online&&ke===F.id),Bt=le===F.id,zt=tt===F.id,ft=jt===F.id,yt=q.activeWaypointZoneId===F.id,bt=at===F.id,Ne=Ls(xs(F.id)),ht=[Qe?`<span class="wm-badge wm-badge-friend" title="Located Friend: ${g(ue.name)}">${g(ue.name)}</span>`:"",ae?'<span class="wm-badge wm-badge-you" title="You are here">YOU</span>':"",yt?'<span class="wm-badge wm-badge-waypoint" title="Active Compass Waypoint">✦</span>':"",zt?`<span class="wm-badge wm-badge-wb" title="World Boss: ${g(G.bossName)}">${ee("crown","px-icon-xs")}</span>`:"",ft?`<span class="wm-badge wm-badge-event" title="World Event: ${g(j.name)}">${ee(ns(j.skill),"px-icon-xs")}</span>`:"",he.length>0?`<span class="wm-badge wm-badge-party" title="Party: ${g(he.join(", "))}">P×${he.length}</span>`:"",!Qe&&pe.length>0?`<span class="wm-badge wm-badge-friend" title="Friends: ${g(pe.map(D=>D.name).join(", "))}">F×${pe.length}</span>`:"",Bt?`<span class="wm-badge wm-badge-slayer" title="Active Slayer Task Zone">${ee("npc_slayer_master","px-icon-xs")}</span>`:"",Ne].filter(Boolean).join(""),Qt=Gs(F.kind,F.id);return`
            <button
              type="button"
              class="worldmap-node wm-regional-zone-node wm-kind-${F.kind}${re?" is-selected":""}${ae?" is-current":""}${bt?" is-main-story":""}${yt?" is-waypoint":""}${zt?" is-wb-zone":""}${ft?" is-event-zone":""}${Qe?" is-friend-located":""}${!de||be?" is-undiscovered":""}"
              data-map-zone="${F.id}"
              data-tt-anchor="1"
              data-tt-owner="world_map"
              data-pin-x="${F.regionX}"
              data-pin-y="${F.regionY}"
              data-pin-anchor="-44%"
              style="--zone-accent:${F.accentColor};"
              title="${g(F.name)} — ${g(F.levelLabel)} (Tap for actions, double-tap or pinch in for Zone Map)"
            >
              ${ht?`<span class="worldmap-node-badges">${ht}</span>`:""}
              <span class="worldmap-pin-medallion">${Qt}</span>
              <span class="worldmap-ribbon">
                <span class="worldmap-node-name">${be?`${ee("lock","px-icon-xs")} `:de?"":"? "}${g(F.shortName)}</span>
                <span class="worldmap-node-lvl wm-show-in-region">${g(F.levelLabel)}</span>
              </span>
            </button>`}).join("");qt=`${Ee.borderExits.map(F=>`
            <button
              type="button"
              class="wm-border-exit${F.isSea?" is-sea":""}"
              data-exit-region="${F.targetRegionId}"
              data-pin-x="${F.x}"
              data-pin-y="${F.y}"
              data-pin-anchor="-50%"
              title="Pan to ${g(F.label)}"
            >
              <span class="wm-border-exit-arrow">${g(F.arrow)}</span>
              <span>${g(F.label)}</span>
            </button>`).join("")}${z}`}else{Rt=qe[xe]??qe.valenhold;const M=Rt.map;fa=`${M.name} Live Zone Map`;const z=ls(M.width,M.height);Pe=z,ya={};const X=[];for(const D of M.npcs??[]){const se=Jt(u,D.id);if(!se)continue;const me=se.storyLine==="main"?"main":se.kind==="turnin"?"turnin":se.storyLine==="hunt"?"hunt":"available";ya[D.id]=me,X.push(`${D.id}:${me}`)}At=r.worldMapSubAreaHighlight&&r.worldMapSubAreaHighlight.zoneId===M.id?r.worldMapSubAreaHighlight:null;const F=At?`${At.name}:${At.x}:${At.y}`:"";mt=`zone:${M.id}:${F}:${X.join(",")}`,ga=`<canvas class="worldmap-zone-canvas" id="wm-zone-canvas" width="${Sa}" height="${Ma}"></canvas>`;const ae=M.portals.filter(D=>D.style!=="door"&&!!qe[D.targetZoneId]).map(D=>{const se=vt(z,D.x,D.y),me=fe[D.targetZoneId],We=me?.shortName??D.label.split("(")[0].trim(),Ce=D.edge==="west"?"←":D.edge==="east"?"→":D.edge==="north"?"↑":D.edge==="south"?"↓":"↗";return`
            <button
              type="button"
              class="wm-zone-portal-pin"
              data-zone-portal-target="${g(D.targetZoneId)}"
              data-pin-x="${se.leftPct.toFixed(3)}"
              data-pin-y="${se.topPct.toFixed(3)}"
              data-pin-anchor="-50%"
              title="Inspect ${g(me?.name??We)} Zone Map"
            >
              <span class="wm-border-exit-arrow">${Ce}</span>
              <span>${g(We)}</span>
            </button>`}).join(""),re=M.portals.filter(D=>D.style==="door").map(D=>{const se=vt(z,D.x,D.y-.55),me=Zs[D.targetZoneId]?.map.npcs??[],We=["main","turnin","hunt","available"];let Ce=null;for(const kn of me){const ha=Jt(u,kn.id);if(!ha)continue;const Bs=ha.storyLine==="main"?"main":ha.kind==="turnin"?"turnin":ha.storyLine==="hunt"?"hunt":"available";(!Ce||We.indexOf(Bs)<We.indexOf(Ce))&&(Ce=Bs)}const As=Ce==="main"?'<span class="wm-badge wm-badge-main">★</span>':Ce==="turnin"?'<span class="wm-badge wm-badge-turnin">?</span>':Ce==="hunt"?'<span class="wm-badge wm-badge-hunt">!</span>':Ce==="available"?'<span class="wm-badge wm-badge-quest">!</span>':"",$n=D.label.replace(/^Valenhold\s+/i,"").replace(/\s*&.*$/,"");return`
            <button
              type="button"
              class="wm-zone-poi-pin is-building${Ce?" has-quest":""}"
              data-zone-building-id="${g(D.targetZoneId)}"
              data-zone-building-label="${g(D.label)}"
              data-pin-x="${se.leftPct.toFixed(3)}"
              data-pin-y="${se.topPct.toFixed(3)}"
              data-pin-anchor="-50%"
              title="${g(D.label)} (Tap to inspect interior)"
            >
              ${As?`<span class="wm-zone-poi-qbadge">${As}</span>`:""}
              <span class="wm-zone-poi-dot is-building-dot" aria-hidden="true"></span>
              <span class="wm-zone-poi-tag">${g($n)}</span>
            </button>`}).join(""),de=(M.npcs??[]).map(D=>{const se=vt(z,D.x,D.y),me=ya[D.id]??null,We=me==="main"?'<span class="wm-badge wm-badge-main">★</span>':me==="turnin"?'<span class="wm-badge wm-badge-turnin">?</span>':me==="hunt"?'<span class="wm-badge wm-badge-hunt">!</span>':me==="available"?'<span class="wm-badge wm-badge-quest">!</span>':"",Ce=D.name.split("(")[0].split(" the ")[0].trim();return`
            <button
              type="button"
              class="wm-zone-poi-pin is-npc${me?" has-quest":""}"
              data-zone-npc-id="${g(D.id)}"
              data-pin-x="${se.leftPct.toFixed(3)}"
              data-pin-y="${se.topPct.toFixed(3)}"
              data-pin-anchor="-50%"
              title="${g(D.name)} (Tap for details)"
            >
              ${We?`<span class="wm-zone-poi-qbadge">${We}</span>`:""}
              <span class="wm-zone-poi-dot is-npc-dot" aria-hidden="true"></span>
              <span class="wm-zone-poi-tag">${g(Ce)}</span>
            </button>`}).join("");let be="",he=null;if(Ie===M.id){const D=He?qa(u.zoneId):{x:u.x,y:u.y};he=He?ea[u.zoneId]?.name??"Inside Building":ts(M.id,D.x,D.y);const se=vt(z,D.x,D.y);be=`
          <div class="wm-live-pin is-you" data-pin-x="${se.leftPct.toFixed(3)}" data-pin-y="${se.topPct.toFixed(3)}" data-pin-anchor="-50%" title="You (${Math.round(D.x)}, ${Math.round(D.y)})${he?` • ${g(he)}`:""}">
            <span class="wm-live-pulse"></span>
            <span class="wm-live-dot"></span>
            <span class="wm-live-label">YOU</span>
          </div>`}const pe=new Set([u.id]),Qe=[];if(Ie===M.id)for(const D of H){if(!Vt.has(D.id)||D.id===u.id||ue?.playerId&&ue.playerId===D.id)continue;pe.add(D.id);const se=vt(z,D.x,D.y);Qe.push(`
            <div class="wm-live-pin is-party" data-pin-x="${se.leftPct.toFixed(3)}" data-pin-y="${se.topPct.toFixed(3)}" data-pin-anchor="-50%" title="Party Ally: ${g(D.name)} (${Math.round(D.x)}, ${Math.round(D.y)})">
              <span class="wm-live-dot"></span>
              <span class="wm-live-label">${g(D.name)}</span>
            </div>`)}const Bt=[],zt=De.get(M.id)??[];for(const D of zt){if(D.playerId&&pe.has(D.playerId))continue;const se=ua(D);if(!se)continue;const me=!!(ut&&D.name.toLowerCase()===ut),We=vt(z,se.x,se.y),Ce=Ca(D.zoneId)?D.zoneName??(D.zoneId?ea[D.zoneId]?.name:void 0)??"Interior":ts(M.id,se.x,se.y);Bt.push(`
          <div class="wm-live-pin ${me?"is-friend-tracked":"is-friend"}" data-pin-x="${We.leftPct.toFixed(3)}" data-pin-y="${We.topPct.toFixed(3)}" data-pin-anchor="-50%" title="Friend: ${g(D.name)}${Ce?` • ${g(Ce)}`:""} (${Math.round(se.x)}, ${Math.round(se.y)})">
            ${me?'<span class="wm-live-pulse"></span>':""}
            <span class="wm-live-dot"></span>
            <span class="wm-live-label">${g(D.name)}</span>
          </div>`)}const ft=Ie===M.id,yt=ye.has(M.id),bt=!!(Be.requiresQuestUnlock&&!es(u,Be.requiresQuestUnlock)),Ne=Ie==="valenhold"?0:Hs,ht=!Et&&!ft&&yt&&!bt&&ma===0&&(Ne===0||u.gold>=Ne),Qt=q.activeWaypointZoneId===M.id;Ga=ft?`<div class="wm-zone-plaque">
             <span>${g(he??Be.shortName)}</span>
             <span class="wm-zone-coords">(${Math.round(u.x)}, ${Math.round(u.y)})</span>
           </div>`:`<div class="wm-zone-plaque is-actions">
             ${q.onSetWaypoint?`<button type="button" class="btn-secondary btn-xs" id="btn-zmap-waypoint">${Qt?"✕ Waypoint":"✦ Waypoint"}</button>`:""}
             <button type="button" class="btn-primary btn-xs" id="btn-zmap-travel" ${ht?"":"disabled"}>
               ${Et?"In Dungeon":bt?"Quest Sealed":yt?ma>0?`Waystone (${ma}s)`:`Travel (${Ne===0?"Free":`${Ne}g`})`:"Undiscovered"}
             </button>
           </div>`,qt=`${re}${de}${ae}${Qe.join("")}${Bt.join("")}${be}`}const hn=ce==="continent"?as:ce==="region"?Ee.name:Be.name,vn=ce==="continent"?"World Map":ce==="region"?Ee.levelLabel:Be.levelLabel,Cs=!Et&&Ie!=="valenhold",qs=q.activeWaypointZoneId?fe[q.activeWaypointZoneId]:null;if(b.innerHTML=`
      <div class="wm-floating-title-pill" data-wm-layer="${ce}">
        <span class="wm-floating-title-name">${g(hn)}</span>
        <span class="wm-floating-title-meta">${g(vn)}</span>
      </div>
      ${Cs?`<button type="button" class="wm-floating-action-btn is-primary" id="btn-home-teleport" ${Da>0?"disabled":""} title="Teleport back to Valenhold Haven">
               ${Da>0?`Recall (${Da}s)`:Te?"Recall":`${ee("sparkle","px-icon-xs")} Recall Town`}
             </button>`:""}
      ${Cs&&Ya&&Ps>0&&!Te?`<button type="button" class="wm-floating-action-btn" id="btn-use-return-scroll" title="Use Town Return Scroll">${ee("scroll","px-icon-xs")} ×${Ps}</button>`:""}
      ${qs?`<button type="button" class="wm-floating-action-btn wm-wp-clear-btn" id="btn-clear-waypoint" title="Clear active compass waypoint">✦ ${g(qs.shortName)} ✕</button>`:""}
    `,r.locatedFriendName)if(ue&&ue.online){const M=ua(ue),z=Ct&&ke&&M?ts(ke,M.x,M.y):null,F=!!ue.zoneId?.startsWith("valenhold_")?`Valenhold Haven • ${ue.zoneName??"Interior"}`:Ct?`${ue.zoneName??fe[ke]?.name??""}${z?` — ${z}`:""}`:`${ue.zoneName??"Instance"} (Dungeon)`,ae=!!(Ct&&ke&&(ce!=="zone"||xe!==ke)),re=!!(Ct&&ke&&!Et&&Ie!==ke&&ye.has(ke)&&ma===0);n.innerHTML=`
          <div class="wm-located-banner">
            <span class="wm-located-dot" aria-hidden="true"></span>
            <span class="wm-located-text">
              <strong>${g(ue.name)}</strong>
              <span class="wm-located-sub">• ${g(F)}</span>
            </span>
            <div class="wm-located-actions">
              ${ae?'<button type="button" class="btn-secondary btn-xs" id="btn-located-focus">Show Pin</button>':""}
              ${re?'<button type="button" class="btn-primary btn-xs" id="btn-located-travel">Travel</button>':""}
              <button type="button" class="btn-secondary btn-xs wm-located-clear" id="btn-located-clear" title="Clear friend pin">✕</button>
            </div>
          </div>`}else n.innerHTML=`
          <div class="wm-located-banner is-offline">
            <span class="wm-located-text">
              <strong>${g(r.locatedFriendName)}</strong>
              <span class="wm-located-sub">• Offline</span>
            </span>
            <button type="button" class="btn-secondary btn-xs wm-located-clear" id="btn-located-clear" title="Dismiss">✕</button>
          </div>`;else n.innerHTML="";const gt=r.worldMapLegendCollapsed!==null?r.worldMapLegendCollapsed:!0,wn=ce==="zone"?`
          <span class="wm-key-item"><span class="wm-dot-swatch is-you"></span>You</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-building"></span>Building</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-npc"></span>NPC</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-fish"></span>Fish</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-node"></span>Skill</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-monsters"></span>Foes</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-party"></span>Party</span>
          <span class="wm-key-item"><span class="wm-dot-swatch is-friend"></span>Friend</span>
        `:`
          <span class="wm-key-item"><span class="wm-badge wm-badge-main">★</span>Story</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-turnin">?</span>Turn-In</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-quest">!</span>Quest</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-friend">F</span>Friend</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-waypoint">✦</span>Waypoint</span>
          <span class="wm-key-item"><span class="wm-badge wm-badge-you">YOU</span>Here</span>
        `;O.innerHTML=`
      <aside class="wm-parchment-key wm-key-${ce}${gt?" is-collapsed":""}" aria-label="Map Legend">
        <button
          type="button"
          class="wm-key-toggle"
          id="btn-wm-key-toggle"
          aria-expanded="${gt?"false":"true"}"
          title="${gt?"Show Map Key":"Hide Map Key"}"
        >
          <span class="wm-key-title">${gt?"Key":"Map Key"}</span>
          <span class="wm-key-caret" aria-hidden="true">${gt?"▴":"✕"}</span>
        </button>
        ${gt?"":`<div class="wm-key-grid">${wn}</div>${ce!=="zone"?`<div class="wm-key-footer">Waystones ${ye.size}/${Fn.length}</div>`:""}`}
      </aside>
    `,w.innerHTML=Ga,e.classList.remove("wm-layer-continent","wm-layer-region","wm-layer-zone"),e.classList.add(`wm-layer-${ce}`),e.setAttribute("aria-label",fa),y.classList.remove("wm-layer-continent","wm-layer-region","wm-layer-zone"),y.classList.add(`wm-layer-${ce}`);const Rs=mt!==we;if(Rs&&(we=mt,e.innerHTML=ga,ce==="zone"&&Rt)){const M=e.querySelector("#wm-zone-canvas");M&&to(M,Rt.map,{subAreas:zn(Rt.map.id),spawns:Rt.spawns,highlightSubArea:At,npcQuestKinds:ya})}const ba=qt!==Le;if(ba&&(Le=qt,y.innerHTML=qt,Z=[],y.querySelectorAll("[data-pin-x][data-pin-y]").forEach(M=>{const z=Number(M.dataset.pinX)/100,X=Number(M.dataset.pinY)/100;Number.isFinite(z)&&Number.isFinite(X)&&Z.push({el:M,mx:z,my:X,anchorY:M.dataset.pinAnchor||"-50%"})})),ce!=="zone"){const M=Ee.zoneIds.includes(Ie)?Ie:xe,z=qe[M];z&&(oe&&window.clearTimeout(oe),oe=window.setTimeout(()=>{oe=0,i.isConnected&&!r.worldMapInteracting&&Kn(z.map)},160))}if(O.querySelector("#btn-wm-key-toggle")?.addEventListener("click",M=>{M.stopPropagation(),r.worldMapLegendCollapsed=!gt,dt(!1)}),b.querySelector("#btn-home-teleport")?.addEventListener("click",()=>{te("world_map"),q.send({type:"home_teleport"})}),b.querySelector("#btn-clear-waypoint")?.addEventListener("click",()=>{q.onSetWaypoint?.(null)}),b.querySelector("#btn-use-return-scroll")?.addEventListener("click",()=>{Ya&&(te("world_map"),q.send({type:"use_item",itemId:Ya.id}))}),n.querySelector("#btn-located-clear")?.addEventListener("click",()=>{r.locatedFriendName=null,dt(!1)}),n.querySelector("#btn-located-focus")?.addEventListener("click",()=>{ue?.online&&ke&&Ve("zone",{zoneId:ke,subArea:null,swapDir:"in"})}),n.querySelector("#btn-located-travel")?.addEventListener("click",()=>{ke&&(te("world_map"),q.send({type:"fast_travel",targetZoneId:ke}))}),ce==="continent"){const M=F=>{const ae=Fe[F];if(!ae)return;const re=ct(),de=ae.zoneIds.includes(re.effectiveMapZoneId)?re.effectiveMapZoneId:ae.zoneIds[0];Ve("region",{regionId:F,zoneId:de,swapDir:"in"})},z=F=>{const ae=e.querySelector(".worldmap-regions-svg"),re=r.selectedWorldMapRegionId;if(e.querySelectorAll("[data-region-poly]").forEach(de=>{const be=!!(F&&de.dataset.regionPoly===F);de.classList.toggle("is-hovered",be),be&&ae&&ae.appendChild(de)}),re&&ae&&F!==re){const de=ae.querySelector(`[data-region-poly="${re}"]`);de&&ae.appendChild(de)}y.querySelectorAll("[data-map-region]").forEach(de=>{de.classList.toggle("is-poly-hovered",!!(F&&de.dataset.mapRegion===F))})},X=F=>{if(!Lt()&&Fe[F]){if(r.selectedWorldMapRegionId===F){M(F);return}r.selectedWorldMapRegionId=F,dt(!1)}};Rs&&e.querySelectorAll("[data-region-poly]").forEach(F=>{const ae=F.dataset.regionPoly??"heartland_valleys";F.addEventListener("mouseenter",()=>z(ae)),F.addEventListener("mouseleave",()=>z(null)),F.addEventListener("click",()=>X(ae)),F.addEventListener("dblclick",re=>{re.stopPropagation(),M(ae)})}),ba&&y.querySelectorAll("[data-map-region]").forEach(F=>{const ae=F.dataset.mapRegion??"heartland_valleys";F.addEventListener("mouseenter",()=>z(ae)),F.addEventListener("mouseleave",()=>z(null)),F.addEventListener("click",re=>{re.stopPropagation(),X(ae)}),F.addEventListener("dblclick",re=>{re.stopPropagation(),M(ae)})}),w.querySelector("#btn-wm-enter-region")?.addEventListener("click",F=>{F.stopPropagation();const ae=F.currentTarget.dataset.enterRegion;ae&&M(ae)}),w.querySelector("#btn-wm-deselect-region")?.addEventListener("click",F=>{F.stopPropagation(),r.selectedWorldMapRegionId=null,dt(!1)})}if(ce==="region"){if(ba&&(y.querySelectorAll("[data-map-zone]").forEach(M=>{const z=M.dataset.mapZone??"valenhold";M.addEventListener("dblclick",X=>{X.stopPropagation(),qe[z]&&Ve("zone",{zoneId:z,subArea:null,swapDir:"in"})}),M.addEventListener("click",X=>{X.stopPropagation(),!Lt()&&(r.worldMapZoneViewId=z,r.activeEquipTooltipOwner==="world_map"&&r.activeEquipTooltipKey===`worldmap:${z}`?te("world_map"):Ra(z,M))})}),y.querySelectorAll("[data-exit-region]").forEach(M=>{M.addEventListener("click",z=>{if(z.stopPropagation(),Lt())return;const X=M.dataset.exitRegion,F=X?Fe[X]:null;F&&Ve("region",{regionId:F.id,zoneId:F.zoneIds[0],swapDir:"in"})})})),r.pendingFocusWorldMapTooltip&&r.selectedWorldMapZoneId){const M=r.selectedWorldMapZoneId;r.pendingFocusWorldMapTooltip=!1,requestAnimationFrame(()=>{const z=y.querySelector(`[data-map-zone="${M}"]`);z&&z.isConnected&&Ra(M,z)})}else if(r.activeEquipTooltipOwner==="world_map"&&r.selectedWorldMapZoneId){const M=y.querySelector(`[data-map-zone="${r.selectedWorldMapZoneId}"]`);M?Ra(r.selectedWorldMapZoneId,M):te("world_map")}}ce==="zone"&&(ba&&(y.querySelectorAll("[data-zone-portal-target]").forEach(M=>{M.addEventListener("click",z=>{if(z.stopPropagation(),Lt())return;const X=M.dataset.zonePortalTarget;X&&qe[X]&&Ve("zone",{zoneId:X,subArea:null,swapDir:"in"})})}),y.querySelectorAll("[data-zone-building-id]").forEach(M=>{M.addEventListener("click",z=>{if(z.stopPropagation(),Lt())return;const X=M.dataset.zoneBuildingId??"",F=M.dataset.zoneBuildingLabel??"Building",ae=Zs[X],re=ae?.map.npcs??[],de=re.length>0?re.map(be=>{const he=Jt(q.player,be.id),pe=he?he.kind==="turnin"?' <strong style="color:#6ee787;">[Turn-In]</strong>':' <strong style="color:#fde047;">[Quest]</strong>':"";return`<div>${ee(Fs(be.role),"px-icon-xs")} <strong>${g(be.name)}</strong> <span style="opacity:0.78;">— ${g(ys(be.role))}</span>${pe}</div>`}).join(""):`<div>${g(ae?.map.subtitle??"Step through the front doorway to enter.")}</div>`;bs(`zone_building:${X}`,F,"Enterable Building",de,"#fbbf24",M)})}),y.querySelectorAll("[data-zone-npc-id]").forEach(M=>{M.addEventListener("click",z=>{if(z.stopPropagation(),Lt())return;const X=M.dataset.zoneNpcId??"",F=ct(),re=qe[F.activeZoneId]?.map.npcs?.find(pe=>pe.id===X);if(!re)return;const de=Jt(q.player,re.id),be=de?`<div style="margin-top:4px; color:${de.kind==="turnin"?"#6ee787":"#fde047"};"><strong>${de.kind==="turnin"?"✓ Quest Turn-In Ready":"! Quest Available"}</strong></div>`:"",he=`<div>${ee(Fs(re.role),"px-icon-xs")} ${g(re.dialogue??"Speak with this townsfolk in person.")}</div>${be}`;bs(`zone_npc:${re.id}`,re.name,ys(re.role),he,"#f59e0b",M)})})),w.querySelector("#btn-zmap-waypoint")?.addEventListener("click",()=>{const M=q.activeWaypointZoneId===xe;q.onSetWaypoint?.(M?null:xe)}),w.querySelector("#btn-zmap-travel")?.addEventListener("click",()=>{q.send({type:"fast_travel",targetZoneId:xe})})),Ae(!0),Ea(!1)},hs=l=>l.stopPropagation();[N,a,R].forEach(l=>{l.addEventListener("pointerdown",hs),l.addEventListener("touchstart",hs,{passive:!0})});let pt=()=>{},Pt=()=>{};const Aa=(l=!1)=>{if(Pt(),ie=Qs(),St=0,it=!1,Yt=!1,nt=0,ot=0,lt=0,Mt=null,xt=!1,It=0,Tt=0,e.classList.remove("is-dragging-pan"),l&&i.isConnected){const $=Oe(),u=wt(S,v,k,h,I,_,f,{allowElastic:!1,minScale:ge,maxScale:Ze($)});if(Math.abs(u.scale-I)>.005||Math.abs(u.fx-_)>.002||Math.abs(u.fy-f)>.002){Xe(u.scale,u.fx,u.fy,240);return}}!Q&&!B&&!Y&&_e(!1)};N.addEventListener("click",l=>{l.stopPropagation(),J&&(window.clearTimeout(J),J=0),oe&&(window.clearTimeout(oe),oe=0),p&&(cancelAnimationFrame(p),p=0),pt(),Aa(!1),Ue(!1),te("world_map"),q.onClose()}),a.addEventListener("click",l=>{l.stopPropagation(),Ue(!0),te("world_map"),Ae(!0);let $=_,u=f;if(I<=1.05){const T=fn();$=T.fx,u=T.fy}const x=I*Xs;ca(x,$,u,"button_in")||Xe(Math.min(Ze(Oe()),x),$,u,230)}),R.addEventListener("click",l=>{if(l.stopPropagation(),Ue(!0),te("world_map"),Ae(!0),ca(I,_,f,"button_out"))return;const $=I/Xs,u=$<1.1?ge:$,x=u<=ge+.01?.5:_,T=u<=ge+.01?.5:f;Xe(u,x,T,230)});const _t=l=>!!l?.closest(".wm-hud-top-left, .wm-hud-top-center, .wm-hud-top-right, .wm-hud-bottom-left, .wm-hud-bottom-plaque"),Ba=l=>{l.preventDefault()};i.addEventListener("gesturestart",Ba,{passive:!1}),i.addEventListener("gesturechange",Ba,{passive:!1}),i.addEventListener("gestureend",Ba,{passive:!1});const za=l=>{const $=[];for(let u=0;u<l.length;u++){const x=l.item(u);x&&$.push({id:x.identifier,x:x.clientX,y:x.clientY})}return $},Fa=(l,$)=>{St=0,Me=l.x,kt=l.y,Zt=l.x,Ht=l.y,Dt=performance.now(),nt=0,ot=0,it=$},Na=(l,$)=>{Ue(!0),Ae(!0);const u=(l.x+$.x)/2-E,x=(l.y+$.y)/2-K,T=Math.max(18,Math.hypot($.x-l.x,$.y-l.y));fs(u,x,T),Yt=!0,it=!0,nt=0,ot=0,_e(!0),te("world_map")},vs=(l,$,u,x)=>{const T=Oe(),H=wt(S,v,k,h,I,_,f,{allowElastic:!1,minScale:ge,maxScale:Ze(T)}),U=Math.abs(H.scale-I)>.005||Math.abs(H.fx-_)>.002||Math.abs(H.fy-f)>.002,G=Wt(S,v,k,h,I,_,f),j=!x&&!U&&u&&(G.canPanX||G.canPanY)&&Math.hypot(l,$)>.12;U?Xe(H.scale,H.fx,H.fy,260):j?(ne=Math.max(-2.2,Math.min(2.2,l)),C=Math.max(-2.2,Math.min(2.2,$)),V=performance.now(),Y=!0,_e(!0),rt(!1)):!Q&&!B&&_e(!1)},ws=(l,$)=>{Ue(!0),te("world_map"),Ae(!0);const u=os(S,v,k,h,I,_,f,l,$),x=Oe();if(x==="continent"){if(I>=2.2){const T=dn(u.mx,u.my,r.worldMapRegionId),H=ct(),U=T.zoneIds.includes(H.effectiveMapZoneId)?H.effectiveMapZoneId:T.zoneIds[0];Ve("region",{regionId:T.id,zoneId:U,swapDir:"in"})}else{const T=ta(S,v,k,h,u.mx,u.my,2.35,l,$);Xe(T.scale,T.fx,T.fy,240)}return}if(x==="region"){if(I>=2.2){const T=ct(),H=pn(T.activeRegion,u.mx,u.my,{validZoneIds:Js});Ve("zone",{zoneId:H.id,subArea:null,swapDir:"in"})}else{const T=ta(S,v,k,h,u.mx,u.my,2.35,l,$);Xe(T.scale,T.fx,T.fy,240)}return}if(I>1.25)Xe(ge,.5,.5,240);else{const T=ta(S,v,k,h,u.mx,u.my,2.1,l,$);Xe(T.scale,T.fx,T.fy,240)}},da=new Set,$s=l=>{if(!i.isConnected){Pt();return}const $=l.target;if(ie.mode==="idle"&&_t($))return;const u=ie,x=za(l.touches);if(ie=is(u,x),ie.mode==="idle")return;if(ie.mode==="pinch"){if(l.preventDefault(),ie.reanchored||St<=0){Na(x[0],x[1]);return}const ye=x[0],He=x[1],Ie=Math.max(18,Math.hypot(He.x-ye.x,He.y-ye.y)),Je=(ye.x+He.x)/2-E,Ee=(ye.y+He.y)/2-K,xe=rs*(Ie/St);if(ca(xe,xa,La,"continuous",{midX:Je,midY:Ee,dist:Ie}))return;const ce=ta(S,v,k,h,xa,La,xe,Je,Ee);I=ce.scale,_=ce.fx,f=ce.fy,rt(!0);return}const T=x[0];if(ie.reanchored){lt=u.mode==="pinch"?performance.now():0,Fa(T,u.mode==="pinch"),l.preventDefault();return}const H=performance.now();if(lt>0&&H-lt<45){Zt=T.x,Ht=T.y,Dt=H,l.preventDefault();return}if(!it){if(Math.hypot(T.x-Me,T.y-kt)<=6)return;it=!0,_e(!0),te("world_map"),e.classList.add("is-dragging-pan"),Zt=T.x,Ht=T.y,Dt=H}l.preventDefault();const U=T.x-Zt,G=T.y-Ht,j=Math.max(1,H-Dt);nt=nt*.35+U/j*.65,ot=ot*.35+G/j*.65,Zt=T.x,Ht=T.y,Dt=H;const Te=Ks(S,v,k,h,I,_,f,U,G);_=Te.fx,f=Te.fy,rt(!0)},Wa=l=>{if(!i.isConnected){Pt();return}const $=ie;if($.mode==="idle"&&l.touches.length===0){Pt();return}const u=za(l.touches);if(ie=is($,u),ie.mode==="pinch"){ie.reanchored&&Na(u[0],u[1]);return}if(ie.mode==="pan"){lt=$.mode==="pinch"?performance.now():0,Fa(u[0],!0),Ge=performance.now()+340;return}Pt(),St=0,lt=0,e.classList.remove("is-dragging-pan");const x=it,T=Yt||$.mode==="pinch",H=nt,U=ot;if(it=!1,Yt=!1,nt=0,ot=0,(x||T)&&(Ge=performance.now()+340),l.type==="touchend"&&!T&&!x){const G=l.changedTouches.item(0),j=l.target,Te=!!(j?.closest(".worldmap-node, .wm-border-exit, .wm-zone-portal-pin, .wm-zone-poi-pin")||_t(j));if(G&&!Te){const ye=performance.now();if(ye-Pa<300&&Math.hypot(G.clientX-cs,G.clientY-ds)<28){Pa=0,ws(G.clientX-E,G.clientY-K);return}Pa=ye,cs=G.clientX,ds=G.clientY}}vs(H,U,x,T)},ks=l=>{const $=l.currentTarget;!$||$.isConnected||$s(l)},pa=l=>{const $=l.currentTarget;!$||$.isConnected||Wa(l)},yn=l=>{!l||l===i||!(l instanceof Node)||da.has(l)||(da.add(l),l.addEventListener("touchmove",ks,{passive:!1}),l.addEventListener("touchend",pa),l.addEventListener("touchcancel",pa))};Pt=()=>{for(const l of da)l.removeEventListener("touchmove",ks),l.removeEventListener("touchend",pa),l.removeEventListener("touchcancel",pa);da.clear()},i.addEventListener("touchstart",l=>{const $=l.target;if(ie.mode==="idle"&&_t($))return;for(let T=0;T<l.changedTouches.length;T++)yn(l.changedTouches.item(T)?.target??null);Ue(!0),Ae(!0);const u=ie,x=za(l.touches);if(ie=is(u,x),ie.mode==="pinch"){l.preventDefault(),ie.reanchored&&Na(x[0],x[1]);return}ie.mode==="pan"&&(u.mode==="idle"&&(Yt=!1),lt=0,Fa(x[0],!1))},{passive:!1}),i.addEventListener("touchmove",$s,{passive:!1}),i.addEventListener("touchend",Wa),i.addEventListener("touchcancel",Wa),i.addEventListener("pointerdown",l=>{if(l.pointerType==="touch"||l.pointerType==="mouse"&&l.button!==0)return;const $=l.target;_t($)||(Ue(!0),Ae(!0),Mt=l.pointerId,ps=l.clientX,us=l.clientY,ia=l.clientX,la=l.clientY,ra=performance.now(),It=0,Tt=0,xt=!1)});const Ut=l=>{if(!i.isConnected){pt();return}if(l.pointerType==="touch"||Mt!==l.pointerId)return;const $=xt,u=It,x=Tt;Mt=null,xt=!1,It=0,Tt=0,e.classList.remove("is-dragging-pan"),$&&(Ge=performance.now()+260),vs(u,x,$,!1)},Ss=l=>{if(!i.isConnected){pt();return}if(l.pointerType==="touch"||Mt!==l.pointerId)return;if(l.pointerType==="mouse"&&(l.buttons&1)===0){Ut(l);return}const $=Wt(S,v,k,h,I,_,f);if(!$.canPanX&&!$.canPanY)return;const u=performance.now();if(!xt){if(Math.hypot(l.clientX-ps,l.clientY-us)<=6)return;xt=!0,_e(!0),te("world_map"),e.classList.add("is-dragging-pan"),ia=l.clientX,la=l.clientY,ra=u}const x=l.clientX-ia,T=l.clientY-la,H=Math.max(1,u-ra);It=It*.35+x/H*.65,Tt=Tt*.35+T/H*.65,ia=l.clientX,la=l.clientY,ra=u;const U=Ks(S,v,k,h,I,_,f,x,T);_=U.fx,f=U.fy,rt(!0)},Ms=()=>{if(!i.isConnected){pt();return}Aa(!0)},Is=()=>{if(!i.isConnected){pt();return}document.hidden&&Aa(!0)};if(window.addEventListener("pointermove",Ss),window.addEventListener("pointerup",Ut),window.addEventListener("pointercancel",Ut),window.addEventListener("blur",Ms),document.addEventListener("visibilitychange",Is),pt=()=>{window.removeEventListener("pointermove",Ss),window.removeEventListener("pointerup",Ut),window.removeEventListener("pointercancel",Ut),window.removeEventListener("blur",Ms),document.removeEventListener("visibilitychange",Is)},i.addEventListener("wheel",l=>{const $=l.target;if(_t($))return;l.preventDefault(),Ue(!0),te("world_map"),(S<=1||v<=1)&&Ae(!0),_e(!0);const u=l.clientX-E,x=l.clientY-K,T=os(S,v,k,h,I,_,f,u,x),H=Math.exp(-l.deltaY*(l.ctrlKey?.009:.0024)),U=Oe(),j=Math.max(U==="continent"?ge:aa,Math.min(Ze(U),I*H));if(ca(j,T.mx,T.my,"continuous"))return;const Te=ta(S,v,k,h,T.mx,T.my,j,u,x);I=Te.scale,_=Te.fx,f=Te.fy,rt(j<ge),J&&window.clearTimeout(J),J=window.setTimeout(()=>{J=0,!(!i.isConnected||Gt())&&(I<ge?Xe(ge,.5,.5,220):!Q&&!B&&!Y&&_e(!1))},170)},{passive:!1}),i.addEventListener("dblclick",l=>{const $=l.target;_t($)||$?.closest(".worldmap-node, .wm-region-poly, .wm-border-exit, .wm-zone-portal-pin, .wm-zone-poi-pin")||(Ae(!0),ws(l.clientX-E,l.clientY-K))}),typeof ResizeObserver<"u"){const l=new ResizeObserver(()=>{if(!i.isConnected){l.disconnect(),pt();return}Ae(!0),Ea(!1)});l.observe(i)}const bn={get ctx(){return q},set ctx(l){q=l},syncView:dt};en.set(t,bn),dt(!1),requestAnimationFrame(()=>{i.isConnected&&(Ae(!0),Ea(!1))})}function Io(t,o){const{player:c,petsTab:i}=o,s=new Set(c.ownedPets??[]),e=new Set(c.ownedMounts??[]),y=c.activePetId??null,b=c.activeMountId??null,n=c.selectedMountId??c.ownedMounts?.[0]??null,O=`
    <div class="ge-gold-strip" style="margin-bottom:6px;">
      <span>${ee("npc_pet_keeper","px-icon-sm")} <strong>Keeper Willow's Pet Sanctuary</strong> — Companions &amp; Royal Stables</span>
    </div>
    <div class="talents-tabs" role="tablist" aria-label="Pets and Mounts Tabs">
      <button type="button" role="tab" class="talents-tab-btn${i==="pets"?" active":""}" data-pets-tab="pets" id="tab-pets-list">
        Pets (${s.size}/${Va.length})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${i==="mounts"?" active":""}" data-pets-tab="mounts" id="tab-mounts-list">
        Mounts (${e.size}/${ja.length})${b?' <span class="tab-badge tab-badge-gold">RIDING</span>':""}
      </button>
    </div>
  `;if(i==="mounts"){const k=b?Qa[b]:null,h=n?Qa[n]:null,S=k??h??Qa.meadow_pony,E=k?`
        <div class="pet-active-banner" style="border-color:${k.accentColor}99;">
          <div class="pet-portrait-box mount-portrait-box" style="border-color:${k.accentColor};">
            <img src="${va(k.id)}" alt="${g(k.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div style="flex:1; min-width:0;">
            <strong style="color:${k.accentColor}; font-size:0.84rem;">★ Riding: ${g(k.name)} (+${Math.round(k.speedBonus*100)}% SPD)</strong>
            <div style="font-size:0.69rem; color:var(--ink-muted);">Ride or dismount anytime via <strong>☰ Menu → Mount</strong> or <strong>V</strong>! Combat is disabled while riding.</div>
          </div>
          <button type="button" class="btn-secondary btn-xs" id="btn-mount-dismount">Dismount</button>
        </div>`:!!(k||h)&&h?`
          <div class="pet-active-banner" style="border-color:${h.accentColor}66;">
            <div class="pet-portrait-box mount-portrait-box" style="border-color:${h.accentColor};">
              <img src="${va(h.id)}" alt="${g(h.name)}" class="mount-portrait-img" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:${h.accentColor}; font-size:0.84rem;">Ready Steed: ${g(h.name)} (+${Math.round(h.speedBonus*100)}% SPD)</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Summon anytime from <strong>☰ Menu → Mount</strong> or press <strong>V</strong>. Visit Keeper Willow here to adopt or swap steeds.</div>
            </div>
            <button type="button" class="btn-primary btn-xs" id="btn-mount-ride-selected">Mount (V)</button>
          </div>`:`
          <div class="pet-active-banner">
            <div class="pet-portrait-box mount-portrait-box">
              <img src="${va(S.id)}" alt="Mount" class="mount-portrait-img" style="opacity:0.45;" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:var(--gold-bright); font-size:0.84rem;">Collectible Realm Mounts</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Adopt a Valenhold Meadow Pony (250g) or earn rare mounts from Diaries, Slayer, Bosses &amp; Rifts! Boosts speed (+30%–50%), no attacking while mounted.</div>
            </div>
          </div>`,K=ja.map(Z=>{const P=e.has(Z.id),A=b===Z.id,m=n===Z.id,d=Se[Z.rarity],p=Math.round(Z.speedBonus*100);let L="";return A?L='<button type="button" class="btn-secondary btn-xs" data-mount-dismount="1">Dismount</button>':P?L=`
          <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn-primary btn-xs" data-mount-ride="${Z.id}">Ride (+${p}%)</button>
            ${m?'<span class="diary-claimed-tag">Default ✓</span>':`<button type="button" class="btn-secondary btn-xs" data-mount-select="${Z.id}">Set Default</button>`}
          </div>`:Z.adoptCostGold?L=`<button type="button" class="btn-primary btn-xs" data-mount-adopt="${Z.id}" ${c.gold<Z.adoptCostGold?"disabled":""}>Adopt (${Z.adoptCostGold}g)</button>`:L=`<span style="font-size:0.64rem; color:var(--ink-muted);">${ee("lock","px-icon-xs")} ${g(Z.sourceLabel)}</span>`,`
        <div class="pet-card mount-card${A?" is-active":""}${P?"":" is-locked"}" style="border-color:${A?"#facc15":P?`${Z.accentColor}77`:"rgba(130, 114, 90, 0.36)"};">
          <div class="pet-portrait-box mount-portrait-box" style="width:48px; height:42px; border-color:${P?Z.accentColor:"rgba(130,114,90,0.4)"};">
            <img src="${va(Z.id)}" alt="${g(Z.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div class="pet-card-body">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:4px; flex-wrap:wrap;">
              <strong style="font-size:0.78rem; color:${P?Z.accentColor:"var(--ink)"};">${g(Z.name)}</strong>
              <div style="display:flex; gap:4px; align-items:center;">
                <span class="mount-speed-pill">+${p}% SPD</span>
                <span class="item-rarity-pill" style="color:${d.color};">${d.label}</span>
              </div>
            </div>
            <div style="font-size:0.65rem; color:var(--ink-muted);">${g(Z.tagline)}</div>
            <div style="margin-top:4px;">${L}</div>
          </div>
        </div>`}).join("");t.innerHTML=`
      ${O}
      ${E}
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">Royal Stable (${e.size} / ${ja.length})</h3>
          <span class="gold-pill">${c.gold}g</span>
        </div>
        <div class="pet-grid">${K}</div>
      </div>
    `,t.querySelectorAll("[data-pets-tab]").forEach(Z=>{Z.addEventListener("click",()=>{const P=Z.dataset.petsTab;P&&o.onSetPetsTab(P)})}),t.querySelector("#btn-mount-dismount")?.addEventListener("click",()=>{o.send({type:"mount_toggle",mountId:null})}),t.querySelector("#btn-mount-ride-selected")?.addEventListener("click",()=>{o.send({type:"mount_toggle"})}),t.querySelectorAll("[data-mount-dismount]").forEach(Z=>{Z.addEventListener("click",()=>o.send({type:"mount_toggle",mountId:null}))}),t.querySelectorAll("[data-mount-ride]").forEach(Z=>{Z.addEventListener("click",()=>{const P=Z.dataset.mountRide;P&&o.send({type:"mount_toggle",mountId:P})})}),t.querySelectorAll("[data-mount-select]").forEach(Z=>{Z.addEventListener("click",()=>{const P=Z.dataset.mountSelect;P&&o.send({type:"mount_select",mountId:P})})}),t.querySelectorAll("[data-mount-adopt]").forEach(Z=>{Z.addEventListener("click",()=>{const P=Z.dataset.mountAdopt;P&&o.send({type:"mount_adopt",mountId:P})})});return}const w=y?Pn[y]:null,N=c.petAutoLoot!==!1,a=c.petAutoFeedThreshold??35,[R]=Ln(c),q=na[R]?.name??R,I=w?`
      <div class="pet-active-banner" style="border-color:${w.accentColor}88;">
        <div class="pet-portrait-box" style="border-color:${w.accentColor};">
          <img src="${Ua(w.id)}" alt="${g(w.name)}" class="pet-portrait-img" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:${w.accentColor}; font-size:0.86rem;">★ Active Companion: ${g(w.name)}</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">${g(w.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${ee("sparkle","px-icon-xs")} ${g(w.perk.summary)}</span></div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-pet-dismiss">Dismiss</button>
      </div>`:`
      <div class="pet-active-banner">
        <div class="pet-portrait-box">
          <img src="${Ua("valen_pup")}" alt="Pet" class="pet-portrait-img" style="opacity:0.45;" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:var(--gold-bright); font-size:0.84rem;">No Active Follower Pet</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">Adopt a Valenhold Sanctuary dog or cat below, or hunt rare trophy pets for Auto-Loot, Auto-Feed &amp; passive perks!</div>
        </div>
      </div>`,_=qn.map(k=>`<button type="button" class="settings-preset-btn${a===k?" active":""}" data-pet-feed="${k}">${k===0?"Off":`≤ ${k}% HP`}</button>`).join(""),f=Va.map(k=>{const h=s.has(k.id),S=y===k.id,v=Se[k.rarity];let E="";S?E='<span class="diary-claimed-tag">Following ✓</span>':h?E=`<button type="button" class="btn-primary btn-xs" data-pet-summon="${k.id}">Summon</button>`:k.adoptCostGold?E=`<button type="button" class="btn-primary btn-xs" data-pet-adopt="${k.id}" ${c.gold<k.adoptCostGold?"disabled":""}>Adopt (${k.adoptCostGold}g)</button>`:E=`<span style="font-size:0.64rem; color:var(--ink-muted);">${ee("lock","px-icon-xs")} ${g(k.sourceLabel)}</span>`;const K=!h&&!k.adoptCostGold;return`
      <div class="pet-card${S?" is-active":""}${K?" is-locked":""}" style="border-color:${S?"#facc15":h?`${k.accentColor}77`:k.adoptCostGold?`${k.accentColor}55`:"rgba(130, 114, 90, 0.36)"};">
        <div class="pet-portrait-box" style="width:42px; height:42px; border-color:${h||k.adoptCostGold?k.accentColor:"rgba(130,114,90,0.4)"};">
          <img src="${Ua(k.id)}" alt="${g(k.name)}" class="pet-portrait-img" style="width:32px; height:32px;" draggable="false" />
        </div>
        <div class="pet-card-body">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:4px;">
            <strong style="font-size:0.78rem; color:${h||k.adoptCostGold?k.accentColor:"var(--ink)"};">${g(k.name)}</strong>
            <span class="item-rarity-pill" style="color:${v.color};">${v.label}</span>
          </div>
          <div style="font-size:0.65rem; color:var(--ink-muted);">${g(k.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${ee("sparkle","px-icon-xs")} ${g(k.perk.summary)}</span></div>
          <div style="margin-top:4px;">${E}</div>
        </div>
      </div>`}).join("");t.innerHTML=`
    ${O}
    ${I}

    <div class="pet-perks-card">
      <div class="settings-toggle-row" style="padding:0; border:none;">
        <div class="settings-toggle-info">
          <strong>Companion Auto-Loot</strong>
          <span class="settings-toggle-desc">Summoned pet automatically sweeps nearby coins &amp; loot within 3.2 tiles.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Pet Auto-Loot">
          <input id="toggle-pet-autoloot" type="checkbox" ${N?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="pet-threshold-row">
        <div class="settings-toggle-info">
          <strong>Auto-Feed (Q Slot: ${g(q)})</strong>
          <span class="settings-toggle-desc">Automatically feeds your Q-slot healing potion/food below HP%.</span>
        </div>
        <div class="settings-size-presets" style="margin:0;">${_}</div>
      </div>
    </div>

    <div>
      <div class="bag-section-bar">
        <h3 class="section-heading" style="margin:0;">Follower Menagerie (${s.size} / ${Va.length})</h3>
        <span class="gold-pill">${c.gold}g</span>
      </div>
      <div class="pet-grid">${f}</div>
    </div>
  `,t.querySelectorAll("[data-pets-tab]").forEach(k=>{k.addEventListener("click",()=>{const h=k.dataset.petsTab;h&&o.onSetPetsTab(h)})}),t.querySelector("#btn-pet-dismiss")?.addEventListener("click",()=>{o.send({type:"pet_set_active",petId:null})}),t.querySelector("#toggle-pet-autoloot")?.addEventListener("change",k=>{o.send({type:"pet_set_settings",autoLoot:k.currentTarget.checked})}),t.querySelectorAll("[data-pet-feed]").forEach(k=>{k.addEventListener("click",()=>{o.send({type:"pet_set_settings",autoFeedThreshold:Number(k.dataset.petFeed)})})}),t.querySelectorAll("[data-pet-adopt]").forEach(k=>{k.addEventListener("click",()=>{const h=k.dataset.petAdopt;h&&o.send({type:"pet_adopt",petId:h})})}),t.querySelectorAll("[data-pet-summon]").forEach(k=>{k.addEventListener("click",()=>{const h=k.dataset.petSummon;h&&o.send({type:"pet_set_active",petId:h})})})}export{$a as renderCodex,Ft as renderMarket,Io as renderPets,So as renderSlayer,Mo as renderWorldMap};
