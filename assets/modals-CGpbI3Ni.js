const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-Ci9ZAXV-.js","./sprites-DNiP5yux.js","./shared-DJLYCHe0.js","./skillingPanel-CHPkwL58.js","./atlasPanel-x12teHun.js"])))=>i.map(i=>d[i]);
import{t as ve,u as H,e as sa,f as aa,C as oa,p as la,d as na}from"./sprites-DNiP5yux.js";import{I as oe,R as de,S as zs,a5 as js,z as ia,a6 as ls,N as ns,a7 as ra,a8 as us,a9 as ca,$ as bt,aa as da,ab as pa,h as _t,ac as ke,ad as we,ae as ua,af as Fs,ag as Ve,ah as Ye,ai as ba,aj as Us,ak as Pt,al as gs,am as fs,an as He,ao as ga,ap as Qs,aq as fa,ar as va,as as ma,b as ha,g as ya,at as is,au as $a,av as vs,aw as Rt,ax as Ht,ay as gt,az as ms,aA as ka,aB as Sa,aC as Nt,aD as _a,aE as wa,aF as Ot,aG as hs,aH as qa,aI as La,aJ as Ca,aK as Lt,Q as ys,A as Dt,aL as zt,aM as jt,aN as $s,aO as ft,aP as ks,aQ as Ea,aR as Ma,aS as Ta,aT as Ba,c as Vs,aU as Gs,aV as Et,aW as Mt,aX as Js,aY as xa,aZ as rs,a_ as Ss,a$ as _s,b0 as Ia,b1 as Ft,b2 as ws,b3 as ut,b4 as Aa,b5 as Pa,b6 as qs,b7 as Ut,b8 as Qt,b9 as vt,ba as rt,bb as Ls,bc as Ra,bd as Ha,be as Na,bf as Vt,bg as Oa,bh as Da,bi as za,bj as ja,bk as Fa,bl as Ua,bm as Qa,bn as Gt,bo as Va,bp as Jt,bq as Wt,br as Kt,bs as Cs,bt as Ga,l as Ge,k as Ja,bu as Je,bv as Yt,bw as Xt,bx as Zt,by as Es,bz as Ms,bA as Wa,bB as Ka}from"./shared-DJLYCHe0.js";const Ya="modulepreload",Xa=function(e,s){return new URL(e,s).href},Ts={},bs=function(s,t,o){let d=Promise.resolve();if(t&&t.length>0){let m=function(S){return Promise.all(S.map(C=>Promise.resolve(C).then(x=>({status:"fulfilled",value:x}),x=>({status:"rejected",reason:x}))))};const b=document.getElementsByTagName("link"),k=document.querySelector("meta[property=csp-nonce]"),T=k?.nonce||k?.getAttribute("nonce");d=m(t.map(S=>{if(S=Xa(S,o),S in Ts)return;Ts[S]=!0;const C=S.endsWith(".css"),x=C?'[rel="stylesheet"]':"";if(!!o)for(let j=b.length-1;j>=0;j--){const G=b[j];if(G.href===S&&(!C||G.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${S}"]${x}`))return;const Q=document.createElement("link");if(Q.rel=C?"stylesheet":Ya,C||(Q.as="script"),Q.crossOrigin="",Q.href=S,T&&Q.setAttribute("nonce",T),document.head.appendChild(Q),C)return new Promise((j,G)=>{Q.addEventListener("load",j),Q.addEventListener("error",()=>G(new Error(`Unable to preload CSS for ${S}`)))})}))}function g(m){const b=new Event("vite:preloadError",{cancelable:!0});if(b.payload=m,window.dispatchEvent(b),!b.defaultPrevented)throw m}return d.then(m=>{for(const b of m||[])b.status==="rejected"&&g(b.reason);return s().catch(g)})},v={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L11.5 12L14 10.5L19.2 4.8"/><path d="M11.2 12L9.8 7.6" stroke-width="2.1"/><path d="M14.4 10.2L17.4 11.2" stroke-width="1.9"/><path d="M5.5 16.5l2 2M7.6 14.4l2 2" stroke-width="1.8"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},Ws={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:v.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:v.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:v.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:v.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:v.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:v.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:v.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:v.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:v.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:v.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.leaf}};function Eo(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${ve(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:v.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:v.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:v.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:v.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:v.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:v.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:v.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:v.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const o=Ws[e.id];if(o)return{svgHtml:o.iconSvg,color:o.rim,bg:o.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:v.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:v.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:v.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:v.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:v.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:v.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:v.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:v.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:v.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:v.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:v.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:v.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:v.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:v.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:v.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:v.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:v.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:v.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:v.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:v.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:v.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const d=v[t];return d?{svgHtml:d,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:v.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function Bs(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function Mo(e,s){return[...e].sort((t,o)=>{const d=Bs(t)-Bs(o);return d!==0?d:t.id.localeCompare(o.id)})}function Za(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=oe[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function eo(){const e=[];for(const s of Object.values(oe)){if(s.kind!=="consumable")continue;const t=Fe(`item:${s.id}`);t&&e.push(t)}return e}function To(e){return e==="knight"?v.sword:e==="wizard"?v.fireball:v.bow}function Fe(e){if(!e)return null;if(e.startsWith("item:")){const o=e.slice(5),d=oe[o];if(!d||d.kind!=="consumable")return null;const g=Za(o),m=ve(o),b=d.name.split(" "),k=o==="health_potion"?"HP Pot":o==="mana_potion"?"MP Pot":b[b.length-1].slice(0,7),T=d.defaultRarity?de[d.defaultRarity].color:g.rim;return{id:e,name:d.name,short:k,bg:g.bg,bg2:g.bg2,rim:o==="health_potion"||o==="mana_potion"?g.rim:T,fg:g.fg,iconSvg:`<img src="${m}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:o}}const s=zs[e];if(!s)return null;const t=Ws[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:v.bolt}}function to(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function es(e,s){let t=0;for(const o of e.inventory)o.templateId===s&&(t+=o.quantity);return t}const B={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},so={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:v.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:v.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:B.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:v.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:v.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:B.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:B.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:B.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:B.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:B.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:v.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:B.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:B.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:B.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:B.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:B.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:B.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:B.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:B.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:B.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:B.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:B.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:B.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:B.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:B.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:B.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:B.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:B.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:v.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:B.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:B.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:B.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:B.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:B.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:B.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:v.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:B.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:B.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:B.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:B.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:B.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:B.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:B.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:B.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:B.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:B.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:B.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:v.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:B.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:B.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:B.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:B.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:v.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:B.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:B.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:B.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:B.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:B.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:B.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:B.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:v.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:B.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:B.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:v.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:B.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:B.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:B.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:B.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:B.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:B.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:B.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:v.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:B.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:B.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:B.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:B.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:B.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:B.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:B.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:B.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:v.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:v.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:B.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:B.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:B.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:B.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:B.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:B.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:B.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:B.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:B.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:B.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:B.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:B.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:B.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:B.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:B.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:B.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:B.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:v.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:B.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:B.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:B.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:v.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:B.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:B.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:v.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:v.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:B.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:v.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:B.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:B.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:B.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:B.quicksilver_draw}};function ot(e){const s=js[e],t={fist:v.fist,stick:v.stick,wand:v.wand,slingshot:v.slingshot,sword:v.sword,fireball:v.fireball,bow:v.bow,cleave:v.cleave,meteor:v.meteor,frost:v.frost,arrow:v.arrow,volley:v.volley},d={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...d,iconSvg:t[s?.icon??"sword"]??v.sword}}function xs(e,s="#f2c15a"){const t=so[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:v.arcane_brilliance}}function ao(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function Bo(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function xo(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function Io(e){return e.replace(/👑/g,H("crown","px-icon-xs")).replace(/🔥/g,H("flame","px-icon-xs")).replace(/🚩/g,H("flag","px-icon-xs")).replace(/🏆/g,H("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,H("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,H("sword_cross","px-icon-xs")).replace(/🪙|💰/g,H("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,H("hammer","px-icon-xs")).replace(/🍀/g,H("clover","px-icon-xs")).replace(/🧭/g,H("compass","px-icon-xs")).replace(/🍃/g,H("leaf","px-icon-xs")).replace(/📜/g,H("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,H("biome_skull","px-icon-xs")).replace(/✨/g,H("sparkle","px-icon-xs")).replace(/⭐|🌟/g,H("star","px-icon-xs")).replace(/🐾|🐶/g,H("paw","px-icon-xs")).replace(/🔔/g,H("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,H("node_pickaxe","px-icon-xs")).replace(/🐟/g,H("node_fish","px-icon-xs")).replace(/🌿/g,H("node_herb","px-icon-xs")).replace(/🪵|🌲/g,H("node_axe","px-icon-xs")).replace(/💎|🔮/g,H("node_rune","px-icon-xs")).replace(/📦/g,H("crate","px-icon-xs")).replace(/🏦/g,H("npc_banker","px-icon-xs"))}const $e=new Set,_e=new Set;function oo(){$e.clear(),_e.clear(),M("bank"),M("inventory")}const lo={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},no={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},io=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function l(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function xe(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const ze={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},Ks={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},cs=["helm","armor","gloves","boots"],Is=["weapon","offhand","cape","amulet","ring"];function lt(e,s,t,o=!1){if(!t||!s)return"";const d=e.equipment[t],g=ca(s,d);if(!d){const C=g.map(x=>`<span class="cmp-chip cmp-up">${l(x.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${o?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${ze[t]}:</span>
        ${C||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const m=`${d.name}${d.upgradeLevel>0?` +${d.upgradeLevel}`:""}`,b=g.filter(C=>C.delta>0).length,k=g.filter(C=>C.delta<0).length,T=b>0&&k===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':k>0&&b===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':b>0&&k>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",S=g.length>0?g.map(C=>`<span class="cmp-chip ${C.delta>0?"cmp-up":"cmp-down"}">${l(C.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${o?" is-compact":""}">
      ${T}
      <span class="compare-label">vs ${l(m)}:</span>
      ${S}
    </div>`}let Re=0,$t=null;function et(){$t!==null&&(window.clearTimeout($t),$t=null)}function kt(e,s=!1){const t=ra(e),o=us(e),d=o.count>0&&Date.now()<Re,g=s?`Junk (${t.totalGold}g)`:t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",m=d?`Confirm? (${o.totalGold}g)`:s?"Sell All":o.count>0?`Sell All (${o.count} • ${o.totalGold}g)`:"Sell All",b=!s||t.count>0;return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class and compact stacks">⇅ Sort</button>
      ${b?`<button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${g}</button>`:""}
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${o.count>0?" has-items":""}${d?" is-confirming":""}" ${o.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${m}</button>
    </div>`}function St(e){const s=us(e);if(!(s.count>0&&Date.now()<Re)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const d=[];s.toolCount>0&&d.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&d.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&d.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const g=s.notableNames.length>0?` (${s.notableNames.map(m=>l(m)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${H("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${d.join(" &amp; ")}${g}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${H("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function Tt(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Re=0,et(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Re=0,et(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Re=0,et(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Re=0,et(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Re=0,et(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const o=Date.now();if(o<Re)Re=0,et(),s.send({type:"sell_all_bag"});else{const d=us(s.player),m=d.toolCount>0||d.rareOrHigherCount>0||d.upgradedCount>0?9e3:4500;Re=o+m,et(),$t=window.setTimeout(()=>{$t=null,e.isConnected&&t()},m+60),t()}})}function it(e){let s;return typeof e=="string"?s=oe[e]?.classRestriction:"templateId"in e?s=e.classRestriction??oe[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function je(e,s,t={}){const o=typeof s=="string"?s:s?.classId,d=typeof s=="object"&&s?s:void 0,g=it(e),m=!!(o&&g.classId&&g.classId!==o),b=m&&o?`${g.label} only (your hero is ${bt[o]?.name??o})`:g.title,k=t.mini?g.short:g.label,T=`<span class="item-class-pill ${g.cssMod}${m?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${g.classId??"all"}" title="${l(b)}">${l(k)}</span>`,S=typeof e=="string"?oe[e]:"templateId"in e?oe[e.templateId]:oe[e.id],C=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,x=typeof e=="string"?S?.kind:e.kind??S?.kind,V=typeof e=="string"?S?.slot:e.slot??S?.slot;if(!V||x!=="equipment"&&x!=="tool")return T;const Q=typeof e=="string"?S?.requiredJobTier:e.requiredJobTier??S?.requiredJobTier,j=da({templateId:C,kind:x,slot:V,classRestriction:g.classId??void 0,requiredJobTier:Q}),G=Math.max(1,typeof e=="string"?S?.minLevel??1:e.minLevel??S?.minLevel??1);if(x==="tool"){const h=S?.toolKind,f=h?pa[h]:null,a=Math.max(1,S?.reqSkillLevel??1),y=f?f[0].toUpperCase()+f.slice(1):"Skill",$=d&&f?d.skills[f]?.level??1:null,I=$!==null&&$<a,p=I?" is-req-unmet":$!==null?" is-req-met":"";if(t.mini)return`${T}<span class="item-req-pill is-lvl is-mini${p}" title="${l(`${y} Lv.${a} required`)}">Lv.${a}</span>`;const R='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',E=`<span class="item-req-pill is-lvl${p}" title="${l(I?`Requires ${y} Lv.${a} (you are Lv.${$})`:`Requires ${y} Lv.${a}`)}">${l(`${y} Lv.${a}`)}</span>`;return`${T}${R}${E}`}const A=d?_t(d):null,O=A!==null&&A<j,Y=d!==void 0&&d.level<G,K=O?" is-req-unmet":"",w=Y?" is-req-unmet":d?" is-req-met":"";if(t.mini){const h=j>0?`<span class="item-req-pill is-job is-job-${j} is-mini${K}" title="${j===1?"1st Job required":"2nd Job required"}">${j===1?"1st":"2nd"}</span>`:"",f=`<span class="item-req-pill is-lvl is-mini${w}" title="Character Level ${G} required">Lv.${G}</span>`;return`${T}${h}${f}`}const n=j===2?"2nd Job":j===1?"1st Job":"Beginner+",u=j===2?`Requires 2nd Job (Lv.${ke}+)`:j===1?`Requires 1st Job (${g.classId?g.label:"Class"}, Lv.${we}+)`:"Usable by Beginner (Lv.1+) and higher jobs",i=Y?`Requires Character Level ${G} (you are Level ${d?.level??1})`:`Requires Character Level ${G}`,c=`<span class="item-req-pill is-job is-job-${j}${K}" title="${l(u)}">${n}</span>`,_=`<span class="item-req-pill is-lvl${w}" title="${l(i)}">Lv.${G}</span>`;return`${T}${c}${_}`}function ro(){document.getElementById("equip-error-popup")?.remove()}function As(e,s){ro();const t=s.filter(T=>T.trim().length>0);if(t.length===0)return;const o=document.createElement("div");o.id="equip-error-popup",o.className="equip-error-overlay",o.setAttribute("role","alertdialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","Cannot Equip Item");const d=e?de[e.rarity].color:"#fca5a5",g=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",m=e?`
      <div class="equip-error-item-row">
        ${Me(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${d}">${l(e.name)}${g}</strong>
          <span>Equip requirements not met</span>
        </div>
      </div>`:"";o.innerHTML=`
    <div class="equip-error-dialog">
      <div class="equip-error-head">
        <span class="equip-error-badge" aria-hidden="true">!</span>
        <strong>Cannot Equip</strong>
        <button type="button" class="equip-tooltip-close" data-close-equip-err="1" aria-label="Close">✕</button>
      </div>
      ${m}
      <ul class="equip-error-reasons">
        ${t.map(T=>`<li>${l(T)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const b=()=>{window.removeEventListener("keydown",k),o.remove()},k=T=>{(T.key==="Escape"||T.key==="Enter")&&(T.preventDefault(),b())};o.addEventListener("click",T=>{T.target===o&&b()}),o.querySelectorAll("[data-close-equip-err]").forEach(T=>{T.addEventListener("click",b)}),window.addEventListener("keydown",k),document.body.appendChild(o)}function Xe(e,s,t=""){const o=it(e);if(!o.classId)return"";const d=!!(s&&o.classId!==s);return`<span class="item-tile-cls-pip ${o.cssMod}${d?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${o.short}</span>`}function Me(e,s,t={}){const o=de[s].color,d=ve(e),g=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",m=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",b=Xe(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${o}88; box-shadow: inset 0 0 12px ${o}24;">
      <img src="${d}" alt="" class="item-sprite-img" draggable="false" />
      ${b}
      ${g}
      ${m}
    </div>`}function Ct(e,s){const t=e.getContext("2d");if(!t)return;const o=e.width,d=e.height;t.clearRect(0,0,o,d);const g=s.equipment.weapon?.upgradeLevel??0,m=g>=8?"rgba(255, 213, 79, 0.34)":g>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",b=t.createRadialGradient(o*.5,d*.48,8,o*.5,d*.48,o*.46);b.addColorStop(0,m),b.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=b,t.fillRect(0,0,o,d),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(o*.5,d*.87,o*.31,d*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(o*.5,d*.86,o*.29,d*.075,0,0,Math.PI*2),t.stroke();const k=sa(s.equipment),T=aa(s.classId,We.pose,k,s.cosmetics),S=Math.round(o*.78),C=Math.round(S*(oa/la)),x=S+C*2,V=Math.round((o-S)/2),Q=Math.round(d*.86-S+4);t.save(),t.imageSmoothingEnabled=!1,We.flip&&(t.translate(o,0),t.scale(-1,1)),t.drawImage(T,V-C,Q-C,x,x),t.restore()}const We={pose:"idle",flip:!1};function co(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function Ps(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const r={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedPouchItemKey:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,confirmDeleteBarIdx:null,inspectedForgeScrollId:null,inspectedTreeNodeId:null,gearBrowserTab:"sets",gearSetsFilter:"all",selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",activePouchDrawer:"auto",bagSearchOpen:!1,bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:ba[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function Bt(e){if(e.kind!=="equipment")return"";const s=oe[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?Fs(s):5,o=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${o>0?` • +${o} Scrolled`:""}</span>`}function nt(e,s=!1){if(!e.legendaryAspect)return"";const t=ua[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${l(t.description)}"><strong>★ ${l(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${l(t.name)}</strong>
      <span>${l(t.description)}</span>
    </div>`:""}function Rs(e,s){const t=e.equipment[s];if(!t){const b=ve(Ks[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${b}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${ze[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${ze[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const o=de[t.rarity],d=Ve(t),g=t.setId??oe[t.templateId]?.setId,m=g?`<span class="set-tag-pill" style="color:${Ye[g].color}">${l(Ye[g].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${o.color}66">
      ${Me(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${o.color}">${l(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${ze[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?l(t.description):xe(d)}</div>
        ${nt(t,!0)}
        <div class="item-meta-pills">${je(t,e)}${Bt(t)}${m}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let Oe=null,Hs=!1;function Ao(){return!!(Oe&&Oe.isConnected)}function M(e){if(e&&r.activeEquipTooltipOwner&&r.activeEquipTooltipOwner!==e)return;const s=e??r.activeEquipTooltipOwner;Oe&&(Oe.remove(),Oe=null),(!e||e==="character")&&(r.inspectedEquipSlot=null,r.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(r.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(r.inspectedBagItemId=null,r.inspectedPouchItemKey=null,r.inspectedQuestPouchId=null),(!e||e==="spells")&&(r.inspectedSpellEntryId=null),(!e||e==="skills")&&(r.inspectedSkillKey=null,r.inspectedCollectionEntryId=null),(!e||e==="forge")&&(r.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(r.inspectedShopOfferId=null),(!e||e==="codex")&&(r.selectedBestiaryId=null),(!e||e==="world_map")&&(r.selectedWorldMapZoneId=null,r.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(r.selectedSellItemId=null,r.inspectedMarketListingId=null),(!e||e==="talents")&&(r.inspectedTreeNodeId=null),r.activeEquipTooltipOwner=null,r.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(o=>{o.classList.remove("is-selected");const d=o.dataset.baseBorderColor;d?o.style.borderColor=d:(o.classList.contains("equip-icon-btn")||o.classList.contains("compact-slot-tile"))&&o.style.removeProperty("border-color")})}function po(){Hs||(Hs=!0,document.addEventListener("pointerdown",e=>{if(!Oe)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||M()}),window.addEventListener("resize",()=>M()))}function uo(e,s,t){const o=s.getBoundingClientRect(),d=window.innerWidth,g=window.innerHeight,m=8,b=8,k=s.closest(".rpg-window");let T=m;k&&k.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(K=>{const w=K.getBoundingClientRect();w.width>0&&w.height>0&&w.bottom>T&&w.bottom<g*.68&&(T=Math.max(T,w.bottom+4))});const S=Math.max(160,g-m*2);e.style.maxHeight=`${S}px`,e.classList.toggle("is-scrollable",e.scrollHeight>S+2);const C=e.offsetWidth,x=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const V=o.right+b+C<=d-m,Q=o.left-b-C>=m,j=k?.getBoundingClientRect()??null;let G=t;if(t==="right"){const Y=j?o.right+b<j.right-8:!1,K=j?o.left-b-C<=j.left+8:!1,w=T>m+20&&o.top-4<T;Q&&w&&Y&&K?G="left":G=V?"right":Q?"left":"vertical"}else t==="left"&&(G=Q?"left":V?"right":"vertical");let A=m,O=m;if(G==="right"||G==="left"){A=G==="right"?o.right+b:o.left-b-C,A=Math.max(m,Math.min(d-C-m,A));const K=(j?A<j.right-4&&A+C>j.left+4:!1)&&g-x-m>=T?T:m;O=Math.max(K,Math.min(g-x-m,o.top-4));const w=Math.max(14,Math.min(x-14,o.top+o.height/2-O));e.classList.add(G==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(w)}px`)}else{const Y=o.bottom+b+x<=g-m,K=o.top-b-x>=T,w=Y||!K;O=w?o.bottom+b:o.top-b-x;const n=g-x-m>=T?T:m;O=Math.max(n,Math.min(g-x-m,O)),A=Math.max(m,Math.min(d-C-m,o.left+o.width/2-C/2));const u=Math.max(14,Math.min(C-14,o.left+o.width/2-A));e.classList.add(w?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(u)}px`)}e.style.left=`${Math.round(A)}px`,e.style.top=`${Math.round(O)}px`}function Ae(e){po();const s=new Set([e.owner]);r.activeEquipTooltipOwner&&s.add(r.activeEquipTooltipOwner),s.forEach(b=>{document.querySelectorAll(`[data-tt-owner="${b}"].is-selected`).forEach(k=>{k.classList.remove("is-selected"),k.dataset.baseBorderColor&&(k.style.borderColor=k.dataset.baseBorderColor)})}),Oe&&(Oe.remove(),Oe=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,o=document.createElement("div");o.id="equip-stat-tooltip",o.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,o.setAttribute("role","dialog"),o.setAttribute("aria-label",e.ariaLabel??"Details"),o.dataset.tooltipOwner=e.owner,o.style.borderColor=e.borderColor,o.innerHTML=e.html;const d=e.anchorEl.closest(".rpg-window"),g=Array.from(document.querySelectorAll(".rpg-window")).reduce((b,k)=>Math.max(b,parseInt(k.style.zIndex||"50",10)||50),50),m=d&&parseInt(d.style.zIndex||"50",10)||50;o.style.zIndex=String(Math.max(g,m)+25),o.style.visibility="hidden",o.style.left="8px",o.style.top="8px",t.appendChild(o),uo(o,e.anchorEl,e.preferredSide??"right"),o.style.visibility="visible",e.bindEvents?.(o),Oe=o,r.activeEquipTooltipOwner=e.owner,r.activeEquipTooltipKey=e.key}function bo(e,s,t,o,d,g){Ae({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:o,preferredSide:d,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:g})}function De(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{r.activeEquipTooltipOwner===s&&M(s)},{passive:!0}))}function go(e,s,t,o,d,g,m=!1){const{player:b}=s,k=(S,C)=>{const x=oe[S.templateId];if(!x)return;r.inspectedShopOfferId=S.templateId;const V=x.defaultRarity??(S.templateId==="safe_charm"?"rare":S.templateId==="starlight_stone"?"uncommon":"common"),Q=de[V],j=m&&b.inventory.some(w=>w.templateId===S.templateId),G=ls(S.templateId),A=!!(G&&!ns(b,G)),O=G?Us[G]:null,Y=x.kind==="equipment"&&x.slot&&x.baseStats?lt(b,x.baseStats,x.slot,!0):"",K=`
      <div class="equip-tooltip-head">
        ${Me(S.templateId,V,{compact:!0,viewerClassId:b.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${Q.color}">${l(x.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${je(x,b)}
            <span class="gold-pill">${S.price}g</span>
            ${j?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${l(x.description)}</div>
      ${Y}
      ${A&&O?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Complete <strong>${l(O.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${S.templateId}" ${A||b.gold<S.price?"disabled":""}>
          ${A?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${S.price}g)`}
        </button>
      </div>`;Ae({owner:t,key:`shop:${S.templateId}`,anchorEl:C,html:K,borderColor:Q.color,preferredSide:"right",ariaLabel:x.name,bindEvents:w=>{w.querySelector("[data-close-tt]")?.addEventListener("click",()=>{M(t)}),w.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:S.templateId})})}})},T=o.map(S=>{const C=oe[S.templateId];if(!C)return"";const x=C.defaultRarity??(S.templateId==="safe_charm"?"rare":S.templateId==="starlight_stone"?"uncommon":"common"),V=de[x],Q=ls(S.templateId),j=!!(Q&&!ns(b,Q)),G=m&&b.inventory.some(Y=>Y.templateId===S.templateId),A=r.activeEquipTooltipOwner===t&&r.inspectedShopOfferId===S.templateId,O=it(C);return`
        <button
          type="button"
          class="compact-shop-tile${A?" is-selected":""}${j?" is-dimmed":""}"
          data-inspect-shop="${S.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${V.color}"
          style="border-color:${A?"#ffe07d":V.color};"
          title="${l(C.name)} • ${l(O.label)} (${S.price}g)"
        >
          <img src="${ve(S.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${j?`<span class="compact-tile-warn">${H("lock","px-icon-xs")}</span>`:G?'<span class="compact-tile-key">✓</span>':""}
          ${Xe(C,b.classId,"is-tr")}
          <span class="compact-shop-price">${S.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${d}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${T}</div>
  `,De(e,t),Tt(e,s,g),e.querySelectorAll("[data-inspect-shop]").forEach(S=>{S.addEventListener("click",()=>{const C=S.dataset.inspectShop,x=o.find(V=>V.templateId===C);x&&(r.activeEquipTooltipOwner===t&&r.activeEquipTooltipKey===`shop:${C}`?M(t):k(x,S))})}),r.activeEquipTooltipOwner===t&&r.inspectedShopOfferId){const S=o.find(x=>x.templateId===r.inspectedShopOfferId),C=S?e.querySelector(`[data-inspect-shop="${r.inspectedShopOfferId}"]`):null;S&&C?k(S,C):M(t)}}function Po(e){ia[e]&&(r.selectedWorldMapZoneId=e,r.pendingFocusWorldMapTooltip=!0)}const Ne=new Map;function fo(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(o=>o.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Ys(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${fo(e).map(o=>`<button type="button" class="bank-split-chip${s===o.qty?" active":""}" data-split-qty="${o.qty}">${o.label}</button>`).join("")}
    </div>`}function vo(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const Ns={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let mt="stock",tt=null,ct=null,Os=null,Ue=null,Qe=null,Ke=null,ts=null,ss=null,as=null;const ds=new WeakMap;function st(){return Ue?Promise.resolve(Ue):(ts||(ts=bs(()=>import("./socialPanel-Ci9ZAXV-.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(Ue=e,e))),ts)}function at(){return Qe?Promise.resolve(Qe):(ss||(ss=bs(()=>import("./skillingPanel-CHPkwL58.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(Qe=e,e))),ss)}function dt(){return Ke?Promise.resolve(Ke):(as||(as=bs(()=>import("./atlasPanel-x12teHun.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(Ke=e,e))),as)}function Ro(){const e=()=>{dt(),at(),st()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function Se(e,s,t,o,d,g){if(ds.set(e,{modal:s,ctx:t}),o){g(o,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${l(mo(s))}…</div>`),d().then(m=>{delete e.dataset.lazyLoading;const b=ds.get(e);!e.isConnected||!b||b.modal!==s||g(m,e,b.ctx)})}function mo(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function Ho(e,s,t){switch(ds.set(e,{modal:s,ctx:t}),s){case"character":yo(e,t);break;case"inventory":Ce(e,t);break;case"bank":pt(e,t);break;case"market":Se(e,s,t,Ke,dt,(o,d,g)=>o.renderMarket(d,g));break;case"talents":ps(e,t);break;case"jobs":qo(e,t);break;case"quests":ko(e,t);break;case"dialogue":So(e,t);break;case"quest_complete":_o(e,t);break;case"forge":Xs(e,t);break;case"spells":It(e,t);break;case"skills":Se(e,s,t,Qe,at,(o,d,g)=>o.renderSkills(d,g));break;case"slayer":Se(e,s,t,Ke,dt,(o,d,g)=>o.renderSlayer(d,g));break;case"world_map":Se(e,s,t,Ke,dt,(o,d,g)=>o.renderWorldMap(d,g));break;case"pets":Se(e,s,t,Ke,dt,(o,d,g)=>o.renderPets(d,g));break;case"cooking":Se(e,s,t,Qe,at,(o,d,g)=>o.renderCooking(d,g));break;case"smithing":Se(e,s,t,Qe,at,(o,d,g)=>o.renderSmithing(d,g));break;case"herblore":Se(e,s,t,Qe,at,(o,d,g)=>o.renderHerblore(d,g));break;case"runecrafting":Se(e,s,t,Qe,at,(o,d,g)=>o.renderRunecrafting(d,g));break;case"skilling_vendor":Se(e,s,t,Qe,at,(o,d,g)=>o.renderSkillingVendor(d,g));break;case"party":Se(e,s,t,Ue,st,(o,d,g)=>o.renderPartyAndPq(d,g));break;case"guild":Se(e,s,t,Ue,st,(o,d,g)=>o.renderGuild(d,g));break;case"friends":Se(e,s,t,Ue,st,(o,d,g)=>o.renderFriends(d,g));break;case"inspect":Se(e,s,t,Ue,st,(o,d,g)=>o.renderInspect(d,g));break;case"trade":Se(e,s,t,Ue,st,(o,d,g)=>o.renderTrade(d,g));break;case"codex":Se(e,s,t,Ke,dt,(o,d,g)=>o.renderCodex(d,g));break;case"chat":Se(e,s,t,Ue,st,(o,d,g)=>o.renderChat(d,g));break;case"merchant":yt(e,t);break;case"settings":Zs(e,t);break}}function Ds(e,s,t){const o=e.equipment[s];if(!o){const m=ve(Ks[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${ze[s]} (Empty)"
        aria-label="${ze[s]} Empty"
      >
        <img src="${m}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${lo[s]}</span>
      </button>`}const d=de[o.rarity],g=it(o);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${d.color}"
      style="border-color: ${t?"#ffe07d":d.color};"
      title="${l(o.name)}${o.upgradeLevel>0?` +${o.upgradeLevel}`:""} • ${l(g.label)}"
      aria-label="${l(o.name)} (${l(g.label)})"
    >
      <img src="${ve(o.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${Xe(o,e.classId)}
      ${o.upgradeLevel>0?`<span class="compact-tile-upg">+${o.upgradeLevel}</span>`:""}
    </button>`}function ho(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${ze[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${ze[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const o=de[t.rarity],d=Ve(t),g=t.setId??oe[t.templateId]?.setId,m=g?Ye[g]:null,b=m?rs[m.difficulty]:null,k=m?`<span class="set-tag-pill" style="color:${m.color}">${l(m.name)}</span>${b&&m.difficulty!=="accessible"?`<span class="gear-tier-pill" style="border-color:${b.color}77; color:${b.color}">${l(b.shortLabel)}</span>`:""}`:"";return{borderColor:o.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${o.color}99;">
          <img src="${ve(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${Xe(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${o.color}">${l(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${o.color}">${o.label}</span>
            ${je(t,e)}
            <span class="equip-slot-tag">${ze[s]}</span>
            ${t.kind==="equipment"?(()=>{const T=Math.max(1,t.minLevel??1),S=Ka(T);return`<span class="gear-tier-pill" style="border-color:${S.accentColor}77; color:${S.accentColor}">Era ${S.era} · Lv.${T}</span>`})():""}
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?l(t.description):xe(d)}</div>
      ${nt(t,!0)}
      <div class="item-meta-pills">${Bt(t)}${k}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function os(e,s,t,o){const{html:d,borderColor:g}=ho(s.player,t),m=cs.includes(t)?"right":"left";bo("character",o,d,g,m,b=>{b.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{M("character")}),b.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{M("character"),s.onOpenModal?.("inventory")}),b.querySelector("[data-unequip]")?.addEventListener("click",()=>{M("character"),s.send({type:"unequip_slot",slot:t})})}),De(e,"character")}function yo(e,s){const{player:t,compactPhone:o,characterSubTab:d}=s,g=Vs(t),m=bt[t.classId],b=t.subClass?He[t.subClass]:null,k=Gs(t),T=Ra(t).length,S=Ha(t),C=Na(t.toolBelt).length,x=`
    <div class="talents-tabs char-tabs-3" role="tablist">
      <button type="button" role="tab" aria-selected="${d==="gear"?"true":"false"}" class="talents-tab-btn${d==="gear"?" active":""}" data-char-subtab="gear">${H("sword_cross","px-icon-xs")} Gear</button>
      <button type="button" role="tab" aria-selected="${d==="belt"?"true":"false"}" class="talents-tab-btn${d==="belt"?" active":""}" data-char-subtab="belt">${H("node_anvil","px-icon-xs")} Belt (${C}/7)</button>
      <button type="button" role="tab" aria-selected="${d==="style"?"true":"false"}" class="talents-tab-btn${d==="style"?" active":""}" data-char-subtab="style">${H("sparkle","px-icon-xs")} Style (${T}/${Vt.length})</button>
    </div>
  `;if(d==="belt"){r.activeEquipTooltipOwner==="character"&&M("character");const n=Oa.map(u=>{const i=Da[u],c=t.toolBelt?.[u],_=c?de[c.rarity]:null,h=c?oe[c.templateId]?.toolTier??1:0;return`
        <div class="belt-slot-card" style="border-color:${c?`${_.color}66`:"rgba(255,255,255,0.1)"}; background:${c?"rgba(28,22,16,0.9)":"rgba(18,14,12,0.52)"};">
          <div class="belt-slot-top">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${c?_.color:"#475569"}; opacity:${c?1:.42}; flex-shrink:0;">
              <img src="${ve(c?c.templateId:i.placeholderIcon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="belt-slot-meta">
              <div class="belt-slot-name" style="color:${c?_.color:"var(--ink-muted)"};" title="${l(c?c.name:i.shortLabel)}">
                ${l(c?c.name:i.shortLabel)}
              </div>
              <div class="belt-slot-sub">
                ${c?`${i.skillName} · Tier ${h}`:`Empty ${i.shortLabel} slot`}
              </div>
            </div>
          </div>
          ${c?`<div class="belt-slot-foot">
                   <span style="font-size:0.6rem; color:#86efac; font-weight:700;">Auto-drawn ✓</span>
                   <button type="button" class="btn-secondary btn-xs" data-belt-remove="${u}" title="Move back to Backpack">To Bag</button>
                 </div>`:""}
        </div>`}).join("");e.innerHTML=`
      ${x}
      <div style="font-size:0.68rem; color:var(--ink-muted); margin-bottom:6px; line-height:1.3;">
        Equipped gathering tools auto-draw while skilling — your combat weapon stays equipped. Tap any tool in <strong>Bag</strong> → <strong>To Tool Belt</strong>.
      </div>
      <div class="belt-slot-grid">${n}</div>
    `,e.querySelectorAll("[data-char-subtab]").forEach(u=>{u.addEventListener("click",()=>{s.onSetCharacterSubTab(u.dataset.charSubtab)})}),e.querySelectorAll("[data-belt-remove]").forEach(u=>{u.addEventListener("click",()=>{const i=u.dataset.beltRemove;i&&s.send({type:"tool_belt_remove",slot:i})})});return}if(d==="style"){r.activeEquipTooltipOwner==="character"&&M("character");const n=t.cosmetics?.hairStyle??"classic",u=t.cosmetics?.hairColor??"",i=t.cosmetics?.cloakTint??null,c=t.cosmetics?.titleId??null,_=za.map($=>`<button type="button" class="style-chip-btn${n===$.id?" active":""}" data-cosmetic-hair-style="${$.id}">${l($.label)}</button>`).join(""),h=ja.map($=>`<button type="button" class="style-swatch-btn${u===$.hex?" active":""}" data-cosmetic-hair-color="${$.hex??""}" style="background:${$.hex??"#666"};" title="Hair: ${l($.label)}" aria-label="${l($.label)}"></button>`).join(""),f=Fa.map($=>`<button type="button" class="style-swatch-btn${(i??"")===($.hex??"")?" active":""}${$.hex?"":" is-reset"}" data-cosmetic-cloak="${$.hex??""}" style="${$.hex?`background:${$.hex};`:""}" title="Cloak Dye: ${l($.label)}" aria-label="${l($.label)}">${$.hex?"":"↺"}</button>`).join(""),a=[`<button type="button" class="title-badge-btn${c?"":" active"}" data-cosmetic-title="">No Title</button>`,...Vt.map($=>{const I=$.isUnlocked(t),p=c===$.id;return`
          <button
            type="button"
            class="title-badge-btn${p?" active":""}${I?"":" is-locked"}"
            data-cosmetic-title="${$.id}"
            ${I?"":"disabled"}
            style="${I?`border-color:${$.badgeColor}66;`:""}"
            title="${l(I?`${$.label} — Tap to display above your hero`:`Locked: ${$.unlockHint}`)}"
          >
            <span style="color:${I?$.badgeColor:"var(--ink-muted)"}; font-weight:700;">${I?`«${l($.label)}»`:`${H("lock","px-icon-xs")} ${l($.label)}`}</span>
            <small>${I?p?"Equipped ✓":"Equip":l($.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${x}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${l(t.name)}</strong>
          <div class="item-stats-line">${S?`<span style="color:${S.badgeColor}; font-weight:700;">«${l(S.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${_}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${h}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${f}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${T}/${Vt.length})</h3>
        <div class="titles-grid">${a}</div>
      </div>
    `;const y=e.querySelector("#paper-doll-canvas");y&&Ct(y,t),e.querySelectorAll("[data-char-subtab]").forEach($=>{$.addEventListener("click",()=>{s.onSetCharacterSubTab($.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach($=>{$.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:$.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach($=>{$.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:$.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach($=>{$.addEventListener("click",()=>{const I=$.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:I||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach($=>{$.addEventListener("click",()=>{const I=$.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:I||null})})});return}!o&&r.activeEquipTooltipOwner==="character"&&M("character");const V=o?cs.map(n=>Ds(t,n,r.inspectedEquipSlot===n)).join(""):cs.map(n=>Rs(t,n)).join(""),Q=o?Is.map(n=>Ds(t,n,r.inspectedEquipSlot===n)).join(""):Is.map(n=>Rs(t,n)).join(""),j=g.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${g.activeSets.map(n=>{const i=Ye[n.id].tiers.map(c=>`<span class="set-tier-chip ${n.equippedCount>=c.pieces?"active":"inactive"}">(${c.pieces}pc) ${l(c.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${n.color}">${l(n.name)} (${n.equippedCount}/${n.totalPieces})</strong>
                    <div class="set-tier-chips">${i}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",G=Et.map(n=>`<div class="stat-box"><span>${Mt[n].label}</span><strong>${k[n]}</strong></div>`).join(""),A=["Bossing","Farming","Skilling"],O=(n,u)=>{const i=t.loadouts?.[n]??null,c=i?.name??A[n]??`Set ${n+1}`;r.inspectedLoadoutSlot=n;const _=i?.equipmentNames?Object.entries(i.equipmentNames).filter(([,y])=>!!y):[],h=_.length>0?_.map(([y,$])=>`<div class="loadout-tt-row"><span>${l(ze[y]??y)}</span><strong>${l($)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',f=i?.actionBars?.length??0,a=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${n+1}: ${l(c)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${h}</div>
      ${f>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${f} action bar${f===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${l(c)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${i?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${i?"Save &amp; Rename":"Save Current"}</button>
        ${i?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;Ae({owner:"character",key:`loadout:${n}`,anchorEl:u,html:a,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${n+1}`,bindEvents:y=>{y.querySelector("[data-close-tt]")?.addEventListener("click",()=>{M("character")}),y.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{M("character"),s.send({type:"apply_loadout",slot:n})});const $=y.querySelector("#btn-loadout-tt-save");$?.addEventListener("click",()=>{const p=y.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(i&&$.dataset.confirmed!=="1"){$.dataset.confirmed="1",$.textContent="Confirm Overwrite?",$.classList.add("btn-danger");return}M("character"),s.send({type:"save_loadout",slot:n,name:p||void 0})});const I=y.querySelector("#btn-loadout-tt-delete");I?.addEventListener("click",()=>{if(I.dataset.confirmed!=="1"){I.dataset.confirmed="1",I.textContent="Confirm Delete?";return}M("character"),s.send({type:"delete_loadout",slot:n})})}})},Y=Array.from({length:Ua},(n,u)=>{const i=t.loadouts?.[u]??null,c=i?.name??A[u]??`Set ${u+1}`,_=i?Object.keys(i.equipmentIds??{}).length:0,h=r.activeEquipTooltipOwner==="character"&&r.inspectedLoadoutSlot===u;return`
      <div class="loadout-slot-card${i?" is-saved":""}${h?" is-selected":""}">
        <button
          type="button"
          class="loadout-slot-preview-btn"
          data-inspect-loadout="${u}"
          data-tt-anchor="1"
          data-tt-owner="character"
          title="Tap to preview gear, rename, or delete loadout #${u+1}"
        >
          <div class="loadout-slot-head">
            <span class="loadout-slot-num">${u+1}</span>
            <strong class="loadout-slot-name">${l(c)}</strong>
          </div>
          <div class="loadout-slot-count">${i?`${_} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${u}" ${i?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${u}" data-has-preset="${i?"1":"0"}" title="${i?"Overwrite saved gear & action bars in slot "+(u+1):"Save current worn gear & action bars into slot "+(u+1)}">Save</button>
        </div>
      </div>`}).join(""),K=Js(t);e.innerHTML=`
    ${x}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${o?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${V}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${l(t.guildTag)}]</span> `:""}${l(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level}<span style="opacity:0.65;">/${Qa}</span> ${b?`<span style="color:${b.color}; font-weight:700;">${l(b.name)}</span>`:_t(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${l(m.name)} path)</span>`:l(m.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
              <div class="char-era-strip">
                <span class="char-era-pill" style="border-color:${K.era.color}66; color:${K.era.color};">Era ${K.era.era} · ${l(K.era.name)}</span>
                <span class="char-era-pill">Total Lv.${K.totalLevel}/${K.maxTotalLevel}</span>
              </div>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${Ps(We.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${Q}</div>
        </div>
      </div>
      <div class="char-landscape-right">
        ${j}
        <div>
          <div class="stats-summary">
            <div class="stat-box"><span>${t.classId==="wizard"?"MAGIC":"ATTACK"}</span><strong>${t.classId==="wizard"?g.magicPower:g.attackPower}</strong></div>
            <div class="stat-box"><span>DEFENSE</span><strong>${g.defense}</strong></div>
            <div class="stat-box"><span>CRIT</span><strong>${g.critChance}%</strong></div>
            <div class="stat-box"><span>${t.classId==="knight"?"MELEE LV":t.classId==="wizard"?"MAGIC LV":"DIST LV"}</span><strong>Lv.${g.primarySkillLevel}</strong></div>
          </div>
        </div>
        <div class="char-core-strip">
          <div class="stats-summary">${G}</div>
          ${(t.unspentAp??0)>0?`<button type="button" class="btn-secondary btn-xs char-ap-cta" data-goto-talents="1">Spend ${t.unspentAp} Stat Pts →</button>`:""}
        </div>
        <div class="loadout-presets-card">
          <div class="loadout-presets-head">
            <strong>Gear Loadout Presets</strong>
            <span>Tap preset to preview, rename, or delete</span>
          </div>
          <div class="loadout-presets-grid">${Y}</div>
        </div>
      </div>
    </div>
  `;const w=e.querySelector("#paper-doll-canvas");if(w&&Ct(w,t),e.querySelectorAll("[data-char-subtab]").forEach(n=>{n.addEventListener("click",()=>{s.onSetCharacterSubTab(n.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",n=>{const u=co(t.classId),i=u.indexOf(We.pose);We.pose=u[(i+1)%u.length],n.currentTarget.textContent=`Pose: ${Ps(We.pose)}`,w&&Ct(w,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{We.flip=!We.flip,w&&Ct(w,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(n=>{n.addEventListener("click",u=>{u.stopPropagation();const i=n.dataset.inspectSlot;if(r.inspectedEquipSlot===i&&r.activeEquipTooltipOwner==="character"){M("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(c=>{const _=c===n;c.classList.toggle("is-selected",_),_?c.style.borderColor="#ffe07d":c.dataset.baseBorderColor?c.style.borderColor=c.dataset.baseBorderColor:c.style.removeProperty("border-color")}),r.inspectedEquipSlot=i,os(e,s,i,n)})}),o&&r.inspectedEquipSlot&&r.activeEquipTooltipOwner==="character"){const n=e.querySelector(`[data-inspect-slot="${r.inspectedEquipSlot}"]`);if(n){const u=n.getBoundingClientRect();u.width>0&&u.height>0?os(e,s,r.inspectedEquipSlot,n):requestAnimationFrame(()=>{r.inspectedEquipSlot&&n.isConnected&&os(e,s,r.inspectedEquipSlot,n)})}else M("character")}e.querySelectorAll("[data-unequip]").forEach(n=>{n.addEventListener("click",()=>s.send({type:"unequip_slot",slot:n.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{M("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(n=>{n.addEventListener("click",()=>{const u=Number(n.dataset.inspectLoadout);Number.isFinite(u)&&(r.activeEquipTooltipOwner==="character"&&r.activeEquipTooltipKey===`loadout:${u}`?M("character"):O(u,n))})}),e.querySelectorAll("[data-save-loadout]").forEach(n=>{n.addEventListener("click",()=>{const u=Number(n.dataset.saveLoadout);if(Number.isFinite(u)){if(n.dataset.hasPreset==="1"&&n.dataset.confirmed!=="1"){n.dataset.confirmed="1",n.textContent="Overwrite?",n.classList.add("btn-danger");return}M("character"),s.send({type:"save_loadout",slot:u})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(n=>{n.addEventListener("click",()=>{const u=Number(n.dataset.applyLoadout);Number.isFinite(u)&&(M("character"),s.send({type:"apply_loadout",slot:u}))})})}function Ce(e,s){const{player:t,compactPhone:o,isBankOpen:d}=s,[g,m]=Ut(t),b=t.questItems??[],k=r.bagSearchQuery.trim().toLowerCase(),T=r.bagSubTab,S=t.inventory.length>=Qt,C=`
    <div class="bag-inventory-tabs is-2col" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${T==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${T==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Bag</span>
        <span class="bag-inv-tab-pill" style="${S?"color:#fca5a5; border-color:rgba(248,113,113,0.6);":""}">${t.inventory.length}/${Qt}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${T==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${T==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${H("scroll","px-icon-xs")} Quest</span>
        ${b.length>0?`<span class="bag-inv-tab-pill">${b.length}</span>`:""}
      </button>
    </div>
  `,x=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.bagSubtab;!u||u===r.bagSubTab||(r.bagSubTab=u,M("inventory"),Ce(e,s))})})},V=n=>Object.entries(t.resourcePouches?.[n]??{}).filter(([,i])=>i>0).map(([i,c])=>{const h=oe[i]?.defaultRarity??"common";return{tplId:i,qty:c,rarityIdx:Yt.indexOf(h)}}).sort((i,c)=>c.rarityIdx-i.rarityIdx||c.qty-i.qty||i.tplId.localeCompare(c.tplId)),j=r.activePouchDrawer!=="auto"?r.activePouchDrawer:t.activeSkill==="fishing"&&Je(t.resourcePouches,"fish")>0?"fish":t.activeSkill==="mining"&&Je(t.resourcePouches,"ore")>0?"ore":t.activeSkill==="woodcutting"&&Je(t.resourcePouches,"log")>0?"log":null,G=(n,u,i)=>{const c=rt[n],_=oe[u],h=t.resourcePouches?.[n]?.[u]??0;if(!c||!_||h<=0){M("inventory");return}const f=_.defaultRarity??"common",a=de[f],y=Wa(t,"valenhold_sell_bonus")?1.15:1,$=Math.max(1,Math.round(Math.max(1,_.sellValue)*y)),I=$*h,R=Math.max(0,Qt-t.inventory.length)<=0,E=d?`
          <button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-tt-deposit="${n}:${u}:${h}">
            ${h>1?`Deposit All (×${h})`:"Deposit to Bank"}
          </button>
          ${h>1?`<button type="button" class="btn-secondary btn-xs" data-pouch-tt-deposit="${n}:${u}:1">Deposit ×1</button>`:""}
          <button type="button" class="btn-secondary btn-xs" data-pouch-tt-withdraw="${n}:${u}:1" ${R?'disabled title="Backpack is full"':""}>To Bag ×1</button>
        `:`
          <button type="button" class="btn-primary btn-xs" data-pouch-tt-withdraw="${n}:${u}:1" ${R?'disabled title="Backpack is full"':""}>To Bag ×1</button>
          ${h>1?`<button type="button" class="btn-secondary btn-xs" data-pouch-tt-withdraw="${n}:${u}:${h}" ${R?'disabled title="Backpack is full"':""}>To Bag All</button>`:""}
          <button type="button" class="btn-danger btn-xs" data-pouch-tt-sell="${n}:${u}:1">Sell ×1 (${$}g)</button>
          ${h>1?`<button type="button" class="btn-danger btn-xs" data-pouch-tt-sell="${n}:${u}:${h}">Sell All (${I}g)</button>`:""}
        `,N=`
      <div class="equip-tooltip-head">
        ${Me(u,f,{quantity:h,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${a.color}">${l(_.name)} ×${h}</strong>
            <button type="button" class="equip-tooltip-close" data-close-pouch-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${a.color}">${a.label}</span>
            <span class="item-rarity-pill" style="color:${c.color}; border-color:${c.color}55;">In ${l(c.shortName)}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${l(_.description)}</div>
      <div class="pouch-tt-meta">Value: <strong>${$}g</strong> each${h>1?` · Stack: <strong>${I}g</strong>`:""}</div>
      <div class="equip-tooltip-actions">${E}</div>
    `;r.inspectedBagItemId=null,r.inspectedQuestPouchId=null,r.inspectedPouchItemKey=`${n}:${u}`,Ae({owner:"inventory",key:`pouch:${n}:${u}`,anchorEl:i,html:N,borderColor:a.color,preferredSide:d?"vertical":"left",ariaLabel:_.name,bindEvents:q=>{q.querySelector("[data-close-pouch-inspect]")?.addEventListener("click",()=>{M("inventory")}),q.querySelectorAll("[data-pouch-tt-withdraw]").forEach(J=>{J.addEventListener("click",()=>{const[X,U,Z]=J.dataset.pouchTtWithdraw.split(":");s.send({type:"pouch_withdraw_item",pouch:X,templateId:U,quantity:Number(Z)||1})})}),q.querySelectorAll("[data-pouch-tt-sell]").forEach(J=>{J.addEventListener("click",()=>{const[X,U,Z]=J.dataset.pouchTtSell.split(":");s.send({type:"pouch_sell_item",pouch:X,templateId:U,quantity:Number(Z)||1})})}),q.querySelectorAll("[data-pouch-tt-deposit]").forEach(J=>{J.addEventListener("click",()=>{const[X,U,Z]=J.dataset.pouchTtDeposit.split(":");s.send({type:"pouch_deposit_item",pouch:X,templateId:U,quantity:Number(Z)||1})})})}})},A=()=>{const u=[...Xt].sort((c,_)=>{const h=Je(t.resourcePouches,c),f=Je(t.resourcePouches,_);return h>0!=f>0?f>0?1:-1:f!==h?f-h:Xt.indexOf(c)-Xt.indexOf(_)}).map(c=>{const _=rt[c],h=t.skills?.[_.skillKey]?.level??1,{capacity:f}=Zt(h),a=Je(t.resourcePouches,c),y=Math.min(100,Math.round(a/Math.max(1,f)*100)),$=j===c,I=a>=f&&f>0,p=V(c),R=p.length>0?p.slice(0,2).map(N=>`<img src="${ve(N.tplId)}" alt="" class="bag-pouch-mini-icon" draggable="false" />`).join(""):`<img src="${ve(_.iconTemplateId)}" alt="" class="bag-pouch-mini-icon is-empty" draggable="false" />`,E=k&&p.some(N=>{const q=oe[N.tplId];return q?q.name.toLowerCase().includes(k)||q.description.toLowerCase().includes(k):!1});return`
          <button
            type="button"
            class="bag-pouch-pill${$?" is-open":""}${a===0?" is-empty":""}${I?" is-full":""}${E?" is-search-hit":""}"
            style="--pouch-accent:${_.color};"
            data-pouch-toggle="${c}"
            aria-expanded="${$?"true":"false"}"
            title="${l(_.name)} (${a}/${f}) — Tap to view items"
          >
            <span class="bag-pouch-pill-icons">${R}</span>
            <span class="bag-pouch-pill-name">${l(_.shortName)}</span>
            <span class="bag-pouch-pill-count">${a}/${f}${I?" ✓":""}</span>
            <span class="bag-pouch-pill-chev" aria-hidden="true">${$?"▴":"▾"}</span>
            <span class="bag-pouch-pill-bar"><span style="width:${y}%;"></span></span>
          </button>`}).join("");let i="";if(j){const c=rt[j],_=t.skills?.[c.skillKey]?.level??1,{capacity:h,nextTierLevel:f,nextCapacity:a}=Zt(_),y=Je(t.resourcePouches,j),$=V(j),I=k?$.filter(q=>{const J=oe[q.tplId];return J?J.name.toLowerCase().includes(k)||J.description.toLowerCase().includes(k)||(J.defaultRarity??"common").toLowerCase().includes(k):!1}):$,p=t.inventory.reduce((q,J)=>!J.locked&&Es(J.templateId)===j?q+J.quantity:q,0),R=p>0&&y<h,E=Math.min(p,Math.max(0,h-y)),N=$.length===0?`<div class="bag-pouch-empty-note">Empty — auto-fills while ${c.skillLabel.toLowerCase()}${p>0?", or tap Pack to store from Bag":""}.</div>`:I.length===0?`<div class="bag-pouch-empty-note">No items in ${l(c.shortName)} match "${l(r.bagSearchQuery)}".</div>`:`<div class="compact-icon-grid pouch-tile-grid">${I.map(({tplId:q,qty:J})=>{const X=oe[q],U=X?.defaultRarity??"common",Z=de[U],ne=`${j}:${q}`,pe=r.inspectedPouchItemKey===ne&&r.activeEquipTooltipOwner==="inventory";return`
                    <button
                      type="button"
                      class="compact-icon-tile pouch-item-tile${pe?" is-selected":""}"
                      data-inspect-pouch="${ne}"
                      data-tt-anchor="1"
                      data-tt-owner="inventory"
                      data-base-border-color="${Z.color}"
                      style="border-color:${pe?"#ffe07d":Z.color};"
                      title="${l(X?.name??q)} ×${J} (${l(c.name)})"
                      aria-label="${l(X?.name??q)} ×${J}"
                    >
                      <img src="${ve(q)}" alt="" class="item-sprite-img" draggable="false" />
                      <span class="compact-tile-qty">×${J}</span>
                    </button>`}).join("")}</div>`;i=`
        <div class="bag-pouch-drawer" style="--pouch-accent:${c.color};">
          <div class="bag-pouch-drawer-head">
            <div class="bag-pouch-drawer-title">
              <strong style="color:${c.color};">${l(c.name)}</strong>
              <span class="bag-pouch-drawer-cap">${y}/${h}</span>
              ${f?`<span class="bag-pouch-drawer-next">Lv.${f}→${a}</span>`:'<span class="bag-pouch-drawer-next">MAX</span>'}
            </div>
            <div class="bag-pouch-drawer-actions">
              ${R?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-pack="${j}" title="Pack matching items from Backpack into ${l(c.shortName)}">Pack +${E}</button>`:""}
              ${d&&y>0?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-bank="${j}">Bank (${y})</button>`:""}
              ${y>0?`<button type="button" class="btn-secondary btn-xs" data-pouch-empty="${j}" ${S?'disabled title="Backpack is full"':""}>Empty</button>`:""}
              <button type="button" class="bag-pouch-close-btn" data-pouch-close="1" aria-label="Collapse pouch">✕</button>
            </div>
          </div>
          ${N}
        </div>
      `}return`
      <div class="bag-pouch-section">
        <div class="bag-pouch-dock" role="group" aria-label="Skill Pouches">${u}</div>
        ${i}
      </div>
    `},O=()=>{if(e.querySelectorAll("[data-pouch-toggle]").forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.pouchToggle;u&&(r.activePouchDrawer=j===u?null:u,M("inventory"),Ce(e,s))})}),e.querySelector("[data-pouch-close]")?.addEventListener("click",()=>{r.activePouchDrawer=null,M("inventory"),Ce(e,s)}),e.querySelectorAll("[data-pouch-pack]").forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.pouchPack;u&&s.send({type:"pouch_pack_from_bag",pouch:u})})}),e.querySelectorAll("[data-pouch-empty]").forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.pouchEmpty;u&&(M("inventory"),s.send({type:"pouch_empty_to_bag",pouch:u}))})}),e.querySelectorAll("[data-pouch-bank]").forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.pouchBank;u&&(M("inventory"),s.send({type:"pouch_deposit_bank",pouch:u}))})}),e.querySelectorAll("[data-inspect-pouch]").forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.inspectPouch;if(r.activeEquipTooltipOwner==="inventory"&&r.activeEquipTooltipKey===`pouch:${u}`){M("inventory");return}const[i,c]=u.split(":");G(i,c,n)})}),r.activeEquipTooltipOwner==="inventory"&&r.inspectedPouchItemKey){const[n,u]=r.inspectedPouchItemKey.split(":"),i=n,c=t.resourcePouches?.[i]?.[u]??0,_=c>0?e.querySelector(`[data-inspect-pouch="${r.inspectedPouchItemKey}"]`):null;c>0&&_?G(i,u,_):M("inventory")}},Y=n=>{if(n.locked)return null;const u=Es(n.templateId);if(!u)return null;const i=rt[u],c=t.skills?.[i.skillKey]?.level??1,{capacity:_}=Zt(c);return Je(t.resourcePouches,u)<_?u:null};if(T==="quest"){const n=(i,c)=>{const _=i.quantity>1?` ×${i.quantity}`:"",h=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${ve(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${l(i.name)}${_}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${l(i.description)}</div>
      `;r.inspectedBagItemId=null,r.inspectedPouchItemKey=null,r.inspectedQuestPouchId=i.id,Ae({owner:"inventory",key:`qp:${i.id}`,anchorEl:c,html:h,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:i.name,bindEvents:f=>{f.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{M("inventory")})}})},u=b.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:o||d?`<div class="compact-icon-grid">${b.map(i=>{const c=r.inspectedQuestPouchId===i.id&&r.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${c?" is-selected":""}"
                    data-inspect-qp="${i.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="#d6a84c"
                    style="border-color:${c?"#ffe07d":"#d6a84c"};"
                    title="${l(i.name)} • Quest Item (Cannot be banked)"
                    aria-label="${l(i.name)} (Quest Item)"
                  >
                    <img src="${ve(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:""}
                  </button>`}).join("")}</div>`:`<div class="quest-inv-list">${b.map(i=>`
                  <div class="quest-inv-card" title="${l(i.description)}">
                    <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                      <img src="${ve(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    </div>
                    <div class="quest-inv-card-body">
                      <div class="quest-inv-card-head">
                        <strong>${l(i.name)}${i.quantity>1?` ×${i.quantity}`:""}</strong>
                        <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                      </div>
                      <div class="quest-inv-card-desc">${l(i.description)}</div>
                    </div>
                  </div>`).join("")}</div>`;if(e.innerHTML=`
      ${C}
      ${d?`<div class="quest-inv-nonbank-banner" role="status">
               ${H("lock","px-icon-xs")}
               <span>Quest items stay in your Quest tab and cannot be banked.</span>
             </div>`:`<div class="quest-inv-header">
               <h3 class="section-heading" style="margin:0;">Quest Items</h3>
               <span class="quest-inv-note">Separate from Bag • Cannot be banked, sold, or traded</span>
             </div>`}
      ${u}
    `,x(),De(e,"inventory"),e.querySelectorAll("[data-inspect-qp]").forEach(i=>{i.addEventListener("click",()=>{const c=i.dataset.inspectQp;if(r.activeEquipTooltipOwner==="inventory"&&r.activeEquipTooltipKey===`qp:${c}`){M("inventory");return}const _=b.find(h=>h.id===c);_&&n(_,i)})}),r.activeEquipTooltipOwner==="inventory"&&r.inspectedQuestPouchId){const i=b.find(_=>_.id===r.inspectedQuestPouchId),c=i?e.querySelector(`[data-inspect-qp="${i.id}"]`):null;i&&c?n(i,c):M("inventory")}return}const K=(n,u)=>{if(n.kind==="quest")return!1;if(u&&r.bagRarityFilter!=="all"){const i=Yt.indexOf(r.bagRarityFilter);if(Yt.indexOf(n.rarity)<i)return!1}return k?n.name.toLowerCase().includes(k)||n.description.toLowerCase().includes(k)||n.rarity.toLowerCase().includes(k):!0};if(d){const n=s.bankVaultTab==="shared",u=new Set(t.inventory.filter(p=>!p.locked&&p.kind!=="quest").map(p=>p.id));for(const p of Array.from($e))u.has(p)||$e.delete(p);const i=(p,R)=>{const E=de[p.rarity],N=p.kind==="equipment"?Ve(p):{},q=p.kind==="equipment"?xe(N):l(p.description),J=p.quantity>1?` ×${p.quantity}`:"",X=p.upgradeLevel>0?` +${p.upgradeLevel}`:"",U=p.kind==="equipment"&&p.slot?lt(t,N,p.slot,!0):"",Z=Math.max(1,Math.min(p.quantity,Ne.get(`bag:${p.id}`)??p.quantity));Ne.set(`bag:${p.id}`,Z);const ne=n?ut(p,Z):0,pe=!n||t.gold>=ne,qe=`
        <div class="equip-tooltip-head">
          ${Me(p.templateId,p.rarity,{upgradeLevel:p.upgradeLevel,quantity:p.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${E.color}">${p.locked?`${H("lock","px-icon-xs")} `:""}${l(p.name)}${X}${J}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${je(p,t)}
              <span class="item-rarity-pill" style="color:${E.color}">${E.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${q}</div>
        ${U}
        ${nt(p,!0)}
        ${p.locked?"":Ys(p.quantity,Z)}
        ${n&&!p.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${pe?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${ne}g</strong>${pe?"":` (Have ${t.gold}g)`}</div>`:""}
        ${p.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${p.id}">${H("unlock","px-icon-xs")} Unlock</button>
               </div>`:n?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${p.id}" ${pe?"":"disabled"}>
                     Send${p.quantity>1?` ×${Z}`:""} to Shared Vault (-${ne}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${p.id}">Deposit${p.quantity>1?` ×${Z}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${p.id}" title="Lock item so Deposit All keeps it safe">${H("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;r.inspectedPouchItemKey=null,Ae({owner:"inventory",key:`bank-bag:${p.id}`,anchorEl:R,html:qe,borderColor:E.color,preferredSide:"vertical",ariaLabel:p.name,highlightAnchor:!!(p.locked||n),bindEvents:ue=>{let ge=Z;const Te=be=>{if(ge=Math.max(1,Math.min(p.quantity,be)),Ne.set(`bag:${p.id}`,ge),ue.querySelectorAll("[data-split-qty]").forEach(Le=>{Le.classList.toggle("active",Number(Le.dataset.splitQty)===ge)}),n){const Le=ut(p,ge),fe=t.gold>=Le,ae=ue.querySelector("[data-tt-fee-line]");ae&&(ae.style.color=fe?"#fde68a":"#fca5a5",ae.innerHTML=`${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${Le}g</strong>${fe?"":` (Have ${t.gold}g)`}`);const me=ue.querySelector("[data-tt-shared-deposit]");me&&(me.disabled=!fe,me.textContent=`Send${p.quantity>1?` ×${ge}`:""} to Shared Vault (-${Le}g)`)}else{const Le=ue.querySelector("[data-tt-deposit]");Le&&(Le.textContent=`Deposit${p.quantity>1?` ×${ge}`:""}`)}};ue.querySelectorAll("[data-split-qty]").forEach(be=>{be.addEventListener("click",()=>{Te(Number(be.dataset.splitQty))})}),ue.querySelector("[data-close-tt]")?.addEventListener("click",()=>{$e.delete(p.id),M("inventory"),Ce(e,s)}),ue.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{$e.delete(p.id),Ne.delete(`bag:${p.id}`),M("inventory"),s.send({type:"bank_deposit",itemId:p.id,quantity:ge})}),ue.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{$e.delete(p.id),Ne.delete(`bag:${p.id}`),M("inventory"),s.send({type:"shared_bank_deposit",itemId:p.id,quantity:ge})}),ue.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{$e.delete(p.id),M("inventory"),s.send({type:"toggle_lock_item",itemId:p.id})})}})},c=t.inventory.filter(p=>K(p,!1)),_=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':c.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${l(r.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${c.map(p=>{const R=de[p.rarity],E=it(p),N=!n&&$e.has(p.id),q=n?` • Transfer Fee ${ut(p,p.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${N?" is-bank-picked":""}${p.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${p.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${R.color}"
                    style="border-color:${N?"#4ade80":R.color};"
                    title="${l(p.name)} • ${l(E.label)}${q}${p.locked?" (Locked)":""}"
                    aria-label="${l(p.name)} (${l(E.label)})"
                  >
                    <img src="${ve(p.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${N?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${p.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${p.upgradeLevel>0?`<span class="compact-tile-upg">+${p.upgradeLevel}</span>`:""}
                    ${p.quantity>1?`<span class="compact-tile-qty">×${p.quantity}</span>`:Xe(p,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,h=$e.size,f=u.size,a=!!k,y=r.bagSearchOpen||a,$='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>';e.innerHTML=`
      ${C}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${n?"Shared Vault":"Banking"}</span>
        <span class="bank-mode-meta">${n?`${H("coin","px-icon-xs")} ${t.gold}g`:`${H("lock","px-icon-xs")} Locked safe`}</span>
        <button type="button" id="btn-bag-search-toggle" class="bag-search-toggle-btn${y?" is-active":""}" title="${y?"Hide search":"Search bag"}" aria-label="Search Backpack" aria-expanded="${y?"true":"false"}">
          ${$}${a?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
        </button>
      </div>
      ${y?`<div class="bag-search-bar">
               <input
                 id="bag-search-input"
                 class="bag-search-input"
                 type="text"
                 placeholder="Search bag..."
                 value="${l(r.bagSearchQuery)}"
                 aria-label="Search Backpack"
               />
               ${r.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
             </div>`:""}
      ${A()}
      ${_}
      ${n?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${h>0?`<strong>${h}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${h>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${h===0?"disabled":""}>
                   ${h>0?`Deposit (${h})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${f===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${f})
                 </button>
               </div>
             </div>`}
    `,x(),O(),De(e,"inventory"),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{y?(r.bagSearchOpen=!1,r.bagSearchQuery=""):r.bagSearchOpen=!0,M("inventory"),Ce(e,s),r.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const I=e.querySelector("#bag-search-input");if(I?.addEventListener("input",()=>{const p=I.selectionStart??I.value.length;r.bagSearchQuery=I.value,M("inventory"),Ce(e,s);const R=e.querySelector("#bag-search-input");R&&(R.focus(),R.setSelectionRange(p,p))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{r.bagSearchQuery="",M("inventory"),Ce(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(p=>{p.addEventListener("click",()=>{const R=p.dataset.bankBagTile,E=t.inventory.find(J=>J.id===R);if(!E)return;if(n||E.locked){r.activeEquipTooltipOwner==="inventory"&&r.activeEquipTooltipKey===`bank-bag:${R}`?M("inventory"):i(E,p);return}$e.has(R)?$e.delete(R):$e.add(R);const N=e.closest(".rpg-window-scroll"),q=N?.scrollTop??0;if(Ce(e,s),N&&(N.scrollTop=q),$e.size===1){const[J]=Array.from($e),X=t.inventory.find(Z=>Z.id===J),U=e.querySelector(`[data-bank-bag-tile="${J}"]`);X&&U&&i(X,U)}else M("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{$e.clear(),M("inventory"),Ce(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const p=Array.from($e);p.length!==0&&($e.clear(),M("inventory"),p.length===1?s.send({type:"bank_deposit",itemId:p[0]}):s.send({type:"bank_deposit_batch",itemIds:p}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{$e.clear(),M("inventory"),s.send({type:"bank_deposit_all"})}),r.activeEquipTooltipOwner==="inventory"&&r.activeEquipTooltipKey?.startsWith("bank-bag:")){const p=r.activeEquipTooltipKey.slice(9),R=t.inventory.find(N=>N.id===p),E=R?e.querySelector(`[data-bank-bag-tile="${p}"]`):null;R&&E&&(n||R.locked||$e.size===1)?i(R,E):M("inventory")}return}if(o){const n=(a,y)=>{const $=de[a.rarity],I=a.kind==="equipment"?Ve(a):{},p=a.kind==="equipment"?xe(I):l(a.description),R=a.quantity>1?` ×${a.quantity}`:"",E=a.upgradeLevel>0?` +${a.upgradeLevel}`:"",N=a.kind==="tool"?"Tool • Weapon":$.label,q=oe[a.templateId],J=a.kind==="consumable"&&!!(q?.healHp||q?.healMp||q?.foodBuff),X=J&&g===a.templateId,U=J&&m===a.templateId,Z=a.reqStats??q?.reqStats,ne=vt(t,a),pe=ne.ok&&a.kind==="equipment"&&Z?`<div class="item-req-line met">Req: ${Et.filter(ae=>(Z[ae]??0)>0).map(ae=>`${Z[ae]} ${Mt[ae].label}`).join(" • ")} ✓</div>`:"",qe=ne.ok?pe:ne.reasons.map(ae=>`<div class="item-req-line unmet">! ${l(ae)}</div>`).join(""),ue=a.setId??q?.setId,ge=ue?`<span class="set-tag-pill" style="color:${Ye[ue].color}">${l(Ye[ue].name)} Set</span>`:"",Te=Bt(a),be=a.kind==="equipment"&&a.slot?lt(t,I,a.slot,!0):"",Le=ne.isEquippable,fe=`
        <div class="equip-tooltip-head">
          ${Me(a.templateId,a.rarity,{upgradeLevel:a.upgradeLevel,quantity:a.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${$.color}">${a.locked?`${H("lock","px-icon-xs")} `:""}${l(a.name)}${E}${R}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${je(a,t)}
              <span class="item-rarity-pill" style="color:${$.color}">${N}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${p}</div>
        ${be}
        ${nt(a,!1)}
        ${qe}
        ${Te||ge?`<div class="item-meta-pills">${Te}${ge}</div>`:""}
        <div class="equip-tooltip-actions">
          ${(()=>{const ae=Y(a);return ae?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pack-bag-item="${ae}:${a.id}">To ${l(rt[ae].shortName)}</button>`:""})()}
          ${Ls(a.templateId)?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-stow-tool="${a.id}">To Tool Belt</button>`:""}
          ${Le?`<button type="button" class="btn-primary btn-xs${ne.ok?"":" is-equip-blocked"}" data-equip="${a.id}">Equip</button>`:""}
          ${a.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${a.id}">Use</button>`:""}
          ${J?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${X?" is-bound":""}" data-bind-quick="0:${a.templateId}">${X?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${J?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${U?" is-bound":""}" data-bind-quick="1:${a.templateId}">${U?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${a.locked?" is-locked":""}" data-toggle-lock="${a.id}" title="${a.locked?"Unlock item":"Lock item to prevent selling or trading"}">${a.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${a.id}" ${a.locked?'disabled title="Unlock item first"':""}>Sell (${a.sellValue+a.upgradeLevel*15}g)</button>
        </div>
      `;r.inspectedQuestPouchId=null,r.inspectedPouchItemKey=null,r.inspectedBagItemId=a.id,Ae({owner:"inventory",key:`bag:${a.id}`,anchorEl:y,html:fe,borderColor:$.color,preferredSide:"left",ariaLabel:a.name,bindEvents:ae=>{ae.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{M("inventory")}),ae.querySelector("[data-pack-bag-item]")?.addEventListener("click",()=>{const[me,he]=ae.querySelector("[data-pack-bag-item]").dataset.packBagItem.split(":");M("inventory"),s.send({type:"pouch_pack_from_bag",pouch:me,itemId:he})}),ae.querySelector("[data-stow-tool]")?.addEventListener("click",()=>{M("inventory"),s.send({type:"tool_belt_stow",itemId:a.id})}),ae.querySelector("[data-equip]")?.addEventListener("click",()=>{const me=vt(t,a);if(!me.ok){As(a,me.reasons);return}M("inventory"),s.send({type:"equip_item",itemId:a.id})}),ae.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:a.id})}),ae.querySelectorAll("[data-bind-quick]").forEach(me=>{me.addEventListener("click",()=>{const[he,Ie]=me.dataset.bindQuick.split(":"),L=Number(he),W=[...Ut(t)];(L===0||L===1)&&(W[L]=Ie,s.send({type:"set_quick_consumables",slots:W}))})}),ae.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:a.id})}),ae.querySelector("[data-sell]")?.addEventListener("click",()=>{M("inventory"),s.send({type:"sell_item",itemId:a.id})})}})},u=!!(k||r.bagRarityFilter!=="all"),i=r.bagSearchOpen||u,c='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',_=i?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${l(r.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${r.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(a=>{const y=a==="all"?"All":`${de[a].label}+`;return`<button type="button" class="bag-rarity-pill${r.bagRarityFilter===a?" active":""}" data-bag-rarity-filter="${a}">${y}</button>`}).join("")}
        </div>
      </div>
    `:"",h=t.inventory.filter(a=>K(a,!0)),f=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':h.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${h.map(a=>{const y=de[a.rarity],$=oe[a.templateId],I=it(a),p=a.kind==="consumable"&&!!($?.healHp||$?.healMp||$?.foodBuff),R=p&&g===a.templateId?"Q":p&&m===a.templateId?"E":"",E=vt(t,a),N=E.isEquippable&&!E.ok,q=r.inspectedBagItemId===a.id&&r.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${q?" is-selected":""}${a.locked?" is-item-locked":""}"
                    data-inspect-bag="${a.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${y.color}"
                    style="border-color:${q?"#ffe07d":y.color};"
                    title="${l(a.name)} • ${l(I.label)}${a.locked?" (Locked)":""}"
                    aria-label="${l(a.name)} (${l(I.label)})"
                  >
                    <img src="${ve(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${R?`<span class="compact-tile-key">${R}</span>`:N?'<span class="compact-tile-warn">!</span>':""}
                    ${a.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
                    ${a.quantity>1?`<span class="compact-tile-qty">×${a.quantity}</span>`:Xe(a,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${C}
      <div class="bag-toolbar-row">
        ${kt(t,!0)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${i?" is-active":""}"
            title="${i?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${i?"true":"false"}"
          >
            ${c}${u?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${_}
      ${A()}
      ${St(t)}
      ${f}
    `,De(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(a=>{a.addEventListener("click",()=>{const y=a.dataset.inspectBag;if(r.activeEquipTooltipOwner==="inventory"&&r.activeEquipTooltipKey===`bag:${y}`){M("inventory");return}const $=t.inventory.find(I=>I.id===y);$&&n($,a)})}),r.activeEquipTooltipOwner==="inventory"&&r.inspectedBagItemId){const a=t.inventory.find($=>$.id===r.inspectedBagItemId),y=a?e.querySelector(`[data-inspect-bag="${a.id}"]`):null;a&&y?n(a,y):M("inventory")}}else{const n=!!(k||r.bagRarityFilter!=="all"),u=r.bagSearchOpen||n,i='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',c=u?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${l(r.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${r.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(f=>{const a=f==="all"?"All":`${de[f].label}+`;return`<button type="button" class="bag-rarity-pill${r.bagRarityFilter===f?" active":""}" data-bag-rarity-filter="${f}">${a}</button>`}).join("")}
        </div>
      </div>
    `:"",_=t.inventory.filter(f=>K(f,!0)),h=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':_.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':_.map(f=>{const a=de[f.rarity],y=f.kind==="equipment"?Ve(f):{},$=f.kind==="equipment"?xe(y):l(f.description),I=f.quantity>1?` ×${f.quantity}`:"",p=f.upgradeLevel>0?` +${f.upgradeLevel}`:"",R=f.kind==="tool"?"Tool • Belt":a.label,E=oe[f.templateId],N=f.kind==="consumable"&&!!(E?.healHp||E?.healMp||E?.foodBuff),q=N&&g===f.templateId,J=N&&m===f.templateId,X=f.reqStats??E?.reqStats,U=vt(t,f),Z=U.ok&&f.kind==="equipment"&&X?`<div class="item-req-line met">Req: ${Et.filter(be=>(X[be]??0)>0).map(be=>`${X[be]} ${Mt[be].label}`).join(" • ")} ✓</div>`:"",ne=U.ok?Z:U.reasons.map(be=>`<div class="item-req-line unmet">! ${l(be)}</div>`).join(""),pe=f.setId??E?.setId,qe=pe?`<span class="set-tag-pill" style="color:${Ye[pe].color}">${l(Ye[pe].name)} Set</span>`:"",ue=Bt(f),ge=f.kind==="equipment"&&f.slot?lt(t,y,f.slot,!1):"",Te=U.isEquippable;return`
                  <div class="item-card item-card-with-sprite${f.locked?" item-card-locked":""}" style="border-color: ${a.color}44">
                    ${Me(f.templateId,f.rarity,{upgradeLevel:f.upgradeLevel,quantity:f.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${a.color}">${f.locked?`${H("lock","px-icon-xs")} `:""}${l(f.name)}${p}${I}</span>
                        <span class="item-card-pills">
                          ${je(f,t)}
                          <span class="item-rarity-pill" style="color: ${a.color}">${R}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${$}</div>
                      ${ge}
                      ${nt(f)}
                      ${ne}
                      ${ue||qe?`<div class="item-meta-pills">${ue}${qe}</div>`:""}
                      <div class="item-actions">
                        ${(()=>{const be=Y(f);return be?`<button type="button" class="btn-primary bank-btn-emerald" data-pack-bag-item="${be}:${f.id}">To ${l(rt[be].shortName)}</button>`:""})()}
                        ${Ls(f.templateId)?`<button type="button" class="btn-primary bank-btn-emerald" data-stow-tool="${f.id}">To Tool Belt</button>`:""}
                        ${Te?`<button type="button" class="btn-secondary${U.ok?"":" is-equip-blocked"}" data-equip="${f.id}">Equip</button>`:""}
                        ${f.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${f.id}">Use</button>`:""}
                        ${N?`<button type="button" class="btn-secondary btn-bind-slot${q?" is-bound":""}" data-bind-quick="0:${f.templateId}">${q?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${N?`<button type="button" class="btn-secondary btn-bind-slot${J?" is-bound":""}" data-bind-quick="1:${f.templateId}">${J?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${f.locked?" is-locked":""}" data-toggle-lock="${f.id}" title="${f.locked?"Unlock item":"Lock item to protect from selling & trading"}">${f.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${f.id}" ${f.locked?'disabled title="Unlock item first"':""}>Sell (${f.sellValue+f.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${C}
      <div class="bag-toolbar-row">
        ${kt(t,!1)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${u?" is-active":""}"
            title="${u?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${u?"true":"false"}"
          >
            ${i}${n?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${c}
      ${A()}
      ${St(t)}
      <div style="display:flex; flex-direction:column; gap:7px;">${h}</div>
    `,De(e,"inventory")}x(),O(),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{r.bagSearchOpen||!!(r.bagSearchQuery.trim()||r.bagRarityFilter!=="all")?(r.bagSearchOpen=!1,r.bagSearchQuery="",r.bagRarityFilter="all"):r.bagSearchOpen=!0,M("inventory"),Ce(e,s),r.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const w=e.querySelector("#bag-search-input");w?.addEventListener("input",()=>{const n=w.selectionStart??w.value.length;r.bagSearchQuery=w.value,M("inventory"),Ce(e,s);const u=e.querySelector("#bag-search-input");u&&(u.focus(),u.setSelectionRange(n,n))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{r.bagSearchQuery="",M("inventory"),Ce(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.bagRarityFilter;u&&(r.bagRarityFilter=u,M("inventory"),Ce(e,s))})}),Tt(e,s,()=>Ce(e,s)),e.querySelectorAll("[data-pack-bag-item]").forEach(n=>{n.addEventListener("click",()=>{const[u,i]=n.dataset.packBagItem.split(":");s.send({type:"pouch_pack_from_bag",pouch:u,itemId:i})})}),e.querySelectorAll("[data-stow-tool]").forEach(n=>{n.addEventListener("click",()=>s.send({type:"tool_belt_stow",itemId:n.dataset.stowTool}))}),e.querySelectorAll("[data-toggle-lock]").forEach(n=>{n.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:n.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(n=>{n.addEventListener("click",()=>{const u=n.dataset.equip,i=t.inventory.find(c=>c.id===u);if(i){const c=vt(t,i);if(!c.ok){As(i,c.reasons);return}}s.send({type:"equip_item",itemId:u})})}),e.querySelectorAll("[data-use]").forEach(n=>{n.addEventListener("click",()=>s.send({type:"use_item",itemId:n.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(n=>{n.addEventListener("click",()=>{const[u,i]=n.dataset.bindQuick.split(":"),c=Number(u),_=[...Ut(t)];(c===0||c===1)&&(_[c]=i,s.send({type:"set_quick_consumables",slots:_}))})}),e.querySelectorAll("[data-sell]").forEach(n=>{n.addEventListener("click",()=>s.send({type:"sell_item",itemId:n.dataset.sell}))})}function Xs(e,s){const{player:t,compactPhone:o}=s,d=[];for(const A of Object.values(t.equipment))A&&d.push({item:A,equipped:!0});for(const A of t.inventory)A.kind==="equipment"&&d.push({item:A,equipped:!1});const g=t.inventory.find(A=>A.templateId==="starlight_stone")?.quantity??0,m=t.inventory.find(A=>A.templateId==="safe_charm")?.quantity??0,b=d.find(A=>A.item.id===s.selectedForgeItemId)?.item??d[0]?.item??null,k=b?ka(b.upgradeLevel):null,T=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${l(s.lastUpgradeResult.message)}</div>`:"",S=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${l(s.lastScrollResult.message)}</div>`:"";let C='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',x="";if(b){const A=de[b.rarity],O=Ve(b),Y=k?Ve({...b,upgradeLevel:b.upgradeLevel+1}):O,K=oe[b.templateId],w=typeof b.scrollSlotsRemaining=="number"?b.scrollSlotsRemaining:K?Fs(K):5,n=b.scrollSuccesses??0,u=k!==null&&t.gold>=k.goldCost&&g>=k.stoneCost;C=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${Me(b.templateId,b.rarity,{upgradeLevel:b.upgradeLevel,compact:o,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${A.color}; font-size:${o?"0.84rem":"0.95rem"};">
                ${l(b.name)} +${b.upgradeLevel} ${k?`→ +${k.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${je(b,t)}
                <span class="item-rarity-pill" style="color:${A.color}">${A.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${xe(O)}</div>
            ${k?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${k.targetLevel}):</strong> ${xe(Y)}</div>`:""}
            ${b.slot&&t.equipment[b.slot]?.id!==b.id?lt(t,O,b.slot,o):""}
            ${nt(b,o)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${w}${n>0?` • Passed ×${n}`:""}</span>
              ${b.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${b.imbuedRune.color}; color:${b.imbuedRune.color};">◆ ${l(b.imbuedRune.name)} (${xe(b.imbuedRune.stats)})</span>`:""}
            </div>
          </div>
        </div>
        ${k?`
          <div class="forge-odds-row">
            <div class="stat-box"><span>SUCCESS</span><strong>${Math.round(k.successRate*100)}%</strong></div>
            <div class="stat-box"><span>GOLD</span><strong>${k.goldCost}g</strong></div>
            <div class="stat-box"><span>STONES</span><strong>${k.stoneCost} / ${g}</strong></div>
          </div>
          ${k.downgradeOnFail?`<label class="forge-checkbox">
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${m<1?"disabled":""} />
                  Use Warding Charm (${m} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${u?"":"disabled"}>
            Temper to +${k.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${Sa}) Achieved!</div>`}
        ${(()=>{const c=b.slot?t.equipment[b.slot]?.id===b.id:!1,_=b.rarity==="rare"||b.rarity==="epic"||b.rarity==="mythic",h=_&&t.gold>=Nt&&g>=1,f=c?null:_a(b),a=!!(f&&!b.locked),y=tt===b.id,$=t.skills?.runecrafting?.level??1,I=Object.values(wa).map(R=>{const E=t.inventory.find(q=>q.templateId===R.templateId)?.quantity??0,N=E>0&&$>=R.reqRunecraftingLevel&&t.gold>=Ot;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${R.templateId}" ${N?"":"disabled"} title="${l(R.summary)} • Requires Runecrafting Lv.${R.reqRunecraftingLevel} & ${Ot}g">
                ◆ ${l(R.name)} (×${E})
              </button>`}).join(""),p=f?`+${f.stones} Stone${f.stones===1?"":"s"}, +${f.essence} Essence, +${f.gold}g`:c?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${h?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${Nt}g (+35 Smithing XP)">
                  ${H("hammer","px-icon-xs")} Reforge (${Nt}g + 1 Stone)
                </button>
                <button type="button" class="${y?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${a?"":"disabled"} title="${l(p)}${b.locked?" (Unlock item first)":""}">
                  ${H("sparkle","px-icon-xs")} ${b.locked?"Locked (Salvage)":y&&f?`Confirm Salvage (${f.stones}S / ${f.essence}E / ${f.gold}g)`:f?`Salvage (+${f.stones} Stone, +${f.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${I}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${_?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${l(p)}. Rune Imbues cost ${Ot}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const i=(c,_)=>{const h=oe[c],f=h?.scrollSpec;if(!h||!f)return;const a=t.inventory.find(R=>R.templateId===c)?.quantity??0,y=!f.targetSlots||(b.slot?f.targetSlots.includes(b.slot):!1),$=y&&w>0&&a>0,I=de[h.defaultRarity??"common"];r.inspectedForgeScrollId=c;const p=`
        <div class="equip-tooltip-head">
          ${Me(h.id,h.defaultRarity??"common",{quantity:a>0?a:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${I.color}">${l(h.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(f.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${a}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${xe(f.stats)}${f.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${y?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${f.targetSlots?.join("/")}</div>`}
        ${w<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${h.id}" ${$?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Ae({owner:"forge",key:`forge-scroll:${c}`,anchorEl:_,html:p,borderColor:I.color,preferredSide:"right",ariaLabel:h.name,bindEvents:R=>{R.querySelector("[data-close-tt]")?.addEventListener("click",()=>{M("forge")}),R.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const E=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:b.id,scrollTemplateId:c,useSafeCharm:!!(E?.checked??s.useSafeCharm)})})}})};if(o){const c=hs.map(_=>{const h=oe[_],f=h?.scrollSpec;if(!h||!f)return"";const a=t.inventory.find(p=>p.templateId===_)?.quantity??0,y=!f.targetSlots||(b.slot?f.targetSlots.includes(b.slot):!1),$=de[h.defaultRarity??"common"],I=r.activeEquipTooltipOwner==="forge"&&r.inspectedForgeScrollId===_;return`
          <button
            type="button"
            class="compact-icon-tile${I?" is-selected":""}${!y||a===0?" is-dimmed":""}"
            data-inspect-scroll="${_}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${$.color}"
            style="border-color:${I?"#ffe07d":$.color};"
            title="${l(h.name)}"
          >
            <img src="${ve(h.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(f.successRate*100)}%</span>
            <span class="compact-tile-qty">×${a}</span>
          </button>`}).join("");x=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${w} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${m>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${m})
                </label>`:""}
          <div class="compact-icon-grid">${c}</div>
        </div>`}else{const c=hs.map(_=>{const h=oe[_],f=h?.scrollSpec;if(!h||!f)return"";const a=t.inventory.find(p=>p.templateId===_)?.quantity??0,y=!f.targetSlots||(b.slot?f.targetSlots.includes(b.slot):!1),$=y&&w>0&&a>0,I=de[h.defaultRarity??"common"];return`
          <div class="scroll-apply-card${y?"":" scroll-incompatible"}" style="border-color:${I.color}44;">
            ${Me(h.id,h.defaultRarity??"common",{quantity:a>0?a:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${I.color}; font-size:0.77rem;">${l(h.name)}</strong>
                <span class="item-rarity-pill">${Math.round(f.successRate*100)}% • ×${a}</span>
              </div>
              <div class="item-stats-line">${xe(f.stats)}${f.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${y?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${f.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${_}" ${$?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");x=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${w} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${m>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${m} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${c}</div>
        </div>`}e.__openForgeScrollTooltip=i}const V=`
    <div>
      <h3 class="section-heading">${o?`Pick Gear (${d.length})`:`Select Equipment (${d.length})`}</h3>
      <div class="compact-icon-grid">
        ${d.map(({item:A,equipped:O})=>{const Y=de[A.rarity],K=b?.id===A.id;return`
              <button
                type="button"
                class="compact-icon-tile${K?" is-selected":""}"
                data-pick-forge="${A.id}"
                style="border-color:${K?"#ffe07d":Y.color};"
                title="${l(A.name)}${A.upgradeLevel>0?` +${A.upgradeLevel}`:""}${O?" (Equipped)":" (Bag)"}"
              >
                <img src="${ve(A.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${O?'<span class="compact-tile-key">EQ</span>':""}
                ${A.upgradeLevel>0?`<span class="compact-tile-upg">+${A.upgradeLevel}</span>`:""}
                ${Xe(A,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${g}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${m}</strong></span>
    </div>
    ${T}
    ${S}
    ${V}
    ${C}
    ${x}
  `,De(e,"forge");const Q=e.querySelector("#forge-charm-toggle"),j=e.querySelector("#scroll-charm-toggle");Q?.addEventListener("change",()=>s.onToggleSafeCharm(Q.checked)),j?.addEventListener("change",()=>s.onToggleSafeCharm(j.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{b&&s.send({type:"upgrade_item",itemId:b.id,useSafeCharm:!!(Q?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{b&&(tt=null,s.send({type:"forge_reforge_item",itemId:b.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(b){if(tt!==b.id){tt=b.id,Xs(e,s);return}tt=null,s.send({type:"forge_salvage_item",itemId:b.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(A=>{A.addEventListener("click",()=>{if(!b)return;tt=null;const O=A.dataset.forgeImbue;O&&s.send({type:"forge_imbue_rune",itemId:b.id,runeTemplateId:O})})});const G=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(A=>{A.addEventListener("click",()=>{const O=A.dataset.inspectScroll;r.activeEquipTooltipOwner==="forge"&&r.activeEquipTooltipKey===`forge-scroll:${O}`?M("forge"):G?.(O,A)})}),e.querySelectorAll("[data-apply-scroll]").forEach(A=>{A.addEventListener("click",()=>{if(!b)return;const O=A.dataset.applyScroll;O&&s.send({type:"apply_scroll",itemId:b.id,scrollTemplateId:O,useSafeCharm:!!(j?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(A=>{A.addEventListener("click",()=>{tt=null,M("forge"),s.onSelectForgeItem(A.dataset.pickForge)})}),o&&r.activeEquipTooltipOwner==="forge"&&r.inspectedForgeScrollId&&G){const A=e.querySelector(`[data-inspect-scroll="${r.inspectedForgeScrollId}"]`);A?G(r.inspectedForgeScrollId,A):M("forge")}}const xt={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},ht='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function It(e,s){const{player:t,compactPhone:o,abilitiesTab:d}=s,g=bt[t.classId],m=xt[t.classId],b=_t(t),k=t.subClass?He[t.subClass]:null,T=Math.max(0,Math.floor(t.unspentSp??0)),S=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${d==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Action Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${d==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Skill Tree${T>0?` <span class="tab-badge">${T}</span>`:""}
      </button>
    </div>
  `;if(d==="tree"){$o(e,s,S);return}r.activeEquipTooltipOwner==="spells"&&r.activeEquipTooltipKey?.startsWith("tree-node:")&&M("spells");const C=ga(),x=Qs(t.classId),V=fa(t.classId,t.subClass),Q=[...C,...x,...V],j=va(t),G=ma(t),A=ha(t),O=ya(t),Y=G?G.id:j.id,K=O?Fe(O.id)??ot(A.id):ot(A.id),w=O?O.name:A.name,n=is(t.classId,t.subClass),u=to(t),i=Math.max(0,Math.min(u.length-1,t.activeActionBar??0)),c=Math.max(0,Math.min(u.length-1,s.selectedActionBarIdx)),_=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),h=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:$a(t.classId,t.level,t.subClass,b),f=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,a=f!==null,y=!a&&!!r.selectingMainAttackSlot,$=a?h[f]:u[c]?.[_]??"",I=L=>{const W=L.jobTier??(L.classId==="beginner"?0:L.requiredSubClass?2:1);return W===1&&b<1?`1st Job (${g.name}) • Lv.${L.unlockLevel}`:W===2&&!t.subClass?`2nd Job • Lv.${ke}`:L.requiredSubClass&&L.requiredSubClass!==t.subClass?`${He[L.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${L.unlockLevel}`},p=L=>L.jobTier===1&&b<1?`1st Job (${g.name}) • Lv.${L.unlockLevel}`:L.jobTier===2&&!t.subClass?`2nd Job • Lv.${ke}`:L.requiredSubClass&&L.requiredSubClass!==t.subClass?`${He[L.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${L.unlockLevel}`,R=L=>L===0?"Starter":L===1?"1st Job":"2nd Job",E=L=>gt(L)?'<span class="spell-role-tag tag-move">Dodge / Move</span>':L.isSpammable?'<span class="spell-role-tag tag-spam">Main OK</span>':L.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':L.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':L.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",N=L=>L.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${He[L.requiredSubClass].color}88; color:${He[L.requiredSubClass].color}">${l(He[L.requiredSubClass].name)}</span>`:"",q=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:n.filter(L=>L.jobTier===0),spells:C},{key:"job1",title:`1st Job — ${g.name}`,subtitle:`Lv.${we}–29`,accent:g.accentColor,statusHtml:b>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=we?`<span class="ab-job-pill is-ready-instructor" title="Visit ${l(m.name)} inside Valenhold's ${l(m.hall)} to advance!">Visit ${l(m.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${we} Required</span>`,basicAttacks:n.filter(L=>L.jobTier===1),spells:x},{key:"job2",title:`2nd Job — ${k?k.name:"Specialization"}`,subtitle:`Lv.${ke}+`,accent:k?k.color:"#facc15",statusHtml:k?'<span class="ab-job-pill is-unlocked">Mastered</span>':b>=1&&t.level>=ke?`<span class="ab-job-pill is-ready-instructor" title="Visit ${l(m.name)} inside Valenhold's ${l(m.hall)} to choose your 2nd Job!">Visit ${l(m.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${ke} Required</span>`,basicAttacks:n.filter(L=>L.jobTier===2),spells:V}],J=u.map((L,W)=>{const D=!a&&W===c,F=W===i,ie=(s.actionBarNames?.[W]??"").trim(),z=ie?`${W+1}·${ie}`:`Bar ${W+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${D?" is-selected":""}"
          data-select-bar-tab="${W}"
          title="${F?"Currently active in combat":`Edit Bar ${W+1}`}"
        >
          ${F?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${l(z)}</span>
        </button>`}).join(""),X=u[c]??["","",""],U=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${y?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to change your main spammable attack"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${K.bg2}, ${K.bg} 82%); border-color:${K.rim}; color:${K.fg};">${K.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${l(K.short)}</strong>
      </span>
    </button>
  `,Z=["←","↖","↑"],ne=[0,1,2].map(L=>{const W=X[L]??"",D=Fe(W),F=!y&&!a&&L===_,ie=D?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${D.bg2}, ${D.bg} 82%); border-color:${D.rim}; color:${D.fg};">${D.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${v.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${F?" selected":""}"
          data-select-slot="${c}:${L}"
        >
          ${ie}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Slot ${L+1} ${Z[L]}</span>
            <strong class="ab-dock-slot-name">${D?l(D.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),pe=["↓","↑"],qe=[0,1].map(L=>{const W=h[L]??"",D=Fe(W),F=f===L,ie=D?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${D.bg2}, ${D.bg} 82%); border-color:${D.rim}; color:${D.fg};">${D.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${v.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${F?" selected":""}"
          data-select-move-slot="${L}"
          title="Always ready next to Main Attack across all bars"
        >
          ${ie}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Move ${L+1} ${pe[L]}</span>
            <strong class="ab-dock-slot-name">${D?l(D.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),ue=(s.actionBarNames?.[c]??"").trim(),ge=r.confirmDeleteBarIdx===c,Te=`
    <div class="ab-bars-dock">
      <div class="ab-dock-bar-tabs">
        ${J}
        ${u.length<vs?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Create another action bar">+ Add Bar</button>':""}
        <span class="ab-dock-tab-actions">
          ${!a&&c!==i?`<button type="button" class="ab-dock-action-activate" data-activate-bar="${c}">Set Active</button>`:""}
          ${!a&&u.length>1?`<button type="button" class="ab-dock-action-del${ge?" is-confirm":""}" data-remove-bar="${c}" title="Delete Bar ${c+1}">${ge?"Confirm Del?":"Del Bar"}</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row" aria-label="Main Attack and Combat Bar Slots">
        ${U}
        ${ne}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Dodge and Movement Slots">
        <span class="ab-dock-move-label" title="Always stays active next to Main Attack when you switch bars">DODGE</span>
        ${qe}
      </div>
    </div>
  `,be=a?"is-move":y?"is-main":"is-slot",Le=a?`Move ${f+1}`:y?"MAIN":`Bar ${c+1} · Slot ${_+1}`,fe=a?"Tap a Dodge skill":y?"Tap a Main Attack":"Tap ability below",ae=a&&$?`<button type="button" class="ab-sticky-clear-btn" data-clear-move-slot="${f}">Clear Move ${f+1}</button>`:!y&&!a&&$?`<button type="button" class="ab-sticky-clear-btn" data-bind-entry="">Clear Slot ${_+1}</button>`:"",me=`
    <div class="ab-target-sticky">
      <span class="ab-target-pill ${be}">${l(Le)}</span>
      <span class="ab-target-text">${l(fe)}</span>
      <span class="ab-target-actions">
        ${ae}
        <button type="button" class="ab-sticky-top-btn" id="btn-scroll-bars-top" title="Scroll back up to Action Bars">↑ Bars</button>
      </span>
    </div>
  `,he=eo();if(o){const L=(F,ie)=>{const z=F.startsWith("basic:")?js[F.slice(6)]??null:null,P=z?null:Q.find(le=>le.id===F)??null,ee=!z&&!P?he.find(le=>le.id===F)??null:null;if(!z&&!P&&!ee)return;r.inspectedSpellEntryId=F;let re="",ce="#e5b864",ye="Ability Details";if(z){const le=Rt(t,z),se=ot(z.id),te=Y===z.id,Ee=z.range<=2.2?"Melee":`Ranged (${z.range})`;ce=te?"#4ade80":se.rim,ye=z.name,re=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${se.bg2}, ${se.bg} 82%); border-color:${se.rim}; color:${se.fg};">${se.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${le?se.rim:"var(--ink-muted)"}">${l(z.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">${Ee} • ${Math.round(z.powerMultiplier*100)}% dmg</span>
                ${N(z)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${l(z.description)}</div>
          <div class="equip-tooltip-actions">
            ${te?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':le?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${z.id}">Set as Main Attack</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${l(p(z))}</span>`}
          </div>`}else if(P){const le=Ht(t,P),se=Fe(P.id),te=Ja(t,P),Ee=te.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${l(te.shortBadge)}</span>`:`<span class="spell-role-tag ${te.ok?"tag-weapon":"tag-weapon-missing"}">${te.ok?l(te.shortBadge):`Needs ${l(te.shortBadge)}`}</span>`,Pe=!y&&!a&&$===P.id,Be=ms(P),At=gt(P),wt=Y===P.id,Ze=f!==null?f:h[0]&&!h[1]?1:0,qt=h[Ze]===P.id;ce=wt?"#4ade80":qt?"#5eead4":se.rim,ye=P.name;const ea=P.cooldownMs<1e3?`${(P.cooldownMs/1e3).toFixed(2)}s`:`${(P.cooldownMs/1e3).toFixed(1)}s`,ta=P.mpCost>0?`${P.mpCost} MP`:"No MP";re=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${se.bg2}, ${se.bg} 82%); border-color:${se.rim}; color:${se.fg};">${se.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${le?se.rim:"var(--ink-muted)"}">${l(P.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${ta} • ${ea} CD</span>
                ${Ee}${N(P)}${E(P)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${l(P.description)}${!te.ok&&te.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${l(te.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${le?`${At?`<button type="button" class="${a?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${Ze}:${P.id}">
                           ${qt?`In Move ${Ze+1} ✓`:`Put in Move ${Ze+1}`}
                         </button>`:a?'<span class="item-rarity-pill" style="color:#99f6e4;">Dodge / Move skills only for Move 1 &amp; 2</span>':""}${Be?wt?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="${y?"btn-primary":"btn-secondary"} btn-xs" data-tt-set-basic="${P.id}">${y?"Set as Main Attack":"Set as Main"}</button>`:""}${a?"":`<button type="button" class="${Be&&y?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${P.id}">
                           ${Pe?`In Slot ${_+1} ✓`:`Put in Slot ${_+1}`}
                         </button>`}`:`<span class="item-rarity-pill" style="color:#fca5a5;">${l(I(P))}</span>`}
          </div>`}else if(ee){const le=ee.itemId?es(t,ee.itemId):0,se=ee.itemId?oe[ee.itemId]:void 0,te=!a&&$===ee.id;ce=ee.rim,ye=ee.name,re=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${ee.rim}">${l(ee.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${le}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${l(se?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${ee.id}">
              ${te?`In Slot ${_+1} ✓`:`Put in Slot ${_+1}`}
            </button>
          </div>`}Ae({owner:"spells",key:`spell:${F}`,anchorEl:ie,html:re,borderColor:ce,preferredSide:"right",ariaLabel:ye,bindEvents:le=>{le.querySelector("[data-close-tt]")?.addEventListener("click",()=>{M("spells")}),le.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const se=le.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;se&&(r.confirmDeleteBarIdx=null,s.send({type:"set_basic_attack",attackId:se}),M("spells"))}),le.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const se=le.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[te,Ee]=se.split(":"),Pe=Number(te)===1?1:0;if(Ee){r.confirmDeleteBarIdx=null;const Be=[h[0],h[1]];Be[Pe]=Ee,s.send({type:"set_movement_slots",movementSlots:Be}),M("spells")}}),le.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{r.selectingMainAttackSlot=!1,r.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const se=u.map(te=>[...te]);if(se[c][_]=F,s.send({type:"set_action_bars",actionBars:se,activeActionBar:i}),M("spells"),F){const te=se[c].findIndex((Ee,Pe)=>!Ee&&Pe!==_);te!==-1&&s.onSelectActionSlot(c,te)}})}})},W=q.map(F=>{const ie=F.basicAttacks.map(P=>{const ee=Rt(t,P),re=ot(P.id),ce=Y===P.id,ye=`basic:${P.id}`,le=r.activeEquipTooltipOwner==="spells"&&r.inspectedSpellEntryId===ye,se=P.range<=2.2?"Melee":"Ranged";return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${le?" is-selected":""}${ce?" is-bound":""}${!ee||a?" is-dimmed":""}"
                data-inspect-spell="${ye}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${l(P.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">${ce?"MAIN ✓":"MAIN"}</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${re.bg2}, ${re.bg} 82%); border-color:${re.rim}; color:${re.fg};">${re.iconSvg}</span>
                <span class="compact-orb-label">${l(re.short)}</span>
                <span class="compact-orb-sub">${ce?"Active":ee?se:`Lv.${P.unlockLevel}`}</span>
              </button>`}).join(""),z=F.spells.map(P=>{const ee=Ht(t,P),re=Fe(P.id),ce=Y===P.id,ye=h.indexOf(P.id),le=X.indexOf(P.id),se=ce||ye!==-1||le!==-1,te=r.activeEquipTooltipOwner==="spells"&&r.inspectedSpellEntryId===P.id,Ee=!ee||a&&!gt(P),Pe=ce?'<span class="compact-orb-main-tag">MAIN</span>':ye!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">MOVE ${ye+1}</span>`:le!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${le+1}</span>`:gt(P)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">DODGE</span>':P.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">MAIN OK</span>':"",Be=ee?ce?"Main":ye!==-1?`Move ${ye+1}`:P.mpCost>0?`${P.mpCost} MP`:"Free":`Lv.${P.unlockLevel}`;return`
              <button
                type="button"
                class="compact-orb-tile${te?" is-selected":""}${se?" is-bound":""}${Ee?" is-dimmed":""}"
                data-inspect-spell="${P.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${l(P.name)}"
              >
                ${Pe}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${re.bg2}, ${re.bg} 82%); border-color:${re.rim}; color:${re.fg};">${re.iconSvg}</span>
                <span class="compact-orb-label">${l(re.short)}</span>
                <span class="compact-orb-sub">${Be}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${F.key}">
            <div class="ab-job-section-head" style="border-left-color:${F.accent};">
              <div>
                <strong style="color:${F.accent}">${l(F.title)}</strong>
                <span class="ab-job-section-sub">${l(F.subtitle)}</span>
              </div>
              ${F.statusHtml}
            </div>
            <div class="compact-orb-grid">${ie}${z}</div>
          </div>`}).join(""),D=he.map(F=>{const ie=F.itemId?es(t,F.itemId):0,z=X.indexOf(F.id);return`
          <button
            type="button"
            class="compact-orb-tile${r.activeEquipTooltipOwner==="spells"&&r.inspectedSpellEntryId===F.id?" is-selected":""}${z!==-1?" is-bound":""}${ie===0||a?" is-dimmed":""}"
            data-inspect-spell="${F.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${l(F.name)}"
          >
            ${z!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${z+1}</span>`:""}
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${F.bg2}, ${F.bg} 82%); border-color:${F.rim}; color:${F.fg};">${F.iconSvg}</span>
            <span class="compact-orb-label">${l(F.short)}</span>
            <span class="compact-orb-sub">×${ie}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${S}
      ${Te}
      ${me}
      ${W}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${D}</div>
      </div>
    `,De(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(F=>{F.addEventListener("click",()=>{const ie=F.dataset.inspectSpell;r.activeEquipTooltipOwner==="spells"&&r.activeEquipTooltipKey===`spell:${ie}`?M("spells"):L(ie,F)})}),r.activeEquipTooltipOwner==="spells"&&r.inspectedSpellEntryId){const F=e.querySelector(`[data-inspect-spell="${r.inspectedSpellEntryId}"]`);F?L(r.inspectedSpellEntryId,F):M("spells")}}else{const L=q.map(D=>{const F=D.basicAttacks.map(z=>{const P=Rt(t,z),ee=ot(z.id),re=Y===z.id,ce=P?re?"Active Main Button ✓":`Set Main • Range ${z.range}t`:p(z);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${re?" bound-here":""}${!P||a?" locked":""}"
                data-set-basic-attack="${z.id}"
                ${P&&!re&&!a?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${P?ee.rim:"var(--ink-muted)"}">${l(z.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${N(z)}</strong>
                    <span class="item-rarity-pill">${l(ce)}</span>
                  </span>
                  <span class="ab-palette-desc">${l(z.description)}</span>
                </span>
              </button>
            `}).join(""),ie=D.spells.map(z=>{const P=Ht(t,z),ee=Fe(z.id),re=!y&&!a&&$===z.id,ce=Y===z.id,ye=ms(z),le=gt(z),se=h.indexOf(z.id),te=f??0,Ee=a&&h[f]===z.id,Pe=!re&&u.some(qt=>qt.includes(z.id)),Be=z.cooldownMs<1e3?`${(z.cooldownMs/1e3).toFixed(2)}s`:`${(z.cooldownMs/1e3).toFixed(1)}s`,At=P?ce?"On Main Button ✓":se!==-1?`On Move ${se+1} ✓`:re?"Bound Here":Pe?"Bound":`${z.mpCost} MP • ${Be}`:I(z),wt=a&&le?`data-bind-move-entry="${f}:${z.id}"`:y&&ye?`data-set-basic-attack="${z.id}"`:`data-bind-entry="${z.id}"`,Ze=!P||a&&!le;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${re||Ee||y&&ce?" bound-here":""}${Ze?" locked":""}"
                  ${wt}
                  ${Ze?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${P?ee.rim:"var(--ink-muted)"}">${l(z.name)} ${N(z)}${E(z)}</strong>
                      <span class="item-rarity-pill">${l(At)}</span>
                    </span>
                    <span class="ab-palette-desc">${l(z.description)}</span>
                  </span>
                </button>
                ${P&&le?`<button type="button" class="ab-set-main-mini${h[te]===z.id?" is-active":""}" data-bind-move-entry="${te}:${z.id}" ${h[te]===z.id?"disabled":""}>${h[te]===z.id?`M${te+1} ✓`:`Set M${te+1}`}</button>`:P&&ye?`<button type="button" class="ab-set-main-mini${ce?" is-active":""}" data-set-basic-attack="${z.id}" ${ce?"disabled":""}>${ce?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${D.key}">
            <div class="ab-job-section-head" style="border-left-color:${D.accent};">
              <div>
                <strong style="color:${D.accent}">${l(D.title)}</strong>
                <span class="ab-job-section-sub">${l(D.subtitle)}</span>
              </div>
              ${D.statusHtml}
            </div>
            <div class="ab-palette-list">${F}${ie}</div>
          </div>`}).join(""),W=he.map(D=>{const F=D.itemId?es(t,D.itemId):0,ie=D.itemId?oe[D.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!y&&!a&&$===D.id?" bound-here":""}${a?" locked":""}"
            data-bind-entry="${D.id}"
            ${a?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${D.bg2}, ${D.bg} 82%); border-color:${D.rim}; color:${D.fg};">${D.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${D.rim}">${l(D.name)}</strong>
                <span class="item-rarity-pill">×${F}</span>
              </span>
              <span class="ab-palette-desc">${l(ie?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${S}
      ${Te}
      ${me}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${a?`Put in Move ${f+1} (Dodge / Move Skills Only)`:y?`Set Main Attack Button (Active: ${l(w)} • ${R(j.jobTier)})`:`Put in Bar ${c+1} · Slot ${_+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${c}"
              maxlength="12"
              placeholder="Name Bar ${c+1}..."
              value="${l(ue)}"
              aria-label="Label for Action Bar ${c+1}"
            />
          </div>
        </div>
        ${L}
        <div class="ab-job-section" data-job-section="consumables" style="margin-top:8px;">
          <div class="ab-job-section-head" style="border-left-color:#f5b041;">
            <div>
              <strong style="color:#f5b041">Consumables</strong>
              <span class="ab-job-section-sub">Optional Bar Bind</span>
            </div>
          </div>
          <div class="ab-palette-grid">${W}</div>
        </div>
      </div>
    `}e.querySelectorAll("[data-abilities-tab]").forEach(L=>{L.addEventListener("click",()=>{r.confirmDeleteBarIdx=null,M("spells");const W=L.dataset.abilitiesTab;W&&s.onSetAbilitiesTab(W)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(L=>{L.addEventListener("click",()=>{const W=Number(L.dataset.selectBarTab);r.selectingMainAttackSlot=!1,r.confirmDeleteBarIdx=null,s.onSelectActionSlot(W,_)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{r.selectingMainAttackSlot=!0,r.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null),M("spells"),It(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(L=>{L.addEventListener("click",()=>{r.selectingMainAttackSlot=!1,r.confirmDeleteBarIdx=null;const[W,D]=L.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(W,D)})}),e.querySelectorAll("[data-select-move-slot]").forEach(L=>{L.addEventListener("click",()=>{r.selectingMainAttackSlot=!1,r.confirmDeleteBarIdx=null,M("spells");const W=Number(L.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(W)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(L=>{L.addEventListener("click",()=>{r.confirmDeleteBarIdx=null;const W=Number(L.dataset.clearMoveSlot)===1?1:0,D=[h[0],h[1]];D[W]="",s.send({type:"set_movement_slots",movementSlots:D})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(L=>{L.addEventListener("click",()=>{r.confirmDeleteBarIdx=null;const W=L.dataset.bindMoveEntry??"",[D,F]=W.split(":"),ie=Number(D)===1?1:0;if(F){const z=[h[0],h[1]];z[ie]=F,s.send({type:"set_movement_slots",movementSlots:z})}})}),e.querySelectorAll("[data-activate-bar]").forEach(L=>{L.addEventListener("click",()=>{const W=Number(L.dataset.activateBar);r.selectingMainAttackSlot=!1,r.confirmDeleteBarIdx=null,s.onSelectActionSlot(W,0),s.send({type:"set_active_action_bar",index:W})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(u.length>=vs)return;r.selectingMainAttackSlot=!1,r.confirmDeleteBarIdx=null;const L=[...u.map(D=>[...D]),["","",""]],W=L.length-1;s.onSelectActionSlot(W,0),s.send({type:"set_action_bars",actionBars:L,activeActionBar:i})}),e.querySelector("#btn-scroll-bars-top")?.addEventListener("click",()=>{(e.closest(".rpg-window-scroll")??e).scrollTo({top:0,behavior:"smooth"})}),e.querySelectorAll("[data-remove-bar]").forEach(L=>{L.addEventListener("click",()=>{if(u.length<=1)return;const W=Number(L.dataset.removeBar);if(r.confirmDeleteBarIdx!==W){r.confirmDeleteBarIdx=W,It(e,s);return}r.confirmDeleteBarIdx=null;const D=u.map(ie=>[...ie]).filter((ie,z)=>z!==W),F=Math.min(i,D.length-1);s.onSelectActionSlot(Math.min(c,D.length-1),_),s.send({type:"set_action_bars",actionBars:D,activeActionBar:F})})}),e.querySelectorAll("[data-bind-entry]").forEach(L=>{L.addEventListener("click",()=>{r.selectingMainAttackSlot=!1,r.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const W=L.dataset.bindEntry??"",D=u.map(F=>[...F]);if(D[c][_]=W,s.send({type:"set_action_bars",actionBars:D,activeActionBar:i}),W){const F=D[c].findIndex((ie,z)=>!ie&&z!==_);F!==-1&&s.onSelectActionSlot(c,F)}})});const Ie=new Map;e.querySelectorAll("[data-bar-name]").forEach(L=>{const W=()=>{const D=Number(L.dataset.barName);Number.isFinite(D)&&s.onRenameActionBar(D,L.value.trim().slice(0,12))};L.addEventListener("input",()=>{const D=Number(L.dataset.barName);if(!Number.isFinite(D))return;const F=Ie.get(D);F&&window.clearTimeout(F),Ie.set(D,window.setTimeout(()=>{Ie.delete(D),W()},350))}),L.addEventListener("change",()=>{const D=Number(L.dataset.barName),F=Ie.get(D);F&&(window.clearTimeout(F),Ie.delete(D)),W()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(L=>{L.addEventListener("click",()=>{const W=L.dataset.setBasicAttack;W&&s.send({type:"set_basic_attack",attackId:W})})})}function $o(e,s,t){const{player:o}=s,d=bt[o.classId],g=xt[o.classId],m=Math.max(0,Math.floor(o.unspentSp??0)),b=_t(o),k=o.subClass?He[o.subClass]:null,T=o.inventory.find(E=>E.templateId==="sp_reset_scroll");Os!==o.id&&(Os=o.id,ct=null);const S=b<1,C=b<2||!k,x=C?S?0:1:2,V=ct??x,Q=V>x?x:V;ct!==null&&ct>x&&(ct=x),r.activeEquipTooltipOwner==="spells"&&r.activeEquipTooltipKey&&!r.activeEquipTooltipKey.startsWith("tree-node:")&&M("spells");const j=Gt(o.classId,0),G=Gt(o.classId,1),A=Gt(o.classId,2,o.subClass),O=[...j,...G,...A],Y=Q===0?j:Q===1?G:A,K=Va(o.classId,o.subClass),w=Jt(o,0),n=Wt(o.classId,0),u=Jt(o,1),i=Wt(o.classId,1),c=Jt(o,2),_=k?Wt(o.classId,2,k.id):14,h=S?{blocked:!1}:Kt(o,1),f=C?{blocked:!1}:Kt(o,2),a=Kt(o,Q),y=(E,N)=>{const q=K.find(he=>he.id===E);if(!q)return;const J=O.find(he=>he.id===q.branchId),X=J?.accent??"#f2c15a",U=xs(q.id,X),Z=Ge(o,q.id),ne=Ms(o,q.id),pe=Z>=q.maxRank,qe=q.exclusiveGroup?K.find(he=>he.id!==q.id&&he.exclusiveGroup===q.exclusiveGroup):void 0,ue=!!(qe&&Z===0&&Ge(o,qe.id)>0),ge=Cs(o,q.branchId),Te=q.kind==="mutator"?"MUTATOR RUNE":q.kind==="passive"?"PASSIVE":"MASTERY",be=Array.from({length:q.maxRank},(he,Ie)=>`<span class="rank-pip${Ie<Z?" filled":""}"></span>`).join(""),fe=q.kind==="mastery"||q.reqBranchPoints===0?zs[q.spellId??J?.spellId??""]??null:null,ae=fe?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${fe.mpCost>0?`${fe.mpCost} MP`:"0 MP"} • ${(fe.cooldownMs/1e3).toFixed(1)}s CD${fe.range>0?` • ${fe.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${l(fe.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";r.inspectedTreeNodeId=E;const me=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${q.kind}" style="--node-bg:${U.bg}; --node-bg2:${U.bg2}; --node-rim:${U.rim}; --node-fg:${U.fg};">
          ${U.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${X}">${l(q.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${q.kind==="mutator"?"#f4b860":q.kind==="passive"?"#7dd3fc":"#fde68a"};">${Te}</span>
            <span class="item-rarity-pill">Rank ${Z}/${q.maxRank}</span>
            ${J?`<span class="item-rarity-pill">${l(J.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${be}</div>
        <span class="tree-tt-req${ge>=q.reqBranchPoints?" is-met":""}">${q.reqBranchPoints>0?`1 pt/rank • Req ${q.reqBranchPoints} pt${q.reqBranchPoints===1?"":"s"} (${ge}/${q.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${ae}
      <div class="equip-tooltip-stats">${l(q.description)}</div>
      ${qe?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${l(qe.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${pe?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':ue?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':ne.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${q.id}">${q.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${m} left)`}</button>`:`<span class="tree-tt-lock-reason">${l(ne.reason??"Requirements not met")}</span>`}
      </div>`;Ae({owner:"spells",key:`tree-node:${E}`,anchorEl:N,html:me,borderColor:pe?"#4ade80":X,preferredSide:"right",ariaLabel:q.name,bindEvents:he=>{he.querySelector("[data-close-tt]")?.addEventListener("click",()=>{M("spells")}),he.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:q.id})})}})},$=Y.map(E=>{const N=Cs(o,E.id),q=Ga(E.id),J=K.filter(P=>P.branchId===E.id),X=J.find(P=>P.kind==="mastery"),U=J.filter(P=>P.kind==="mutator"),Z=U[0],ne=U[1],pe=J.find(P=>P.kind==="passive"),qe=E.jobTier>b,ue=!!(E.requiredSubClass&&E.requiredSubClass!==o.subClass),ge=(E.unlockLevel??1)>o.level,Te=qe||ue||ge||a.blocked,be=qe?`<span class="branch-pts-pill is-locked">${E.jobTier===1?"1st Job":"2nd Job"}</span>`:ue&&E.requiredSubClass?`<span class="branch-pts-pill is-locked">${l(He[E.requiredSubClass].badge)}</span>`:ge?`<span class="branch-pts-pill is-locked">Lv.${E.unlockLevel}</span>`:`<span class="branch-pts-pill${N>=q?" is-maxed":""}">${N}/${q}</span>`,Le=X?Ge(o,X.id):0,fe=Z?Ge(o,Z.id):0,ae=ne?Ge(o,ne.id):0,me=pe?Ge(o,pe.id):0,he=Le>0?"is-active":"is-locked",Ie=fe>0?"is-active":ae>0?"is-rival":N>=1?"is-ready":"is-locked",L=ae>0?"is-active":fe>0?"is-rival":N>=1?"is-ready":"is-locked",W=fe>0&&me>0?"is-active":fe>0&&N>=2?"is-ready":ae>0?"is-rival":"is-locked",D=ae>0&&me>0?"is-active":ae>0&&N>=2?"is-ready":fe>0?"is-rival":"is-locked",F=N>=2&&fe===0&&ae===0?me>0?"is-active":"is-ready":"is-hidden",ie=me>0?"is-active":N>=2?"is-ready":"is-locked",z=(P,ee,re)=>{const ce=Ge(o,P.id),ye=Ms(o,P.id),le=ce>=P.maxRank,se=!!P.exclusiveGroup&&ce===0&&K.some(Be=>Be.id!==P.id&&Be.exclusiveGroup===P.exclusiveGroup&&Ge(o,Be.id)>0),te=xs(P.id,E.accent),Ee=r.activeEquipTooltipOwner==="spells"&&r.inspectedTreeNodeId===P.id;return`
          <button
            type="button"
            class="tree-node-btn ${le?"is-maxed":se?"is-rival-locked":ce>0?ye.ok?"is-invested is-available":"is-invested":ye.ok?"is-available":"is-locked"}${Ee?" is-selected":""}"
            data-tree-node="${P.id}"
            data-node-kind="${P.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${ee}%; top:${re}%; --node-bg:${te.bg}; --node-bg2:${te.bg2}; --node-rim:${te.rim}; --node-fg:${te.fg}; --branch-accent:${E.accent};"
            title="${l(P.name)} (${ce}/${P.maxRank})"
            aria-label="${l(P.name)} (${ce}/${P.maxRank})"
            ${a.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${P.kind}">
              ${te.iconSvg}
              ${ye.ok&&!le?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${se?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${ce}/${P.maxRank}</span>
            </span>
            <span class="tree-node-label">${l(te.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${Te?" is-branch-locked":""}" style="--branch-accent:${E.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${E.accent}">${l(E.name)}</strong>
            ${be}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${he}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${Ie}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${L}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${F}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${W}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${D}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${ie}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${X?z(X,50,16.5):""}
            ${Z?z(Z,25,49):""}
            ${ne?z(ne,75,49):""}
            ${pe?z(pe,50,81):""}
          </div>
        </div>`}).join(""),I=Y.length<=2||Y.length===4?" is-cols-2":"",p=Q===0?"Starter Trees (Lv.1–9) • 20 pts max":Q===1?`${d.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${k?k.name:"2nd Job"} Trees (Lv.30+) • ${_} pts max`,R=a.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${ht}</div>
          <div class="ability-tree-gate-title">${l(a.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${l(a.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${a.requiredTier??0}">
            Go to ${l(a.requiredTierLabel??"Beginner")} Abilities (${a.remaining} left)
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${m}</strong></div>
          <div class="talents-banner-sub">${l(p)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${T?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${T.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${Q===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${w}/${n}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${Q===1?" active":""}${S?" is-tier-locked":h.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${S?`disabled aria-disabled="true" title="Unlock 1st Job (${l(d.name)}) at Lv.${we} via ${l(g.shortName)} in ${l(g.hall)}"`:h.blocked?`title="${l(h.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${S?`${ht}Lv.${we}`:h.blocked?`${ht}${u}/${i}`:`${u}/${i}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${Q===2?" active":""}${C?" is-tier-locked":f.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${C?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${ke} via ${l(g.shortName)} in ${l(g.hall)}"`:f.blocked?`title="${l(f.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${C?`${ht}Lv.${ke}`:f.blocked?`${ht}${c}/${_}`:`${c}/${_}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${a.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${I}"${a.blocked?' aria-hidden="true"':""}>${$}</div>
        ${R}
      </div>
    </div>
  `,De(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(E=>{E.addEventListener("click",()=>{M("spells");const N=E.dataset.abilitiesTab;N&&s.onSetAbilitiesTab(N)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(E=>{E.addEventListener("click",()=>{if(E.disabled)return;const N=E.dataset.treeTier??E.dataset.gotoTreeTier,q=Number(N);q>x||(M("spells"),(q===0||q===1||q===2)&&(ct=q,It(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{T&&(M("spells"),s.send({type:"use_item",itemId:T.id}))}),a.blocked){M("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(E=>{E.addEventListener("click",()=>{const N=E.dataset.treeNode;N&&(r.activeEquipTooltipOwner==="spells"&&r.activeEquipTooltipKey===`tree-node:${N}`?M("spells"):y(N,E))})}),r.activeEquipTooltipOwner==="spells"&&r.inspectedTreeNodeId){const E=e.querySelector(`[data-tree-node="${r.inspectedTreeNodeId}"]`);E?y(r.inspectedTreeNodeId,E):M("spells")}}function yt(e,s){const{player:t,compactPhone:o}=s,d=t.buybackItems??[],g=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${mt==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${mt==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${d.length})</button>
    </div>`,m=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(k=>{k.addEventListener("click",()=>{const T=k.dataset.merchantTab==="buyback"?"buyback":"stock";T!==mt&&(mt=T,M("merchant"),yt(e,s))})})};if(mt==="buyback"){const k=d.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:d.map(T=>{const S=T.item,C=de[S.rarity],x=t.gold>=T.soldPrice,V=S.kind==="equipment"?Ve(S):{},Q=S.kind==="equipment"?xe(V):l(S.description),j=S.upgradeLevel>0?` +${S.upgradeLevel}`:"",G=S.quantity>1?` ×${S.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${C.color}66;">
                  ${Me(S.templateId,S.rarity,{upgradeLevel:S.upgradeLevel,quantity:S.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${C.color};">${l(S.name)}${j}${G}</span>
                      <span class="item-card-pills">
                        ${je(S,t)}
                        <span class="gold-pill">${T.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${Q}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${S.id}" ${x?"":"disabled"}>
                        Buy Back (${T.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${g}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${kt(t,o)}
      </div>
      ${St(t)}
      <div class="shop-grid">${k}</div>
    `,m(),Tt(e,s,()=>yt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(T=>{T.addEventListener("click",()=>{const S=T.dataset.buybackId;S&&s.send({type:"buyback_item",itemId:S})})});return}if(o){go(e,s,"merchant",fs,`${g}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${kt(t,!0)}
      </div>${St(t)}`,()=>yt(e,s),!1),m();return}const b=fs.map(k=>{const T=oe[k.templateId],S=k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common",C=ls(k.templateId),x=!!(C&&!ns(t,C)),V=C?Us[C]:null,Q=T.kind==="equipment"&&T.slot&&T.baseStats?lt(t,T.baseStats,T.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${x?" shop-item-locked":""}">
        ${Me(k.templateId,S,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${l(T.name)}</span>
            <span class="item-card-pills">
              ${je(T,t)}
              <span class="gold-pill">${k.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${l(T.description)}</div>
          ${Q}
          ${x&&V?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Quest Required: <strong>${l(V.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${k.templateId}" ${x||t.gold<k.price?"disabled":""}>
              ${x?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${k.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${g}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${kt(t,!1)}
    </div>
    ${St(t)}
    <div class="shop-grid">${b}</div>
  `,m(),Tt(e,s,()=>yt(e,s)),e.querySelectorAll("[data-buy]").forEach(k=>{k.addEventListener("click",()=>s.send({type:"buy_item",templateId:k.dataset.buy}))})}function Zs(e,s){const t=Math.round(s.minimapScale*100),o=Math.round(s.musicVolume*100),d=Math.round(s.sfxVolume*100),m=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(a=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-a.scale)<.03?" active":""}" data-minimap-preset="${a.scale}" ${s.showMinimap?"":"disabled"}>${a.label}</button>`).join(""),k=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(a=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-a.vol)<.04?" active":""}" data-music-preset="${a.vol}" ${s.musicEnabled?"":"disabled"}>${a.label}</button>`).join(""),S=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(a=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-a.vol)<.04?" active":""}" data-sfx-preset="${a.vol}" ${s.soundEnabled?"":"disabled"}>${a.label}</button>`).join("");e.innerHTML=`
    <div class="settings-summary-card">
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Zone Background Music</strong>
          <span class="settings-toggle-desc">Whimsical area-themed music that crossfades as you travel between towns, lakes, forests, mines, ruins, and dungeons.</span>
          <span class="music-now-playing-pill">♪ Now Playing: <strong>${l(s.currentTrackTitle)}</strong> — ${l(s.currentTrackVibe)}</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Background Music">
          <input id="modal-toggle-music" type="checkbox" ${s.musicEnabled?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div id="modal-music-vol-row" class="settings-range-row${s.musicEnabled?"":" settings-row-disabled"}">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Music Volume</strong>
            <span class="settings-toggle-desc">Balance background melodies beneath combat &amp; skilling SFX.</span>
          </div>
          <span id="modal-music-vol-value" class="settings-range-value">${o}%</span>
        </div>
        <input
          id="modal-music-vol-slider"
          class="settings-range-slider"
          type="range"
          min="10"
          max="100"
          step="5"
          value="${o}"
          aria-label="Music Volume Percentage"
          ${s.musicEnabled?"":"disabled"}
        />
        <div class="settings-size-presets" role="group" aria-label="Music Volume Presets">
          ${k}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Sound Effects (SFX)</strong>
          <span class="settings-toggle-desc">Play spatialized retro combat, ability, loot, pet, and terrain footstep audio.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Sound Effects">
          <input id="modal-toggle-sound" type="checkbox" ${s.soundEnabled?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div id="modal-sfx-vol-row" class="settings-range-row${s.soundEnabled?"":" settings-row-disabled"}">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>SFX Volume</strong>
            <span class="settings-toggle-desc">Master gain for combat hits, crits, chimes, and footsteps (0%–100%).</span>
          </div>
          <span id="modal-sfx-vol-value" class="settings-range-value">${d}%</span>
        </div>
        <input
          id="modal-sfx-vol-slider"
          class="settings-range-slider"
          type="range"
          min="0"
          max="100"
          step="5"
          value="${d}"
          aria-label="SFX Volume Percentage"
          ${s.soundEnabled?"":"disabled"}
        />
        <div class="settings-size-presets" role="group" aria-label="SFX Volume Presets">
          ${S}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Minimap Overlay</strong>
          <span class="settings-toggle-desc">Show the top-right radar minimap with portals, allies, and nearby enemies.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Minimap Overlay">
          <input id="modal-toggle-minimap" type="checkbox" ${s.showMinimap?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div id="modal-minimap-size-row" class="settings-range-row${s.showMinimap?"":" settings-row-disabled"}">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Minimap Size</strong>
            <span class="settings-toggle-desc">Scale the minimap from compact (60%) to extra large (180%).</span>
          </div>
          <span id="modal-minimap-size-value" class="settings-range-value">${t}%</span>
        </div>
        <input
          id="modal-minimap-size-slider"
          class="settings-range-slider"
          type="range"
          min="60"
          max="180"
          step="5"
          value="${t}"
          aria-label="Minimap Size Percentage"
          ${s.showMinimap?"":"disabled"}
        />
        <div class="settings-size-presets" role="group" aria-label="Minimap Size Presets">
          ${m}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Biome Weather Particles</strong>
          <span class="settings-toggle-desc">Snowflakes, desert sand wisps, volcanic embers, falling petals, and lake sparkles.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Weather Particles">
          <input id="modal-toggle-weather" type="checkbox" ${s.showWeather?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Day / Night Atmosphere</strong>
          <span class="settings-toggle-desc">Optional 24-minute outdoor dawn, golden dusk, and starlit twilight lighting with glowing lanterns &amp; fireflies.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Day/Night Atmosphere">
          <input id="modal-toggle-day-night" type="checkbox" ${s.dayNightCycle?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Auto-Pickup Gold Coins</strong>
          <span class="settings-toggle-desc">Automatically vacuum nearby gold coins dropped by monsters within 1.5 tiles.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Auto-Pickup Gold">
          <input id="modal-toggle-auto-gold" type="checkbox" ${s.player.lootSettings?.autoGoldPickup!==!1?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-range-row">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Loot Display &amp; Auto-Loot Filter</strong>
            <span class="settings-toggle-desc">Hide ground beams &amp; skip pet auto-loot below your chosen item rarity.</span>
          </div>
        </div>
        <div class="settings-size-presets" role="group" aria-label="Minimum Loot Filter Rarity">
          ${["common","uncommon","rare","epic"].map(a=>{const y=s.player.lootSettings?.minLootRarity??"common",$=a==="common"?"All":`${de[a].label}+`;return`<button type="button" class="settings-preset-btn${y===a?" active":""}" data-loot-filter="${a}">${$}</button>`}).join("")}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Camera Zoom</strong>
          <span class="settings-toggle-desc">Adjust battlefield camera scale (100%, 125%, 82%).</span>
        </div>
        <button id="modal-btn-zoom" type="button" class="btn-secondary">${l(s.zoomLabel)}</button>
      </div>
      <div class="settings-range-row">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Interface Layout</strong>
            <span class="settings-toggle-desc">Auto matches iPad &amp; touch tablets to the streamlined horizontal iPhone HUD and menus.</span>
          </div>
        </div>
        <div class="settings-size-presets" role="group" aria-label="Interface Layout Mode">
          <button type="button" class="settings-preset-btn${s.hudLayoutPref==="auto"?" active":""}" data-hud-layout="auto">Auto</button>
          <button type="button" class="settings-preset-btn${s.hudLayoutPref==="compact"?" active":""}" data-hud-layout="compact">Mobile &amp; iPad</button>
          <button type="button" class="settings-preset-btn${s.hudLayoutPref==="desktop"?" active":""}" data-hud-layout="desktop">Desktop</button>
        </div>
      </div>
      <div class="settings-range-row">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>UI Font Scale</strong>
            <span class="settings-toggle-desc">Increase menu, tooltip, and chat text legibility across screens.</span>
          </div>
        </div>
        <div class="settings-size-presets" role="group" aria-label="UI Font Scale">
          <button type="button" class="settings-preset-btn${s.uiFontScale===1?" active":""}" data-ui-font-scale="1">100%</button>
          <button type="button" class="settings-preset-btn${s.uiFontScale===1.15?" active":""}" data-ui-font-scale="1.15">115%</button>
          <button type="button" class="settings-preset-btn${s.uiFontScale===1.3?" active":""}" data-ui-font-scale="1.3">130%</button>
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Reduced Screen Shake</strong>
          <span class="settings-toggle-desc">Dampen heavy critical hit and boss-slam camera shake.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Reduced Screen Shake">
          <input id="modal-toggle-reduced-shake" type="checkbox" ${s.reducedScreenShake?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-range-row">
        <div class="settings-range-head">
          <div class="settings-toggle-info">
            <strong>Floating Damage Text Size</strong>
            <span class="settings-toggle-desc">Scale floating damage numbers and combat callouts on the battlefield.</span>
          </div>
        </div>
        <div class="settings-size-presets" role="group" aria-label="Floating Damage Text Size">
          <button type="button" class="settings-preset-btn${s.damageTextScale==="compact"?" active":""}" data-dmg-text-scale="compact">Compact</button>
          <button type="button" class="settings-preset-btn${s.damageTextScale==="normal"?" active":""}" data-dmg-text-scale="normal">Normal</button>
          <button type="button" class="settings-preset-btn${s.damageTextScale==="large"?" active":""}" data-dmg-text-scale="large">Large</button>
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Colorblind-Friendly Aggro &amp; Telegraphs</strong>
          <span class="settings-toggle-desc">Use high-contrast amber, vermilion, and sky-blue hues for boss telegraphs, aggro rings, and status tags.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Colorblind-Friendly Palette">
          <input id="modal-toggle-colorblind" type="checkbox" ${s.colorblindMode?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Left-Handed Touch Layout</strong>
          <span class="settings-toggle-desc">Mirror the touch movement stick to the bottom-right and combat buttons to the bottom-left.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Left-Handed Touch Layout">
          <input id="modal-toggle-left-handed" type="checkbox" ${s.leftHandedHud?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Live Combat Meter (DPS / HPS)</strong>
          <span class="settings-toggle-desc">Off by default (Advanced): show a compact tappable DPS, HPS &amp; ability breakdown pill during combat and Training Dummy parses.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Live Combat Meter">
          <input id="modal-toggle-combat-meter" type="checkbox" ${s.showCombatMeter?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Tap Ground to Walk</strong>
          <span class="settings-toggle-desc">Tap open ground tiles to auto-path there (tapping NPCs, resource nodes &amp; loot always auto-approaches; press R to cycle targets).</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Tap Ground to Walk">
          <input id="modal-toggle-tap-ground-walk" type="checkbox" ${s.tapGroundToWalk?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
    </div>

    <div class="settings-summary-card damage-skin-card">
      <div class="damage-skin-header">
        <div>
          <strong>Combat Damage Skins</strong>
          <div class="settings-toggle-desc">Customize your floating combat hits &amp; critical strikes.</div>
        </div>
        <span class="item-rarity-pill" style="color:var(--gold-bright);">
          ${Pt.filter(a=>gs(s.player,a.id)).length} / ${Pt.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${Pt.map(a=>{const y=gs(s.player,a.id),$=(s.player.damageSkin??"classic")===a.id;return`
            <button
              type="button"
              class="damage-skin-tile${$?" is-active":""}${y?"":" is-locked"}"
              data-damage-skin="${a.id}"
              ${y?"":"disabled"}
              title="${l(y?a.tagline:`Locked: ${a.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${a.hitColor}; font-family:${a.fontFamily}; text-shadow: 0 1px 0 ${a.critOutline}, 1px 0 0 ${a.critOutline}, -1px 0 0 ${a.critOutline}, 0 -1px 0 ${a.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${a.critColor}; font-family:${a.fontFamily}; text-shadow: 0 2px 0 ${a.critOutline}, 1px 0 0 ${a.critOutline}, -1px 0 0 ${a.critOutline}, 0 -1px 0 ${a.critOutline};">${l(a.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${l(a.name)}</strong>
                <span>${y?$?"Equipped ✓":"Tap to Equip":`${H("lock","px-icon-xs")} ${l(a.unlockLabel)}`}</span>
              </div>
            </button>`}).join("")}
      </div>
    </div>

    <div class="settings-summary-card keybinds-card">
      <div class="damage-skin-header">
        <div>
          <strong>Keyboard Shortcuts</strong>
          <div class="settings-toggle-desc">Tap any shortcut to assign a new key (Esc cancels).</div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-reset-keybinds">Reset Defaults</button>
      </div>
      <div class="keybinds-grid">
        ${io.map(a=>{const y=r.capturingKeybindAction===a.id,$=s.keybinds[a.id]??no[a.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${l(a.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${y?" is-capturing":""}"
                data-rebind-action="${a.id}"
                aria-label="Rebind ${l(a.label)}"
              >${y?"Press key...":l(vo($))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const C=e.querySelector("#modal-minimap-size-row"),x=e.querySelector("#modal-minimap-size-value"),V=e.querySelector("#modal-minimap-size-slider"),Q=Array.from(e.querySelectorAll("[data-minimap-preset]")),j=(a,y)=>{const $=Math.round(a*100);x&&(x.textContent=`${$}%`),V&&(V.value=String($),V.disabled=!y),C&&C.classList.toggle("settings-row-disabled",!y),Q.forEach(I=>{const p=Number(I.dataset.minimapPreset);I.classList.toggle("active",Math.abs(a-p)<.03),I.disabled=!y})},G=e.querySelector("#modal-music-vol-row"),A=e.querySelector("#modal-music-vol-value"),O=e.querySelector("#modal-music-vol-slider"),Y=Array.from(e.querySelectorAll("[data-music-preset]")),K=(a,y)=>{const $=Math.round(a*100);A&&(A.textContent=`${$}%`),O&&(O.value=String($),O.disabled=!y),G&&G.classList.toggle("settings-row-disabled",!y),Y.forEach(I=>{const p=Number(I.dataset.musicPreset);I.classList.toggle("active",Math.abs(a-p)<.04),I.disabled=!y})},w=e.querySelector("#modal-sfx-vol-row"),n=e.querySelector("#modal-sfx-vol-value"),u=e.querySelector("#modal-sfx-vol-slider"),i=Array.from(e.querySelectorAll("[data-sfx-preset]")),c=(a,y)=>{const $=Math.round(a*100);n&&(n.textContent=`${$}%`),u&&(u.value=String($),u.disabled=!y),w&&w.classList.toggle("settings-row-disabled",!y),i.forEach(I=>{const p=Number(I.dataset.sfxPreset);I.classList.toggle("active",Math.abs(a-p)<.04),I.disabled=!y})};e.querySelector("#modal-toggle-music")?.addEventListener("change",a=>{const y=a.currentTarget.checked;s.onToggleMusic(y);const $=O?Number(O.value)/100:s.musicVolume;K($,y)}),O?.addEventListener("input",()=>{const a=Number(O.value)/100;s.onChangeMusicVolume(a),K(a,!0)}),Y.forEach(a=>{a.addEventListener("click",()=>{const y=Number(a.dataset.musicPreset);s.onChangeMusicVolume(y),K(y,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",a=>{const y=a.currentTarget.checked;s.onToggleMinimap(y);const $=V?Number(V.value)/100:s.minimapScale;j($,y)}),V?.addEventListener("input",()=>{const a=Number(V.value)/100;s.onChangeMinimapScale(a),j(a,!0)}),Q.forEach(a=>{a.addEventListener("click",()=>{const y=Number(a.dataset.minimapPreset);s.onChangeMinimapScale(y),j(y,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",a=>{const y=a.currentTarget.checked;s.onToggleSound(y);const $=u?Number(u.value)/100:s.sfxVolume;c($,y)}),u?.addEventListener("input",()=>{const a=Number(u.value)/100;s.onChangeSfxVolume(a),c(a,!0)}),i.forEach(a=>{a.addEventListener("click",()=>{const y=Number(a.dataset.sfxPreset);s.onChangeSfxVolume(y),c(y,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",a=>{s.onToggleWeather(a.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",a=>{s.onToggleDayNightCycle(a.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",a=>{s.send({type:"set_loot_settings",autoGoldPickup:a.currentTarget.checked})});const _=Array.from(e.querySelectorAll("[data-loot-filter]"));_.forEach(a=>{a.addEventListener("click",()=>{const y=a.dataset.lootFilter;y&&(_.forEach($=>$.classList.toggle("active",$===a)),s.send({type:"set_loot_settings",minLootRarity:y}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(a=>{a.addEventListener("click",()=>{const y=a.dataset.hudLayout;y&&s.onChangeHudLayout(y)})});const h=Array.from(e.querySelectorAll("[data-ui-font-scale]"));h.forEach(a=>{a.addEventListener("click",()=>{const y=Number(a.dataset.uiFontScale),$=y===1.3?1.3:y===1.15?1.15:1;h.forEach(I=>I.classList.toggle("active",I===a)),s.onChangeUiFontScale($)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",a=>{s.onToggleReducedShake(a.currentTarget.checked)});const f=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));f.forEach(a=>{a.addEventListener("click",()=>{const y=a.dataset.dmgTextScale;y&&(f.forEach($=>$.classList.toggle("active",$===a)),s.onChangeDamageTextScale(y))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",a=>{s.onToggleColorblindMode(a.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",a=>{s.onToggleLeftHandedHud(a.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",a=>{s.onToggleCombatMeter(a.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",a=>{s.onToggleTapGroundToWalk(a.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(a=>{a.addEventListener("click",()=>{const y=a.dataset.damageSkin;y&&s.send({type:"set_damage_skin",skinId:y})})}),e.querySelectorAll("[data-rebind-action]").forEach(a=>{a.addEventListener("click",()=>{const y=a.dataset.rebindAction;y&&(r.capturingKeybindAction=r.capturingKeybindAction===y?null:y,Zs(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{r.capturingKeybindAction=null,s.onResetKeybinds()})}function ko(e,s){const{player:t,questsTab:o,miniEvent:d,serverNow:g}=s,m=qa(t),b=m.totalCount>0?Math.round(m.completedCount/m.totalCount*100):0,k=La(t.dailyBounties,g),T=Ca(k),S=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${o==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${m.completedCount}/${m.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${o==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${T>0?` <span class="tab-badge tab-badge-gold">${T}</span>`:""}
      </button>
    </div>`;if(o==="bounties"){const n=k.tasks.every(h=>h.progress>=h.target),u=k.tasks.filter(h=>h.progress>=h.target).length,i={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let c="";if(d){const h=d.state==="active"?Math.max(0,Math.ceil((d.endsAt-g)/1e3)):Math.max(0,Math.ceil((d.nextStartsAt-g)/1e3)),f=Math.floor(h/60),a=String(h%60).padStart(2,"0");c=`
        <div class="mini-event-card${d.state==="active"?" is-live":""}" style="--event-accent:${d.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${d.accentColor};">
              ${H(ao(d.skill),"px-icon-sm")} ${l(d.name)}
            </strong>
            <span class="mini-event-timer">${d.state==="active"?`LIVE • ${f}:${a}`:`Next in ${f}:${a}`}</span>
          </div>
          <div class="mini-event-desc">${l(d.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${H("pin","px-icon-xs")} ${l(d.zoneName)} • +${d.bonusXpPct}% ${l(d.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const _=k.tasks.map(h=>{const f=i[h.category]??{name:"BOUNTY",color:"#facc15"},a=Math.min(100,Math.round(h.progress/Math.max(1,h.target)*100)),y=h.progress>=h.target&&!h.claimed;return`
          <div class="bounty-card${h.claimed?" is-claimed":y?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${f.color}; border-color:${f.color}66;">${f.name}</span>
              <strong class="bounty-title">${l(h.title)}</strong>
              <span class="bounty-reward-pill">+${h.rewardGold}g • +${h.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${l(h.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${a}%; background:${h.claimed||y?"#4ade80":f.color};"></div>
                </div>
                <span class="bounty-prog-text">${h.progress} / ${h.target}</span>
              </div>
              <button
                type="button"
                class="${y?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${l(h.id)}"
                ${y?"":"disabled"}
              >
                ${h.claimed?"Claimed ✓":y?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${S}
      ${c}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${u}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${l(k.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${H("node_fire","px-icon-xs")} Streak: ${k.streak}d</span>
      </div>
      <div class="bounty-list">${_}</div>
      <div class="bounty-bonus-chest${n&&!k.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${H("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${Lt.gold}g • +${Lt.xp} XP • ${Lt.starlightStones}× Starlight Stone • ${Lt.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${n&&!k.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${n&&!k.bonusClaimed?"":"disabled"}
        >
          ${k.bonusClaimed?"Bonus Claimed ✓":n?"Claim Bonus Chest!":`${u}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(h=>{h.addEventListener("click",()=>s.onSetQuestsTab(h.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{d&&(r.selectedWorldMapZoneId=d.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(h=>{h.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:h.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&ys[s.selectedQuestId]){const n=ys[s.selectedQuestId],u=Dt(t,n.id),i=u.status,c=zt(t,n),_=i==="completed"?"Completed":i==="in_progress"?"In Progress":"Not Started";let h="";if(i==="not_started")h=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${l(n.startHint)}</p>
          <p class="quest-journal-sub">${l(n.shortSummary)}</p>
        </div>`;else{const E=n.stages.map((q,J)=>{if(i==="completed"||J<u.stage)return`<li class="quest-log-done"><s>${l(q.journalEntry)}</s></li>`;if(J===u.stage){const X=jt(t,n,J),U=X?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(X.current/Math.max(1,X.target)*100)}%"></div>
                   </div>
                   <span>${X.current} / ${X.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${l(q.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${l(q.journalEntry)}</div>
                ${U}
              </li>`}return""}).join(""),N=i==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${l(n.completionSummary)}</p>
             </div>`:"";h=`<ul class="quest-journal-list">${E}</ul>${N}`}const f=c.checks.length>0?c.checks.map(E=>`<span class="quest-req-chip${E.met?" met":" unmet"}">${E.met?"✓":"✗"} ${l(E.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',a=(n.rewards.items??[]).map(E=>{const N=oe[E.templateId];if(!N)return"";const q=E.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${ve(N.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${q>1?`${q}× `:""}${l(N.name)}
          </span>`}).join(""),y=(n.rewards.unlocks??[]).map(E=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} ${l($s(E))}</div>`).join(""),$=t.pinnedQuestId===n.id,p=i==="in_progress"||i==="not_started"&&n.storyLine==="main"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${$?" is-pinned":""}" data-pin-quest="${n.id}">${$?`${H("pin","px-icon-xs")} Pinned ✓`:`${H("pin","px-icon-xs")} Track on HUD`}</button>`:"",R=n.storyLine==="main"?`<span class="quest-story-tag">MAIN · ${l(n.chapterLabel??"STORY")}</span>`:n.isGrindHunt?'<span class="quest-hunt-tag">HUNT BOUNTY</span>':"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${p}
          <span class="quest-qp-pill">${n.questPoints} QP • ${Ns[n.difficulty]??n.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${i}">
        <div class="quest-detail-title-row">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${R}
            <h3 class="quest-title-${i}">${l(n.name)}</h3>
          </div>
          <span class="quest-status-badge status-${i}">${_}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${l(n.startNpcName)}</strong></span>
          <span>•</span>
          <span>${l(n.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${f}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${h}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${n.rewards.summaryLines.map(E=>`<li>${l(E)}</li>`).join("")}
        </ul>
        ${a?`<div class="quest-reward-items-row">${a}</div>`:""}
        ${y?`<div class="quest-unlocks-col">${y}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",E=>{const q=E.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:q})});return}const C=s.questSearch.trim().toLowerCase(),x=ft.filter(n=>n.storyLine==="main"),V=x.filter(n=>ks(t,n.id)==="completed").length,Q=ft.length-x.length,j=ft.filter(n=>{const u=ks(t,n.id);if(s.questFilter==="main"){if(n.storyLine!=="main")return!1}else if(s.questFilter==="side"){if(n.storyLine==="main")return!1}else if(s.questFilter!=="all"&&u!==s.questFilter)return!1;return C?n.name.toLowerCase().includes(C)||n.startNpcName.toLowerCase().includes(C)||n.startLocationHint.toLowerCase().includes(C)||n.shortSummary.toLowerCase().includes(C)||n.rewards.summaryLines.some(i=>i.toLowerCase().includes(C)):!0}),G=ft.length-m.completedCount-m.inProgressCount,A=[{id:"all",label:`All (${ft.length})`},{id:"main",label:`Main Story (${V}/${x.length})`,dotClass:"dot-gold"},{id:"side",label:`Side & Hunts (${Q})`,dotClass:"dot-hunt"},{id:"in_progress",label:`Active (${m.inProgressCount})`,dotClass:"dot-yellow"},{id:"not_started",label:`Open (${G})`,dotClass:"dot-red"},{id:"completed",label:`Done (${m.completedCount})`,dotClass:"dot-green"}],O=Ea(t);let Y="";if(O){const n=Dt(t,O.id),u=n.status==="in_progress"?O.stages[n.stage]:null,i=u?jt(t,O,n.stage):null,c=zt(t,O),_=t.pinnedQuestId===O.id;let h="";n.status==="in_progress"&&u?h=`➤ ${u.objectiveLabel}${i?` (${i.current}/${i.target})`:""}`:c.met?h=`Speak to ${O.startNpcName} • ${O.startLocationHint}`:h=`Unlock at ${c.checks.filter(a=>!a.met).map(a=>a.label).join(", ")} • Starts at ${O.startNpcName}`,Y=`
      <div class="quest-msq-banner${n.status==="in_progress"?" is-active":""}">
        <div class="quest-msq-head">
          <span class="quest-story-tag">MAIN STORY · ${l(O.chapterLabel??"CAMPAIGN")}</span>
          <span class="quest-msq-prog">${V}/${x.length} Chapters</span>
        </div>
        <div class="quest-msq-title">${l(O.name)}</div>
        <div class="quest-msq-step">${l(h)}</div>
        <div class="quest-msq-actions">
          <button type="button" class="btn-primary btn-xs" data-quest-id="${O.id}">Open Journal</button>
          <button type="button" class="btn-secondary btn-xs btn-quest-pin${_?" is-pinned":""}" data-pin-quest="${O.id}">
            ${_?`${H("pin","px-icon-xs")} Tracked ✓`:`${H("pin","px-icon-xs")} Track`}
          </button>
        </div>
      </div>`}const K=j.length>0?j.map(n=>{const u=Dt(t,n.id),i=u.status,c=zt(t,n),_=i==="in_progress"?n.stages[u.stage]:null,h=_?jt(t,n,u.stage):null,f=i==="in_progress"||i==="not_started"&&n.storyLine==="main",a=f&&t.pinnedQuestId===n.id;let y="";if(i==="in_progress"&&_){const p=h?` (${h.current}/${h.target})`:"";y=`➤ ${l(_.objectiveLabel)}${l(p)}`}else if(i==="completed"){const p=(n.rewards.unlocks??[]).map(R=>$s(R)).join(", ");y=p?`✓ Unlocked: ${l(p)}`:`✓ ${l(n.shortSummary)}`}else if(c.met)y=`Speak to ${l(n.startNpcName)} • ${l(n.startLocationHint)}`;else{const p=c.checks.filter(R=>!R.met).map(R=>R.label).join(", ");y=`${H("lock","px-icon-xs")} Requires ${l(p)}`}const $=f?`<button type="button" class="quest-row-pin-btn${a?" is-pinned":""}" data-pin-quest="${n.id}" title="${a?"Unpin from HUD":"Track on HUD"}">${H("pin","px-icon-xs")}</button>`:"",I=n.storyLine==="main"?`<span class="quest-story-tag">MAIN · ${l(n.chapterLabel??"MSQ")}</span>`:n.isGrindHunt?'<span class="quest-hunt-tag">HUNT</span>':"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${i}${n.storyLine==="main"?" is-main-story":""}" data-quest-id="${n.id}">
                  <span class="quest-status-dot status-${i}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${i}">${l(n.name)}</span>
                      <span class="quest-row-badges">
                        ${I}
                        <span class="quest-diff-tag">${Ns[n.difficulty]??n.difficulty}</span>
                        <span class="quest-qp-tag">${n.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${y}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${$}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${S}
    ${Y}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${m.earned} / ${m.total}</span></strong>
          <div class="quest-overview-sub">Completed ${m.completedCount} of ${m.totalCount} Quests (${b}%) • Red = Open • Yellow = Active • Green = Done</div>
        </div>
      </div>
      <div class="skill-xp-track">
        <div class="skill-xp-fill" style="width:${b}%; background: linear-gradient(90deg, #facc15, #4ade80);"></div>
      </div>
    </div>

    <div class="quest-toolbar">
      <input
        id="quest-search-input"
        type="search"
        class="quest-search-input"
        placeholder="Search quests, NPCs, or unlocks..."
        value="${l(s.questSearch)}"
        autocomplete="off"
      />
      <div class="quest-filter-row">
        ${A.map(n=>`
          <button type="button" class="quest-filter-pill${s.questFilter===n.id?" active":""}" data-quest-filter="${n.id}">
            ${n.dotClass?`<span class="qf-dot ${n.dotClass}"></span>`:""}${l(n.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${K}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(n=>{n.addEventListener("click",()=>s.onSetQuestsTab(n.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(n=>{n.addEventListener("click",()=>s.onSelectQuest(n.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(n=>{n.addEventListener("click",u=>{u.stopPropagation(),s.send({type:"pin_quest",questId:n.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(n=>{n.addEventListener("click",()=>s.onSetQuestFilter(n.dataset.questFilter))});const w=e.querySelector("#quest-search-input");w?.addEventListener("input",()=>{s.onSetQuestSearch(w.value)})}function So(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const o=s.getNpcSpriteUrl(t.npc.sprite),d=t.choices.map(g=>`
        <button
          type="button"
          class="${g.tone==="turnin"?"btn-dialogue-choice tone-turnin":g.tone==="quest"?"btn-dialogue-choice tone-quest":g.tone==="primary"?"btn-dialogue-choice tone-primary":"btn-dialogue-choice tone-secondary"}"
          data-dlg-action="${g.action}"
          data-dlg-quest="${g.questId??""}"
          ${g.disabled?"disabled":""}
        >
          <span class="dlg-choice-label">${l(g.label)}</span>
          ${g.hint?`<span class="dlg-choice-hint">${l(g.hint)}</span>`:""}
        </button>`).join("");e.innerHTML=`
    <div class="npc-dialogue-card">
      <div class="npc-dialogue-header">
        <div class="npc-portrait-frame">
          ${o?`<img src="${o}" alt="${l(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:H(na(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${l(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${l(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${l(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${d}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(g=>{g.addEventListener("click",()=>{const m=g.dataset.dlgAction;if(m==="chat")return;const b=g.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,m,b)})})}function _o(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const o=(t.items??[]).map(m=>{const k=oe[m.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${Me(m.templateId,k,{compact:!0,quantity:m.quantity>1?m.quantity:void 0})}
          <span>${m.quantity>1?`${m.quantity}× `:""}${l(m.name)}</span>
        </div>`}).join(""),d=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&d.push(`+${t.gold} Gold`),t.xp&&d.push(`+${t.xp} Combat XP`);for(const m of t.skillXp??[]){const b=m.skill.charAt(0).toUpperCase()+m.skill.slice(1);d.push(`+${m.xp} ${b} XP`)}const g=t.unlockLabels.map(m=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} Unlocked: ${l(m)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${l(t.questName)}!</h3>
      <p class="qc-summary">${l(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${d.map(m=>`<span class="qc-stat-pill">${l(m)}</span>`).join("")}
      </div>

      ${o?`<div class="qc-items-grid">${o}</div>`:""}
      ${g?`<div class="quest-unlocks-col">${g}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function ps(e,s){const{player:t}=s,o=Vs(t),d=Gs(t),g=Math.max(0,Math.floor(t.unspentAp??0)),m=t.inventory.find(w=>w.templateId==="ap_reset_scroll"),b=Et.map(w=>{const n=Mt[w],u=d[w];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${n.color}66; color:${n.color}">${n.label}</span>
          <div class="ap-stat-info">
            <strong>${n.fullName}</strong>
            <span>${n.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${n.color}">${u}</strong>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${w}:1" ${g<1?"disabled":""}>+1</button>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${w}:5" ${g<5?"disabled":""}>+5</button>
        </div>
      </div>
    `}).join(""),k=Js(t),T=k.nextGearTier??k.currentGearTier,S=xa(),C=new Map;for(const w of o.activeSets)C.set(w.id,w.equippedCount);const x=r.gearBrowserTab,V=r.gearSetsFilter,Q=S.filter(w=>V==="all"?!0:V==="combat"?w.category==="combat":V==="skilling"?w.category==="skilling":V==="monsters"?w.sourcePillar==="monsters":V==="boss_pq"?w.sourcePillar==="pq_dungeon"||w.sourcePillar==="boss_raid":V==="crafting"?w.sourcePillar==="crafting":!0),j=["accessible","contested","challenge","masterwork"].map(w=>{const n=rs[w];return`<span class="gear-diff-pill" style="border-color:${n.color}66; color:${n.color};">${l(n.shortLabel)} ${n.powerMultiplier.toFixed(2).replace(/\.00$/,"")}×</span>`}).join(""),G=[{id:"all",label:`All (${S.length})`},{id:"combat",label:"Combat"},{id:"skilling",label:"Skilling"},{id:"monsters",label:"Monsters"},{id:"boss_pq",label:"Boss / PQ"},{id:"crafting",label:"Crafting"}],A=`
    <div class="gear-diff-legend">${j}</div>
    <div class="gear-filter-row">
      ${G.map(w=>`<button type="button" class="gear-filter-pill${V===w.id?" is-active":""}" data-gear-set-filter="${w.id}">${l(w.label)}</button>`).join("")}
    </div>
    <div class="gear-sets-list">
      ${Q.map(w=>{const n=rs[w.difficulty],u=Ss[w.sourcePillar],i=C.get(w.id)??0,c=w.tiers.map(_=>`<div class="gear-set-bonus-line"><strong>${_.pieces}pc</strong>${l(_.label)}</div>`).join("");return`
            <div class="gear-set-card${i>0?" is-equipped":""}">
              <div class="gear-set-card-head">
                <div class="gear-set-card-left">
                  <span class="gear-set-lv" style="color:${w.color}; border-color:${w.color}66;">Lv.${w.reqLevel}</span>
                  <span class="gear-set-name" style="color:${w.color};">${l(w.name)}</span>
                </div>
                <div class="gear-set-badges">
                  ${i>0?`<span class="gear-set-badge" style="color:#4ade80; border-color:#4ade8077;">Equipped ${i}/${w.pieceIds.length}</span>`:`<span class="gear-set-badge">${w.pieceIds.length}pc</span>`}
                  <span class="gear-set-badge" style="color:${n.color}; border-color:${n.color}66;">${l(n.shortLabel)}</span>
                  <span class="gear-set-badge" style="color:${u.color}; border-color:${u.color}55;">${l(u.shortLabel)}</span>
                </div>
              </div>
              <div class="gear-set-role">${l(w.roleTag)}</div>
              <div class="gear-set-bonuses">${c}</div>
              <div class="gear-set-source">Where: ${l(w.howToObtain)}</div>
            </div>`}).join("")}
    </div>
  `,O=["monsters","pq_dungeon","boss_raid","crafting"].map(w=>{const n=Ss[w];return`
        <div class="gear-source-chip" style="border-color:${n.color}44;">
          <strong style="color:${n.color};">${l(n.shortLabel)}</strong>
          <span>${l(T.sources[w])}</span>
        </div>`}).join(""),Y=`
    <div class="gear-ladder-summary">
      <div class="gear-ladder-box">
        <span class="gear-ladder-box-kicker">Current Power Band · ${l(k.currentGearTier.levelRangeLabel)}</span>
        <span class="gear-ladder-box-name" style="color:${k.currentGearTier.accentColor};">${l(k.currentGearTier.name)}</span>
        <span class="gear-ladder-box-meta">Era ${k.currentGearTier.era} · ${_s(k.currentGearTier.tier).length} Live Sets</span>
      </div>
      ${k.nextGearTier?`<div class="gear-ladder-box is-next">
               <span class="gear-ladder-box-kicker">Next Reference Band · ${l(k.nextGearTier.levelRangeLabel)}</span>
               <span class="gear-ladder-box-name" style="color:${k.nextGearTier.accentColor};">${l(k.nextGearTier.name)}</span>
               <span class="gear-ladder-box-meta">Era ${k.nextGearTier.era} · ${l(k.nextGearTier.regionName)}</span>
             </div>`:`<div class="gear-ladder-box is-next">
               <span class="gear-ladder-box-kicker">Mythic Cap Reached!</span>
               <span class="gear-ladder-box-name" style="color:#f472b6;">Lv.200 Eternium Pinnacle</span>
               <span class="gear-ladder-box-meta">Max Combat Tier across all 10 Eras</span>
             </div>`}
    </div>
    <div class="gear-source-caption">Reference Sources for ${l(T.levelRangeLabel)} (${l(T.regionName)})</div>
    <div class="gear-source-grid">${O}</div>
    <div class="gear-ladder-all">
      ${Ia.map(w=>{const n=w.tier===k.currentGearTier.tier,u=k.nextGearTier?.tier===w.tier,i=_s(w.tier).length;return`
          <div class="gear-ladder-row${n?" is-current":u?" is-next":""}">
            <div class="gear-ladder-row-left">
              <span class="gear-ladder-lv" style="color:${w.accentColor}; border-color:${w.accentColor}66;">${l(w.levelRangeLabel)}</span>
              <div style="min-width:0;">
                <div class="gear-ladder-row-title">${l(w.name)}${n?" (Current)":u?" (Next)":""}</div>
                <div class="gear-ladder-row-sub">Era ${w.era} · ${l(w.regionName)} · ${l(w.materialTheme)}</div>
              </div>
            </div>
            <span class="gear-ladder-status ${i>0||w.status==="playable"?"is-live":"is-planned"}">${i>0?`${i} Set${i===1?"":"s"}`:w.status==="playable"?"Live":"Era "+w.era}</span>
          </div>`}).join("")}
    </div>
  `,K=[o.damageReductionPct>0?`<span class="hp-bd-chip">Dmg Red <strong>-${Math.round(o.damageReductionPct*100)}%</strong></span>`:"",o.passiveHpRegen>0?`<span class="hp-bd-chip">HP Regen <strong>+${o.passiveHpRegen}/t</strong></span>`:"",o.lifeLeechOnCrit>0?`<span class="hp-bd-chip">Crit Leech <strong>${Math.round(o.lifeLeechOnCrit*100)}%</strong></span>`:"",o.aoeRadiusBonus>0?`<span class="hp-bd-chip">AoE Radius <strong>+${o.aoeRadiusBonus}t</strong></span>`:"",o.healPowerPct>0?`<span class="hp-bd-chip">Heal Power <strong>+${Math.round(o.healPowerPct*100)}%</strong></span>`:"",o.shieldPowerPct>0?`<span class="hp-bd-chip">Shield Power <strong>+${Math.round(o.shieldPowerPct*100)}%</strong></span>`:""].filter(Boolean).join("");e.innerHTML=`
    <div class="talents-body">
      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Available Stat Points: <strong style="color:var(--gold-bright)">${g}</strong></div>
          <div class="talents-prog-line">Combat Lv.${k.combatLevel}/${k.maxCombatLevel} • <span style="color:${k.era.color}; font-weight:700;">Era ${k.era.era} (${l(k.era.name)})</span> • Total Skill Lv.${k.totalLevel}/${k.maxTotalLevel}</div>
        </div>
        <div class="talents-banner-actions">
          <button type="button" class="btn-primary btn-xs" id="btn-auto-ap" ${g<=0?"disabled":""}>Auto-Assign (${g})</button>
          ${m?`<button type="button" class="btn-secondary btn-xs" id="btn-use-ap-reset">Use Stat Reset (×${m.quantity})</button>`:""}
        </div>
      </div>

      <div class="ap-stats-grid">${b}</div>

      <div class="derived-combat-card">
        <div class="section-heading" style="margin:0 0 8px 0;">Derived Combat Stats</div>
        <div class="derived-stats-grid">
          <div class="stat-box"><span>ATTACK</span><strong>${o.attackPower}</strong></div>
          <div class="stat-box"><span>MAGIC</span><strong>${o.magicPower}</strong></div>
          <div class="stat-box"><span>DEFENSE</span><strong>${o.defense}</strong></div>
          <div class="stat-box"><span>CRIT</span><strong>${o.critChance}%</strong></div>
          <div class="stat-box"><span>CRIT DMG</span><strong>${Math.round(o.critDamageMultiplier*100)}%</strong></div>
          <div class="stat-box"><span>RANGE</span><strong>${o.attackRange}t</strong></div>
          <div class="stat-box"><span>CDR</span><strong>${Math.round((1-o.cooldownMultiplier)*100)}%</strong></div>
          <div class="stat-box"><span>MAX HP / MP</span><strong>${o.maxHp+Math.max(0,Math.round(t.shieldHp??0))} / ${o.maxMp}</strong></div>
        </div>
        <div class="hp-breakdown-strip">
          <span class="hp-bd-label">HP Breakdown</span>
          <span class="hp-bd-chip">Base &amp; Lv <strong>${o.hpBreakdown.base}</strong></span>
          ${o.hpBreakdown.gear>0?`<span class="hp-bd-chip">Gear <strong>+${o.hpBreakdown.gear}</strong></span>`:""}
          ${o.hpBreakdown.stats>0?`<span class="hp-bd-chip">Stats <strong>+${o.hpBreakdown.stats}</strong></span>`:""}
          ${o.hpBreakdown.skills>0?`<span class="hp-bd-chip">Abilities <strong>+${o.hpBreakdown.skills}</strong></span>`:""}
          ${Math.max(0,Math.round(t.shieldHp??0))>0?`<span class="hp-bd-chip is-shield">Active Shield <strong>+${Math.round(t.shieldHp)}</strong></span>`:""}
          ${K}
        </div>
      </div>

      <div class="gear-ladder-card">
        <div class="gear-ladder-head">
          <div>
            <div class="gear-ladder-title">Gear Sets &amp; Power Scaling (Lv.1 → 200)</div>
            <div class="gear-ladder-sub">Sets span varying levels &amp; playstyles — harder crafts &amp; bosses punch above their level</div>
          </div>
          <div class="gear-browser-tabs">
            <button type="button" class="gear-browser-tab${x==="sets"?" is-active":""}" data-gear-browser-tab="sets">Live Sets (${S.length})</button>
            <button type="button" class="gear-browser-tab${x==="bands"?" is-active":""}" data-gear-browser-tab="bands">Lv.1–200 Bands</button>
          </div>
        </div>
        ${x==="sets"?A:Y}
      </div>
    </div>
  `,e.querySelectorAll("[data-alloc-ap]").forEach(w=>{w.addEventListener("click",()=>{const[n,u]=(w.dataset.allocAp??"").split(":");n&&s.send({type:"allocate_ap",stat:n,amount:Number(u)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{m&&s.send({type:"use_item",itemId:m.id})}),e.querySelectorAll("[data-gear-browser-tab]").forEach(w=>{w.addEventListener("click",()=>{const n=w.dataset.gearBrowserTab;!n||r.gearBrowserTab===n||(r.gearBrowserTab=n,ps(e,s))})}),e.querySelectorAll("[data-gear-set-filter]").forEach(w=>{w.addEventListener("click",()=>{const n=w.dataset.gearSetFilter;!n||r.gearSetsFilter===n||(r.gearSetsFilter=n,ps(e,s))})})}function wo(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function qo(e,s){const{player:t,activeJobInstructor:o}=s,d=wo(o,t.classId),g=d===t.classId,m=bt[d],b=bt[t.classId],k=xt[t.classId],T=xt[d],S=_t(t),C=t.subClass?He[t.subClass]:null,x=g&&S<1&&t.level>=we,V=g&&S>=1&&t.level>=ke&&!t.subClass,Q=g&&S>=1,j=g&&Q&&t.level>=ke,G=o?.sprite??T.npcId,A=s.getNpcSpriteUrl(G),O=o?.name??T.name,Y=o?.dialogue??`Train hard to unlock your Level ${we} 1st Job and Level ${ke} 2nd Job specialization!`,K=`
    <div class="job-instructor-hero" style="border-color:${m.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${m.accentColor}88;">
        ${A?`<img src="${A}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${m.accentColor}">${l(O)}</div>
        <div class="job-instructor-quote">${l(Y)}</div>
      </div>
    </div>
  `,w=g?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${l(m.name)}</strong> job paths. To advance your <strong>${l(b.name)}</strong>, visit <strong>${l(k.shortName)}</strong> inside Valenhold's ${l(k.hall)}.
       </div>`,n=Ma(d),u=oe[m.starterWeaponId],i=oe[m.beginnerWeaponId],c=Qs(d).filter(p=>p.unlockLevel<=we),_=is(d).find(p=>p.jobTier===1),h=d==="knight"?`${u?.name??"Iron Runeblade"} + Oak Buckler`:u?.name??"Class Weapon",f=_?(()=>{const p=ot(_.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${p.bg2}, ${p.bg} 82%); border-color:${p.rim}; color:${p.fg};">${p.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${p.rim}">${l(_.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${_.range}t)</span></strong>
              <span>${l(_.description)}</span>
            </div>
          </div>`})():"",a=c.map(p=>{const R=Fe(p.id);return`
        <div class="subclass-spell-row">
          ${R?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${R.bg2}, ${R.bg} 82%); border-color:${R.rim}; color:${R.fg};">${R.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${p.color}">${l(p.name)} <span style="color:var(--ink-muted); font-weight:500;">(${p.mpCost} MP • ${(p.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${l(p.description)}</span>
          </div>
        </div>`}).join(""),y=`
    <div class="first-job-card${Q?" is-chosen":x?" is-ready":""}" style="border-color:${Q?m.accentColor:x?"#fde047":`${m.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${m.accentColor}88;">
          <img src="${ve(m.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${m.accentColor}; margin:0;">1st Job — ${l(m.name)} (Lv.${we})</h4>
          <span class="subclass-title">${l(m.title)} • Upgrades from Beginner (${l(i?.name??"Training Gear")})</span>
        </div>
        ${Q?'<span class="skill-node-state state-active">COMPLETED ✓</span>':x?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${l(m.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${l(m.name)} weapons &amp; shields</strong> (grants <strong>${l(h)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${l(_?.name??`${m.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${l(m.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${we})</div>
        ${f}${a}
      </div>
      <div class="subclass-footer">
        ${g?Q?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${l(m.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${x?"":"disabled"}>${x?`Advance to 1st Job: ${l(m.name)} (+2 Pts)`:`Unlocks at Lv.${we} (${t.level}/${we})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${l(m.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,$=n.map(p=>{const R=g&&t.subClass===p.id,E=!j||!!t.subClass,N=Ta(p.id),q=is(d,p.id).find(U=>U.jobTier===2),J=q?(()=>{const U=ot(q.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${U.bg2}, ${U.bg} 82%); border-color:${U.rim}; color:${U.fg};">${U.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${U.rim}">${l(q.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${q.range}t)</span></strong>
                  <span>${l(q.description)}</span>
                </div>
              </div>`})():"",X=N.length>0||J?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${J}
              ${N.map(U=>{const Z=Fe(U.id);return`
                    <div class="subclass-spell-row">
                      ${Z?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${Z.bg2}, ${Z.bg} 82%); border-color:${Z.rim}; color:${Z.fg};">${Z.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${U.color}">${l(U.name)} <span style="color:var(--ink-muted); font-weight:500;">(${U.mpCost} MP • ${(U.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${l(U.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${R?" is-chosen":""}" style="border-color:${R?p.color:`${p.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${p.color}; color:${p.color}">${l(p.badge)}</span>
            <div>
              <h4 style="color:${p.color}; margin:0;">${l(p.name)}</h4>
              <span class="subclass-title">${l(p.title)}</span>
            </div>
            ${R?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${l(p.description)}</p>
          <ul class="subclass-perks">
            ${p.perks.map(U=>`<li>${l(U)}</li>`).join("")}
          </ul>
          ${X}
          <div class="subclass-footer">
            ${g?R?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${p.id}">Switch to ${l(p.name)} (${t.inventory.some(U=>U.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${p.id}" ${E?"disabled":""}>${Q?j?`Advance to ${l(p.name)} (+2 Pts)`:`Unlocks at Lv.${ke}`:`Requires 1st Job (Lv.${we}) &amp; Lv.${ke}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${l(m.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),I=g?`
      <div class="job-roadmap-strip">
        <div class="job-step${S===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${S===1?" is-current":S>=2?" is-done":x?" is-ready":""}">
          <span class="job-step-lvl">Lv.${we}</span>
          <strong>1st Job: ${l(m.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${S>=2?" is-current":V?" is-ready":""}">
          <span class="job-step-lvl">Lv.${ke}</span>
          <strong>2nd Job: ${C?l(C.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${C?C.color:S===0?"#d6cbb5":m.accentColor}">${l(Ba(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${C?`You have mastered the 2nd Job path of the ${C.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:x?`You reached Level ${we}! Advance to ${m.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:S===0?`Train as a Beginner until Level ${we} to advance into your 1st Job (${m.name}), then specialize at Level ${ke}!`:j?`Choose your Level ${ke} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${ke} to specialize your ${m.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${K}
      ${w}
      ${I}
      ${y}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${ke})</h3>
      <div class="subclass-grid">${$}</div>
    </div>
  `,g&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(p=>{p.addEventListener("click",()=>{const R=p.dataset.chooseSubclass;R&&s.send({type:"choose_subclass",subClass:R})})}),e.querySelectorAll("[data-respec-subclass]").forEach(p=>{p.addEventListener("click",()=>{const R=p.dataset.respecSubclass;R&&s.send({type:"respec_subclass",subClass:R})})}))}function pt(e,s){const{player:t,bankFilter:o,bankVaultTab:d}=s,g=t.bank??[],m=t.sharedBank??[],b=d==="shared",k=b?m:g,T=b?Ft:ws(t);if(b)_e.clear();else{const i=new Set(g.map(c=>c.id));for(const c of Array.from(_e))i.has(c)||_e.delete(c)}const S=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${b?"":" active"}" data-bank-vault-tab="personal">
        ${H("npc_banker","px-icon-xs")} Personal (${g.length}/${ws(t)})
      </button>
      <button type="button" class="talents-tab-btn${b?" active":""}" data-bank-vault-tab="shared">
        ${H("crate","px-icon-xs")} Shared Account (${m.length}/${Ft})
      </button>
    </div>`,C=r.bankSearchQuery.trim().toLowerCase(),x=i=>{if(C&&!(i.name.toLowerCase().includes(C)||i.description.toLowerCase().includes(C)||i.rarity.toLowerCase().includes(C)))return!1;if(o==="all")return!0;const c=oe[i.templateId];return o==="scroll"?!!(c?.scrollSpec||i.templateId.includes("reset_scroll")):o==="equipment"?i.kind==="equipment"||i.kind==="tool":o==="consumable"?i.kind==="consumable":i.kind==="material"&&!c?.scrollSpec},V=k.filter(x),j=[{id:"all",label:`All (${k.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(i=>`<button type="button" class="talents-tab-btn${o===i.id?" active":""}" data-bank-filter="${i.id}">${i.label}</button>`).join(""),G=(i,c)=>{const _=de[i.rarity],h=i.kind==="equipment"?Ve(i):{},f=i.kind==="equipment"?xe(h):l(i.description),a=i.upgradeLevel>0?` +${i.upgradeLevel}`:"",y=i.quantity>1?` ×${i.quantity}`:"",$=i.kind==="equipment"&&i.slot?lt(t,h,i.slot,!0):"",I=Math.max(1,Math.min(i.quantity,Ne.get(`vault:${i.id}`)??i.quantity));Ne.set(`vault:${i.id}`,I);const p=b?ut(i,I):0,R=!b||t.gold>=p,E=`
      <div class="equip-tooltip-head">
        ${Me(i.templateId,i.rarity,{upgradeLevel:i.upgradeLevel,quantity:i.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${_.color}">${i.locked?`${H("lock","px-icon-xs")} `:""}${l(i.name)}${a}${y}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${je(i,t)}
            <span class="item-rarity-pill" style="color:${_.color}">${_.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${f}</div>
      ${$}
      ${nt(i,!0)}
      ${Ys(i.quantity,I)}
      ${b?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${R?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${p}g</strong>${R?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${i.id}" ${R?"":"disabled"}>
                 Withdraw${i.quantity>1?` ×${I}`:""} to Bag (-${p}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${i.id}">
                 Withdraw${i.quantity>1?` ×${I}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Ae({owner:"bank",key:`bank-vault:${i.id}`,anchorEl:c,html:E,borderColor:_.color,preferredSide:"vertical",ariaLabel:i.name,highlightAnchor:b,bindEvents:N=>{let q=I;const J=X=>{if(q=Math.max(1,Math.min(i.quantity,X)),Ne.set(`vault:${i.id}`,q),N.querySelectorAll("[data-split-qty]").forEach(U=>{U.classList.toggle("active",Number(U.dataset.splitQty)===q)}),b){const U=ut(i,q),Z=t.gold>=U,ne=N.querySelector("[data-tt-fee-line]");ne&&(ne.style.color=Z?"#fde68a":"#fca5a5",ne.innerHTML=`${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${U}g</strong>${Z?"":` (Have ${t.gold}g)`}`);const pe=N.querySelector("[data-tt-shared-withdraw]");pe&&(pe.disabled=!Z,pe.textContent=`Withdraw${i.quantity>1?` ×${q}`:""} to Bag (-${U}g)`)}else{const U=N.querySelector("[data-tt-withdraw]");U&&(U.textContent=`Withdraw${i.quantity>1?` ×${q}`:""}`)}};N.querySelectorAll("[data-split-qty]").forEach(X=>{X.addEventListener("click",()=>{J(Number(X.dataset.splitQty))})}),N.querySelector("[data-close-tt]")?.addEventListener("click",()=>{_e.delete(i.id),M("bank"),pt(e,s)}),N.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{_e.delete(i.id),Ne.delete(`vault:${i.id}`),M("bank"),s.send({type:"bank_withdraw",itemId:i.id,quantity:q})}),N.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{Ne.delete(`vault:${i.id}`),M("bank"),s.send({type:"shared_bank_withdraw",itemId:i.id,quantity:q})})}})},A=V.length===0?C?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${l(r.bankSearchQuery)}".</p>`:b?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${V.map(i=>{const c=de[i.rarity],_=it(i),h=!b&&_e.has(i.id),f=b?` • Withdraw Fee ${ut(i,i.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${h?" is-bank-picked":""}${i.locked?" is-item-locked":""}"
                data-bank-vault-tile="${i.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${c.color}"
                style="border-color:${h?"#4ade80":c.color};"
                title="${l(i.name)} • ${l(_.label)}${f}${i.locked?" (Locked)":""}"
                aria-label="${l(i.name)} (${l(_.label)})"
              >
                <img src="${ve(i.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${h?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${i.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                ${i.upgradeLevel>0?`<span class="compact-tile-upg">+${i.upgradeLevel}</span>`:""}
                ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:Xe(i,t.classId,"is-br")}
              </button>`}).join("")}</div>`,O=_e.size,Y=Pa,K=t.inventory.reduce((i,c)=>c.kind==="material"&&!c.locked?i+c.quantity:i,0),w=Aa(t.resourcePouches),n=K+w;e.innerHTML=`
    ${S}
    ${b?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${H("coin","px-icon-xs")} Account Shared Vault (${m.length}/${Ft})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${Y.common}g · Uncommon ${Y.uncommon}g · Rare ${Y.rare}g · Epic ${Y.epic}g · Mythic ${Y.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${H("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${k.length}/${T}</strong>${T>qs?` <span style="color:#86efac;">(+${T-qs} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${H("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="${n>0?"btn-primary bank-btn-emerald":"btn-secondary"} btn-xs" id="btn-bank-deposit-resources" ${n===0?"disabled":""} title="Deposit all raw resources from Skill Pouches &amp; Backpack into Bank Vault">Deposit Raw${n>0?` (${n})`:""}</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${l(r.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${r.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${j}</div>
    ${A}
    ${b?`<div class="bank-batch-bar">
             <span class="bank-batch-status">Tap any item to withdraw (-Transfer Fee) • Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
           </div>`:`<div class="bank-batch-bar">
             <span class="bank-batch-status">${O>0?`<strong>${O}</strong> selected`:"Tap 1 or multiple items"}</span>
             <div class="bank-batch-actions">
               ${O>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-vault-clear">Clear</button>':""}
               <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bank-withdraw-selected" ${O===0?"disabled":""}>
                 ${O>0?`Withdraw (${O})`:"Withdraw Selected"}
               </button>
             </div>
           </div>`}
  `,De(e,"bank");const u=e.querySelector("#bank-search-input");if(u?.addEventListener("input",()=>{const i=u.selectionStart??u.value.length;r.bankSearchQuery=u.value,M("bank"),pt(e,s);const c=e.querySelector("#bank-search-input");c&&(c.focus(),c.setSelectionRange(i,i))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{r.bankSearchQuery="",M("bank"),pt(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(i=>{i.addEventListener("click",()=>{const c=i.dataset.bankVaultTab==="shared"?"shared":"personal";c!==d&&(oo(),s.onSetBankVaultTab(c))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(i=>{i.addEventListener("click",()=>{const c=i.dataset.bankVaultTile,_=k.find(a=>a.id===c);if(!_)return;if(b){r.activeEquipTooltipOwner==="bank"&&r.activeEquipTooltipKey===`bank-vault:${c}`?M("bank"):G(_,i);return}_e.has(c)?_e.delete(c):_e.add(c);const h=e.closest(".rpg-window-scroll"),f=h?.scrollTop??0;if(pt(e,s),h&&(h.scrollTop=f),_e.size===1){const[a]=Array.from(_e),y=k.find(I=>I.id===a),$=e.querySelector(`[data-bank-vault-tile="${a}"]`);y&&$&&G(y,$)}else M("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{_e.clear(),M("bank"),pt(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const i=Array.from(_e);i.length!==0&&(_e.clear(),M("bank"),i.length===1?s.send({type:"bank_withdraw",itemId:i[0]}):s.send({type:"bank_withdraw_batch",itemIds:i}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{M("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{M("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{M("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(i=>{i.addEventListener("click",()=>{M("bank");const c=i.dataset.bankFilter;c&&s.onSetBankFilter(c)})}),r.activeEquipTooltipOwner==="bank"&&r.activeEquipTooltipKey?.startsWith("bank-vault:")){const i=r.activeEquipTooltipKey.slice(11),c=k.find(h=>h.id===i),_=c?e.querySelector(`[data-bank-vault-tile="${i}"]`):null;c&&_&&(b||_e.size===1)?G(c,_):M("bank")}}export{je as A,it as B,Xe as C,no as D,bo as E,De as F,go as G,Ae as H,ao as I,Bt as J,nt as K,cs as L,Is as R,v as S,bs as _,mo as a,Mo as b,oo as c,M as d,Eo as e,Po as f,to as g,Fe as h,Ao as i,To as j,ot as k,Io as l,r as m,Za as n,l as o,Ro as p,Bo as q,Ho as r,As as s,xo as t,lo as u,Me as v,Ks as w,ze as x,xe as y,lt as z};
