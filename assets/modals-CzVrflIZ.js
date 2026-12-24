const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-C8UJU-oh.js","./sprites-CyZyduBP.js","./shared-9aixdI00.js","./skillingPanel-CpcdjTY5.js","./atlasPanel-Dplz3eQL.js"])))=>i.map(i=>d[i]);
import{t as he,u as O,e as ua,f as ba,C as ga,p as fa,d as va}from"./sprites-CyZyduBP.js";import{I as ce,$ as fe,S as Us,ae as Gs,L as Ws,z as Ks,af as Js,ag as is,O as rs,ah as ma,ai as vs,aj as ha,a5 as mt,ak as ya,al as $a,h as Ct,am as Le,an as Ee,ao as ka,ap as Ys,aq as Ue,ar as Ze,as as Sa,at as Xs,au as _a,av as zt,aw as hs,ax as ys,ay as Oe,az as wa,aA as Zs,aB as qa,aC as La,aD as Ca,b as Ma,g as Ea,aE as cs,aF as Ta,aG as $s,aH as Ft,aI as Qt,aJ as ht,aK as ks,aL as Ba,aM as Ia,aN as Vt,aO as xa,aP as Aa,aQ as Ut,aR as Ss,aS as ea,aT as Pa,ab as ds,aU as _s,aV as Ra,aW as ta,A as wt,aX as qt,aY as ws,aZ as At,a_ as ps,a$ as Pt,b0 as Tt,b1 as Ha,b2 as Oa,b3 as Na,b4 as Da,b5 as Bt,Q as qs,b6 as Ls,R as ja,V as It,U as za,b7 as Fa,b8 as Qa,b9 as Va,ba as Ua,c as sa,bb as aa,bc as Rt,bd as Ht,be as oa,bf as Ga,bg as us,bh as Cs,bi as Ms,bj as Wa,bk as Gt,bl as Es,bm as ft,bn as Ka,bo as Ja,bp as Ts,bq as Wt,br as Kt,bs as Ge,bt as We,bu as Ke,bv as yt,bw as $t,bx as Bs,by as Ya,bz as Xa,bA as Za,bB as Jt,bC as eo,bD as to,bE as so,bF as ao,bG as oo,bH as lo,bI as no,bJ as Yt,bK as io,bL as Xt,bM as Zt,bN as es,bO as Is,bP as ro,l as Je,k as co,bQ as ts,bR as xs,bS as As,bT as po,bU as uo}from"./shared-9aixdI00.js";const bo="modulepreload",go=function(e,s){return new URL(e,s).href},Ps={},ms=function(s,t,o){let r=Promise.resolve();if(t&&t.length>0){let v=function(w){return Promise.all(w.map(I=>Promise.resolve(I).then(A=>({status:"fulfilled",value:A}),A=>({status:"rejected",reason:A}))))};const d=document.getElementsByTagName("link"),k=document.querySelector("meta[property=csp-nonce]"),B=k?.nonce||k?.getAttribute("nonce");r=v(t.map(w=>{if(w=go(w,o),w in Ps)return;Ps[w]=!0;const I=w.endsWith(".css"),A=I?'[rel="stylesheet"]':"";if(!!o)for(let G=d.length-1;G>=0;G--){const Z=d[G];if(Z.href===w&&(!I||Z.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${w}"]${A}`))return;const U=document.createElement("link");if(U.rel=I?"stylesheet":bo,I||(U.as="script"),U.crossOrigin="",U.href=w,B&&U.setAttribute("nonce",B),document.head.appendChild(U),I)return new Promise((G,Z)=>{U.addEventListener("load",G),U.addEventListener("error",()=>Z(new Error(`Unable to preload CSS for ${w}`)))})}))}function g(v){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=v,window.dispatchEvent(d),!d.defaultPrevented)throw v}return r.then(v=>{for(const d of v||[])d.status==="rejected"&&g(d.reason);return s().catch(g)})},y={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L11.5 12L14 10.5L19.2 4.8"/><path d="M11.2 12L9.8 7.6" stroke-width="2.1"/><path d="M14.4 10.2L17.4 11.2" stroke-width="1.9"/><path d="M5.5 16.5l2 2M7.6 14.4l2 2" stroke-width="1.8"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},la={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:y.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:y.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:y.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:y.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:y.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:y.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:y.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:y.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:y.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:y.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:y.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:y.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:y.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:y.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:y.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:y.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:y.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:y.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:y.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:y.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:y.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:y.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:y.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:y.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:y.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:y.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:y.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:y.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:y.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:y.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:y.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:y.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:y.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:y.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:y.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:y.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:y.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:y.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:y.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:y.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:y.leaf}};function Vo(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${he(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:y.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:y.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:y.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:y.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:y.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:y.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:y.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:y.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const o=la[e.id];if(o)return{svgHtml:o.iconSvg,color:o.rim,bg:o.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:y.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:y.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:y.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:y.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:y.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:y.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:y.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:y.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:y.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:y.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:y.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:y.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:y.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:y.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:y.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:y.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:y.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:y.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:y.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:y.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:y.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const r=y[t];return r?{svgHtml:r,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:y.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function Rs(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function Uo(e,s){return[...e].sort((t,o)=>{const r=Rs(t)-Rs(o);return r!==0?r:t.id.localeCompare(o.id)})}function fo(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=ce[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function vo(){const e=[];for(const s of Object.values(ce)){if(s.kind!=="consumable")continue;const t=Fe(`item:${s.id}`);t&&e.push(t)}return e}function Go(e){return e==="knight"?y.sword:e==="wizard"?y.fireball:y.bow}function Fe(e){if(!e)return null;if(e.startsWith("item:")){const o=e.slice(5),r=ce[o];if(!r||r.kind!=="consumable")return null;const g=fo(o),v=he(o),d=r.name.split(" "),k=o==="health_potion"?"HP Pot":o==="mana_potion"?"MP Pot":d[d.length-1].slice(0,7),B=r.defaultRarity?fe[r.defaultRarity].color:g.rim;return{id:e,name:r.name,short:k,bg:g.bg,bg2:g.bg2,rim:o==="health_potion"||o==="mana_potion"?g.rim:B,fg:g.fg,iconSvg:`<img src="${v}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:o}}const s=Us[e];if(!s)return null;const t=la[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:y.bolt}}function mo(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function ss(e,s){let t=0;for(const o of e.inventory)o.templateId===s&&(t+=o.quantity);return t}const P={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},ho={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:y.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:y.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:P.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:y.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:y.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:y.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:P.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:y.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:y.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:y.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:y.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:P.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:y.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:P.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:P.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:y.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:P.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:y.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:P.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:P.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:y.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:y.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:y.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:P.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:P.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:P.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:y.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:P.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:y.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:y.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:y.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:y.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:P.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:y.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:P.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:y.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:P.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:P.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:P.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:y.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:P.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:P.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:P.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:y.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:P.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:P.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:P.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:y.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:P.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:y.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:P.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:y.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:P.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:P.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:y.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:y.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:P.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:y.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:P.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:y.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:y.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:P.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:P.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:P.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:P.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:y.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:y.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:y.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:P.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:y.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:P.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:y.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:y.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:P.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:P.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:y.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:P.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:y.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:y.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:y.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:P.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:P.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:y.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:P.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:P.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:y.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:P.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:P.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:P.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:y.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:y.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:y.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:y.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:y.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:P.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:P.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:y.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:P.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:P.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:y.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:P.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:y.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:y.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:P.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:P.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:P.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:P.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:y.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:P.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:P.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:y.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:y.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:P.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:y.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:P.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:y.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:P.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:y.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:y.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:y.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:P.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:y.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:y.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:y.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:P.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:y.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:P.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:y.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:P.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:y.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:P.quicksilver_draw}};function nt(e){const s=Gs[e],t={fist:y.fist,stick:y.stick,wand:y.wand,slingshot:y.slingshot,sword:y.sword,fireball:y.fireball,bow:y.bow,cleave:y.cleave,meteor:y.meteor,frost:y.frost,arrow:y.arrow,volley:y.volley},r={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...r,iconSvg:t[s?.icon??"sword"]??y.sword}}function Hs(e,s="#f2c15a"){const t=ho[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:y.arcane_brilliance}}function yo(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function Wo(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function Ko(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function Jo(e){return e.replace(/👑/g,O("crown","px-icon-xs")).replace(/🔥/g,O("flame","px-icon-xs")).replace(/🚩/g,O("flag","px-icon-xs")).replace(/🏆/g,O("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,O("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,O("sword_cross","px-icon-xs")).replace(/🪙|💰/g,O("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,O("hammer","px-icon-xs")).replace(/🍀/g,O("clover","px-icon-xs")).replace(/🧭/g,O("compass","px-icon-xs")).replace(/🍃/g,O("leaf","px-icon-xs")).replace(/📜/g,O("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,O("biome_skull","px-icon-xs")).replace(/✨/g,O("sparkle","px-icon-xs")).replace(/⭐|🌟/g,O("star","px-icon-xs")).replace(/🐾|🐶/g,O("paw","px-icon-xs")).replace(/🔔/g,O("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,O("node_pickaxe","px-icon-xs")).replace(/🐟/g,O("node_fish","px-icon-xs")).replace(/🌿/g,O("node_herb","px-icon-xs")).replace(/🪵|🌲/g,O("node_axe","px-icon-xs")).replace(/💎|🔮/g,O("node_rune","px-icon-xs")).replace(/📦/g,O("crate","px-icon-xs")).replace(/🏦/g,O("npc_banker","px-icon-xs"))}const qe=new Set,Me=new Set;function $o(){qe.clear(),Me.clear(),x("bank"),x("inventory")}const ko={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},So={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},_o=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function a(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function xe(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const je={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},na={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},bs=["helm","armor","gloves","boots"],Os=["weapon","offhand","cape","amulet","ring"];function ct(e,s,t,o=!1){if(!t||!s)return"";const r=e.equipment[t],g=ha(s,r);if(!r){const I=g.map(A=>`<span class="cmp-chip cmp-up">${a(A.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${o?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${je[t]}:</span>
        ${I||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const v=`${r.name}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}`,d=g.filter(I=>I.delta>0).length,k=g.filter(I=>I.delta<0).length,B=d>0&&k===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':k>0&&d===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':d>0&&k>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",w=g.length>0?g.map(I=>`<span class="cmp-chip ${I.delta>0?"cmp-up":"cmp-down"}">${a(I.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${o?" is-compact":""}">
      ${B}
      <span class="compare-label">vs ${a(v)}:</span>
      ${w}
    </div>`}let He=0,Lt=null;function st(){Lt!==null&&(window.clearTimeout(Lt),Lt=null)}function it(e,s=!1,t=""){const o=ma(e),r=vs(e),g=r.count>0&&Date.now()<He,v=s?`Junk (${o.totalGold}g)`:o.count>0?`Sell Junk (${o.count} • ${o.totalGold}g)`:"No Junk",d=g?`Confirm? (${r.totalGold}g)`:s?"Sell All":r.count>0?`Sell All (${r.count} • ${r.totalGold}g)`:"Sell All",k=!s||o.count>0;return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class and compact stacks">⇅ Sort</button>
      ${k?`<button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${o.count>0?" has-junk":""}" ${o.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${v}</button>`:""}
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${r.count>0?" has-items":""}${g?" is-confirming":""}" ${r.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${d}</button>
      ${t}
    </div>`}function rt(e){const s=vs(e);if(!(s.count>0&&Date.now()<He)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const r=[];s.toolCount>0&&r.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&r.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&r.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const g=s.notableNames.length>0?` (${s.notableNames.map(v=>a(v)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${O("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${r.join(" &amp; ")}${g}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${O("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function vt(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{He=0,st(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{He=0,st(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{He=0,st(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{He=0,st(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{He=0,st(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const o=Date.now();if(o<He)He=0,st(),s.send({type:"sell_all_bag"});else{const r=vs(s.player),v=r.toolCount>0||r.rareOrHigherCount>0||r.upgradedCount>0?9e3:4500;He=o+v,st(),Lt=window.setTimeout(()=>{Lt=null,e.isConnected&&t()},v+60),t()}})}function pt(e){let s;return typeof e=="string"?s=ce[e]?.classRestriction:"templateId"in e?s=e.classRestriction??ce[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function ze(e,s,t={}){const o=typeof s=="string"?s:s?.classId,r=typeof s=="object"&&s?s:void 0,g=pt(e),v=!!(o&&g.classId&&g.classId!==o),d=v&&o?`${g.label} only (your hero is ${mt[o]?.name??o})`:g.title,k=t.mini?g.short:g.label,B=`<span class="item-class-pill ${g.cssMod}${v?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${g.classId??"all"}" title="${a(d)}">${a(k)}</span>`,w=typeof e=="string"?ce[e]:"templateId"in e?ce[e.templateId]:ce[e.id],I=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,A=typeof e=="string"?w?.kind:e.kind??w?.kind,J=typeof e=="string"?w?.slot:e.slot??w?.slot;if(!J||A!=="equipment"&&A!=="tool")return B;const U=typeof e=="string"?w?.requiredJobTier:e.requiredJobTier??w?.requiredJobTier,G=ya({templateId:I,kind:A,slot:J,classRestriction:g.classId??void 0,requiredJobTier:U}),Z=Math.max(1,typeof e=="string"?w?.minLevel??1:e.minLevel??w?.minLevel??1);if(A==="tool"){const i=w?.toolKind,p=i?$a[i]:null,l=Math.max(1,w?.reqSkillLevel??1),c=p?p[0].toUpperCase()+p.slice(1):"Skill",m=r&&p?r.skills[p]?.level??1:null,M=m!==null&&m<l,$=M?" is-req-unmet":m!==null?" is-req-met":"";if(t.mini)return`${B}<span class="item-req-pill is-lvl is-mini${$}" title="${a(`${c} Lv.${l} required`)}">Lv.${l}</span>`;const h='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',q=`<span class="item-req-pill is-lvl${$}" title="${a(M?`Requires ${c} Lv.${l} (you are Lv.${m})`:`Requires ${c} Lv.${l}`)}">${a(`${c} Lv.${l}`)}</span>`;return`${B}${h}${q}`}const R=r?Ct(r):null,C=R!==null&&R<G,j=r!==void 0&&r.level<Z,W=C?" is-req-unmet":"",L=j?" is-req-unmet":r?" is-req-met":"";if(t.mini){const i=G>0?`<span class="item-req-pill is-job is-job-${G} is-mini${W}" title="${G===1?"1st Job required":"2nd Job required"}">${G===1?"1st":"2nd"}</span>`:"",p=`<span class="item-req-pill is-lvl is-mini${L}" title="Character Level ${Z} required">Lv.${Z}</span>`;return`${B}${i}${p}`}const S=G===2?"2nd Job":G===1?"1st Job":"Beginner+",E=G===2?`Requires 2nd Job (Lv.${Le}+)`:G===1?`Requires 1st Job (${g.classId?g.label:"Class"}, Lv.${Ee}+)`:"Usable by Beginner (Lv.1+) and higher jobs",f=j?`Requires Character Level ${Z} (you are Level ${r?.level??1})`:`Requires Character Level ${Z}`,_=`<span class="item-req-pill is-job is-job-${G}${W}" title="${a(E)}">${S}</span>`,u=`<span class="item-req-pill is-lvl${L}" title="${a(f)}">Lv.${Z}</span>`;return`${B}${_}${u}`}function wo(){document.getElementById("equip-error-popup")?.remove()}function Ns(e,s){wo();const t=s.filter(B=>B.trim().length>0);if(t.length===0)return;const o=document.createElement("div");o.id="equip-error-popup",o.className="equip-error-overlay",o.setAttribute("role","alertdialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","Cannot Equip Item");const r=e?fe[e.rarity].color:"#fca5a5",g=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",v=e?`
      <div class="equip-error-item-row">
        ${Be(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${r}">${a(e.name)}${g}</strong>
          <span>Equip requirements not met</span>
        </div>
      </div>`:"";o.innerHTML=`
    <div class="equip-error-dialog">
      <div class="equip-error-head">
        <span class="equip-error-badge" aria-hidden="true">!</span>
        <strong>Cannot Equip</strong>
        <button type="button" class="equip-tooltip-close" data-close-equip-err="1" aria-label="Close">✕</button>
      </div>
      ${v}
      <ul class="equip-error-reasons">
        ${t.map(B=>`<li>${a(B)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const d=()=>{window.removeEventListener("keydown",k),o.remove()},k=B=>{(B.key==="Escape"||B.key==="Enter")&&(B.preventDefault(),d())};o.addEventListener("click",B=>{B.target===o&&d()}),o.querySelectorAll("[data-close-equip-err]").forEach(B=>{B.addEventListener("click",d)}),window.addEventListener("keydown",k),document.body.appendChild(o)}function et(e,s,t=""){const o=pt(e);if(!o.classId)return"";const r=!!(s&&o.classId!==s);return`<span class="item-tile-cls-pip ${o.cssMod}${r?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${o.short}</span>`}function Be(e,s,t={}){const o=fe[s].color,r=he(e),g=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",v=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",d=et(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${o}88; box-shadow: inset 0 0 12px ${o}24;">
      <img src="${r}" alt="" class="item-sprite-img" draggable="false" />
      ${d}
      ${g}
      ${v}
    </div>`}function xt(e,s){const t=e.getContext("2d");if(!t)return;const o=e.width,r=e.height;t.clearRect(0,0,o,r);const g=s.equipment.weapon?.upgradeLevel??0,v=g>=8?"rgba(255, 213, 79, 0.34)":g>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",d=t.createRadialGradient(o*.5,r*.48,8,o*.5,r*.48,o*.46);d.addColorStop(0,v),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.fillRect(0,0,o,r),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(o*.5,r*.87,o*.31,r*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(o*.5,r*.86,o*.29,r*.075,0,0,Math.PI*2),t.stroke();const k=ua(s.equipment),B=ba(s.classId,Ye.pose,k,s.cosmetics),w=Math.round(o*.78),I=Math.round(w*(ga/fa)),A=w+I*2,J=Math.round((o-w)/2),U=Math.round(r*.86-w+4);t.save(),t.imageSmoothingEnabled=!1,Ye.flip&&(t.translate(o,0),t.scale(-1,1)),t.drawImage(B,J-I,U-I,A,A),t.restore()}const Ye={pose:"idle",flip:!1};function qo(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function Ds(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const n={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedPouchItemKey:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,confirmDeleteBarIdx:null,inspectedForgeScrollId:null,inspectedTreeNodeId:null,gearBrowserTab:"sets",gearSetsFilter:"all",selectedBestiaryId:null,selectedWorldMapZoneId:null,selectedWorldMapRegionId:null,pendingFocusWorldMapTooltip:!1,worldMapLayer:null,worldMapRegionId:null,worldMapZoneViewId:null,locatedFriendName:null,worldMapSearchOpen:!1,worldMapSearchQuery:"",worldMapSubAreaHighlight:null,worldMapZoom:1,worldMapFocusX:.5,worldMapFocusY:.5,worldMapLegendCollapsed:null,worldMapScrollLeft:0,worldMapScrollTop:0,worldMapInteracting:!1,worldMapLastTransitionAt:0,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",activePouchDrawer:"auto",bagSearchOpen:!1,bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:Sa[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function Ot(e){if(e.kind!=="equipment")return"";const s=ce[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?Ys(s):5,o=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${o>0?` • +${o} Scrolled`:""}</span>`}function dt(e,s=!1){if(!e.legendaryAspect)return"";const t=ka[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${a(t.description)}"><strong>★ ${a(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${a(t.name)}</strong>
      <span>${a(t.description)}</span>
    </div>`:""}function js(e,s){const t=e.equipment[s];if(!t){const d=he(na[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${d}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${je[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${je[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const o=fe[t.rarity],r=Ue(t),g=t.setId??ce[t.templateId]?.setId,v=g?`<span class="set-tag-pill" style="color:${Ze[g].color}">${a(Ze[g].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${o.color}66">
      ${Be(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${o.color}">${a(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${je[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?a(t.description):xe(r)}</div>
        ${dt(t,!0)}
        <div class="item-meta-pills">${ze(t,e)}${Ot(t)}${v}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let De=null,zs=!1;function Yo(){return!!(De&&De.isConnected)}function x(e){if(e&&n.activeEquipTooltipOwner&&n.activeEquipTooltipOwner!==e)return;const s=e??n.activeEquipTooltipOwner;De&&(De.remove(),De=null),(!e||e==="character")&&(n.inspectedEquipSlot=null,n.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(n.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(n.inspectedBagItemId=null,n.inspectedPouchItemKey=null,n.inspectedQuestPouchId=null),(!e||e==="spells")&&(n.inspectedSpellEntryId=null),(!e||e==="skills")&&(n.inspectedSkillKey=null,n.inspectedCollectionEntryId=null),(!e||e==="forge")&&(n.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(n.inspectedShopOfferId=null),(!e||e==="codex")&&(n.selectedBestiaryId=null),(!e||e==="world_map")&&(n.selectedWorldMapZoneId=null,n.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(n.selectedSellItemId=null,n.inspectedMarketListingId=null),(!e||e==="talents")&&(n.inspectedTreeNodeId=null),n.activeEquipTooltipOwner=null,n.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(o=>{o.classList.remove("is-selected");const r=o.dataset.baseBorderColor;r?o.style.borderColor=r:(o.classList.contains("equip-icon-btn")||o.classList.contains("compact-slot-tile"))&&o.style.removeProperty("border-color")})}function Lo(){zs||(zs=!0,document.addEventListener("pointerdown",e=>{if(!De)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||x()}),window.addEventListener("resize",()=>x()))}function Co(e,s,t){const o=s.getBoundingClientRect(),r=window.innerWidth,g=window.innerHeight,v=8,d=8,k=s.closest(".rpg-window");let B=v;k&&k.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(W=>{const L=W.getBoundingClientRect();L.width>0&&L.height>0&&L.bottom>B&&L.bottom<g*.68&&(B=Math.max(B,L.bottom+4))});const w=Math.max(160,g-v*2);e.style.maxHeight=`${w}px`,e.classList.toggle("is-scrollable",e.scrollHeight>w+2);const I=e.offsetWidth,A=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const J=o.right+d+I<=r-v,U=o.left-d-I>=v,G=k?.getBoundingClientRect()??null;let Z=t;if(t==="right"){const j=G?o.right+d<G.right-8:!1,W=G?o.left-d-I<=G.left+8:!1,L=B>v+20&&o.top-4<B;U&&L&&j&&W?Z="left":Z=J?"right":U?"left":"vertical"}else t==="left"&&(Z=U?"left":J?"right":"vertical");let R=v,C=v;if(Z==="right"||Z==="left"){R=Z==="right"?o.right+d:o.left-d-I,R=Math.max(v,Math.min(r-I-v,R));const W=(G?R<G.right-4&&R+I>G.left+4:!1)&&g-A-v>=B?B:v;C=Math.max(W,Math.min(g-A-v,o.top-4));const L=Math.max(14,Math.min(A-14,o.top+o.height/2-C));e.classList.add(Z==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(L)}px`)}else{const j=o.bottom+d+A<=g-v,W=o.top-d-A>=B,L=j||!W;C=L?o.bottom+d:o.top-d-A;const S=g-A-v>=B?B:v;C=Math.max(S,Math.min(g-A-v,C)),R=Math.max(v,Math.min(r-I-v,o.left+o.width/2-I/2));const E=Math.max(14,Math.min(I-14,o.left+o.width/2-R));e.classList.add(L?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(E)}px`)}e.style.left=`${Math.round(R)}px`,e.style.top=`${Math.round(C)}px`}function Pe(e){Lo();const s=new Set([e.owner]);n.activeEquipTooltipOwner&&s.add(n.activeEquipTooltipOwner),s.forEach(d=>{document.querySelectorAll(`[data-tt-owner="${d}"].is-selected`).forEach(k=>{k.classList.remove("is-selected"),k.dataset.baseBorderColor&&(k.style.borderColor=k.dataset.baseBorderColor)})}),De&&(De.remove(),De=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,o=document.createElement("div");o.id="equip-stat-tooltip",o.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,o.setAttribute("role","dialog"),o.setAttribute("aria-label",e.ariaLabel??"Details"),o.dataset.tooltipOwner=e.owner,o.style.borderColor=e.borderColor,o.innerHTML=e.html;const r=e.anchorEl.closest(".rpg-window"),g=Array.from(document.querySelectorAll(".rpg-window")).reduce((d,k)=>Math.max(d,parseInt(k.style.zIndex||"50",10)||50),50),v=r&&parseInt(r.style.zIndex||"50",10)||50;o.style.zIndex=String(Math.max(g,v)+25),o.style.visibility="hidden",o.style.left="8px",o.style.top="8px",t.appendChild(o),Co(o,e.anchorEl,e.preferredSide??"right"),o.style.visibility="visible",e.bindEvents?.(o),De=o,n.activeEquipTooltipOwner=e.owner,n.activeEquipTooltipKey=e.key}function Mo(e,s,t,o,r,g){Pe({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:o,preferredSide:r,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:g})}function Ae(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{n.activeEquipTooltipOwner===s&&x(s)},{passive:!0}))}function Eo(e,s,t,o,r,g,v=!1){const{player:d}=s,k=(w,I)=>{const A=ce[w.templateId];if(!A)return;n.inspectedShopOfferId=w.templateId;const J=A.defaultRarity??(w.templateId==="safe_charm"?"rare":w.templateId==="starlight_stone"?"uncommon":"common"),U=fe[J],G=v&&d.inventory.some(L=>L.templateId===w.templateId),Z=is(w.templateId),R=!!(Z&&!rs(d,Z)),C=Z?Xs[Z]:null,j=A.kind==="equipment"&&A.slot&&A.baseStats?ct(d,A.baseStats,A.slot,!0):"",W=`
      <div class="equip-tooltip-head">
        ${Be(w.templateId,J,{compact:!0,viewerClassId:d.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${U.color}">${a(A.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${ze(A,d)}
            <span class="gold-pill">${w.price}g</span>
            ${G?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${a(A.description)}</div>
      ${j}
      ${R&&C?`<div class="quest-lock-note">${O("lock","px-icon-xs")} Complete <strong>${a(C.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${w.templateId}" ${R||d.gold<w.price?"disabled":""}>
          ${R?`${O("lock","px-icon-xs")} Quest Locked`:`Buy (${w.price}g)`}
        </button>
      </div>`;Pe({owner:t,key:`shop:${w.templateId}`,anchorEl:I,html:W,borderColor:U.color,preferredSide:"right",ariaLabel:A.name,bindEvents:L=>{L.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x(t)}),L.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:w.templateId})})}})},B=o.map(w=>{const I=ce[w.templateId];if(!I)return"";const A=I.defaultRarity??(w.templateId==="safe_charm"?"rare":w.templateId==="starlight_stone"?"uncommon":"common"),J=fe[A],U=is(w.templateId),G=!!(U&&!rs(d,U)),Z=v&&d.inventory.some(j=>j.templateId===w.templateId),R=n.activeEquipTooltipOwner===t&&n.inspectedShopOfferId===w.templateId,C=pt(I);return`
        <button
          type="button"
          class="compact-shop-tile${R?" is-selected":""}${G?" is-dimmed":""}"
          data-inspect-shop="${w.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${J.color}"
          style="border-color:${R?"#ffe07d":J.color};"
          title="${a(I.name)} • ${a(C.label)} (${w.price}g)"
        >
          <img src="${he(w.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${G?`<span class="compact-tile-warn">${O("lock","px-icon-xs")}</span>`:Z?'<span class="compact-tile-key">✓</span>':""}
          ${et(I,d.classId,"is-tr")}
          <span class="compact-shop-price">${w.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${r}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${B}</div>
  `,Ae(e,t),vt(e,s,g),e.querySelectorAll("[data-inspect-shop]").forEach(w=>{w.addEventListener("click",()=>{const I=w.dataset.inspectShop,A=o.find(J=>J.templateId===I);A&&(n.activeEquipTooltipOwner===t&&n.activeEquipTooltipKey===`shop:${I}`?x(t):k(A,w))})}),n.activeEquipTooltipOwner===t&&n.inspectedShopOfferId){const w=o.find(A=>A.templateId===n.inspectedShopOfferId),I=w?e.querySelector(`[data-inspect-shop="${n.inspectedShopOfferId}"]`):null;w&&I?k(w,I):x(t)}}function Xo(e){const s=e.startsWith("valenhold_")?"valenhold":Ws[e]??e;if(Ks[s]){const t=Js(s);n.worldMapLayer="region",n.worldMapRegionId=t.id,n.worldMapZoneViewId=s,n.selectedWorldMapZoneId=s,n.selectedWorldMapRegionId=null,n.pendingFocusWorldMapTooltip=!0,n.worldMapSubAreaHighlight=null,n.worldMapSearchOpen=!1}}function Zo(e,s){n.locatedFriendName=e,n.selectedWorldMapRegionId=null,n.worldMapSearchOpen=!1,n.worldMapSubAreaHighlight=null,n.worldMapZoom=1,n.worldMapFocusX=.5,n.worldMapFocusY=.5,n.worldMapScrollLeft=0,n.worldMapScrollTop=0;const t=s?.startsWith("valenhold_")?"valenhold":s?Ws[s]??s:null;if(t&&Ks[t]&&_a[t]){const o=Js(t);n.worldMapRegionId=o.id,n.worldMapZoneViewId=t,n.worldMapLayer="zone",n.selectedWorldMapZoneId=t,n.pendingFocusWorldMapTooltip=!1}else n.worldMapRegionId="heartland_valleys",n.worldMapZoneViewId="valenhold",n.worldMapLayer="region",n.selectedWorldMapZoneId=null,n.pendingFocusWorldMapTooltip=!1}function el(){n.worldMapLayer=null,n.worldMapRegionId=null,n.worldMapZoneViewId=null,n.selectedWorldMapRegionId=null,n.locatedFriendName=null,n.worldMapSearchOpen=!1,n.worldMapSearchQuery="",n.worldMapSubAreaHighlight=null,n.worldMapZoom=1,n.worldMapFocusX=.5,n.worldMapFocusY=.5,n.worldMapScrollLeft=0,n.worldMapScrollTop=0,n.worldMapInteracting=!1,n.worldMapLastTransitionAt=0}const Ne=new Map;function To(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(o=>o.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function ia(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${To(e).map(o=>`<button type="button" class="bank-split-chip${s===o.qty?" active":""}" data-split-qty="${o.qty}">${o.label}</button>`).join("")}
    </div>`}function Bo(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const Fs={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let kt="stock",at=null,ut=null,Qs=null,Qe=null,Ve=null,Xe=null,as=null,os=null,ls=null;const gs=new WeakMap;function ot(){return Qe?Promise.resolve(Qe):(as||(as=ms(()=>import("./socialPanel-C8UJU-oh.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(Qe=e,e))),as)}function lt(){return Ve?Promise.resolve(Ve):(os||(os=ms(()=>import("./skillingPanel-CpcdjTY5.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(Ve=e,e))),os)}function bt(){return Xe?Promise.resolve(Xe):(ls||(ls=ms(()=>import("./atlasPanel-Dplz3eQL.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(Xe=e,e))),ls)}function tl(){const e=()=>{bt(),lt(),ot()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function Ce(e,s,t,o,r,g){if(gs.set(e,{modal:s,ctx:t}),o){g(o,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${a(Io(s))}…</div>`),r().then(v=>{delete e.dataset.lazyLoading;const d=gs.get(e);!e.isConnected||!d||d.modal!==s||g(v,e,d.ctx)})}function Io(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"quest_board":return"Town Quest Board";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function sl(e,s,t){switch(gs.set(e,{modal:s,ctx:t}),s){case"character":Ao(e,t);break;case"inventory":ke(e,t);break;case"bank":gt(e,t);break;case"market":Ce(e,s,t,Xe,bt,(o,r,g)=>o.renderMarket(r,g));break;case"talents":fs(e,t);break;case"jobs":Do(e,t);break;case"quests":Ro(e,t);break;case"quest_board":zo(e,t);break;case"dialogue":Ho(e,t);break;case"quest_complete":Oo(e,t);break;case"forge":ra(e,t);break;case"spells":Dt(e,t);break;case"skills":Ce(e,s,t,Ve,lt,(o,r,g)=>o.renderSkills(r,g));break;case"slayer":Ce(e,s,t,Xe,bt,(o,r,g)=>o.renderSlayer(r,g));break;case"world_map":Ce(e,s,t,Xe,bt,(o,r,g)=>o.renderWorldMap(r,g));break;case"pets":Ce(e,s,t,Xe,bt,(o,r,g)=>o.renderPets(r,g));break;case"cooking":Ce(e,s,t,Ve,lt,(o,r,g)=>o.renderCooking(r,g));break;case"smithing":Ce(e,s,t,Ve,lt,(o,r,g)=>o.renderSmithing(r,g));break;case"herblore":Ce(e,s,t,Ve,lt,(o,r,g)=>o.renderHerblore(r,g));break;case"runecrafting":Ce(e,s,t,Ve,lt,(o,r,g)=>o.renderRunecrafting(r,g));break;case"skilling_vendor":Ce(e,s,t,Ve,lt,(o,r,g)=>o.renderSkillingVendor(r,g));break;case"party":Ce(e,s,t,Qe,ot,(o,r,g)=>o.renderPartyAndPq(r,g));break;case"guild":Ce(e,s,t,Qe,ot,(o,r,g)=>o.renderGuild(r,g));break;case"friends":Ce(e,s,t,Qe,ot,(o,r,g)=>o.renderFriends(r,g));break;case"inspect":Ce(e,s,t,Qe,ot,(o,r,g)=>o.renderInspect(r,g));break;case"trade":Ce(e,s,t,Qe,ot,(o,r,g)=>o.renderTrade(r,g));break;case"codex":Ce(e,s,t,Xe,bt,(o,r,g)=>o.renderCodex(r,g));break;case"chat":Ce(e,s,t,Qe,ot,(o,r,g)=>o.renderChat(r,g));break;case"merchant":_t(e,t);break;case"settings":ca(e,t);break}}function Vs(e,s,t){const o=e.equipment[s];if(!o){const v=he(na[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${je[s]} (Empty)"
        aria-label="${je[s]} Empty"
      >
        <img src="${v}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${ko[s]}</span>
      </button>`}const r=fe[o.rarity],g=pt(o);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${r.color}"
      style="border-color: ${t?"#ffe07d":r.color};"
      title="${a(o.name)}${o.upgradeLevel>0?` +${o.upgradeLevel}`:""} • ${a(g.label)}"
      aria-label="${a(o.name)} (${a(g.label)})"
    >
      <img src="${he(o.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${et(o,e.classId)}
      ${o.upgradeLevel>0?`<span class="compact-tile-upg">+${o.upgradeLevel}</span>`:""}
    </button>`}function xo(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${je[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${je[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const o=fe[t.rarity],r=Ue(t),g=t.setId??ce[t.templateId]?.setId,v=g?Ze[g]:null,d=v?us[v.difficulty]:null,k=v?`<span class="set-tag-pill" style="color:${v.color}">${a(v.name)}</span>${d&&v.difficulty!=="accessible"?`<span class="gear-tier-pill" style="border-color:${d.color}77; color:${d.color}">${a(d.shortLabel)}</span>`:""}`:"";return{borderColor:o.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${o.color}99;">
          <img src="${he(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${et(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${o.color}">${a(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${o.color}">${o.label}</span>
            ${ze(t,e)}
            <span class="equip-slot-tag">${je[s]}</span>
            ${t.kind==="equipment"?(()=>{const B=Math.max(1,t.minLevel??1),w=po(B);return`<span class="gear-tier-pill" style="border-color:${w.accentColor}77; color:${w.accentColor}">Era ${w.era} · Lv.${B}</span>`})():""}
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?a(t.description):xe(r)}</div>
      ${dt(t,!0)}
      <div class="item-meta-pills">${Ot(t)}${k}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function ns(e,s,t,o){const{html:r,borderColor:g}=xo(s.player,t),v=bs.includes(t)?"right":"left";Mo("character",o,r,g,v,d=>{d.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{x("character")}),d.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("inventory")}),d.querySelector("[data-unequip]")?.addEventListener("click",()=>{x("character"),s.send({type:"unequip_slot",slot:t})})}),Ae(e,"character")}function Ao(e,s){const{player:t,compactPhone:o,characterSubTab:r}=s,g=sa(t),v=mt[t.classId],d=t.subClass?Oe[t.subClass]:null,k=aa(t),B=Ya(t).length,w=Xa(t),I=Za(t.toolBelt).length,A=`
    <div class="talents-tabs char-tabs-3" role="tablist">
      <button type="button" role="tab" aria-selected="${r==="gear"?"true":"false"}" class="talents-tab-btn${r==="gear"?" active":""}" data-char-subtab="gear">${O("sword_cross","px-icon-xs")} Gear</button>
      <button type="button" role="tab" aria-selected="${r==="belt"?"true":"false"}" class="talents-tab-btn${r==="belt"?" active":""}" data-char-subtab="belt">${O("node_anvil","px-icon-xs")} Belt (${I}/7)</button>
      <button type="button" role="tab" aria-selected="${r==="style"?"true":"false"}" class="talents-tab-btn${r==="style"?" active":""}" data-char-subtab="style">${O("sparkle","px-icon-xs")} Style (${B}/${Jt.length})</button>
    </div>
  `;if(r==="belt"){n.activeEquipTooltipOwner==="character"&&x("character");const S=eo.map(E=>{const f=to[E],_=t.toolBelt?.[E],u=_?fe[_.rarity]:null,i=_?ce[_.templateId]?.toolTier??1:0;return`
        <div class="belt-slot-card" style="border-color:${_?`${u.color}66`:"rgba(255,255,255,0.1)"}; background:${_?"rgba(28,22,16,0.9)":"rgba(18,14,12,0.52)"};">
          <div class="belt-slot-top">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${_?u.color:"#475569"}; opacity:${_?1:.42}; flex-shrink:0;">
              <img src="${he(_?_.templateId:f.placeholderIcon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="belt-slot-meta">
              <div class="belt-slot-name" style="color:${_?u.color:"var(--ink-muted)"};" title="${a(_?_.name:f.shortLabel)}">
                ${a(_?_.name:f.shortLabel)}
              </div>
              <div class="belt-slot-sub">
                ${_?`${f.skillName} · Tier ${i}`:`Empty ${f.shortLabel} slot`}
              </div>
            </div>
          </div>
          ${_?`<div class="belt-slot-foot">
                   <span style="font-size:0.6rem; color:#86efac; font-weight:700;">Auto-drawn ✓</span>
                   <button type="button" class="btn-secondary btn-xs" data-belt-remove="${E}" title="Move back to Backpack">To Bag</button>
                 </div>`:""}
        </div>`}).join("");e.innerHTML=`
      ${A}
      <div style="font-size:0.68rem; color:var(--ink-muted); margin-bottom:6px; line-height:1.3;">
        Equipped gathering tools auto-draw while skilling — your combat weapon stays equipped. Tap any tool in <strong>Bag</strong> → <strong>To Tool Belt</strong>.
      </div>
      <div class="belt-slot-grid">${S}</div>
    `,e.querySelectorAll("[data-char-subtab]").forEach(E=>{E.addEventListener("click",()=>{s.onSetCharacterSubTab(E.dataset.charSubtab)})}),e.querySelectorAll("[data-belt-remove]").forEach(E=>{E.addEventListener("click",()=>{const f=E.dataset.beltRemove;f&&s.send({type:"tool_belt_remove",slot:f})})});return}if(r==="style"){n.activeEquipTooltipOwner==="character"&&x("character");const S=t.cosmetics?.hairStyle??"classic",E=t.cosmetics?.hairColor??"",f=t.cosmetics?.cloakTint??null,_=t.cosmetics?.titleId??null,u=so.map(m=>`<button type="button" class="style-chip-btn${S===m.id?" active":""}" data-cosmetic-hair-style="${m.id}">${a(m.label)}</button>`).join(""),i=ao.map(m=>`<button type="button" class="style-swatch-btn${E===m.hex?" active":""}" data-cosmetic-hair-color="${m.hex??""}" style="background:${m.hex??"#666"};" title="Hair: ${a(m.label)}" aria-label="${a(m.label)}"></button>`).join(""),p=oo.map(m=>`<button type="button" class="style-swatch-btn${(f??"")===(m.hex??"")?" active":""}${m.hex?"":" is-reset"}" data-cosmetic-cloak="${m.hex??""}" style="${m.hex?`background:${m.hex};`:""}" title="Cloak Dye: ${a(m.label)}" aria-label="${a(m.label)}">${m.hex?"":"↺"}</button>`).join(""),l=[`<button type="button" class="title-badge-btn${_?"":" active"}" data-cosmetic-title="">No Title</button>`,...Jt.map(m=>{const M=m.isUnlocked(t),$=_===m.id;return`
          <button
            type="button"
            class="title-badge-btn${$?" active":""}${M?"":" is-locked"}"
            data-cosmetic-title="${m.id}"
            ${M?"":"disabled"}
            style="${M?`border-color:${m.badgeColor}66;`:""}"
            title="${a(M?`${m.label} — Tap to display above your hero`:`Locked: ${m.unlockHint}`)}"
          >
            <span style="color:${M?m.badgeColor:"var(--ink-muted)"}; font-weight:700;">${M?`«${a(m.label)}»`:`${O("lock","px-icon-xs")} ${a(m.label)}`}</span>
            <small>${M?$?"Equipped ✓":"Equip":a(m.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${A}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${a(t.name)}</strong>
          <div class="item-stats-line">${w?`<span style="color:${w.badgeColor}; font-weight:700;">«${a(w.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${u}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${i}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${p}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${B}/${Jt.length})</h3>
        <div class="titles-grid">${l}</div>
      </div>
    `;const c=e.querySelector("#paper-doll-canvas");c&&xt(c,t),e.querySelectorAll("[data-char-subtab]").forEach(m=>{m.addEventListener("click",()=>{s.onSetCharacterSubTab(m.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(m=>{m.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:m.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(m=>{m.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:m.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(m=>{m.addEventListener("click",()=>{const M=m.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:M||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(m=>{m.addEventListener("click",()=>{const M=m.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:M||null})})});return}!o&&n.activeEquipTooltipOwner==="character"&&x("character");const J=o?bs.map(S=>Vs(t,S,n.inspectedEquipSlot===S)).join(""):bs.map(S=>js(t,S)).join(""),U=o?Os.map(S=>Vs(t,S,n.inspectedEquipSlot===S)).join(""):Os.map(S=>js(t,S)).join(""),G=g.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${g.activeSets.map(S=>{const f=Ze[S.id].tiers.map(_=>`<span class="set-tier-chip ${S.equippedCount>=_.pieces?"active":"inactive"}">(${_.pieces}pc) ${a(_.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${S.color}">${a(S.name)} (${S.equippedCount}/${S.totalPieces})</strong>
                    <div class="set-tier-chips">${f}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",Z=Rt.map(S=>`<div class="stat-box"><span>${Ht[S].label}</span><strong>${k[S]}</strong></div>`).join(""),R=["Bossing","Farming","Skilling"],C=(S,E)=>{const f=t.loadouts?.[S]??null,_=f?.name??R[S]??`Set ${S+1}`;n.inspectedLoadoutSlot=S;const u=f?.equipmentNames?Object.entries(f.equipmentNames).filter(([,c])=>!!c):[],i=u.length>0?u.map(([c,m])=>`<div class="loadout-tt-row"><span>${a(je[c]??c)}</span><strong>${a(m)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',p=f?.actionBars?.length??0,l=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${S+1}: ${a(_)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${i}</div>
      ${p>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${p} action bar${p===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${a(_)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${f?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${f?"Save &amp; Rename":"Save Current"}</button>
        ${f?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;Pe({owner:"character",key:`loadout:${S}`,anchorEl:E,html:l,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${S+1}`,bindEvents:c=>{c.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("character")}),c.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{x("character"),s.send({type:"apply_loadout",slot:S})});const m=c.querySelector("#btn-loadout-tt-save");m?.addEventListener("click",()=>{const $=c.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(f&&m.dataset.confirmed!=="1"){m.dataset.confirmed="1",m.textContent="Confirm Overwrite?",m.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:S,name:$||void 0})});const M=c.querySelector("#btn-loadout-tt-delete");M?.addEventListener("click",()=>{if(M.dataset.confirmed!=="1"){M.dataset.confirmed="1",M.textContent="Confirm Delete?";return}x("character"),s.send({type:"delete_loadout",slot:S})})}})},j=Array.from({length:lo},(S,E)=>{const f=t.loadouts?.[E]??null,_=f?.name??R[E]??`Set ${E+1}`,u=f?Object.keys(f.equipmentIds??{}).length:0,i=n.activeEquipTooltipOwner==="character"&&n.inspectedLoadoutSlot===E;return`
      <div class="loadout-slot-card${f?" is-saved":""}${i?" is-selected":""}">
        <button
          type="button"
          class="loadout-slot-preview-btn"
          data-inspect-loadout="${E}"
          data-tt-anchor="1"
          data-tt-owner="character"
          title="Tap to preview gear, rename, or delete loadout #${E+1}"
        >
          <div class="loadout-slot-head">
            <span class="loadout-slot-num">${E+1}</span>
            <strong class="loadout-slot-name">${a(_)}</strong>
          </div>
          <div class="loadout-slot-count">${f?`${u} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${E}" ${f?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${E}" data-has-preset="${f?"1":"0"}" title="${f?"Overwrite saved gear & action bars in slot "+(E+1):"Save current worn gear & action bars into slot "+(E+1)}">Save</button>
        </div>
      </div>`}).join(""),W=oa(t);e.innerHTML=`
    ${A}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${o?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${J}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${a(t.guildTag)}]</span> `:""}${a(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level}<span style="opacity:0.65;">/${no}</span> ${d?`<span style="color:${d.color}; font-weight:700;">${a(d.name)}</span>`:Ct(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${a(v.name)} path)</span>`:a(v.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
              <div class="char-era-strip">
                <span class="char-era-pill" style="border-color:${W.era.color}66; color:${W.era.color};">Era ${W.era.era} · ${a(W.era.name)}</span>
                <span class="char-era-pill">Total Lv.${W.totalLevel}/${W.maxTotalLevel}</span>
              </div>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${Ds(Ye.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${U}</div>
        </div>
      </div>
      <div class="char-landscape-right">
        ${G}
        <div>
          <div class="stats-summary">
            <div class="stat-box"><span>${t.classId==="wizard"?"MAGIC":"ATTACK"}</span><strong>${t.classId==="wizard"?g.magicPower:g.attackPower}</strong></div>
            <div class="stat-box"><span>DEFENSE</span><strong>${g.defense}</strong></div>
            <div class="stat-box"><span>CRIT</span><strong>${g.critChance}%</strong></div>
            <div class="stat-box"><span>${t.classId==="knight"?"MELEE LV":t.classId==="wizard"?"MAGIC LV":"DIST LV"}</span><strong>Lv.${g.primarySkillLevel}</strong></div>
          </div>
        </div>
        <div class="char-core-strip">
          <div class="stats-summary">${Z}</div>
          ${(t.unspentAp??0)>0?`<button type="button" class="btn-secondary btn-xs char-ap-cta" data-goto-talents="1">Spend ${t.unspentAp} Stat Pts →</button>`:""}
        </div>
        <div class="loadout-presets-card">
          <div class="loadout-presets-head">
            <strong>Gear Loadout Presets</strong>
            <span>Tap preset to preview, rename, or delete</span>
          </div>
          <div class="loadout-presets-grid">${j}</div>
        </div>
      </div>
    </div>
  `;const L=e.querySelector("#paper-doll-canvas");if(L&&xt(L,t),e.querySelectorAll("[data-char-subtab]").forEach(S=>{S.addEventListener("click",()=>{s.onSetCharacterSubTab(S.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",S=>{const E=qo(t.classId),f=E.indexOf(Ye.pose);Ye.pose=E[(f+1)%E.length],S.currentTarget.textContent=`Pose: ${Ds(Ye.pose)}`,L&&xt(L,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Ye.flip=!Ye.flip,L&&xt(L,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(S=>{S.addEventListener("click",E=>{E.stopPropagation();const f=S.dataset.inspectSlot;if(n.inspectedEquipSlot===f&&n.activeEquipTooltipOwner==="character"){x("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(_=>{const u=_===S;_.classList.toggle("is-selected",u),u?_.style.borderColor="#ffe07d":_.dataset.baseBorderColor?_.style.borderColor=_.dataset.baseBorderColor:_.style.removeProperty("border-color")}),n.inspectedEquipSlot=f,ns(e,s,f,S)})}),o&&n.inspectedEquipSlot&&n.activeEquipTooltipOwner==="character"){const S=e.querySelector(`[data-inspect-slot="${n.inspectedEquipSlot}"]`);if(S){const E=S.getBoundingClientRect();E.width>0&&E.height>0?ns(e,s,n.inspectedEquipSlot,S):requestAnimationFrame(()=>{n.inspectedEquipSlot&&S.isConnected&&ns(e,s,n.inspectedEquipSlot,S)})}else x("character")}e.querySelectorAll("[data-unequip]").forEach(S=>{S.addEventListener("click",()=>s.send({type:"unequip_slot",slot:S.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(S=>{S.addEventListener("click",()=>{const E=Number(S.dataset.inspectLoadout);Number.isFinite(E)&&(n.activeEquipTooltipOwner==="character"&&n.activeEquipTooltipKey===`loadout:${E}`?x("character"):C(E,S))})}),e.querySelectorAll("[data-save-loadout]").forEach(S=>{S.addEventListener("click",()=>{const E=Number(S.dataset.saveLoadout);if(Number.isFinite(E)){if(S.dataset.hasPreset==="1"&&S.dataset.confirmed!=="1"){S.dataset.confirmed="1",S.textContent="Overwrite?",S.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:E})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(S=>{S.addEventListener("click",()=>{const E=Number(S.dataset.applyLoadout);Number.isFinite(E)&&(x("character"),s.send({type:"apply_loadout",slot:E}))})})}function ke(e,s){const{player:t,compactPhone:o,isBankOpen:r}=s,[g,v]=Wt(t),d=t.questItems??[],k=n.bagSearchQuery.trim().toLowerCase(),B=n.bagSubTab,w=t.inventory.length>=Kt,I=Ge.reduce((i,p)=>i+We(t.resourcePouches,p),0),A=Ge.reduce((i,p)=>{const l=Ke[p],c=t.skills?.[l.skillKey]?.level??1;return i+yt(c).capacity},0),J=Ge.some(i=>{const p=Ke[i],l=t.skills?.[p.skillKey]?.level??1,{capacity:c}=yt(l);return c>0&&We(t.resourcePouches,i)>=c}),U=`
    <div class="bag-inventory-tabs is-2col" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${B==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${B==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Bag</span>
        <span class="bag-inv-tab-pill" style="${w?"color:#fca5a5; border-color:rgba(248,113,113,0.6);":""}">${t.inventory.length}/${Kt}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${B==="pouches"?"true":"false"}"
        class="bag-inv-tab-btn${B==="pouches"?" active":""}"
        data-bag-subtab="pouches"
      >
        <span>Pouches</span>
        <span class="bag-inv-tab-pill" style="${J?"color:#fde68a; border-color:rgba(250,204,21,0.58);":""}">${I}/${A}</span>
      </button>
    </div>
  `,G=`
    <button
      type="button"
      id="btn-bag-quest-toggle"
      class="btn-secondary btn-xs bag-quest-btn${B==="quest"?" is-active":""}"
      data-bag-quest-toggle="1"
      aria-pressed="${B==="quest"?"true":"false"}"
      title="View Quest Items (separate from Bag — cannot be banked, sold, or traded)"
    >${d.length>0?`Quest (${d.length})`:"Quest"}</button>
  `,Z=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.bagSubtab;!p||p===n.bagSubTab||(n.bagSubTab=p,x("inventory"),ke(e,s))})}),e.querySelectorAll("[data-bag-quest-toggle]").forEach(i=>{i.addEventListener("click",()=>{n.bagSubTab=n.bagSubTab==="quest"?"backpack":"quest",x("inventory"),ke(e,s)})})},R=i=>Object.entries(t.resourcePouches?.[i]??{}).filter(([,l])=>l>0).map(([l,c])=>{const M=ce[l]?.defaultRarity??"common";return{tplId:l,qty:c,rarityIdx:ts.indexOf(M)}}).sort((l,c)=>c.rarityIdx-l.rarityIdx||c.qty-l.qty||l.tplId.localeCompare(c.tplId)),j=n.activePouchDrawer&&n.activePouchDrawer!=="auto"?n.activePouchDrawer:t.activeSkill==="fishing"?"fish":t.activeSkill==="mining"?"ore":t.activeSkill==="woodcutting"?"log":Ge.find(p=>We(t.resourcePouches,p)>0)??Ge[0],W=(i,p,l)=>{const c=Ke[i],m=ce[p],M=t.resourcePouches?.[i]?.[p]??0;if(!c||!m||M<=0){x("inventory");return}const $=m.defaultRarity??"common",h=fe[$],q=uo(t,"valenhold_sell_bonus")?1.15:1,N=Math.max(1,Math.round(Math.max(1,m.sellValue)*q)),b=N*M,K=Math.max(0,Kt-t.inventory.length)<=0,Q=r?`
          <button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-tt-deposit="${i}:${p}:${M}">
            ${M>1?`Deposit All (×${M})`:"Deposit to Bank"}
          </button>
          ${M>1?`<button type="button" class="btn-secondary btn-xs" data-pouch-tt-deposit="${i}:${p}:1">Deposit ×1</button>`:""}
          <button type="button" class="btn-secondary btn-xs" data-pouch-tt-withdraw="${i}:${p}:1" ${K?'disabled title="Backpack is full"':""}>To Bag ×1</button>
        `:`
          <button type="button" class="btn-primary btn-xs" data-pouch-tt-withdraw="${i}:${p}:1" ${K?'disabled title="Backpack is full"':""}>To Bag ×1</button>
          ${M>1?`<button type="button" class="btn-secondary btn-xs" data-pouch-tt-withdraw="${i}:${p}:${M}" ${K?'disabled title="Backpack is full"':""}>To Bag All</button>`:""}
          <button type="button" class="btn-danger btn-xs" data-pouch-tt-sell="${i}:${p}:1">Sell ×1 (${N}g)</button>
          ${M>1?`<button type="button" class="btn-danger btn-xs" data-pouch-tt-sell="${i}:${p}:${M}">Sell All (${b}g)</button>`:""}
        `,te=`
      <div class="equip-tooltip-head">
        ${Be(p,$,{quantity:M,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${h.color}">${a(m.name)} ×${M}</strong>
            <button type="button" class="equip-tooltip-close" data-close-pouch-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${h.color}">${h.label}</span>
            <span class="item-rarity-pill" style="color:${c.color}; border-color:${c.color}55;">In ${a(c.shortName)}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${a(m.description)}</div>
      <div class="pouch-tt-meta">Value: <strong>${N}g</strong> each${M>1?` · Stack: <strong>${b}g</strong>`:""}</div>
      <div class="equip-tooltip-actions">${Q}</div>
    `;n.inspectedBagItemId=null,n.inspectedQuestPouchId=null,n.inspectedPouchItemKey=`${i}:${p}`,Pe({owner:"inventory",key:`pouch:${i}:${p}`,anchorEl:l,html:te,borderColor:h.color,preferredSide:r?"vertical":"left",ariaLabel:m.name,bindEvents:X=>{X.querySelector("[data-close-pouch-inspect]")?.addEventListener("click",()=>{x("inventory")}),X.querySelectorAll("[data-pouch-tt-withdraw]").forEach(Y=>{Y.addEventListener("click",()=>{const[oe,se,de]=Y.dataset.pouchTtWithdraw.split(":");s.send({type:"pouch_withdraw_item",pouch:oe,templateId:se,quantity:Number(de)||1})})}),X.querySelectorAll("[data-pouch-tt-sell]").forEach(Y=>{Y.addEventListener("click",()=>{const[oe,se,de]=Y.dataset.pouchTtSell.split(":");s.send({type:"pouch_sell_item",pouch:oe,templateId:se,quantity:Number(de)||1})})}),X.querySelectorAll("[data-pouch-tt-deposit]").forEach(Y=>{Y.addEventListener("click",()=>{const[oe,se,de]=Y.dataset.pouchTtDeposit.split(":");s.send({type:"pouch_deposit_item",pouch:oe,templateId:se,quantity:Number(de)||1})})})}})},L=()=>{const p=[...Ge].sort((X,Y)=>{const oe=We(t.resourcePouches,X),se=We(t.resourcePouches,Y);return oe>0!=se>0?se>0?1:-1:se!==oe?se-oe:Ge.indexOf(X)-Ge.indexOf(Y)}).map(X=>{const Y=Ke[X],oe=t.skills?.[Y.skillKey]?.level??1,{capacity:se}=yt(oe),de=We(t.resourcePouches,X),ve=Math.min(100,Math.round(de/Math.max(1,se)*100)),Se=j===X,me=de>=se&&se>0,ie=R(X),_e=ie.length>0?ie.slice(0,2).map(ae=>`<img src="${he(ae.tplId)}" alt="" class="bag-pouch-mini-icon" draggable="false" />`).join(""):`<img src="${he(Y.iconTemplateId)}" alt="" class="bag-pouch-mini-icon is-empty" draggable="false" />`,ye=k&&ie.some(ae=>{const we=ce[ae.tplId];return we?we.name.toLowerCase().includes(k)||we.description.toLowerCase().includes(k):!1});return`
          <button
            type="button"
            class="bag-pouch-pill${Se?" is-open":""}${de===0?" is-empty":""}${me?" is-full":""}${ye?" is-search-hit":""}"
            style="--pouch-accent:${Y.color};"
            data-pouch-toggle="${X}"
            aria-pressed="${Se?"true":"false"}"
            title="${a(Y.name)} (${de}/${se}) — Tap to view items"
          >
            <span class="bag-pouch-pill-icons">${_e}</span>
            <span class="bag-pouch-pill-name">${a(Y.shortName)}</span>
            <span class="bag-pouch-pill-count">${de}/${se}${me?" ✓":""}</span>
            <span class="bag-pouch-pill-bar"><span style="width:${ve}%;"></span></span>
          </button>`}).join(""),l=Ke[j],c=t.skills?.[l.skillKey]?.level??1,{capacity:m,nextTierLevel:M,nextCapacity:$}=yt(c),h=We(t.resourcePouches,j),q=R(j),N=k?q.filter(X=>{const Y=ce[X.tplId];return Y?Y.name.toLowerCase().includes(k)||Y.description.toLowerCase().includes(k)||(Y.defaultRarity??"common").toLowerCase().includes(k):!1}):q,b=t.inventory.reduce((X,Y)=>!Y.locked&&xs(Y.templateId)===j?X+Y.quantity:X,0),ee=b>0&&h<m,K=Math.min(b,Math.max(0,m-h)),Q=q.length===0?`<div class="bag-pouch-empty-note">Empty — auto-fills while ${l.skillLabel.toLowerCase()}${b>0?", or tap Pack to store from Bag":""}.</div>`:N.length===0?`<div class="bag-pouch-empty-note">No items in ${a(l.shortName)} match "${a(n.bagSearchQuery)}".</div>`:`<div class="compact-icon-grid pouch-tile-grid">${N.map(({tplId:X,qty:Y})=>{const oe=ce[X],se=oe?.defaultRarity??"common",de=fe[se],ve=`${j}:${X}`,Se=n.inspectedPouchItemKey===ve&&n.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile pouch-item-tile${Se?" is-selected":""}"
                    data-inspect-pouch="${ve}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${de.color}"
                    style="border-color:${Se?"#ffe07d":de.color};"
                    title="${a(oe?.name??X)} ×${Y} (${a(l.name)})"
                    aria-label="${a(oe?.name??X)} ×${Y}"
                  >
                    <img src="${he(X)}" alt="" class="item-sprite-img" draggable="false" />
                    <span class="compact-tile-qty">×${Y}</span>
                  </button>`}).join("")}</div>`,te=`
      <div class="bag-pouch-drawer" style="--pouch-accent:${l.color};">
        <div class="bag-pouch-drawer-head">
          <div class="bag-pouch-drawer-title">
            <strong style="color:${l.color};">${a(l.name)}</strong>
            <span class="bag-pouch-drawer-cap">${h}/${m}</span>
            ${M?`<span class="bag-pouch-drawer-next">Lv.${M}→${$}</span>`:'<span class="bag-pouch-drawer-next">MAX</span>'}
          </div>
          <div class="bag-pouch-drawer-actions">
            ${ee?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-pack="${j}" title="Pack matching items from Backpack into ${a(l.shortName)}">Pack +${K}</button>`:""}
            ${r&&h>0?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-bank="${j}">Bank (${h})</button>`:""}
            ${h>0?`<button type="button" class="btn-secondary btn-xs" data-pouch-empty="${j}" ${w?'disabled title="Backpack is full"':""}>Empty</button>`:""}
          </div>
        </div>
        ${Q}
      </div>
    `;return`
      <div class="bag-pouch-section">
        <div class="bag-pouch-dock" role="group" aria-label="Skill Pouches">${p}</div>
        ${te}
      </div>
    `},S=()=>{if(e.querySelectorAll("[data-pouch-toggle]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.pouchToggle;!p||p===j||(n.activePouchDrawer=p,x("inventory"),ke(e,s))})}),e.querySelectorAll("[data-pouch-pack]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.pouchPack;p&&s.send({type:"pouch_pack_from_bag",pouch:p})})}),e.querySelectorAll("[data-pouch-empty]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.pouchEmpty;p&&(x("inventory"),s.send({type:"pouch_empty_to_bag",pouch:p}))})}),e.querySelectorAll("[data-pouch-bank]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.pouchBank;p&&(x("inventory"),s.send({type:"pouch_deposit_bank",pouch:p}))})}),e.querySelectorAll("[data-inspect-pouch]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.inspectPouch;if(n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey===`pouch:${p}`){x("inventory");return}const[l,c]=p.split(":");W(l,c,i)})}),n.activeEquipTooltipOwner==="inventory"&&n.inspectedPouchItemKey){const[i,p]=n.inspectedPouchItemKey.split(":"),l=i,c=t.resourcePouches?.[l]?.[p]??0,m=c>0?e.querySelector(`[data-inspect-pouch="${n.inspectedPouchItemKey}"]`):null;c>0&&m?W(l,p,m):x("inventory")}},E=i=>{if(i.locked)return null;const p=xs(i.templateId);if(!p)return null;const l=Ke[p],c=t.skills?.[l.skillKey]?.level??1,{capacity:m}=yt(c);return We(t.resourcePouches,p)<m?p:null},f='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>';if(B==="pouches"){const i=n.bagSearchOpen||!!k,p=s.bankVaultTab==="shared";e.innerHTML=`
      ${U}
      ${r?`<div class="bank-mode-strip">
               <span class="bank-mode-pill">${p?"Shared Vault":"Banking"}</span>
               <span class="bank-mode-meta">${I}/${A} stored</span>
               <div class="bag-toolbar-right">
                 ${G}
                 <button type="button" id="btn-bag-search-toggle" class="bag-search-toggle-btn${i?" is-active":""}" title="${i?"Hide search":"Search pouches"}" aria-label="Search Pouches" aria-expanded="${i?"true":"false"}">
                   ${f}${k?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
                 </button>
               </div>
             </div>`:`<div class="bag-toolbar-row">
               ${it(t,o,G)}
               <div class="bag-toolbar-right">
                 <span class="gold-pill">${t.gold}g</span>
                 <button
                   type="button"
                   id="btn-bag-search-toggle"
                   class="bag-search-toggle-btn${i?" is-active":""}"
                   title="${i?"Hide search":"Search pouches"}"
                   aria-label="Search Pouches"
                   aria-expanded="${i?"true":"false"}"
                 >
                   ${f}${k?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
                 </button>
               </div>
             </div>`}
      ${i?`<div class="bag-search-bar">
               <input
                 id="bag-search-input"
                 class="bag-search-input"
                 type="text"
                 placeholder="Search pouches..."
                 value="${a(n.bagSearchQuery)}"
                 aria-label="Search Pouches"
               />
               ${n.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
             </div>`:""}
      ${rt(t)}
      ${L()}
    `,Z(),S(),Ae(e,"inventory"),r||vt(e,s,()=>ke(e,s)),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{i?(n.bagSearchOpen=!1,n.bagSearchQuery=""):n.bagSearchOpen=!0,x("inventory"),ke(e,s),n.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const l=e.querySelector("#bag-search-input");l?.addEventListener("input",()=>{const c=l.selectionStart??l.value.length;n.bagSearchQuery=l.value,x("inventory"),ke(e,s);const m=e.querySelector("#bag-search-input");m&&(m.focus(),m.setSelectionRange(c,c))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{n.bagSearchQuery="",x("inventory"),ke(e,s)});return}if(B==="quest"){const i=(c,m)=>{const M=c.quantity>1?` ×${c.quantity}`:"",$=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${he(c.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${a(c.name)}${M}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${a(c.description)}</div>
      `;n.inspectedBagItemId=null,n.inspectedPouchItemKey=null,n.inspectedQuestPouchId=c.id,Pe({owner:"inventory",key:`qp:${c.id}`,anchorEl:m,html:$,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:c.name,bindEvents:h=>{h.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")})}})},p=d.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:o||r?`<div class="compact-icon-grid">${d.map(c=>{const m=n.inspectedQuestPouchId===c.id&&n.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${m?" is-selected":""}"
                    data-inspect-qp="${c.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="#d6a84c"
                    style="border-color:${m?"#ffe07d":"#d6a84c"};"
                    title="${a(c.name)} • Quest Item (Cannot be banked)"
                    aria-label="${a(c.name)} (Quest Item)"
                  >
                    <img src="${he(c.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    ${c.quantity>1?`<span class="compact-tile-qty">×${c.quantity}</span>`:""}
                  </button>`}).join("")}</div>`:`<div class="quest-inv-list">${d.map(c=>`
                  <div class="quest-inv-card" title="${a(c.description)}">
                    <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                      <img src="${he(c.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    </div>
                    <div class="quest-inv-card-body">
                      <div class="quest-inv-card-head">
                        <strong>${a(c.name)}${c.quantity>1?` ×${c.quantity}`:""}</strong>
                        <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                      </div>
                      <div class="quest-inv-card-desc">${a(c.description)}</div>
                    </div>
                  </div>`).join("")}</div>`,l=s.bankVaultTab==="shared";if(e.innerHTML=`
      ${U}
      ${r?`<div class="bank-mode-strip">
               <span class="bank-mode-pill">${l?"Shared Vault":"Banking"}</span>
               <span class="bank-mode-meta">${O("lock","px-icon-xs")} Quest items stay with you</span>
               <div class="bag-toolbar-right">${G}</div>
             </div>`:`<div class="bag-toolbar-row">
               ${it(t,o,G)}
               <div class="bag-toolbar-right">
                 <span class="gold-pill">${t.gold}g</span>
               </div>
             </div>`}
      ${rt(t)}
      ${r?`<div class="quest-inv-nonbank-banner" role="status">
               ${O("lock","px-icon-xs")}
               <span>Quest items stay in your Quest pouch and cannot be banked.</span>
             </div>`:`<div class="quest-inv-header">
               <h3 class="section-heading" style="margin:0;">Quest Items</h3>
               <span class="quest-inv-note">Separate from Bag • Cannot be banked, sold, or traded</span>
             </div>`}
      ${p}
    `,Z(),Ae(e,"inventory"),r||vt(e,s,()=>ke(e,s)),e.querySelectorAll("[data-inspect-qp]").forEach(c=>{c.addEventListener("click",()=>{const m=c.dataset.inspectQp;if(n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey===`qp:${m}`){x("inventory");return}const M=d.find($=>$.id===m);M&&i(M,c)})}),n.activeEquipTooltipOwner==="inventory"&&n.inspectedQuestPouchId){const c=d.find(M=>M.id===n.inspectedQuestPouchId),m=c?e.querySelector(`[data-inspect-qp="${c.id}"]`):null;c&&m?i(c,m):x("inventory")}return}const _=(i,p)=>{if(i.kind==="quest")return!1;if(p&&n.bagRarityFilter!=="all"){const l=ts.indexOf(n.bagRarityFilter);if(ts.indexOf(i.rarity)<l)return!1}return k?i.name.toLowerCase().includes(k)||i.description.toLowerCase().includes(k)||i.rarity.toLowerCase().includes(k):!0};if(r){const i=s.bankVaultTab==="shared",p=new Set(t.inventory.filter(b=>!b.locked&&b.kind!=="quest").map(b=>b.id));for(const b of Array.from(qe))p.has(b)||qe.delete(b);const l=(b,ee)=>{const K=fe[b.rarity],Q=b.kind==="equipment"?Ue(b):{},te=b.kind==="equipment"?xe(Q):a(b.description),X=b.quantity>1?` ×${b.quantity}`:"",Y=b.upgradeLevel>0?` +${b.upgradeLevel}`:"",oe=b.kind==="equipment"&&b.slot?ct(t,Q,b.slot,!0):"",se=Math.max(1,Math.min(b.quantity,Ne.get(`bag:${b.id}`)??b.quantity));Ne.set(`bag:${b.id}`,se);const de=i?ft(b,se):0,ve=!i||t.gold>=de,Se=`
        <div class="equip-tooltip-head">
          ${Be(b.templateId,b.rarity,{upgradeLevel:b.upgradeLevel,quantity:b.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${K.color}">${b.locked?`${O("lock","px-icon-xs")} `:""}${a(b.name)}${Y}${X}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${ze(b,t)}
              <span class="item-rarity-pill" style="color:${K.color}">${K.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${te}</div>
        ${oe}
        ${dt(b,!0)}
        ${b.locked?"":ia(b.quantity,se)}
        ${i&&!b.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${ve?"#fde68a":"#fca5a5"}; margin-top:4px;">${O("coin","px-icon-xs")} Account Transfer Fee: <strong>${de}g</strong>${ve?"":` (Have ${t.gold}g)`}</div>`:""}
        ${b.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${b.id}">${O("unlock","px-icon-xs")} Unlock</button>
               </div>`:i?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${b.id}" ${ve?"":"disabled"}>
                     Send${b.quantity>1?` ×${se}`:""} to Shared Vault (-${de}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${b.id}">Deposit${b.quantity>1?` ×${se}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${b.id}" title="Lock item so Deposit All keeps it safe">${O("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;n.inspectedPouchItemKey=null,Pe({owner:"inventory",key:`bank-bag:${b.id}`,anchorEl:ee,html:Se,borderColor:K.color,preferredSide:"vertical",ariaLabel:b.name,highlightAnchor:!!(b.locked||i),bindEvents:me=>{let ie=se;const _e=ye=>{if(ie=Math.max(1,Math.min(b.quantity,ye)),Ne.set(`bag:${b.id}`,ie),me.querySelectorAll("[data-split-qty]").forEach(ae=>{ae.classList.toggle("active",Number(ae.dataset.splitQty)===ie)}),i){const ae=ft(b,ie),we=t.gold>=ae,T=me.querySelector("[data-tt-fee-line]");T&&(T.style.color=we?"#fde68a":"#fca5a5",T.innerHTML=`${O("coin","px-icon-xs")} Account Transfer Fee: <strong>${ae}g</strong>${we?"":` (Have ${t.gold}g)`}`);const F=me.querySelector("[data-tt-shared-deposit]");F&&(F.disabled=!we,F.textContent=`Send${b.quantity>1?` ×${ie}`:""} to Shared Vault (-${ae}g)`)}else{const ae=me.querySelector("[data-tt-deposit]");ae&&(ae.textContent=`Deposit${b.quantity>1?` ×${ie}`:""}`)}};me.querySelectorAll("[data-split-qty]").forEach(ye=>{ye.addEventListener("click",()=>{_e(Number(ye.dataset.splitQty))})}),me.querySelector("[data-close-tt]")?.addEventListener("click",()=>{qe.delete(b.id),x("inventory"),ke(e,s)}),me.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{qe.delete(b.id),Ne.delete(`bag:${b.id}`),x("inventory"),s.send({type:"bank_deposit",itemId:b.id,quantity:ie})}),me.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{qe.delete(b.id),Ne.delete(`bag:${b.id}`),x("inventory"),s.send({type:"shared_bank_deposit",itemId:b.id,quantity:ie})}),me.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{qe.delete(b.id),x("inventory"),s.send({type:"toggle_lock_item",itemId:b.id})})}})},c=t.inventory.filter(b=>_(b,!1)),m=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':c.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${a(n.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${c.map(b=>{const ee=fe[b.rarity],K=pt(b),Q=!i&&qe.has(b.id),te=i?` • Transfer Fee ${ft(b,b.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${Q?" is-bank-picked":""}${b.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${b.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${ee.color}"
                    style="border-color:${Q?"#4ade80":ee.color};"
                    title="${a(b.name)} • ${a(K.label)}${te}${b.locked?" (Locked)":""}"
                    aria-label="${a(b.name)} (${a(K.label)})"
                  >
                    <img src="${he(b.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${Q?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${b.locked?`<span class="compact-tile-lock" aria-hidden="true">${O("lock","px-icon-xs")}</span>`:""}
                    ${b.upgradeLevel>0?`<span class="compact-tile-upg">+${b.upgradeLevel}</span>`:""}
                    ${b.quantity>1?`<span class="compact-tile-qty">×${b.quantity}</span>`:et(b,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,M=qe.size,$=p.size,h=!!k,q=n.bagSearchOpen||h;e.innerHTML=`
      ${U}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${i?"Shared Vault":"Banking"}</span>
        <span class="bank-mode-meta">${i?`${O("coin","px-icon-xs")} ${t.gold}g`:`${O("lock","px-icon-xs")} Locked safe`}</span>
        <div class="bag-toolbar-right">
          ${G}
          <button type="button" id="btn-bag-search-toggle" class="bag-search-toggle-btn${q?" is-active":""}" title="${q?"Hide search":"Search bag"}" aria-label="Search Backpack" aria-expanded="${q?"true":"false"}">
            ${f}${h?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${q?`<div class="bag-search-bar">
               <input
                 id="bag-search-input"
                 class="bag-search-input"
                 type="text"
                 placeholder="Search bag..."
                 value="${a(n.bagSearchQuery)}"
                 aria-label="Search Backpack"
               />
               ${n.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
             </div>`:""}
      ${m}
      ${i?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${M>0?`<strong>${M}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${M>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${M===0?"disabled":""}>
                   ${M>0?`Deposit (${M})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${$===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${$})
                 </button>
               </div>
             </div>`}
    `,Z(),Ae(e,"inventory"),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{q?(n.bagSearchOpen=!1,n.bagSearchQuery=""):n.bagSearchOpen=!0,x("inventory"),ke(e,s),n.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const N=e.querySelector("#bag-search-input");if(N?.addEventListener("input",()=>{const b=N.selectionStart??N.value.length;n.bagSearchQuery=N.value,x("inventory"),ke(e,s);const ee=e.querySelector("#bag-search-input");ee&&(ee.focus(),ee.setSelectionRange(b,b))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{n.bagSearchQuery="",x("inventory"),ke(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(b=>{b.addEventListener("click",()=>{const ee=b.dataset.bankBagTile,K=t.inventory.find(X=>X.id===ee);if(!K)return;if(i||K.locked){n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey===`bank-bag:${ee}`?x("inventory"):l(K,b);return}qe.has(ee)?qe.delete(ee):qe.add(ee);const Q=e.closest(".rpg-window-scroll"),te=Q?.scrollTop??0;if(ke(e,s),Q&&(Q.scrollTop=te),qe.size===1){const[X]=Array.from(qe),Y=t.inventory.find(se=>se.id===X),oe=e.querySelector(`[data-bank-bag-tile="${X}"]`);Y&&oe&&l(Y,oe)}else x("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{qe.clear(),x("inventory"),ke(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const b=Array.from(qe);b.length!==0&&(qe.clear(),x("inventory"),b.length===1?s.send({type:"bank_deposit",itemId:b[0]}):s.send({type:"bank_deposit_batch",itemIds:b}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{qe.clear(),x("inventory"),s.send({type:"bank_deposit_all"})}),n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey?.startsWith("bank-bag:")){const b=n.activeEquipTooltipKey.slice(9),ee=t.inventory.find(Q=>Q.id===b),K=ee?e.querySelector(`[data-bank-bag-tile="${b}"]`):null;ee&&K&&(i||ee.locked||qe.size===1)?l(ee,K):x("inventory")}return}if(o){const i=(h,q)=>{const N=fe[h.rarity],b=h.kind==="equipment"?Ue(h):{},ee=h.kind==="equipment"?xe(b):a(h.description),K=h.quantity>1?` ×${h.quantity}`:"",Q=h.upgradeLevel>0?` +${h.upgradeLevel}`:"",te=h.kind==="tool"?"Tool • Weapon":N.label,X=ce[h.templateId],Y=h.kind==="consumable"&&!!(X?.healHp||X?.healMp||X?.foodBuff),oe=Y&&g===h.templateId,se=Y&&v===h.templateId,de=h.reqStats??X?.reqStats,ve=$t(t,h),Se=ve.ok&&h.kind==="equipment"&&de?`<div class="item-req-line met">Req: ${Rt.filter(F=>(de[F]??0)>0).map(F=>`${de[F]} ${Ht[F].label}`).join(" • ")} ✓</div>`:"",me=ve.ok?Se:ve.reasons.map(F=>`<div class="item-req-line unmet">! ${a(F)}</div>`).join(""),ie=h.setId??X?.setId,_e=ie?`<span class="set-tag-pill" style="color:${Ze[ie].color}">${a(Ze[ie].name)} Set</span>`:"",ye=Ot(h),ae=h.kind==="equipment"&&h.slot?ct(t,b,h.slot,!0):"",we=ve.isEquippable,T=`
        <div class="equip-tooltip-head">
          ${Be(h.templateId,h.rarity,{upgradeLevel:h.upgradeLevel,quantity:h.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${N.color}">${h.locked?`${O("lock","px-icon-xs")} `:""}${a(h.name)}${Q}${K}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${ze(h,t)}
              <span class="item-rarity-pill" style="color:${N.color}">${te}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${ee}</div>
        ${ae}
        ${dt(h,!1)}
        ${me}
        ${ye||_e?`<div class="item-meta-pills">${ye}${_e}</div>`:""}
        <div class="equip-tooltip-actions">
          ${(()=>{const F=E(h);return F?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pack-bag-item="${F}:${h.id}">To ${a(Ke[F].shortName)}</button>`:""})()}
          ${Bs(h.templateId)?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-stow-tool="${h.id}">To Tool Belt</button>`:""}
          ${we?`<button type="button" class="btn-primary btn-xs${ve.ok?"":" is-equip-blocked"}" data-equip="${h.id}">Equip</button>`:""}
          ${h.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${h.id}">Use</button>`:""}
          ${Y?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${oe?" is-bound":""}" data-bind-quick="0:${h.templateId}">${oe?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${Y?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${se?" is-bound":""}" data-bind-quick="1:${h.templateId}">${se?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${h.locked?" is-locked":""}" data-toggle-lock="${h.id}" title="${h.locked?"Unlock item":"Lock item to prevent selling or trading"}">${h.locked?`${O("lock","px-icon-xs")} Locked`:`${O("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${h.id}" ${h.locked?'disabled title="Unlock item first"':""}>Sell (${h.sellValue+h.upgradeLevel*15}g)</button>
        </div>
      `;n.inspectedQuestPouchId=null,n.inspectedPouchItemKey=null,n.inspectedBagItemId=h.id,Pe({owner:"inventory",key:`bag:${h.id}`,anchorEl:q,html:T,borderColor:N.color,preferredSide:"left",ariaLabel:h.name,bindEvents:F=>{F.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")}),F.querySelector("[data-pack-bag-item]")?.addEventListener("click",()=>{const[D,V]=F.querySelector("[data-pack-bag-item]").dataset.packBagItem.split(":");x("inventory"),s.send({type:"pouch_pack_from_bag",pouch:D,itemId:V})}),F.querySelector("[data-stow-tool]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"tool_belt_stow",itemId:h.id})}),F.querySelector("[data-equip]")?.addEventListener("click",()=>{const D=$t(t,h);if(!D.ok){Ns(h,D.reasons);return}x("inventory"),s.send({type:"equip_item",itemId:h.id})}),F.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:h.id})}),F.querySelectorAll("[data-bind-quick]").forEach(D=>{D.addEventListener("click",()=>{const[V,pe]=D.dataset.bindQuick.split(":"),z=Number(V),H=[...Wt(t)];(z===0||z===1)&&(H[z]=pe,s.send({type:"set_quick_consumables",slots:H}))})}),F.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:h.id})}),F.querySelector("[data-sell]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"sell_item",itemId:h.id})})}})},p=!!(k||n.bagRarityFilter!=="all"),l=n.bagSearchOpen||p,c='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',m=l?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${a(n.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${n.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(h=>{const q=h==="all"?"All":`${fe[h].label}+`;return`<button type="button" class="bag-rarity-pill${n.bagRarityFilter===h?" active":""}" data-bag-rarity-filter="${h}">${q}</button>`}).join("")}
        </div>
      </div>
    `:"",M=t.inventory.filter(h=>_(h,!0)),$=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':M.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${M.map(h=>{const q=fe[h.rarity],N=ce[h.templateId],b=pt(h),ee=h.kind==="consumable"&&!!(N?.healHp||N?.healMp||N?.foodBuff),K=ee&&g===h.templateId?"Q":ee&&v===h.templateId?"E":"",Q=$t(t,h),te=Q.isEquippable&&!Q.ok,X=n.inspectedBagItemId===h.id&&n.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${X?" is-selected":""}${h.locked?" is-item-locked":""}"
                    data-inspect-bag="${h.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${q.color}"
                    style="border-color:${X?"#ffe07d":q.color};"
                    title="${a(h.name)} • ${a(b.label)}${h.locked?" (Locked)":""}"
                    aria-label="${a(h.name)} (${a(b.label)})"
                  >
                    <img src="${he(h.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${K?`<span class="compact-tile-key">${K}</span>`:te?'<span class="compact-tile-warn">!</span>':""}
                    ${h.locked?`<span class="compact-tile-lock" aria-hidden="true">${O("lock","px-icon-xs")}</span>`:""}
                    ${h.upgradeLevel>0?`<span class="compact-tile-upg">+${h.upgradeLevel}</span>`:""}
                    ${h.quantity>1?`<span class="compact-tile-qty">×${h.quantity}</span>`:et(h,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${U}
      <div class="bag-toolbar-row">
        ${it(t,!0,G)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${l?" is-active":""}"
            title="${l?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${l?"true":"false"}"
          >
            ${c}${p?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${m}
      ${rt(t)}
      ${$}
    `,Ae(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(h=>{h.addEventListener("click",()=>{const q=h.dataset.inspectBag;if(n.activeEquipTooltipOwner==="inventory"&&n.activeEquipTooltipKey===`bag:${q}`){x("inventory");return}const N=t.inventory.find(b=>b.id===q);N&&i(N,h)})}),n.activeEquipTooltipOwner==="inventory"&&n.inspectedBagItemId){const h=t.inventory.find(N=>N.id===n.inspectedBagItemId),q=h?e.querySelector(`[data-inspect-bag="${h.id}"]`):null;h&&q?i(h,q):x("inventory")}}else{const i=!!(k||n.bagRarityFilter!=="all"),p=n.bagSearchOpen||i,l='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',c=p?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${a(n.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${n.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map($=>{const h=$==="all"?"All":`${fe[$].label}+`;return`<button type="button" class="bag-rarity-pill${n.bagRarityFilter===$?" active":""}" data-bag-rarity-filter="${$}">${h}</button>`}).join("")}
        </div>
      </div>
    `:"",m=t.inventory.filter($=>_($,!0)),M=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':m.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':m.map($=>{const h=fe[$.rarity],q=$.kind==="equipment"?Ue($):{},N=$.kind==="equipment"?xe(q):a($.description),b=$.quantity>1?` ×${$.quantity}`:"",ee=$.upgradeLevel>0?` +${$.upgradeLevel}`:"",K=$.kind==="tool"?"Tool • Belt":h.label,Q=ce[$.templateId],te=$.kind==="consumable"&&!!(Q?.healHp||Q?.healMp||Q?.foodBuff),X=te&&g===$.templateId,Y=te&&v===$.templateId,oe=$.reqStats??Q?.reqStats,se=$t(t,$),de=se.ok&&$.kind==="equipment"&&oe?`<div class="item-req-line met">Req: ${Rt.filter(ae=>(oe[ae]??0)>0).map(ae=>`${oe[ae]} ${Ht[ae].label}`).join(" • ")} ✓</div>`:"",ve=se.ok?de:se.reasons.map(ae=>`<div class="item-req-line unmet">! ${a(ae)}</div>`).join(""),Se=$.setId??Q?.setId,me=Se?`<span class="set-tag-pill" style="color:${Ze[Se].color}">${a(Ze[Se].name)} Set</span>`:"",ie=Ot($),_e=$.kind==="equipment"&&$.slot?ct(t,q,$.slot,!1):"",ye=se.isEquippable;return`
                  <div class="item-card item-card-with-sprite${$.locked?" item-card-locked":""}" style="border-color: ${h.color}44">
                    ${Be($.templateId,$.rarity,{upgradeLevel:$.upgradeLevel,quantity:$.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${h.color}">${$.locked?`${O("lock","px-icon-xs")} `:""}${a($.name)}${ee}${b}</span>
                        <span class="item-card-pills">
                          ${ze($,t)}
                          <span class="item-rarity-pill" style="color: ${h.color}">${K}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${N}</div>
                      ${_e}
                      ${dt($)}
                      ${ve}
                      ${ie||me?`<div class="item-meta-pills">${ie}${me}</div>`:""}
                      <div class="item-actions">
                        ${(()=>{const ae=E($);return ae?`<button type="button" class="btn-primary bank-btn-emerald" data-pack-bag-item="${ae}:${$.id}">To ${a(Ke[ae].shortName)}</button>`:""})()}
                        ${Bs($.templateId)?`<button type="button" class="btn-primary bank-btn-emerald" data-stow-tool="${$.id}">To Tool Belt</button>`:""}
                        ${ye?`<button type="button" class="btn-secondary${se.ok?"":" is-equip-blocked"}" data-equip="${$.id}">Equip</button>`:""}
                        ${$.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${$.id}">Use</button>`:""}
                        ${te?`<button type="button" class="btn-secondary btn-bind-slot${X?" is-bound":""}" data-bind-quick="0:${$.templateId}">${X?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${te?`<button type="button" class="btn-secondary btn-bind-slot${Y?" is-bound":""}" data-bind-quick="1:${$.templateId}">${Y?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${$.locked?" is-locked":""}" data-toggle-lock="${$.id}" title="${$.locked?"Unlock item":"Lock item to protect from selling & trading"}">${$.locked?`${O("lock","px-icon-xs")} Locked`:`${O("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${$.id}" ${$.locked?'disabled title="Unlock item first"':""}>Sell (${$.sellValue+$.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${U}
      <div class="bag-toolbar-row">
        ${it(t,!1,G)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${p?" is-active":""}"
            title="${p?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${p?"true":"false"}"
          >
            ${l}${i?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${c}
      ${rt(t)}
      <div style="display:flex; flex-direction:column; gap:7px;">${M}</div>
    `,Ae(e,"inventory")}Z(),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{n.bagSearchOpen||!!(n.bagSearchQuery.trim()||n.bagRarityFilter!=="all")?(n.bagSearchOpen=!1,n.bagSearchQuery="",n.bagRarityFilter="all"):n.bagSearchOpen=!0,x("inventory"),ke(e,s),n.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const u=e.querySelector("#bag-search-input");u?.addEventListener("input",()=>{const i=u.selectionStart??u.value.length;n.bagSearchQuery=u.value,x("inventory"),ke(e,s);const p=e.querySelector("#bag-search-input");p&&(p.focus(),p.setSelectionRange(i,i))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{n.bagSearchQuery="",x("inventory"),ke(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.bagRarityFilter;p&&(n.bagRarityFilter=p,x("inventory"),ke(e,s))})}),vt(e,s,()=>ke(e,s)),e.querySelectorAll("[data-pack-bag-item]").forEach(i=>{i.addEventListener("click",()=>{const[p,l]=i.dataset.packBagItem.split(":");s.send({type:"pouch_pack_from_bag",pouch:p,itemId:l})})}),e.querySelectorAll("[data-stow-tool]").forEach(i=>{i.addEventListener("click",()=>s.send({type:"tool_belt_stow",itemId:i.dataset.stowTool}))}),e.querySelectorAll("[data-toggle-lock]").forEach(i=>{i.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:i.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.equip,l=t.inventory.find(c=>c.id===p);if(l){const c=$t(t,l);if(!c.ok){Ns(l,c.reasons);return}}s.send({type:"equip_item",itemId:p})})}),e.querySelectorAll("[data-use]").forEach(i=>{i.addEventListener("click",()=>s.send({type:"use_item",itemId:i.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(i=>{i.addEventListener("click",()=>{const[p,l]=i.dataset.bindQuick.split(":"),c=Number(p),m=[...Wt(t)];(c===0||c===1)&&(m[c]=l,s.send({type:"set_quick_consumables",slots:m}))})}),e.querySelectorAll("[data-sell]").forEach(i=>{i.addEventListener("click",()=>s.send({type:"sell_item",itemId:i.dataset.sell}))})}function ra(e,s){const{player:t,compactPhone:o}=s,r=[];for(const R of Object.values(t.equipment))R&&r.push({item:R,equipped:!0});for(const R of t.inventory)R.kind==="equipment"&&r.push({item:R,equipped:!1});const g=t.inventory.find(R=>R.templateId==="starlight_stone")?.quantity??0,v=t.inventory.find(R=>R.templateId==="safe_charm")?.quantity??0,d=r.find(R=>R.item.id===s.selectedForgeItemId)?.item??r[0]?.item??null,k=d?Ba(d.upgradeLevel):null,B=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${a(s.lastUpgradeResult.message)}</div>`:"",w=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${a(s.lastScrollResult.message)}</div>`:"";let I='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',A="";if(d){const R=fe[d.rarity],C=Ue(d),j=k?Ue({...d,upgradeLevel:d.upgradeLevel+1}):C,W=ce[d.templateId],L=typeof d.scrollSlotsRemaining=="number"?d.scrollSlotsRemaining:W?Ys(W):5,S=d.scrollSuccesses??0,E=k!==null&&t.gold>=k.goldCost&&g>=k.stoneCost;I=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${Be(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,compact:o,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${R.color}; font-size:${o?"0.84rem":"0.95rem"};">
                ${a(d.name)} +${d.upgradeLevel} ${k?`→ +${k.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${ze(d,t)}
                <span class="item-rarity-pill" style="color:${R.color}">${R.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${xe(C)}</div>
            ${k?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${k.targetLevel}):</strong> ${xe(j)}</div>`:""}
            ${d.slot&&t.equipment[d.slot]?.id!==d.id?ct(t,C,d.slot,o):""}
            ${dt(d,o)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${L}${S>0?` • Passed ×${S}`:""}</span>
              ${d.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${d.imbuedRune.color}; color:${d.imbuedRune.color};">◆ ${a(d.imbuedRune.name)} (${xe(d.imbuedRune.stats)})</span>`:""}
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
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${v<1?"disabled":""} />
                  Use Warding Charm (${v} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${E?"":"disabled"}>
            Temper to +${k.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${Ia}) Achieved!</div>`}
        ${(()=>{const _=d.slot?t.equipment[d.slot]?.id===d.id:!1,u=d.rarity==="rare"||d.rarity==="epic"||d.rarity==="mythic",i=u&&t.gold>=Vt&&g>=1,p=_?null:xa(d),l=!!(p&&!d.locked),c=at===d.id,m=t.skills?.runecrafting?.level??1,M=Object.values(Aa).map(h=>{const q=t.inventory.find(b=>b.templateId===h.templateId)?.quantity??0,N=q>0&&m>=h.reqRunecraftingLevel&&t.gold>=Ut;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${h.templateId}" ${N?"":"disabled"} title="${a(h.summary)} • Requires Runecrafting Lv.${h.reqRunecraftingLevel} & ${Ut}g">
                ◆ ${a(h.name)} (×${q})
              </button>`}).join(""),$=p?`+${p.stones} Stone${p.stones===1?"":"s"}, +${p.essence} Essence, +${p.gold}g`:_?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${i?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${Vt}g (+35 Smithing XP)">
                  ${O("hammer","px-icon-xs")} Reforge (${Vt}g + 1 Stone)
                </button>
                <button type="button" class="${c?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${l?"":"disabled"} title="${a($)}${d.locked?" (Unlock item first)":""}">
                  ${O("sparkle","px-icon-xs")} ${d.locked?"Locked (Salvage)":c&&p?`Confirm Salvage (${p.stones}S / ${p.essence}E / ${p.gold}g)`:p?`Salvage (+${p.stones} Stone, +${p.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${M}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${u?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${a($)}. Rune Imbues cost ${Ut}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const f=(_,u)=>{const i=ce[_],p=i?.scrollSpec;if(!i||!p)return;const l=t.inventory.find(h=>h.templateId===_)?.quantity??0,c=!p.targetSlots||(d.slot?p.targetSlots.includes(d.slot):!1),m=c&&L>0&&l>0,M=fe[i.defaultRarity??"common"];n.inspectedForgeScrollId=_;const $=`
        <div class="equip-tooltip-head">
          ${Be(i.id,i.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${M.color}">${a(i.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(p.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${l}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${xe(p.stats)}${p.destroyOnFailChance?` • ${O("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${c?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${p.targetSlots?.join("/")}</div>`}
        ${L<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${i.id}" ${m?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Pe({owner:"forge",key:`forge-scroll:${_}`,anchorEl:u,html:$,borderColor:M.color,preferredSide:"right",ariaLabel:i.name,bindEvents:h=>{h.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("forge")}),h.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const q=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:_,useSafeCharm:!!(q?.checked??s.useSafeCharm)})})}})};if(o){const _=Ss.map(u=>{const i=ce[u],p=i?.scrollSpec;if(!i||!p)return"";const l=t.inventory.find($=>$.templateId===u)?.quantity??0,c=!p.targetSlots||(d.slot?p.targetSlots.includes(d.slot):!1),m=fe[i.defaultRarity??"common"],M=n.activeEquipTooltipOwner==="forge"&&n.inspectedForgeScrollId===u;return`
          <button
            type="button"
            class="compact-icon-tile${M?" is-selected":""}${!c||l===0?" is-dimmed":""}"
            data-inspect-scroll="${u}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${m.color}"
            style="border-color:${M?"#ffe07d":m.color};"
            title="${a(i.name)}"
          >
            <img src="${he(i.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(p.successRate*100)}%</span>
            <span class="compact-tile-qty">×${l}</span>
          </button>`}).join("");A=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${L} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${v>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${v})
                </label>`:""}
          <div class="compact-icon-grid">${_}</div>
        </div>`}else{const _=Ss.map(u=>{const i=ce[u],p=i?.scrollSpec;if(!i||!p)return"";const l=t.inventory.find($=>$.templateId===u)?.quantity??0,c=!p.targetSlots||(d.slot?p.targetSlots.includes(d.slot):!1),m=c&&L>0&&l>0,M=fe[i.defaultRarity??"common"];return`
          <div class="scroll-apply-card${c?"":" scroll-incompatible"}" style="border-color:${M.color}44;">
            ${Be(i.id,i.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${M.color}; font-size:0.77rem;">${a(i.name)}</strong>
                <span class="item-rarity-pill">${Math.round(p.successRate*100)}% • ×${l}</span>
              </div>
              <div class="item-stats-line">${xe(p.stats)}${p.destroyOnFailChance?` • ${O("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${c?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${p.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${u}" ${m?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");A=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${L} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${v>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${v} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${_}</div>
        </div>`}e.__openForgeScrollTooltip=f}const J=`
    <div>
      <h3 class="section-heading">${o?`Pick Gear (${r.length})`:`Select Equipment (${r.length})`}</h3>
      <div class="compact-icon-grid">
        ${r.map(({item:R,equipped:C})=>{const j=fe[R.rarity],W=d?.id===R.id;return`
              <button
                type="button"
                class="compact-icon-tile${W?" is-selected":""}"
                data-pick-forge="${R.id}"
                style="border-color:${W?"#ffe07d":j.color};"
                title="${a(R.name)}${R.upgradeLevel>0?` +${R.upgradeLevel}`:""}${C?" (Equipped)":" (Bag)"}"
              >
                <img src="${he(R.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${C?'<span class="compact-tile-key">EQ</span>':""}
                ${R.upgradeLevel>0?`<span class="compact-tile-upg">+${R.upgradeLevel}</span>`:""}
                ${et(R,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${g}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${v}</strong></span>
    </div>
    ${B}
    ${w}
    ${J}
    ${I}
    ${A}
  `,Ae(e,"forge");const U=e.querySelector("#forge-charm-toggle"),G=e.querySelector("#scroll-charm-toggle");U?.addEventListener("change",()=>s.onToggleSafeCharm(U.checked)),G?.addEventListener("change",()=>s.onToggleSafeCharm(G.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{d&&s.send({type:"upgrade_item",itemId:d.id,useSafeCharm:!!(U?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{d&&(at=null,s.send({type:"forge_reforge_item",itemId:d.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(d){if(at!==d.id){at=d.id,ra(e,s);return}at=null,s.send({type:"forge_salvage_item",itemId:d.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(R=>{R.addEventListener("click",()=>{if(!d)return;at=null;const C=R.dataset.forgeImbue;C&&s.send({type:"forge_imbue_rune",itemId:d.id,runeTemplateId:C})})});const Z=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(R=>{R.addEventListener("click",()=>{const C=R.dataset.inspectScroll;n.activeEquipTooltipOwner==="forge"&&n.activeEquipTooltipKey===`forge-scroll:${C}`?x("forge"):Z?.(C,R)})}),e.querySelectorAll("[data-apply-scroll]").forEach(R=>{R.addEventListener("click",()=>{if(!d)return;const C=R.dataset.applyScroll;C&&s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:C,useSafeCharm:!!(G?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(R=>{R.addEventListener("click",()=>{at=null,x("forge"),s.onSelectForgeItem(R.dataset.pickForge)})}),o&&n.activeEquipTooltipOwner==="forge"&&n.inspectedForgeScrollId&&Z){const R=e.querySelector(`[data-inspect-scroll="${n.inspectedForgeScrollId}"]`);R?Z(n.inspectedForgeScrollId,R):x("forge")}}const Nt={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},St='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Dt(e,s){const{player:t,compactPhone:o,abilitiesTab:r}=s,g=mt[t.classId],v=Nt[t.classId],d=Ct(t),k=t.subClass?Oe[t.subClass]:null,B=Math.max(0,Math.floor(t.unspentSp??0)),w=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${r==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Action Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${r==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Skill Tree${B>0?` <span class="tab-badge">${B}</span>`:""}
      </button>
    </div>
  `;if(r==="tree"){Po(e,s,w);return}n.activeEquipTooltipOwner==="spells"&&n.activeEquipTooltipKey?.startsWith("tree-node:")&&x("spells");const I=wa(),A=Zs(t.classId),J=qa(t.classId,t.subClass),U=[...I,...A,...J],G=La(t),Z=Ca(t),R=Ma(t),C=Ea(t),j=Z?Z.id:G.id,W=C?Fe(C.id)??nt(R.id):nt(R.id),L=C?C.name:R.name,S=cs(t.classId,t.subClass),E=mo(t),f=Math.max(0,Math.min(E.length-1,t.activeActionBar??0)),_=Math.max(0,Math.min(E.length-1,s.selectedActionBarIdx)),u=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),i=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:Ta(t.classId,t.level,t.subClass,d),p=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,l=p!==null,c=!l&&!!n.selectingMainAttackSlot,m=l?i[p]:E[_]?.[u]??"",M=T=>{const F=T.jobTier??(T.classId==="beginner"?0:T.requiredSubClass?2:1);return F===1&&d<1?`1st Job (${g.name}) • Lv.${T.unlockLevel}`:F===2&&!t.subClass?`2nd Job • Lv.${Le}`:T.requiredSubClass&&T.requiredSubClass!==t.subClass?`${Oe[T.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${T.unlockLevel}`},$=T=>T.jobTier===1&&d<1?`1st Job (${g.name}) • Lv.${T.unlockLevel}`:T.jobTier===2&&!t.subClass?`2nd Job • Lv.${Le}`:T.requiredSubClass&&T.requiredSubClass!==t.subClass?`${Oe[T.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${T.unlockLevel}`,h=T=>T===0?"Starter":T===1?"1st Job":"2nd Job",q=T=>ht(T)?'<span class="spell-role-tag tag-move">Dodge / Move</span>':T.isSpammable?'<span class="spell-role-tag tag-spam">Main OK</span>':T.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':T.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':T.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",N=T=>T.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${Oe[T.requiredSubClass].color}88; color:${Oe[T.requiredSubClass].color}">${a(Oe[T.requiredSubClass].name)}</span>`:"",b=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:S.filter(T=>T.jobTier===0),spells:I},{key:"job1",title:`1st Job — ${g.name}`,subtitle:`Lv.${Ee}–29`,accent:g.accentColor,statusHtml:d>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=Ee?`<span class="ab-job-pill is-ready-instructor" title="Visit ${a(v.name)} inside Valenhold's ${a(v.hall)} to advance!">Visit ${a(v.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${Ee} Required</span>`,basicAttacks:S.filter(T=>T.jobTier===1),spells:A},{key:"job2",title:`2nd Job — ${k?k.name:"Specialization"}`,subtitle:`Lv.${Le}+`,accent:k?k.color:"#facc15",statusHtml:k?'<span class="ab-job-pill is-unlocked">Mastered</span>':d>=1&&t.level>=Le?`<span class="ab-job-pill is-ready-instructor" title="Visit ${a(v.name)} inside Valenhold's ${a(v.hall)} to choose your 2nd Job!">Visit ${a(v.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${Le} Required</span>`,basicAttacks:S.filter(T=>T.jobTier===2),spells:J}],ee=E.map((T,F)=>{const D=!l&&F===_,V=F===f,pe=(s.actionBarNames?.[F]??"").trim(),z=pe?`${F+1}·${pe}`:`Bar ${F+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${D?" is-selected":""}"
          data-select-bar-tab="${F}"
          title="${V?"Currently active in combat":`Edit Bar ${F+1}`}"
        >
          ${V?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${a(z)}</span>
        </button>`}).join(""),K=E[_]??["","",""],Q=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${c?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to change your main spammable attack"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${W.bg2}, ${W.bg} 82%); border-color:${W.rim}; color:${W.fg};">${W.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${a(W.short)}</strong>
      </span>
    </button>
  `,te=["←","↖","↑"],X=[0,1,2].map(T=>{const F=K[T]??"",D=Fe(F),V=!c&&!l&&T===u,pe=D?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${D.bg2}, ${D.bg} 82%); border-color:${D.rim}; color:${D.fg};">${D.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${y.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${V?" selected":""}"
          data-select-slot="${_}:${T}"
        >
          ${pe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Slot ${T+1} ${te[T]}</span>
            <strong class="ab-dock-slot-name">${D?a(D.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),Y=["↓","↑"],oe=[0,1].map(T=>{const F=i[T]??"",D=Fe(F),V=p===T,pe=D?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${D.bg2}, ${D.bg} 82%); border-color:${D.rim}; color:${D.fg};">${D.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${y.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${V?" selected":""}"
          data-select-move-slot="${T}"
          title="Always ready next to Main Attack across all bars"
        >
          ${pe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Move ${T+1} ${Y[T]}</span>
            <strong class="ab-dock-slot-name">${D?a(D.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),se=(s.actionBarNames?.[_]??"").trim(),de=n.confirmDeleteBarIdx===_,ve=`
    <div class="ab-bars-dock">
      <div class="ab-dock-bar-tabs">
        ${ee}
        ${E.length<$s?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Create another action bar">+ Add Bar</button>':""}
        <span class="ab-dock-tab-actions">
          ${!l&&_!==f?`<button type="button" class="ab-dock-action-activate" data-activate-bar="${_}">Set Active</button>`:""}
          ${!l&&E.length>1?`<button type="button" class="ab-dock-action-del${de?" is-confirm":""}" data-remove-bar="${_}" title="Delete Bar ${_+1}">${de?"Confirm Del?":"Del Bar"}</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row" aria-label="Main Attack and Combat Bar Slots">
        ${Q}
        ${X}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Dodge and Movement Slots">
        <span class="ab-dock-move-label" title="Always stays active next to Main Attack when you switch bars">DODGE</span>
        ${oe}
      </div>
    </div>
  `,Se=l?"is-move":c?"is-main":"is-slot",me=l?`Move ${p+1}`:c?"MAIN":`Bar ${_+1} · Slot ${u+1}`,ie=l?"Tap a Dodge skill":c?"Tap a Main Attack":"Tap ability below",_e=l&&m?`<button type="button" class="ab-sticky-clear-btn" data-clear-move-slot="${p}">Clear Move ${p+1}</button>`:!c&&!l&&m?`<button type="button" class="ab-sticky-clear-btn" data-bind-entry="">Clear Slot ${u+1}</button>`:"",ye=`
    <div class="ab-target-sticky">
      <span class="ab-target-pill ${Se}">${a(me)}</span>
      <span class="ab-target-text">${a(ie)}</span>
      <span class="ab-target-actions">
        ${_e}
        <button type="button" class="ab-sticky-top-btn" id="btn-scroll-bars-top" title="Scroll back up to Action Bars">↑ Bars</button>
      </span>
    </div>
  `,ae=vo();if(o){const T=(V,pe)=>{const z=V.startsWith("basic:")?Gs[V.slice(6)]??null:null,H=z?null:U.find(ue=>ue.id===V)??null,le=!z&&!H?ae.find(ue=>ue.id===V)??null:null;if(!z&&!H&&!le)return;n.inspectedSpellEntryId=V;let be="",ge="#e5b864",$e="Ability Details";if(z){const ue=Ft(t,z),re=nt(z.id),ne=j===z.id,Te=z.range<=2.2?"Melee":`Ranged (${z.range})`;ge=ne?"#4ade80":re.rim,$e=z.name,be=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${re.bg2}, ${re.bg} 82%); border-color:${re.rim}; color:${re.fg};">${re.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${ue?re.rim:"var(--ink-muted)"}">${a(z.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">${Te} • ${Math.round(z.powerMultiplier*100)}% dmg</span>
                ${N(z)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${a(z.description)}</div>
          <div class="equip-tooltip-actions">
            ${ne?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':ue?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${z.id}">Set as Main Attack</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${a($(z))}</span>`}
          </div>`}else if(H){const ue=Qt(t,H),re=Fe(H.id),ne=co(t,H),Te=ne.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${a(ne.shortBadge)}</span>`:`<span class="spell-role-tag ${ne.ok?"tag-weapon":"tag-weapon-missing"}">${ne.ok?a(ne.shortBadge):`Needs ${a(ne.shortBadge)}`}</span>`,Re=!c&&!l&&m===H.id,Ie=ks(H),jt=ht(H),Mt=j===H.id,tt=p!==null?p:i[0]&&!i[1]?1:0,Et=i[tt]===H.id;ge=Mt?"#4ade80":Et?"#5eead4":re.rim,$e=H.name;const da=H.cooldownMs<1e3?`${(H.cooldownMs/1e3).toFixed(2)}s`:`${(H.cooldownMs/1e3).toFixed(1)}s`,pa=H.mpCost>0?`${H.mpCost} MP`:"No MP";be=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${re.bg2}, ${re.bg} 82%); border-color:${re.rim}; color:${re.fg};">${re.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${ue?re.rim:"var(--ink-muted)"}">${a(H.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${pa} • ${da} CD</span>
                ${Te}${N(H)}${q(H)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${a(H.description)}${!ne.ok&&ne.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${a(ne.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${ue?`${jt?`<button type="button" class="${l?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${tt}:${H.id}">
                           ${Et?`In Move ${tt+1} ✓`:`Put in Move ${tt+1}`}
                         </button>`:l?'<span class="item-rarity-pill" style="color:#99f6e4;">Dodge / Move skills only for Move 1 &amp; 2</span>':""}${Ie?Mt?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="${c?"btn-primary":"btn-secondary"} btn-xs" data-tt-set-basic="${H.id}">${c?"Set as Main Attack":"Set as Main"}</button>`:""}${l?"":`<button type="button" class="${Ie&&c?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${H.id}">
                           ${Re?`In Slot ${u+1} ✓`:`Put in Slot ${u+1}`}
                         </button>`}`:`<span class="item-rarity-pill" style="color:#fca5a5;">${a(M(H))}</span>`}
          </div>`}else if(le){const ue=le.itemId?ss(t,le.itemId):0,re=le.itemId?ce[le.itemId]:void 0,ne=!l&&m===le.id;ge=le.rim,$e=le.name,be=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${le.bg2}, ${le.bg} 82%); border-color:${le.rim}; color:${le.fg};">${le.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${le.rim}">${a(le.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${ue}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${a(re?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${le.id}">
              ${ne?`In Slot ${u+1} ✓`:`Put in Slot ${u+1}`}
            </button>
          </div>`}Pe({owner:"spells",key:`spell:${V}`,anchorEl:pe,html:be,borderColor:ge,preferredSide:"right",ariaLabel:$e,bindEvents:ue=>{ue.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),ue.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const re=ue.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;re&&(n.confirmDeleteBarIdx=null,s.send({type:"set_basic_attack",attackId:re}),x("spells"))}),ue.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const re=ue.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[ne,Te]=re.split(":"),Re=Number(ne)===1?1:0;if(Te){n.confirmDeleteBarIdx=null;const Ie=[i[0],i[1]];Ie[Re]=Te,s.send({type:"set_movement_slots",movementSlots:Ie}),x("spells")}}),ue.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const re=E.map(ne=>[...ne]);if(re[_][u]=V,s.send({type:"set_action_bars",actionBars:re,activeActionBar:f}),x("spells"),V){const ne=re[_].findIndex((Te,Re)=>!Te&&Re!==u);ne!==-1&&s.onSelectActionSlot(_,ne)}})}})},F=b.map(V=>{const pe=V.basicAttacks.map(H=>{const le=Ft(t,H),be=nt(H.id),ge=j===H.id,$e=`basic:${H.id}`,ue=n.activeEquipTooltipOwner==="spells"&&n.inspectedSpellEntryId===$e,re=H.range<=2.2?"Melee":"Ranged";return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${ue?" is-selected":""}${ge?" is-bound":""}${!le||l?" is-dimmed":""}"
                data-inspect-spell="${$e}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${a(H.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">${ge?"MAIN ✓":"MAIN"}</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${be.bg2}, ${be.bg} 82%); border-color:${be.rim}; color:${be.fg};">${be.iconSvg}</span>
                <span class="compact-orb-label">${a(be.short)}</span>
                <span class="compact-orb-sub">${ge?"Active":le?re:`Lv.${H.unlockLevel}`}</span>
              </button>`}).join(""),z=V.spells.map(H=>{const le=Qt(t,H),be=Fe(H.id),ge=j===H.id,$e=i.indexOf(H.id),ue=K.indexOf(H.id),re=ge||$e!==-1||ue!==-1,ne=n.activeEquipTooltipOwner==="spells"&&n.inspectedSpellEntryId===H.id,Te=!le||l&&!ht(H),Re=ge?'<span class="compact-orb-main-tag">MAIN</span>':$e!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">MOVE ${$e+1}</span>`:ue!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${ue+1}</span>`:ht(H)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">DODGE</span>':H.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">MAIN OK</span>':"",Ie=le?ge?"Main":$e!==-1?`Move ${$e+1}`:H.mpCost>0?`${H.mpCost} MP`:"Free":`Lv.${H.unlockLevel}`;return`
              <button
                type="button"
                class="compact-orb-tile${ne?" is-selected":""}${re?" is-bound":""}${Te?" is-dimmed":""}"
                data-inspect-spell="${H.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${a(H.name)}"
              >
                ${Re}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${be.bg2}, ${be.bg} 82%); border-color:${be.rim}; color:${be.fg};">${be.iconSvg}</span>
                <span class="compact-orb-label">${a(be.short)}</span>
                <span class="compact-orb-sub">${Ie}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${V.key}">
            <div class="ab-job-section-head" style="border-left-color:${V.accent};">
              <div>
                <strong style="color:${V.accent}">${a(V.title)}</strong>
                <span class="ab-job-section-sub">${a(V.subtitle)}</span>
              </div>
              ${V.statusHtml}
            </div>
            <div class="compact-orb-grid">${pe}${z}</div>
          </div>`}).join(""),D=ae.map(V=>{const pe=V.itemId?ss(t,V.itemId):0,z=K.indexOf(V.id);return`
          <button
            type="button"
            class="compact-orb-tile${n.activeEquipTooltipOwner==="spells"&&n.inspectedSpellEntryId===V.id?" is-selected":""}${z!==-1?" is-bound":""}${pe===0||l?" is-dimmed":""}"
            data-inspect-spell="${V.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${a(V.name)}"
          >
            ${z!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${z+1}</span>`:""}
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${V.bg2}, ${V.bg} 82%); border-color:${V.rim}; color:${V.fg};">${V.iconSvg}</span>
            <span class="compact-orb-label">${a(V.short)}</span>
            <span class="compact-orb-sub">×${pe}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${w}
      ${ve}
      ${ye}
      ${F}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${D}</div>
      </div>
    `,Ae(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(V=>{V.addEventListener("click",()=>{const pe=V.dataset.inspectSpell;n.activeEquipTooltipOwner==="spells"&&n.activeEquipTooltipKey===`spell:${pe}`?x("spells"):T(pe,V)})}),n.activeEquipTooltipOwner==="spells"&&n.inspectedSpellEntryId){const V=e.querySelector(`[data-inspect-spell="${n.inspectedSpellEntryId}"]`);V?T(n.inspectedSpellEntryId,V):x("spells")}}else{const T=b.map(D=>{const V=D.basicAttacks.map(z=>{const H=Ft(t,z),le=nt(z.id),be=j===z.id,ge=H?be?"Active Main Button ✓":`Set Main • Range ${z.range}t`:$(z);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${be?" bound-here":""}${!H||l?" locked":""}"
                data-set-basic-attack="${z.id}"
                ${H&&!be&&!l?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${le.bg2}, ${le.bg} 82%); border-color:${le.rim}; color:${le.fg};">${le.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${H?le.rim:"var(--ink-muted)"}">${a(z.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${N(z)}</strong>
                    <span class="item-rarity-pill">${a(ge)}</span>
                  </span>
                  <span class="ab-palette-desc">${a(z.description)}</span>
                </span>
              </button>
            `}).join(""),pe=D.spells.map(z=>{const H=Qt(t,z),le=Fe(z.id),be=!c&&!l&&m===z.id,ge=j===z.id,$e=ks(z),ue=ht(z),re=i.indexOf(z.id),ne=p??0,Te=l&&i[p]===z.id,Re=!be&&E.some(Et=>Et.includes(z.id)),Ie=z.cooldownMs<1e3?`${(z.cooldownMs/1e3).toFixed(2)}s`:`${(z.cooldownMs/1e3).toFixed(1)}s`,jt=H?ge?"On Main Button ✓":re!==-1?`On Move ${re+1} ✓`:be?"Bound Here":Re?"Bound":`${z.mpCost} MP • ${Ie}`:M(z),Mt=l&&ue?`data-bind-move-entry="${p}:${z.id}"`:c&&$e?`data-set-basic-attack="${z.id}"`:`data-bind-entry="${z.id}"`,tt=!H||l&&!ue;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${be||Te||c&&ge?" bound-here":""}${tt?" locked":""}"
                  ${Mt}
                  ${tt?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${le.bg2}, ${le.bg} 82%); border-color:${le.rim}; color:${le.fg};">${le.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${H?le.rim:"var(--ink-muted)"}">${a(z.name)} ${N(z)}${q(z)}</strong>
                      <span class="item-rarity-pill">${a(jt)}</span>
                    </span>
                    <span class="ab-palette-desc">${a(z.description)}</span>
                  </span>
                </button>
                ${H&&ue?`<button type="button" class="ab-set-main-mini${i[ne]===z.id?" is-active":""}" data-bind-move-entry="${ne}:${z.id}" ${i[ne]===z.id?"disabled":""}>${i[ne]===z.id?`M${ne+1} ✓`:`Set M${ne+1}`}</button>`:H&&$e?`<button type="button" class="ab-set-main-mini${ge?" is-active":""}" data-set-basic-attack="${z.id}" ${ge?"disabled":""}>${ge?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${D.key}">
            <div class="ab-job-section-head" style="border-left-color:${D.accent};">
              <div>
                <strong style="color:${D.accent}">${a(D.title)}</strong>
                <span class="ab-job-section-sub">${a(D.subtitle)}</span>
              </div>
              ${D.statusHtml}
            </div>
            <div class="ab-palette-list">${V}${pe}</div>
          </div>`}).join(""),F=ae.map(D=>{const V=D.itemId?ss(t,D.itemId):0,pe=D.itemId?ce[D.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!c&&!l&&m===D.id?" bound-here":""}${l?" locked":""}"
            data-bind-entry="${D.id}"
            ${l?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${D.bg2}, ${D.bg} 82%); border-color:${D.rim}; color:${D.fg};">${D.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${D.rim}">${a(D.name)}</strong>
                <span class="item-rarity-pill">×${V}</span>
              </span>
              <span class="ab-palette-desc">${a(pe?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${w}
      ${ve}
      ${ye}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${l?`Put in Move ${p+1} (Dodge / Move Skills Only)`:c?`Set Main Attack Button (Active: ${a(L)} • ${h(G.jobTier)})`:`Put in Bar ${_+1} · Slot ${u+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${_}"
              maxlength="12"
              placeholder="Name Bar ${_+1}..."
              value="${a(se)}"
              aria-label="Label for Action Bar ${_+1}"
            />
          </div>
        </div>
        ${T}
        <div class="ab-job-section" data-job-section="consumables" style="margin-top:8px;">
          <div class="ab-job-section-head" style="border-left-color:#f5b041;">
            <div>
              <strong style="color:#f5b041">Consumables</strong>
              <span class="ab-job-section-sub">Optional Bar Bind</span>
            </div>
          </div>
          <div class="ab-palette-grid">${F}</div>
        </div>
      </div>
    `}e.querySelectorAll("[data-abilities-tab]").forEach(T=>{T.addEventListener("click",()=>{n.confirmDeleteBarIdx=null,x("spells");const F=T.dataset.abilitiesTab;F&&s.onSetAbilitiesTab(F)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(T=>{T.addEventListener("click",()=>{const F=Number(T.dataset.selectBarTab);n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,s.onSelectActionSlot(F,u)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{n.selectingMainAttackSlot=!0,n.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null),x("spells"),Dt(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(T=>{T.addEventListener("click",()=>{n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null;const[F,D]=T.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(F,D)})}),e.querySelectorAll("[data-select-move-slot]").forEach(T=>{T.addEventListener("click",()=>{n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,x("spells");const F=Number(T.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(F)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(T=>{T.addEventListener("click",()=>{n.confirmDeleteBarIdx=null;const F=Number(T.dataset.clearMoveSlot)===1?1:0,D=[i[0],i[1]];D[F]="",s.send({type:"set_movement_slots",movementSlots:D})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(T=>{T.addEventListener("click",()=>{n.confirmDeleteBarIdx=null;const F=T.dataset.bindMoveEntry??"",[D,V]=F.split(":"),pe=Number(D)===1?1:0;if(V){const z=[i[0],i[1]];z[pe]=V,s.send({type:"set_movement_slots",movementSlots:z})}})}),e.querySelectorAll("[data-activate-bar]").forEach(T=>{T.addEventListener("click",()=>{const F=Number(T.dataset.activateBar);n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,s.onSelectActionSlot(F,0),s.send({type:"set_active_action_bar",index:F})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(E.length>=$s)return;n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null;const T=[...E.map(D=>[...D]),["","",""]],F=T.length-1;s.onSelectActionSlot(F,0),s.send({type:"set_action_bars",actionBars:T,activeActionBar:f})}),e.querySelector("#btn-scroll-bars-top")?.addEventListener("click",()=>{(e.closest(".rpg-window-scroll")??e).scrollTo({top:0,behavior:"smooth"})}),e.querySelectorAll("[data-remove-bar]").forEach(T=>{T.addEventListener("click",()=>{if(E.length<=1)return;const F=Number(T.dataset.removeBar);if(n.confirmDeleteBarIdx!==F){n.confirmDeleteBarIdx=F,Dt(e,s);return}n.confirmDeleteBarIdx=null;const D=E.map(pe=>[...pe]).filter((pe,z)=>z!==F),V=Math.min(f,D.length-1);s.onSelectActionSlot(Math.min(_,D.length-1),u),s.send({type:"set_action_bars",actionBars:D,activeActionBar:V})})}),e.querySelectorAll("[data-bind-entry]").forEach(T=>{T.addEventListener("click",()=>{n.selectingMainAttackSlot=!1,n.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const F=T.dataset.bindEntry??"",D=E.map(V=>[...V]);if(D[_][u]=F,s.send({type:"set_action_bars",actionBars:D,activeActionBar:f}),F){const V=D[_].findIndex((pe,z)=>!pe&&z!==u);V!==-1&&s.onSelectActionSlot(_,V)}})});const we=new Map;e.querySelectorAll("[data-bar-name]").forEach(T=>{const F=()=>{const D=Number(T.dataset.barName);Number.isFinite(D)&&s.onRenameActionBar(D,T.value.trim().slice(0,12))};T.addEventListener("input",()=>{const D=Number(T.dataset.barName);if(!Number.isFinite(D))return;const V=we.get(D);V&&window.clearTimeout(V),we.set(D,window.setTimeout(()=>{we.delete(D),F()},350))}),T.addEventListener("change",()=>{const D=Number(T.dataset.barName),V=we.get(D);V&&(window.clearTimeout(V),we.delete(D)),F()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(T=>{T.addEventListener("click",()=>{const F=T.dataset.setBasicAttack;F&&s.send({type:"set_basic_attack",attackId:F})})})}function Po(e,s,t){const{player:o}=s,r=mt[o.classId],g=Nt[o.classId],v=Math.max(0,Math.floor(o.unspentSp??0)),d=Ct(o),k=o.subClass?Oe[o.subClass]:null,B=o.inventory.find(q=>q.templateId==="sp_reset_scroll");Qs!==o.id&&(Qs=o.id,ut=null);const w=d<1,I=d<2||!k,A=I?w?0:1:2,J=ut??A,U=J>A?A:J;ut!==null&&ut>A&&(ut=A),n.activeEquipTooltipOwner==="spells"&&n.activeEquipTooltipKey&&!n.activeEquipTooltipKey.startsWith("tree-node:")&&x("spells");const G=Yt(o.classId,0),Z=Yt(o.classId,1),R=Yt(o.classId,2,o.subClass),C=[...G,...Z,...R],j=U===0?G:U===1?Z:R,W=io(o.classId,o.subClass),L=Xt(o,0),S=Zt(o.classId,0),E=Xt(o,1),f=Zt(o.classId,1),_=Xt(o,2),u=k?Zt(o.classId,2,k.id):14,i=w?{blocked:!1}:es(o,1),p=I?{blocked:!1}:es(o,2),l=es(o,U),c=(q,N)=>{const b=W.find(ae=>ae.id===q);if(!b)return;const ee=C.find(ae=>ae.id===b.branchId),K=ee?.accent??"#f2c15a",Q=Hs(b.id,K),te=Je(o,b.id),X=As(o,b.id),Y=te>=b.maxRank,oe=b.exclusiveGroup?W.find(ae=>ae.id!==b.id&&ae.exclusiveGroup===b.exclusiveGroup):void 0,se=!!(oe&&te===0&&Je(o,oe.id)>0),de=Is(o,b.branchId),ve=b.kind==="mutator"?"MUTATOR RUNE":b.kind==="passive"?"PASSIVE":"MASTERY",Se=Array.from({length:b.maxRank},(ae,we)=>`<span class="rank-pip${we<te?" filled":""}"></span>`).join(""),ie=b.kind==="mastery"||b.reqBranchPoints===0?Us[b.spellId??ee?.spellId??""]??null:null,_e=ie?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${ie.mpCost>0?`${ie.mpCost} MP`:"0 MP"} • ${(ie.cooldownMs/1e3).toFixed(1)}s CD${ie.range>0?` • ${ie.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${a(ie.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";n.inspectedTreeNodeId=q;const ye=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${b.kind}" style="--node-bg:${Q.bg}; --node-bg2:${Q.bg2}; --node-rim:${Q.rim}; --node-fg:${Q.fg};">
          ${Q.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${K}">${a(b.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${b.kind==="mutator"?"#f4b860":b.kind==="passive"?"#7dd3fc":"#fde68a"};">${ve}</span>
            <span class="item-rarity-pill">Rank ${te}/${b.maxRank}</span>
            ${ee?`<span class="item-rarity-pill">${a(ee.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${Se}</div>
        <span class="tree-tt-req${de>=b.reqBranchPoints?" is-met":""}">${b.reqBranchPoints>0?`1 pt/rank • Req ${b.reqBranchPoints} pt${b.reqBranchPoints===1?"":"s"} (${de}/${b.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${_e}
      <div class="equip-tooltip-stats">${a(b.description)}</div>
      ${oe?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${a(oe.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${Y?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':se?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':X.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${b.id}">${b.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${v} left)`}</button>`:`<span class="tree-tt-lock-reason">${a(X.reason??"Requirements not met")}</span>`}
      </div>`;Pe({owner:"spells",key:`tree-node:${q}`,anchorEl:N,html:ye,borderColor:Y?"#4ade80":K,preferredSide:"right",ariaLabel:b.name,bindEvents:ae=>{ae.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),ae.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:b.id})})}})},m=j.map(q=>{const N=Is(o,q.id),b=ro(q.id),ee=W.filter(H=>H.branchId===q.id),K=ee.find(H=>H.kind==="mastery"),Q=ee.filter(H=>H.kind==="mutator"),te=Q[0],X=Q[1],Y=ee.find(H=>H.kind==="passive"),oe=q.jobTier>d,se=!!(q.requiredSubClass&&q.requiredSubClass!==o.subClass),de=(q.unlockLevel??1)>o.level,ve=oe||se||de||l.blocked,Se=oe?`<span class="branch-pts-pill is-locked">${q.jobTier===1?"1st Job":"2nd Job"}</span>`:se&&q.requiredSubClass?`<span class="branch-pts-pill is-locked">${a(Oe[q.requiredSubClass].badge)}</span>`:de?`<span class="branch-pts-pill is-locked">Lv.${q.unlockLevel}</span>`:`<span class="branch-pts-pill${N>=b?" is-maxed":""}">${N}/${b}</span>`,me=K?Je(o,K.id):0,ie=te?Je(o,te.id):0,_e=X?Je(o,X.id):0,ye=Y?Je(o,Y.id):0,ae=me>0?"is-active":"is-locked",we=ie>0?"is-active":_e>0?"is-rival":N>=1?"is-ready":"is-locked",T=_e>0?"is-active":ie>0?"is-rival":N>=1?"is-ready":"is-locked",F=ie>0&&ye>0?"is-active":ie>0&&N>=2?"is-ready":_e>0?"is-rival":"is-locked",D=_e>0&&ye>0?"is-active":_e>0&&N>=2?"is-ready":ie>0?"is-rival":"is-locked",V=N>=2&&ie===0&&_e===0?ye>0?"is-active":"is-ready":"is-hidden",pe=ye>0?"is-active":N>=2?"is-ready":"is-locked",z=(H,le,be)=>{const ge=Je(o,H.id),$e=As(o,H.id),ue=ge>=H.maxRank,re=!!H.exclusiveGroup&&ge===0&&W.some(Ie=>Ie.id!==H.id&&Ie.exclusiveGroup===H.exclusiveGroup&&Je(o,Ie.id)>0),ne=Hs(H.id,q.accent),Te=n.activeEquipTooltipOwner==="spells"&&n.inspectedTreeNodeId===H.id;return`
          <button
            type="button"
            class="tree-node-btn ${ue?"is-maxed":re?"is-rival-locked":ge>0?$e.ok?"is-invested is-available":"is-invested":$e.ok?"is-available":"is-locked"}${Te?" is-selected":""}"
            data-tree-node="${H.id}"
            data-node-kind="${H.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${le}%; top:${be}%; --node-bg:${ne.bg}; --node-bg2:${ne.bg2}; --node-rim:${ne.rim}; --node-fg:${ne.fg}; --branch-accent:${q.accent};"
            title="${a(H.name)} (${ge}/${H.maxRank})"
            aria-label="${a(H.name)} (${ge}/${H.maxRank})"
            ${l.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${H.kind}">
              ${ne.iconSvg}
              ${$e.ok&&!ue?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${re?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${ge}/${H.maxRank}</span>
            </span>
            <span class="tree-node-label">${a(ne.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${ve?" is-branch-locked":""}" style="--branch-accent:${q.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${q.accent}">${a(q.name)}</strong>
            ${Se}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${ae}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${we}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${T}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${V}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${F}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${D}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${pe}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${K?z(K,50,16.5):""}
            ${te?z(te,25,49):""}
            ${X?z(X,75,49):""}
            ${Y?z(Y,50,81):""}
          </div>
        </div>`}).join(""),M=j.length<=2||j.length===4?" is-cols-2":"",$=U===0?"Starter Trees (Lv.1–9) • 20 pts max":U===1?`${r.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${k?k.name:"2nd Job"} Trees (Lv.30+) • ${u} pts max`,h=l.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${St}</div>
          <div class="ability-tree-gate-title">${a(l.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${a(l.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${l.requiredTier??0}">
            Go to ${a(l.requiredTierLabel??"Beginner")} Abilities (${l.remaining} left)
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${v}</strong></div>
          <div class="talents-banner-sub">${a($)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${B?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${B.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${U===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${L}/${S}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${U===1?" active":""}${w?" is-tier-locked":i.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${w?`disabled aria-disabled="true" title="Unlock 1st Job (${a(r.name)}) at Lv.${Ee} via ${a(g.shortName)} in ${a(g.hall)}"`:i.blocked?`title="${a(i.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${w?`${St}Lv.${Ee}`:i.blocked?`${St}${E}/${f}`:`${E}/${f}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${U===2?" active":""}${I?" is-tier-locked":p.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${I?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${Le} via ${a(g.shortName)} in ${a(g.hall)}"`:p.blocked?`title="${a(p.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${I?`${St}Lv.${Le}`:p.blocked?`${St}${_}/${u}`:`${_}/${u}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${l.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${M}"${l.blocked?' aria-hidden="true"':""}>${m}</div>
        ${h}
      </div>
    </div>
  `,Ae(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(q=>{q.addEventListener("click",()=>{x("spells");const N=q.dataset.abilitiesTab;N&&s.onSetAbilitiesTab(N)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(q=>{q.addEventListener("click",()=>{if(q.disabled)return;const N=q.dataset.treeTier??q.dataset.gotoTreeTier,b=Number(N);b>A||(x("spells"),(b===0||b===1||b===2)&&(ut=b,Dt(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{B&&(x("spells"),s.send({type:"use_item",itemId:B.id}))}),l.blocked){x("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(q=>{q.addEventListener("click",()=>{const N=q.dataset.treeNode;N&&(n.activeEquipTooltipOwner==="spells"&&n.activeEquipTooltipKey===`tree-node:${N}`?x("spells"):c(N,q))})}),n.activeEquipTooltipOwner==="spells"&&n.inspectedTreeNodeId){const q=e.querySelector(`[data-tree-node="${n.inspectedTreeNodeId}"]`);q?c(n.inspectedTreeNodeId,q):x("spells")}}function _t(e,s){const{player:t,compactPhone:o}=s,r=t.buybackItems??[],g=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${kt==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${kt==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${r.length})</button>
    </div>`,v=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(k=>{k.addEventListener("click",()=>{const B=k.dataset.merchantTab==="buyback"?"buyback":"stock";B!==kt&&(kt=B,x("merchant"),_t(e,s))})})};if(kt==="buyback"){const k=r.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:r.map(B=>{const w=B.item,I=fe[w.rarity],A=t.gold>=B.soldPrice,J=w.kind==="equipment"?Ue(w):{},U=w.kind==="equipment"?xe(J):a(w.description),G=w.upgradeLevel>0?` +${w.upgradeLevel}`:"",Z=w.quantity>1?` ×${w.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${I.color}66;">
                  ${Be(w.templateId,w.rarity,{upgradeLevel:w.upgradeLevel,quantity:w.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${I.color};">${a(w.name)}${G}${Z}</span>
                      <span class="item-card-pills">
                        ${ze(w,t)}
                        <span class="gold-pill">${B.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${U}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${w.id}" ${A?"":"disabled"}>
                        Buy Back (${B.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${g}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${it(t,o)}
      </div>
      ${rt(t)}
      <div class="shop-grid">${k}</div>
    `,v(),vt(e,s,()=>_t(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(B=>{B.addEventListener("click",()=>{const w=B.dataset.buybackId;w&&s.send({type:"buyback_item",itemId:w})})});return}if(o){Eo(e,s,"merchant",ys,`${g}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${it(t,!0)}
      </div>${rt(t)}`,()=>_t(e,s),!1),v();return}const d=ys.map(k=>{const B=ce[k.templateId],w=k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common",I=is(k.templateId),A=!!(I&&!rs(t,I)),J=I?Xs[I]:null,U=B.kind==="equipment"&&B.slot&&B.baseStats?ct(t,B.baseStats,B.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${A?" shop-item-locked":""}">
        ${Be(k.templateId,w,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${a(B.name)}</span>
            <span class="item-card-pills">
              ${ze(B,t)}
              <span class="gold-pill">${k.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${a(B.description)}</div>
          ${U}
          ${A&&J?`<div class="quest-lock-note">${O("lock","px-icon-xs")} Quest Required: <strong>${a(J.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${k.templateId}" ${A||t.gold<k.price?"disabled":""}>
              ${A?`${O("lock","px-icon-xs")} Quest Locked`:`Buy (${k.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${g}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${it(t,!1)}
    </div>
    ${rt(t)}
    <div class="shop-grid">${d}</div>
  `,v(),vt(e,s,()=>_t(e,s)),e.querySelectorAll("[data-buy]").forEach(k=>{k.addEventListener("click",()=>s.send({type:"buy_item",templateId:k.dataset.buy}))})}function ca(e,s){const t=Math.round(s.minimapScale*100),o=Math.round(s.musicVolume*100),r=Math.round(s.sfxVolume*100),v=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-l.scale)<.03?" active":""}" data-minimap-preset="${l.scale}" ${s.showMinimap?"":"disabled"}>${l.label}</button>`).join(""),k=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-l.vol)<.04?" active":""}" data-music-preset="${l.vol}" ${s.musicEnabled?"":"disabled"}>${l.label}</button>`).join(""),w=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-l.vol)<.04?" active":""}" data-sfx-preset="${l.vol}" ${s.soundEnabled?"":"disabled"}>${l.label}</button>`).join("");e.innerHTML=`
    <div class="settings-summary-card">
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Zone Background Music</strong>
          <span class="settings-toggle-desc">Whimsical area-themed music that crossfades as you travel between towns, lakes, forests, mines, ruins, and dungeons.</span>
          <span class="music-now-playing-pill">♪ Now Playing: <strong>${a(s.currentTrackTitle)}</strong> — ${a(s.currentTrackVibe)}</span>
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
          <span id="modal-sfx-vol-value" class="settings-range-value">${r}%</span>
        </div>
        <input
          id="modal-sfx-vol-slider"
          class="settings-range-slider"
          type="range"
          min="0"
          max="100"
          step="5"
          value="${r}"
          aria-label="SFX Volume Percentage"
          ${s.soundEnabled?"":"disabled"}
        />
        <div class="settings-size-presets" role="group" aria-label="SFX Volume Presets">
          ${w}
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
          ${v}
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
          ${["common","uncommon","rare","epic"].map(l=>{const c=s.player.lootSettings?.minLootRarity??"common",m=l==="common"?"All":`${fe[l].label}+`;return`<button type="button" class="settings-preset-btn${c===l?" active":""}" data-loot-filter="${l}">${m}</button>`}).join("")}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Camera Zoom</strong>
          <span class="settings-toggle-desc">Adjust battlefield camera scale (100%, 125%, 82%).</span>
        </div>
        <button id="modal-btn-zoom" type="button" class="btn-secondary">${a(s.zoomLabel)}</button>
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
          ${zt.filter(l=>hs(s.player,l.id)).length} / ${zt.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${zt.map(l=>{const c=hs(s.player,l.id),m=(s.player.damageSkin??"classic")===l.id;return`
            <button
              type="button"
              class="damage-skin-tile${m?" is-active":""}${c?"":" is-locked"}"
              data-damage-skin="${l.id}"
              ${c?"":"disabled"}
              title="${a(c?l.tagline:`Locked: ${l.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${l.hitColor}; font-family:${l.fontFamily}; text-shadow: 0 1px 0 ${l.critOutline}, 1px 0 0 ${l.critOutline}, -1px 0 0 ${l.critOutline}, 0 -1px 0 ${l.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${l.critColor}; font-family:${l.fontFamily}; text-shadow: 0 2px 0 ${l.critOutline}, 1px 0 0 ${l.critOutline}, -1px 0 0 ${l.critOutline}, 0 -1px 0 ${l.critOutline};">${a(l.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${a(l.name)}</strong>
                <span>${c?m?"Equipped ✓":"Tap to Equip":`${O("lock","px-icon-xs")} ${a(l.unlockLabel)}`}</span>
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
        ${_o.map(l=>{const c=n.capturingKeybindAction===l.id,m=s.keybinds[l.id]??So[l.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${a(l.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${c?" is-capturing":""}"
                data-rebind-action="${l.id}"
                aria-label="Rebind ${a(l.label)}"
              >${c?"Press key...":a(Bo(m))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const I=e.querySelector("#modal-minimap-size-row"),A=e.querySelector("#modal-minimap-size-value"),J=e.querySelector("#modal-minimap-size-slider"),U=Array.from(e.querySelectorAll("[data-minimap-preset]")),G=(l,c)=>{const m=Math.round(l*100);A&&(A.textContent=`${m}%`),J&&(J.value=String(m),J.disabled=!c),I&&I.classList.toggle("settings-row-disabled",!c),U.forEach(M=>{const $=Number(M.dataset.minimapPreset);M.classList.toggle("active",Math.abs(l-$)<.03),M.disabled=!c})},Z=e.querySelector("#modal-music-vol-row"),R=e.querySelector("#modal-music-vol-value"),C=e.querySelector("#modal-music-vol-slider"),j=Array.from(e.querySelectorAll("[data-music-preset]")),W=(l,c)=>{const m=Math.round(l*100);R&&(R.textContent=`${m}%`),C&&(C.value=String(m),C.disabled=!c),Z&&Z.classList.toggle("settings-row-disabled",!c),j.forEach(M=>{const $=Number(M.dataset.musicPreset);M.classList.toggle("active",Math.abs(l-$)<.04),M.disabled=!c})},L=e.querySelector("#modal-sfx-vol-row"),S=e.querySelector("#modal-sfx-vol-value"),E=e.querySelector("#modal-sfx-vol-slider"),f=Array.from(e.querySelectorAll("[data-sfx-preset]")),_=(l,c)=>{const m=Math.round(l*100);S&&(S.textContent=`${m}%`),E&&(E.value=String(m),E.disabled=!c),L&&L.classList.toggle("settings-row-disabled",!c),f.forEach(M=>{const $=Number(M.dataset.sfxPreset);M.classList.toggle("active",Math.abs(l-$)<.04),M.disabled=!c})};e.querySelector("#modal-toggle-music")?.addEventListener("change",l=>{const c=l.currentTarget.checked;s.onToggleMusic(c);const m=C?Number(C.value)/100:s.musicVolume;W(m,c)}),C?.addEventListener("input",()=>{const l=Number(C.value)/100;s.onChangeMusicVolume(l),W(l,!0)}),j.forEach(l=>{l.addEventListener("click",()=>{const c=Number(l.dataset.musicPreset);s.onChangeMusicVolume(c),W(c,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",l=>{const c=l.currentTarget.checked;s.onToggleMinimap(c);const m=J?Number(J.value)/100:s.minimapScale;G(m,c)}),J?.addEventListener("input",()=>{const l=Number(J.value)/100;s.onChangeMinimapScale(l),G(l,!0)}),U.forEach(l=>{l.addEventListener("click",()=>{const c=Number(l.dataset.minimapPreset);s.onChangeMinimapScale(c),G(c,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",l=>{const c=l.currentTarget.checked;s.onToggleSound(c);const m=E?Number(E.value)/100:s.sfxVolume;_(m,c)}),E?.addEventListener("input",()=>{const l=Number(E.value)/100;s.onChangeSfxVolume(l),_(l,!0)}),f.forEach(l=>{l.addEventListener("click",()=>{const c=Number(l.dataset.sfxPreset);s.onChangeSfxVolume(c),_(c,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",l=>{s.onToggleWeather(l.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",l=>{s.onToggleDayNightCycle(l.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",l=>{s.send({type:"set_loot_settings",autoGoldPickup:l.currentTarget.checked})});const u=Array.from(e.querySelectorAll("[data-loot-filter]"));u.forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.lootFilter;c&&(u.forEach(m=>m.classList.toggle("active",m===l)),s.send({type:"set_loot_settings",minLootRarity:c}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.hudLayout;c&&s.onChangeHudLayout(c)})});const i=Array.from(e.querySelectorAll("[data-ui-font-scale]"));i.forEach(l=>{l.addEventListener("click",()=>{const c=Number(l.dataset.uiFontScale),m=c===1.3?1.3:c===1.15?1.15:1;i.forEach(M=>M.classList.toggle("active",M===l)),s.onChangeUiFontScale(m)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",l=>{s.onToggleReducedShake(l.currentTarget.checked)});const p=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));p.forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.dmgTextScale;c&&(p.forEach(m=>m.classList.toggle("active",m===l)),s.onChangeDamageTextScale(c))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",l=>{s.onToggleColorblindMode(l.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",l=>{s.onToggleLeftHandedHud(l.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",l=>{s.onToggleCombatMeter(l.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",l=>{s.onToggleTapGroundToWalk(l.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.damageSkin;c&&s.send({type:"set_damage_skin",skinId:c})})}),e.querySelectorAll("[data-rebind-action]").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.rebindAction;c&&(n.capturingKeybindAction=n.capturingKeybindAction===c?null:c,ca(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{n.capturingKeybindAction=null,s.onResetKeybinds()})}function Ro(e,s){const{player:t,questsTab:o,miniEvent:r,serverNow:g}=s,v=Ha(t),d=v.totalCount>0?Math.round(v.completedCount/v.totalCount*100):0,k=Oa(t.dailyBounties,g),B=Na(k),w=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${o==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${v.completedCount}/${v.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${o==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${B>0?` <span class="tab-badge tab-badge-gold">${B}</span>`:""}
      </button>
    </div>`;if(o==="bounties"){const u=k.tasks.every(q=>q.progress>=q.target),i=k.tasks.filter(q=>q.progress>=q.target).length,p={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let l="";if(r){const q=r.state==="active"?Math.max(0,Math.ceil((r.endsAt-g)/1e3)):Math.max(0,Math.ceil((r.nextStartsAt-g)/1e3)),N=Math.floor(q/60),b=String(q%60).padStart(2,"0");l=`
        <div class="mini-event-card${r.state==="active"?" is-live":""}" style="--event-accent:${r.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${r.accentColor};">
              ${O(yo(r.skill),"px-icon-sm")} ${a(r.name)}
            </strong>
            <span class="mini-event-timer">${r.state==="active"?`LIVE • ${N}:${b}`:`Next in ${N}:${b}`}</span>
          </div>
          <div class="mini-event-desc">${a(r.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${O("pin","px-icon-xs")} ${a(r.zoneName)} • +${r.bonusXpPct}% ${a(r.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const c=k.tasks.map(q=>{const N=p[q.category]??{name:"BOUNTY",color:"#facc15"},b=Math.min(100,Math.round(q.progress/Math.max(1,q.target)*100)),ee=q.progress>=q.target&&!q.claimed;return`
          <div class="bounty-card${q.claimed?" is-claimed":ee?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${N.color}; border-color:${N.color}66;">${N.name}</span>
              <strong class="bounty-title">${a(q.title)}</strong>
              <span class="bounty-reward-pill">+${q.rewardGold}g • +${q.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${a(q.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${b}%; background:${q.claimed||ee?"#4ade80":N.color};"></div>
                </div>
                <span class="bounty-prog-text">${q.progress} / ${q.target}</span>
              </div>
              <button
                type="button"
                class="${ee?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${a(q.id)}"
                ${ee?"":"disabled"}
              >
                ${q.claimed?"Claimed ✓":ee?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join(""),m=ea(t.townBoard,g),M=m.activeContracts.filter(q=>!q.claimed),$=!m.dailyChestClaimed&&m.completedToday>=Pt,h=M.length>0||$?`
          <div class="tqb-active-strip">
            <div class="tqb-section-head" style="border-bottom-color:rgba(180,134,72,0.28);">
              <span class="tqb-section-title">${O("npc_quest_board","px-icon-xs")} Active Town Board Contracts (${M.length}/${ps})</span>
              <span class="tqb-section-hint">${Math.min(m.completedToday,Pt)}/${Pt} Daily Chest</span>
            </div>
            ${M.map(q=>{const N=Da[q.templateId],b=ds[q.boardId];if(!N)return"";const ee=Math.min(100,Math.round(q.progress/Math.max(1,q.target)*100)),K=q.progress>=q.target;return`
                  <div class="bounty-card${K?" is-ready":""}">
                    <div class="bounty-card-top">
                      <span class="bounty-cat-pill" style="color:#fde047; border-color:#facc1566;">${a(b?.townName??"TOWN BOARD")}</span>
                      <strong class="bounty-title">${a(N.title)}</strong>
                      <span class="bounty-reward-pill">${a(N.areaHint)}</span>
                    </div>
                    <div class="bounty-desc">${a(N.description)}</div>
                    <div class="bounty-bottom-row">
                      <div class="bounty-prog-wrap">
                        <div class="skill-xp-track" style="height:7px;">
                          <div class="skill-xp-fill" style="width:${ee}%; background:${K?"#4ade80":"#f59e0b"};"></div>
                        </div>
                        <span class="bounty-prog-text">${q.progress} / ${q.target}</span>
                      </div>
                      ${K?`<span class="tqb-stat-chip is-gold">Return to ${a(b?.name??"Board")}</span>`:`<button type="button" class="btn-secondary btn-xs" data-bounty-abandon-board="${a(q.id)}">Abandon</button>`}
                    </div>
                  </div>`}).join("")}
            ${$?'<button type="button" class="btn-primary btn-xs" id="btn-bounty-claim-board-chest">🏆 Claim 3/3 Town Board Bonus Chest!</button>':""}
          </div>`:`<div class="bounty-reset-sub" style="margin-bottom:8px;">${O("npc_quest_board","px-icon-xs")} Visit any Town Quest Board (Valenhold, Mirrorlake, Whisperwood, Ironpeak, Dunes, Frostpeak, Caldera) for local daily contracts & Hunt Warrants!</div>`;e.innerHTML=`
      ${w}
      ${l}
      ${h}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${i}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${a(k.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${O("node_fire","px-icon-xs")} Streak: ${k.streak}d</span>
      </div>
      <div class="bounty-list">${c}</div>
      <div class="bounty-bonus-chest${u&&!k.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${O("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${Bt.gold}g • +${Bt.xp} XP • ${Bt.starlightStones}× Starlight Stone • ${Bt.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${u&&!k.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${u&&!k.bonusClaimed?"":"disabled"}
        >
          ${k.bonusClaimed?"Bonus Claimed ✓":u?"Claim Bonus Chest!":`${i}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(q=>{q.addEventListener("click",()=>s.onSetQuestsTab(q.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{r&&(n.selectedWorldMapZoneId=r.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(q=>{q.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:q.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})}),e.querySelectorAll("[data-bounty-abandon-board]").forEach(q=>{q.addEventListener("click",()=>{s.send({type:"board_abandon_contract",contractId:q.dataset.bountyAbandonBoard})})}),e.querySelector("#btn-bounty-claim-board-chest")?.addEventListener("click",()=>{s.send({type:"board_claim_daily_chest"})});return}if(s.selectedQuestId&&qs[s.selectedQuestId]){const u=qs[s.selectedQuestId],i=wt(t,u.id),p=i.status,l=qt(t,u),c=p==="completed"?"Completed":p==="in_progress"?"In Progress":"Not Started";let m="";if(p==="not_started")m=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${a(u.startHint)}</p>
          <p class="quest-journal-sub">${a(u.shortSummary)}</p>
        </div>`;else{const K=u.stages.map((te,X)=>{if(p==="completed"||X<i.stage)return`<li class="quest-log-done"><s>${a(te.journalEntry)}</s></li>`;if(X===i.stage){const Y=At(t,u,X),oe=Y?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(Y.current/Math.max(1,Y.target)*100)}%"></div>
                   </div>
                   <span>${Y.current} / ${Y.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${a(te.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${a(te.journalEntry)}</div>
                ${oe}
              </li>`}return""}).join(""),Q=p==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${a(u.completionSummary)}</p>
             </div>`:"";m=`<ul class="quest-journal-list">${K}</ul>${Q}`}const M=l.checks.length>0?l.checks.map(K=>`<span class="quest-req-chip${K.met?" met":" unmet"}">${K.met?"✓":"✗"} ${a(K.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',$=(u.rewards.items??[]).map(K=>{const Q=ce[K.templateId];if(!Q)return"";const te=K.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${he(Q.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${te>1?`${te}× `:""}${a(Q.name)}
          </span>`}).join(""),h=(u.rewards.unlocks??[]).map(K=>`<div class="quest-unlock-pill">${O("unlock","px-icon-xs")} ${a(Ls(K))}</div>`).join(""),q=t.pinnedQuestId===u.id,b=p==="in_progress"||p==="not_started"&&u.storyLine==="main"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${q?" is-pinned":""}" data-pin-quest="${u.id}">${q?`${O("pin","px-icon-xs")} Pinned ✓`:`${O("pin","px-icon-xs")} Track on HUD`}</button>`:"",ee=u.storyLine==="main"?`<span class="quest-story-tag">MAIN · ${a(u.chapterLabel??"STORY")}</span>`:u.isGrindHunt?'<span class="quest-hunt-tag">HUNT BOUNTY</span>':"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${b}
          <span class="quest-qp-pill">${u.questPoints} QP • ${Fs[u.difficulty]??u.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${p}">
        <div class="quest-detail-title-row">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${ee}
            <h3 class="quest-title-${p}">${a(u.name)}</h3>
          </div>
          <span class="quest-status-badge status-${p}">${c}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${a(u.startNpcName)}</strong></span>
          <span>•</span>
          <span>${a(u.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${M}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${m}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${u.rewards.summaryLines.map(K=>`<li>${a(K)}</li>`).join("")}
        </ul>
        ${$?`<div class="quest-reward-items-row">${$}</div>`:""}
        ${h?`<div class="quest-unlocks-col">${h}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",K=>{const te=K.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:te})});return}const I=s.questSearch.trim().toLowerCase(),A=ja(t.zoneId),J=ta.filter(u=>A?!!u.isTutorialQuest:!u.isTutorialQuest),U=J.filter(u=>u.storyLine==="main"),G=U.filter(u=>It(t,u.id)==="completed").length,Z=J.length-U.length,R=J.filter(u=>{const i=It(t,u.id);if(s.questFilter==="main"){if(u.storyLine!=="main")return!1}else if(s.questFilter==="side"){if(u.storyLine==="main")return!1}else if(s.questFilter!=="all"&&i!==s.questFilter)return!1;return I?u.name.toLowerCase().includes(I)||u.startNpcName.toLowerCase().includes(I)||u.startLocationHint.toLowerCase().includes(I)||u.shortSummary.toLowerCase().includes(I)||u.rewards.summaryLines.some(p=>p.toLowerCase().includes(I)):!0}),C=J.filter(u=>It(t,u.id)==="completed").length,j=J.filter(u=>It(t,u.id)==="in_progress").length,W=J.length-C-j,L=A?[{id:"all",label:`Starfall Trials (${C}/${J.length})`},{id:"in_progress",label:`Active (${j})`,dotClass:"dot-yellow"},{id:"not_started",label:`Open (${W})`,dotClass:"dot-red"},{id:"completed",label:`Done (${C})`,dotClass:"dot-green"}]:[{id:"all",label:`All (${J.length})`},{id:"main",label:`Main Story (${G}/${U.length})`,dotClass:"dot-gold"},{id:"side",label:`Side & Hunts (${Z})`,dotClass:"dot-hunt"},{id:"in_progress",label:`Active (${j})`,dotClass:"dot-yellow"},{id:"not_started",label:`Open (${W})`,dotClass:"dot-red"},{id:"completed",label:`Done (${C})`,dotClass:"dot-green"}],S=A?za(t):Fa(t);let E="";if(S){const u=wt(t,S.id),i=u.status==="in_progress"?S.stages[u.stage]:null,p=i?At(t,S,u.stage):null,l=qt(t,S),c=t.pinnedQuestId===S.id;let m="";u.status==="in_progress"&&i?m=`➤ ${i.objectiveLabel}${p?` (${p.current}/${p.target})`:""}`:l.met?m=`Speak to ${S.startNpcName} • ${S.startLocationHint}`:m=`Unlock at ${l.checks.filter($=>!$.met).map($=>$.label).join(", ")} • Starts at ${S.startNpcName}`,E=`
      <div class="quest-msq-banner${u.status==="in_progress"?" is-active":""}">
        <div class="quest-msq-head">
          <span class="quest-story-tag">MAIN STORY · ${a(S.chapterLabel??"CAMPAIGN")}</span>
          <span class="quest-msq-prog">${G}/${U.length} Chapters</span>
        </div>
        <div class="quest-msq-title">${a(S.name)}</div>
        <div class="quest-msq-step">${a(m)}</div>
        <div class="quest-msq-actions">
          <button type="button" class="btn-primary btn-xs" data-quest-id="${S.id}">Open Journal</button>
          <button type="button" class="btn-secondary btn-xs btn-quest-pin${c?" is-pinned":""}" data-pin-quest="${S.id}">
            ${c?`${O("pin","px-icon-xs")} Tracked ✓`:`${O("pin","px-icon-xs")} Track`}
          </button>
        </div>
      </div>`}const f=R.length>0?R.map(u=>{const i=wt(t,u.id),p=i.status,l=qt(t,u),c=p==="in_progress"?u.stages[i.stage]:null,m=c?At(t,u,i.stage):null,M=p==="in_progress"||p==="not_started"&&u.storyLine==="main",$=M&&t.pinnedQuestId===u.id;let h="";if(p==="in_progress"&&c){const b=m?` (${m.current}/${m.target})`:"";h=`➤ ${a(c.objectiveLabel)}${a(b)}`}else if(p==="completed"){const b=(u.rewards.unlocks??[]).map(ee=>Ls(ee)).join(", ");h=b?`✓ Unlocked: ${a(b)}`:`✓ ${a(u.shortSummary)}`}else if(l.met)h=`Speak to ${a(u.startNpcName)} • ${a(u.startLocationHint)}`;else{const b=l.checks.filter(ee=>!ee.met).map(ee=>ee.label).join(", ");h=`${O("lock","px-icon-xs")} Requires ${a(b)}`}const q=M?`<button type="button" class="quest-row-pin-btn${$?" is-pinned":""}" data-pin-quest="${u.id}" title="${$?"Unpin from HUD":"Track on HUD"}">${O("pin","px-icon-xs")}</button>`:"",N=u.storyLine==="main"?`<span class="quest-story-tag">MAIN · ${a(u.chapterLabel??"MSQ")}</span>`:u.isGrindHunt?'<span class="quest-hunt-tag">HUNT</span>':"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${p}${u.storyLine==="main"?" is-main-story":""}" data-quest-id="${u.id}">
                  <span class="quest-status-dot status-${p}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${p}">${a(u.name)}</span>
                      <span class="quest-row-badges">
                        ${N}
                        <span class="quest-diff-tag">${Fs[u.difficulty]??u.difficulty}</span>
                        <span class="quest-qp-tag">${u.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${h}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${q}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${w}
    ${E}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${v.earned} / ${v.total}</span></strong>
          <div class="quest-overview-sub">Completed ${v.completedCount} of ${v.totalCount} Quests (${d}%) • Red = Open • Yellow = Active • Green = Done</div>
        </div>
      </div>
      <div class="skill-xp-track">
        <div class="skill-xp-fill" style="width:${d}%; background: linear-gradient(90deg, #facc15, #4ade80);"></div>
      </div>
    </div>

    <div class="quest-toolbar">
      <input
        id="quest-search-input"
        type="search"
        class="quest-search-input"
        placeholder="Search quests, NPCs, or unlocks..."
        value="${a(s.questSearch)}"
        autocomplete="off"
      />
      <div class="quest-filter-row">
        ${L.map(u=>`
          <button type="button" class="quest-filter-pill${s.questFilter===u.id?" active":""}" data-quest-filter="${u.id}">
            ${u.dotClass?`<span class="qf-dot ${u.dotClass}"></span>`:""}${a(u.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${f}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(u=>{u.addEventListener("click",()=>s.onSetQuestsTab(u.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(u=>{u.addEventListener("click",()=>s.onSelectQuest(u.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(u=>{u.addEventListener("click",i=>{i.stopPropagation(),s.send({type:"pin_quest",questId:u.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(u=>{u.addEventListener("click",()=>s.onSetQuestFilter(u.dataset.questFilter))});const _=e.querySelector("#quest-search-input");_?.addEventListener("input",()=>{s.onSetQuestSearch(_.value)})}function Ho(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const o=s.getNpcSpriteUrl(t.npc.sprite),r=t.choices.map(g=>`
        <button
          type="button"
          class="${g.tone==="turnin"?"btn-dialogue-choice tone-turnin":g.tone==="quest"?"btn-dialogue-choice tone-quest":g.tone==="primary"?"btn-dialogue-choice tone-primary":"btn-dialogue-choice tone-secondary"}"
          data-dlg-action="${g.action}"
          data-dlg-quest="${g.questId??""}"
          ${g.disabled?"disabled":""}
        >
          <span class="dlg-choice-label">${a(g.label)}</span>
          ${g.hint?`<span class="dlg-choice-hint">${a(g.hint)}</span>`:""}
        </button>`).join("");e.innerHTML=`
    <div class="npc-dialogue-card">
      <div class="npc-dialogue-header">
        <div class="npc-portrait-frame">
          ${o?`<img src="${o}" alt="${a(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:O(va(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${a(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${a(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${a(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${r}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(g=>{g.addEventListener("click",()=>{const v=g.dataset.dlgAction;if(v==="chat")return;const d=g.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,v,d)})})}function Oo(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const o=(t.items??[]).map(v=>{const k=ce[v.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${Be(v.templateId,k,{compact:!0,quantity:v.quantity>1?v.quantity:void 0})}
          <span>${v.quantity>1?`${v.quantity}× `:""}${a(v.name)}</span>
        </div>`}).join(""),r=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&r.push(`+${t.gold} Gold`),t.xp&&r.push(`+${t.xp} Combat XP`);for(const v of t.skillXp??[]){const d=v.skill.charAt(0).toUpperCase()+v.skill.slice(1);r.push(`+${v.xp} ${d} XP`)}const g=t.unlockLabels.map(v=>`<div class="quest-unlock-pill">${O("unlock","px-icon-xs")} Unlocked: ${a(v)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${a(t.questName)}!</h3>
      <p class="qc-summary">${a(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${r.map(v=>`<span class="qc-stat-pill">${a(v)}</span>`).join("")}
      </div>

      ${o?`<div class="qc-items-grid">${o}</div>`:""}
      ${g?`<div class="quest-unlocks-col">${g}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function fs(e,s){const{player:t}=s,o=sa(t),r=aa(t),g=Math.max(0,Math.floor(t.unspentAp??0)),v=t.inventory.find(L=>L.templateId==="ap_reset_scroll"),d=Rt.map(L=>{const S=Ht[L],E=r[L];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${S.color}66; color:${S.color}">${S.label}</span>
          <div class="ap-stat-info">
            <strong>${S.fullName}</strong>
            <span>${S.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${S.color}">${E}</strong>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${L}:1" ${g<1?"disabled":""}>+1</button>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${L}:5" ${g<5?"disabled":""}>+5</button>
        </div>
      </div>
    `}).join(""),k=oa(t),B=k.nextGearTier??k.currentGearTier,w=Ga(),I=new Map;for(const L of o.activeSets)I.set(L.id,L.equippedCount);const A=n.gearBrowserTab,J=n.gearSetsFilter,U=w.filter(L=>J==="all"?!0:J==="combat"?L.category==="combat":J==="skilling"?L.category==="skilling":J==="monsters"?L.sourcePillar==="monsters":J==="boss_pq"?L.sourcePillar==="pq_dungeon"||L.sourcePillar==="boss_raid":J==="crafting"?L.sourcePillar==="crafting":!0),G=["accessible","contested","challenge","masterwork"].map(L=>{const S=us[L];return`<span class="gear-diff-pill" style="border-color:${S.color}66; color:${S.color};">${a(S.shortLabel)} ${S.powerMultiplier.toFixed(2).replace(/\.00$/,"")}×</span>`}).join(""),Z=[{id:"all",label:`All (${w.length})`},{id:"combat",label:"Combat"},{id:"skilling",label:"Skilling"},{id:"monsters",label:"Monsters"},{id:"boss_pq",label:"Boss / PQ"},{id:"crafting",label:"Crafting"}],R=`
    <div class="gear-diff-legend">${G}</div>
    <div class="gear-filter-row">
      ${Z.map(L=>`<button type="button" class="gear-filter-pill${J===L.id?" is-active":""}" data-gear-set-filter="${L.id}">${a(L.label)}</button>`).join("")}
    </div>
    <div class="gear-sets-list">
      ${U.map(L=>{const S=us[L.difficulty],E=Cs[L.sourcePillar],f=I.get(L.id)??0,_=L.tiers.map(u=>`<div class="gear-set-bonus-line"><strong>${u.pieces}pc</strong>${a(u.label)}</div>`).join("");return`
            <div class="gear-set-card${f>0?" is-equipped":""}">
              <div class="gear-set-card-head">
                <div class="gear-set-card-left">
                  <span class="gear-set-lv" style="color:${L.color}; border-color:${L.color}66;">Lv.${L.reqLevel}</span>
                  <span class="gear-set-name" style="color:${L.color};">${a(L.name)}</span>
                </div>
                <div class="gear-set-badges">
                  ${f>0?`<span class="gear-set-badge" style="color:#4ade80; border-color:#4ade8077;">Equipped ${f}/${L.pieceIds.length}</span>`:`<span class="gear-set-badge">${L.pieceIds.length}pc</span>`}
                  <span class="gear-set-badge" style="color:${S.color}; border-color:${S.color}66;">${a(S.shortLabel)}</span>
                  <span class="gear-set-badge" style="color:${E.color}; border-color:${E.color}55;">${a(E.shortLabel)}</span>
                </div>
              </div>
              <div class="gear-set-role">${a(L.roleTag)}</div>
              <div class="gear-set-bonuses">${_}</div>
              <div class="gear-set-source">Where: ${a(L.howToObtain)}</div>
            </div>`}).join("")}
    </div>
  `,C=["monsters","pq_dungeon","boss_raid","crafting"].map(L=>{const S=Cs[L];return`
        <div class="gear-source-chip" style="border-color:${S.color}44;">
          <strong style="color:${S.color};">${a(S.shortLabel)}</strong>
          <span>${a(B.sources[L])}</span>
        </div>`}).join(""),j=`
    <div class="gear-ladder-summary">
      <div class="gear-ladder-box">
        <span class="gear-ladder-box-kicker">Current Power Band · ${a(k.currentGearTier.levelRangeLabel)}</span>
        <span class="gear-ladder-box-name" style="color:${k.currentGearTier.accentColor};">${a(k.currentGearTier.name)}</span>
        <span class="gear-ladder-box-meta">Era ${k.currentGearTier.era} · ${Ms(k.currentGearTier.tier).length} Live Sets</span>
      </div>
      ${k.nextGearTier?`<div class="gear-ladder-box is-next">
               <span class="gear-ladder-box-kicker">Next Reference Band · ${a(k.nextGearTier.levelRangeLabel)}</span>
               <span class="gear-ladder-box-name" style="color:${k.nextGearTier.accentColor};">${a(k.nextGearTier.name)}</span>
               <span class="gear-ladder-box-meta">Era ${k.nextGearTier.era} · ${a(k.nextGearTier.regionName)}</span>
             </div>`:`<div class="gear-ladder-box is-next">
               <span class="gear-ladder-box-kicker">Mythic Cap Reached!</span>
               <span class="gear-ladder-box-name" style="color:#f472b6;">Lv.200 Eternium Pinnacle</span>
               <span class="gear-ladder-box-meta">Max Combat Tier across all 10 Eras</span>
             </div>`}
    </div>
    <div class="gear-source-caption">Reference Sources for ${a(B.levelRangeLabel)} (${a(B.regionName)})</div>
    <div class="gear-source-grid">${C}</div>
    <div class="gear-ladder-all">
      ${Wa.map(L=>{const S=L.tier===k.currentGearTier.tier,E=k.nextGearTier?.tier===L.tier,f=Ms(L.tier).length;return`
          <div class="gear-ladder-row${S?" is-current":E?" is-next":""}">
            <div class="gear-ladder-row-left">
              <span class="gear-ladder-lv" style="color:${L.accentColor}; border-color:${L.accentColor}66;">${a(L.levelRangeLabel)}</span>
              <div style="min-width:0;">
                <div class="gear-ladder-row-title">${a(L.name)}${S?" (Current)":E?" (Next)":""}</div>
                <div class="gear-ladder-row-sub">Era ${L.era} · ${a(L.regionName)} · ${a(L.materialTheme)}</div>
              </div>
            </div>
            <span class="gear-ladder-status ${f>0||L.status==="playable"?"is-live":"is-planned"}">${f>0?`${f} Set${f===1?"":"s"}`:L.status==="playable"?"Live":"Era "+L.era}</span>
          </div>`}).join("")}
    </div>
  `,W=[o.damageReductionPct>0?`<span class="hp-bd-chip">Dmg Red <strong>-${Math.round(o.damageReductionPct*100)}%</strong></span>`:"",o.passiveHpRegen>0?`<span class="hp-bd-chip">HP Regen <strong>+${o.passiveHpRegen}/t</strong></span>`:"",o.lifeLeechOnCrit>0?`<span class="hp-bd-chip">Crit Leech <strong>${Math.round(o.lifeLeechOnCrit*100)}%</strong></span>`:"",o.aoeRadiusBonus>0?`<span class="hp-bd-chip">AoE Radius <strong>+${o.aoeRadiusBonus}t</strong></span>`:"",o.healPowerPct>0?`<span class="hp-bd-chip">Heal Power <strong>+${Math.round(o.healPowerPct*100)}%</strong></span>`:"",o.shieldPowerPct>0?`<span class="hp-bd-chip">Shield Power <strong>+${Math.round(o.shieldPowerPct*100)}%</strong></span>`:""].filter(Boolean).join("");e.innerHTML=`
    <div class="talents-body">
      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Available Stat Points: <strong style="color:var(--gold-bright)">${g}</strong></div>
          <div class="talents-prog-line">Combat Lv.${k.combatLevel}/${k.maxCombatLevel} • <span style="color:${k.era.color}; font-weight:700;">Era ${k.era.era} (${a(k.era.name)})</span> • Total Skill Lv.${k.totalLevel}/${k.maxTotalLevel}</div>
        </div>
        <div class="talents-banner-actions">
          <button type="button" class="btn-primary btn-xs" id="btn-auto-ap" ${g<=0?"disabled":""}>Auto-Assign (${g})</button>
          ${v?`<button type="button" class="btn-secondary btn-xs" id="btn-use-ap-reset">Use Stat Reset (×${v.quantity})</button>`:""}
        </div>
      </div>

      <div class="ap-stats-grid">${d}</div>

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
          ${W}
        </div>
      </div>

      <div class="gear-ladder-card">
        <div class="gear-ladder-head">
          <div>
            <div class="gear-ladder-title">Gear Sets &amp; Power Scaling (Lv.1 → 200)</div>
            <div class="gear-ladder-sub">Sets span varying levels &amp; playstyles — harder crafts &amp; bosses punch above their level</div>
          </div>
          <div class="gear-browser-tabs">
            <button type="button" class="gear-browser-tab${A==="sets"?" is-active":""}" data-gear-browser-tab="sets">Live Sets (${w.length})</button>
            <button type="button" class="gear-browser-tab${A==="bands"?" is-active":""}" data-gear-browser-tab="bands">Lv.1–200 Bands</button>
          </div>
        </div>
        ${A==="sets"?R:j}
      </div>
    </div>
  `,e.querySelectorAll("[data-alloc-ap]").forEach(L=>{L.addEventListener("click",()=>{const[S,E]=(L.dataset.allocAp??"").split(":");S&&s.send({type:"allocate_ap",stat:S,amount:Number(E)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{v&&s.send({type:"use_item",itemId:v.id})}),e.querySelectorAll("[data-gear-browser-tab]").forEach(L=>{L.addEventListener("click",()=>{const S=L.dataset.gearBrowserTab;!S||n.gearBrowserTab===S||(n.gearBrowserTab=S,fs(e,s))})}),e.querySelectorAll("[data-gear-set-filter]").forEach(L=>{L.addEventListener("click",()=>{const S=L.dataset.gearSetFilter;!S||n.gearSetsFilter===S||(n.gearSetsFilter=S,fs(e,s))})})}function No(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function Do(e,s){const{player:t,activeJobInstructor:o}=s,r=No(o,t.classId),g=r===t.classId,v=mt[r],d=mt[t.classId],k=Nt[t.classId],B=Nt[r],w=Ct(t),I=t.subClass?Oe[t.subClass]:null,A=g&&w<1&&t.level>=Ee,J=g&&w>=1&&t.level>=Le&&!t.subClass,U=g&&w>=1,G=g&&U&&t.level>=Le,Z=o?.sprite??B.npcId,R=s.getNpcSpriteUrl(Z),C=o?.name??B.name,j=o?.dialogue??`Train hard to unlock your Level ${Ee} 1st Job and Level ${Le} 2nd Job specialization!`,W=`
    <div class="job-instructor-hero" style="border-color:${v.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${v.accentColor}88;">
        ${R?`<img src="${R}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${v.accentColor}">${a(C)}</div>
        <div class="job-instructor-quote">${a(j)}</div>
      </div>
    </div>
  `,L=g?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${a(v.name)}</strong> job paths. To advance your <strong>${a(d.name)}</strong>, visit <strong>${a(k.shortName)}</strong> inside Valenhold's ${a(k.hall)}.
       </div>`,S=Qa(r),E=ce[v.starterWeaponId],f=ce[v.beginnerWeaponId],_=Zs(r).filter($=>$.unlockLevel<=Ee),u=cs(r).find($=>$.jobTier===1),i=r==="knight"?`${E?.name??"Iron Runeblade"} + Oak Buckler`:E?.name??"Class Weapon",p=u?(()=>{const $=nt(u.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${$.bg2}, ${$.bg} 82%); border-color:${$.rim}; color:${$.fg};">${$.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${$.rim}">${a(u.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${u.range}t)</span></strong>
              <span>${a(u.description)}</span>
            </div>
          </div>`})():"",l=_.map($=>{const h=Fe($.id);return`
        <div class="subclass-spell-row">
          ${h?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${h.bg2}, ${h.bg} 82%); border-color:${h.rim}; color:${h.fg};">${h.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${$.color}">${a($.name)} <span style="color:var(--ink-muted); font-weight:500;">(${$.mpCost} MP • ${($.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${a($.description)}</span>
          </div>
        </div>`}).join(""),c=`
    <div class="first-job-card${U?" is-chosen":A?" is-ready":""}" style="border-color:${U?v.accentColor:A?"#fde047":`${v.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${v.accentColor}88;">
          <img src="${he(v.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${v.accentColor}; margin:0;">1st Job — ${a(v.name)} (Lv.${Ee})</h4>
          <span class="subclass-title">${a(v.title)} • Upgrades from Beginner (${a(f?.name??"Training Gear")})</span>
        </div>
        ${U?'<span class="skill-node-state state-active">COMPLETED ✓</span>':A?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${a(v.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${a(v.name)} weapons &amp; shields</strong> (grants <strong>${a(i)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${a(u?.name??`${v.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${a(v.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${Ee})</div>
        ${p}${l}
      </div>
      <div class="subclass-footer">
        ${g?U?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${a(v.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${A?"":"disabled"}>${A?`Advance to 1st Job: ${a(v.name)} (+2 Pts)`:`Unlocks at Lv.${Ee} (${t.level}/${Ee})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${a(v.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,m=S.map($=>{const h=g&&t.subClass===$.id,q=!G||!!t.subClass,N=Va($.id),b=cs(r,$.id).find(Q=>Q.jobTier===2),ee=b?(()=>{const Q=nt(b.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${Q.bg2}, ${Q.bg} 82%); border-color:${Q.rim}; color:${Q.fg};">${Q.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${Q.rim}">${a(b.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${b.range}t)</span></strong>
                  <span>${a(b.description)}</span>
                </div>
              </div>`})():"",K=N.length>0||ee?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${ee}
              ${N.map(Q=>{const te=Fe(Q.id);return`
                    <div class="subclass-spell-row">
                      ${te?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${te.bg2}, ${te.bg} 82%); border-color:${te.rim}; color:${te.fg};">${te.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${Q.color}">${a(Q.name)} <span style="color:var(--ink-muted); font-weight:500;">(${Q.mpCost} MP • ${(Q.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${a(Q.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${h?" is-chosen":""}" style="border-color:${h?$.color:`${$.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${$.color}; color:${$.color}">${a($.badge)}</span>
            <div>
              <h4 style="color:${$.color}; margin:0;">${a($.name)}</h4>
              <span class="subclass-title">${a($.title)}</span>
            </div>
            ${h?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${a($.description)}</p>
          <ul class="subclass-perks">
            ${$.perks.map(Q=>`<li>${a(Q)}</li>`).join("")}
          </ul>
          ${K}
          <div class="subclass-footer">
            ${g?h?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${$.id}">Switch to ${a($.name)} (${t.inventory.some(Q=>Q.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${$.id}" ${q?"disabled":""}>${U?G?`Advance to ${a($.name)} (+2 Pts)`:`Unlocks at Lv.${Le}`:`Requires 1st Job (Lv.${Ee}) &amp; Lv.${Le}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${a(v.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),M=g?`
      <div class="job-roadmap-strip">
        <div class="job-step${w===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${w===1?" is-current":w>=2?" is-done":A?" is-ready":""}">
          <span class="job-step-lvl">Lv.${Ee}</span>
          <strong>1st Job: ${a(v.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${w>=2?" is-current":J?" is-ready":""}">
          <span class="job-step-lvl">Lv.${Le}</span>
          <strong>2nd Job: ${I?a(I.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${I?I.color:w===0?"#d6cbb5":v.accentColor}">${a(Ua(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${I?`You have mastered the 2nd Job path of the ${I.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:A?`You reached Level ${Ee}! Advance to ${v.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:w===0?`Train as a Beginner until Level ${Ee} to advance into your 1st Job (${v.name}), then specialize at Level ${Le}!`:G?`Choose your Level ${Le} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${Le} to specialize your ${v.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${W}
      ${L}
      ${M}
      ${c}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${Le})</h3>
      <div class="subclass-grid">${m}</div>
    </div>
  `,g&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach($=>{$.addEventListener("click",()=>{const h=$.dataset.chooseSubclass;h&&s.send({type:"choose_subclass",subClass:h})})}),e.querySelectorAll("[data-respec-subclass]").forEach($=>{$.addEventListener("click",()=>{const h=$.dataset.respecSubclass;h&&s.send({type:"respec_subclass",subClass:h})})}))}function gt(e,s){const{player:t,bankFilter:o,bankVaultTab:r}=s,g=t.bank??[],v=t.sharedBank??[],d=r==="shared",k=d?v:g,B=d?Gt:Es(t);if(d)Me.clear();else{const f=new Set(g.map(_=>_.id));for(const _ of Array.from(Me))f.has(_)||Me.delete(_)}const w=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${d?"":" active"}" data-bank-vault-tab="personal">
        ${O("npc_banker","px-icon-xs")} Personal (${g.length}/${Es(t)})
      </button>
      <button type="button" class="talents-tab-btn${d?" active":""}" data-bank-vault-tab="shared">
        ${O("crate","px-icon-xs")} Shared Account (${v.length}/${Gt})
      </button>
    </div>`,I=n.bankSearchQuery.trim().toLowerCase(),A=f=>{if(I&&!(f.name.toLowerCase().includes(I)||f.description.toLowerCase().includes(I)||f.rarity.toLowerCase().includes(I)))return!1;if(o==="all")return!0;const _=ce[f.templateId];return o==="scroll"?!!(_?.scrollSpec||f.templateId.includes("reset_scroll")):o==="equipment"?f.kind==="equipment"||f.kind==="tool":o==="consumable"?f.kind==="consumable":f.kind==="material"&&!_?.scrollSpec},J=k.filter(A),G=[{id:"all",label:`All (${k.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(f=>`<button type="button" class="talents-tab-btn${o===f.id?" active":""}" data-bank-filter="${f.id}">${f.label}</button>`).join(""),Z=(f,_)=>{const u=fe[f.rarity],i=f.kind==="equipment"?Ue(f):{},p=f.kind==="equipment"?xe(i):a(f.description),l=f.upgradeLevel>0?` +${f.upgradeLevel}`:"",c=f.quantity>1?` ×${f.quantity}`:"",m=f.kind==="equipment"&&f.slot?ct(t,i,f.slot,!0):"",M=Math.max(1,Math.min(f.quantity,Ne.get(`vault:${f.id}`)??f.quantity));Ne.set(`vault:${f.id}`,M);const $=d?ft(f,M):0,h=!d||t.gold>=$,q=`
      <div class="equip-tooltip-head">
        ${Be(f.templateId,f.rarity,{upgradeLevel:f.upgradeLevel,quantity:f.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${u.color}">${f.locked?`${O("lock","px-icon-xs")} `:""}${a(f.name)}${l}${c}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${ze(f,t)}
            <span class="item-rarity-pill" style="color:${u.color}">${u.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${p}</div>
      ${m}
      ${dt(f,!0)}
      ${ia(f.quantity,M)}
      ${d?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${h?"#fde68a":"#fca5a5"}; margin-top:4px;">${O("coin","px-icon-xs")} Royal Transfer Fee: <strong>${$}g</strong>${h?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${f.id}" ${h?"":"disabled"}>
                 Withdraw${f.quantity>1?` ×${M}`:""} to Bag (-${$}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${f.id}">
                 Withdraw${f.quantity>1?` ×${M}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Pe({owner:"bank",key:`bank-vault:${f.id}`,anchorEl:_,html:q,borderColor:u.color,preferredSide:"vertical",ariaLabel:f.name,highlightAnchor:d,bindEvents:N=>{let b=M;const ee=K=>{if(b=Math.max(1,Math.min(f.quantity,K)),Ne.set(`vault:${f.id}`,b),N.querySelectorAll("[data-split-qty]").forEach(Q=>{Q.classList.toggle("active",Number(Q.dataset.splitQty)===b)}),d){const Q=ft(f,b),te=t.gold>=Q,X=N.querySelector("[data-tt-fee-line]");X&&(X.style.color=te?"#fde68a":"#fca5a5",X.innerHTML=`${O("coin","px-icon-xs")} Royal Transfer Fee: <strong>${Q}g</strong>${te?"":` (Have ${t.gold}g)`}`);const Y=N.querySelector("[data-tt-shared-withdraw]");Y&&(Y.disabled=!te,Y.textContent=`Withdraw${f.quantity>1?` ×${b}`:""} to Bag (-${Q}g)`)}else{const Q=N.querySelector("[data-tt-withdraw]");Q&&(Q.textContent=`Withdraw${f.quantity>1?` ×${b}`:""}`)}};N.querySelectorAll("[data-split-qty]").forEach(K=>{K.addEventListener("click",()=>{ee(Number(K.dataset.splitQty))})}),N.querySelector("[data-close-tt]")?.addEventListener("click",()=>{Me.delete(f.id),x("bank"),gt(e,s)}),N.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{Me.delete(f.id),Ne.delete(`vault:${f.id}`),x("bank"),s.send({type:"bank_withdraw",itemId:f.id,quantity:b})}),N.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{Ne.delete(`vault:${f.id}`),x("bank"),s.send({type:"shared_bank_withdraw",itemId:f.id,quantity:b})})}})},R=J.length===0?I?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${a(n.bankSearchQuery)}".</p>`:d?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${J.map(f=>{const _=fe[f.rarity],u=pt(f),i=!d&&Me.has(f.id),p=d?` • Withdraw Fee ${ft(f,f.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${i?" is-bank-picked":""}${f.locked?" is-item-locked":""}"
                data-bank-vault-tile="${f.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${_.color}"
                style="border-color:${i?"#4ade80":_.color};"
                title="${a(f.name)} • ${a(u.label)}${p}${f.locked?" (Locked)":""}"
                aria-label="${a(f.name)} (${a(u.label)})"
              >
                <img src="${he(f.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${i?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${f.locked?`<span class="compact-tile-lock" aria-hidden="true">${O("lock","px-icon-xs")}</span>`:""}
                ${f.upgradeLevel>0?`<span class="compact-tile-upg">+${f.upgradeLevel}</span>`:""}
                ${f.quantity>1?`<span class="compact-tile-qty">×${f.quantity}</span>`:et(f,t.classId,"is-br")}
              </button>`}).join("")}</div>`,C=Me.size,j=Ja,W=t.inventory.reduce((f,_)=>_.kind==="material"&&!_.locked?f+_.quantity:f,0),L=Ka(t.resourcePouches),S=W+L;e.innerHTML=`
    ${w}
    ${d?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${O("coin","px-icon-xs")} Account Shared Vault (${v.length}/${Gt})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${j.common}g · Uncommon ${j.uncommon}g · Rare ${j.rare}g · Epic ${j.epic}g · Mythic ${j.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${O("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${k.length}/${B}</strong>${B>Ts?` <span style="color:#86efac;">(+${B-Ts} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${O("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="${S>0?"btn-primary bank-btn-emerald":"btn-secondary"} btn-xs" id="btn-bank-deposit-resources" ${S===0?"disabled":""} title="Deposit all raw resources from Skill Pouches &amp; Backpack into Bank Vault">Deposit Raw${S>0?` (${S})`:""}</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${a(n.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${n.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${G}</div>
    ${R}
    ${d?`<div class="bank-batch-bar">
             <span class="bank-batch-status">Tap any item to withdraw (-Transfer Fee) • Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
           </div>`:`<div class="bank-batch-bar">
             <span class="bank-batch-status">${C>0?`<strong>${C}</strong> selected`:"Tap 1 or multiple items"}</span>
             <div class="bank-batch-actions">
               ${C>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-vault-clear">Clear</button>':""}
               <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bank-withdraw-selected" ${C===0?"disabled":""}>
                 ${C>0?`Withdraw (${C})`:"Withdraw Selected"}
               </button>
             </div>
           </div>`}
  `,Ae(e,"bank");const E=e.querySelector("#bank-search-input");if(E?.addEventListener("input",()=>{const f=E.selectionStart??E.value.length;n.bankSearchQuery=E.value,x("bank"),gt(e,s);const _=e.querySelector("#bank-search-input");_&&(_.focus(),_.setSelectionRange(f,f))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{n.bankSearchQuery="",x("bank"),gt(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(f=>{f.addEventListener("click",()=>{const _=f.dataset.bankVaultTab==="shared"?"shared":"personal";_!==r&&($o(),s.onSetBankVaultTab(_))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(f=>{f.addEventListener("click",()=>{const _=f.dataset.bankVaultTile,u=k.find(l=>l.id===_);if(!u)return;if(d){n.activeEquipTooltipOwner==="bank"&&n.activeEquipTooltipKey===`bank-vault:${_}`?x("bank"):Z(u,f);return}Me.has(_)?Me.delete(_):Me.add(_);const i=e.closest(".rpg-window-scroll"),p=i?.scrollTop??0;if(gt(e,s),i&&(i.scrollTop=p),Me.size===1){const[l]=Array.from(Me),c=k.find(M=>M.id===l),m=e.querySelector(`[data-bank-vault-tile="${l}"]`);c&&m&&Z(c,m)}else x("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{Me.clear(),x("bank"),gt(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const f=Array.from(Me);f.length!==0&&(Me.clear(),x("bank"),f.length===1?s.send({type:"bank_withdraw",itemId:f[0]}):s.send({type:"bank_withdraw_batch",itemIds:f}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(f=>{f.addEventListener("click",()=>{x("bank");const _=f.dataset.bankFilter;_&&s.onSetBankFilter(_)})}),n.activeEquipTooltipOwner==="bank"&&n.activeEquipTooltipKey?.startsWith("bank-vault:")){const f=n.activeEquipTooltipKey.slice(11),_=k.find(i=>i.id===f),u=_?e.querySelector(`[data-bank-vault-tile="${f}"]`):null;_&&u&&(d||Me.size===1)?Z(_,u):x("bank")}}function jo(e){switch(e){case"slay_monsters":return{label:"SLAY",cls:"is-combat"};case"lair_sweep":return{label:"LAIR RAID",cls:"is-lair"};case"gather_trophy":return{label:"TROPHY",cls:"is-trophy"};case"gather_fish":case"chop_tree":case"mine_ore":case"gather_herb":case"gather_essence":return{label:"HARVEST",cls:"is-resource"};case"cook_recipe":case"smith_recipe":case"brew_elixir":case"craft_rune":return{label:"COMMISSION",cls:"is-craft"};default:return{label:"CONTRACT",cls:"is-combat"}}}function zo(e,s){const{player:t,activeQuestBoardNpc:o,serverNow:r}=s,g=o?.id??"board_valenhold",v=ds[g]??ds.board_valenhold,d=ea(t.townBoard,r),k=Pa(v.id,d.dateKey),B=d.activeContracts.filter(C=>!C.claimed).length,w=Pt,I=!d.dailyChestClaimed&&d.completedToday>=w,A=_s({baseGold:Tt.baseGold,baseXp:Tt.baseXp},t.level),J=k.map(C=>{const j=Ra(d.dateKey,v.id,C.id),W=d.claimedIds.includes(j),L=d.activeContracts.find(l=>l.id===j),S=!!(L&&!L.claimed&&L.progress>=L.target),E=W?C.target:L?.progress??0,f=Math.min(100,Math.round(E/Math.max(1,C.target)*100)),_=jo(C.kind),u=_s(C,t.level),i=[`<span class="tqb-rpill is-gold">+${u.gold.toLocaleString()}g</span>`,`<span class="tqb-rpill">+${u.xp.toLocaleString()} XP</span>`];if(C.bonusSkill&&u.skillXp>0){const l=C.bonusSkill.charAt(0).toUpperCase()+C.bonusSkill.slice(1);i.push(`<span class="tqb-rpill is-skill">+${u.skillXp} ${l} XP</span>`)}for(const l of C.rewardItems??[]){const c=ce[l.templateId]?.name??l.templateId;i.push(`<span class="tqb-rpill">${l.quantity}× ${a(c)}</span>`)}let p="";if(W)p='<span class="tqb-rpill is-skill">Completed ✓</span>';else if(S)p=`<button type="button" class="btn-primary btn-xs" data-tqb-claim="${a(C.id)}">Claim Reward!</button>`;else if(L)p=`<button type="button" class="btn-secondary btn-xs" data-tqb-abandon="${a(L.id)}">Abandon</button>`;else{const l=B>=ps;p=`<button type="button" class="btn-primary btn-xs" data-tqb-accept="${a(C.id)}" ${l?'disabled title="Contract log full (4/4)"':""}>${l?"Log Full (4/4)":"Accept Contract"}</button>`}return`
        <div class="tqb-notice-card${S?" is-ready":""}${W?" is-claimed":""}">
          <div class="tqb-notice-top">
            <div class="tqb-notice-title-wrap">
              <span class="tqb-wax-tag ${_.cls}">${_.label}</span>
              <strong class="tqb-notice-title">${a(C.title)}</strong>
            </div>
            <span class="tqb-area-pill">${O("pin","px-icon-xs")} ${a(C.areaHint)}</span>
          </div>
          <div class="tqb-notice-desc">${a(C.description)}</div>
          <div class="tqb-reward-pills">${i.join("")}</div>
          <div class="tqb-notice-foot">
            <div class="tqb-prog-wrap">
              <div class="tqb-prog-track">
                <div class="tqb-prog-fill${E>=C.target?" is-done":""}" style="width:${f}%;"></div>
              </div>
              <span class="tqb-prog-num">${E} / ${C.target}${C.trophyName?` ${a(C.trophyName)}s`:""}</span>
            </div>
            <div class="tqb-actions">${p}</div>
          </div>
        </div>`}).join(""),U=ta.filter(C=>C.startNpcId===v.id),G=C=>{const j=wt(t,C.id);if(j.status==="in_progress"){const W=C.stages[j.stage];return W&&(W.objective.kind==="talk_npc"&&W.objective.npcId===v.id||W.objective.kind==="deliver_item"&&W.objective.npcId===v.id&&ws(t,W.objective.itemTemplateId)>=W.objective.count)?0:2}return j.status==="not_started"?qt(t,C).met?1:3:4},Z=[...U].sort((C,j)=>G(C)-G(j)||C.order-j.order),R=Z.map(C=>{const j=wt(t,C.id),W=qt(t,C),L=j.status==="in_progress"?C.stages[j.stage]:null,S=j.status==="in_progress"&&!!(L&&(L.objective.kind==="talk_npc"&&L.objective.npcId===v.id||L.objective.kind==="deliver_item"&&L.objective.npcId===v.id&&ws(t,L.objective.itemTemplateId)>=L.objective.count)),E=t.pinnedQuestId===C.id;let f=C.stages[0]?.objectiveLabel??C.shortSummary;if(j.status==="completed")f="Warrant Completed & Paid ✓";else if(L){const u=At(t,C,j.stage);f=u?`${L.objectiveLabel} (${u.current}/${u.target})`:L.objectiveLabel}else W.met||(f=`Requires: ${W.checks.filter(i=>!i.met).map(i=>i.label).join(", ")}`);let _="";if(j.status==="completed")_='<span class="tqb-stat-chip">Claimed ✓</span>';else if(S)_=`<button type="button" class="btn-primary btn-xs" data-tqb-hunt-advance="${a(C.id)}">Claim Bounty!</button>`;else if(j.status==="in_progress")_=`<button type="button" class="btn-secondary btn-xs" data-tqb-hunt-pin="${a(C.id)}">${E?"Pinned ★":"Pin Hunt"}</button>`;else if(W.met)_=`<button type="button" class="btn-primary btn-xs" data-tqb-hunt-accept="${a(C.id)}">Accept Hunt</button>`;else{const u=C.requirements.minLevel;_=`<button type="button" class="btn-secondary btn-xs" disabled>${u?`Lv. ${u}+`:"Locked"}</button>`}return`
        <div class="tqb-hunt-card${S?" is-turnin":""}${j.status==="completed"?" is-completed":""}">
          <div class="tqb-hunt-top">
            <strong class="tqb-hunt-title">${a(C.name)}</strong>
            <div class="tqb-hunt-meta">
              ${C.requirements.minLevel?`<span class="tqb-level-pill">Lv. ${C.requirements.minLevel}+</span>`:""}
              <span class="tqb-stat-chip is-gold">+${C.questPoints} QP</span>
            </div>
          </div>
          <div class="tqb-hunt-desc">${a(C.shortSummary)}</div>
          <div class="tqb-hunt-rewards">${C.rewards.summaryLines.map(u=>a(u)).join(" • ")}</div>
          <div class="tqb-hunt-foot">
            <span class="tqb-hunt-prog">${a(f)}</span>
            <div class="tqb-actions">${_}</div>
          </div>
        </div>`}).join("");e.innerHTML=`
    <div class="tqb-wrap">
      <div class="tqb-banner">
        <div class="tqb-banner-left">
          <div class="tqb-banner-icon">${O("npc_quest_board","px-icon-md")}</div>
          <div>
            <div class="tqb-banner-title-row">
              <span class="tqb-banner-title">${a(v.name)}</span>
              <span class="tqb-level-pill">${a(v.levelBand)}</span>
            </div>
            <div class="tqb-banner-sub">${a(v.subtitle)}</div>
          </div>
        </div>
        <div class="tqb-banner-stats">
          <span class="tqb-stat-chip">${B}/${ps} Active</span>
          <span class="tqb-stat-chip is-gold">${O("node_fire","px-icon-xs")} ${d.streak}d Streak</span>
        </div>
      </div>

      <div class="tqb-chest-bar${I?" is-ready":""}">
        <div class="tqb-chest-info">
          <div class="tqb-chest-head">
            ${O("trophy","px-icon-sm")}
            <span>Daily Board Bonus Chest (${Math.min(d.completedToday,w)}/${w} Contracts Claimed Today)</span>
          </div>
          <div class="tqb-chest-rewards">
            +${A.gold.toLocaleString()}g • +${A.xp.toLocaleString()} XP • ${Tt.starlightStones}× Starlight Stone • ${Tt.waystoneRunes}× Waystone Rune
          </div>
        </div>
        <button
          type="button"
          class="${I?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-tqb-claim-chest"
          ${I?"":"disabled"}
        >
          ${d.dailyChestClaimed?"Chest Claimed ✓":I?"Claim 3/3 Chest!":`${Math.min(d.completedToday,w)}/${w} Done`}
        </button>
      </div>

      <div class="tqb-section-head">
        <span class="tqb-section-title">${O("scroll","px-icon-xs")} Today’s Daily Contracts</span>
        <span class="tqb-section-hint">Rotates daily at 00:00 UTC • Local slay, trophy & supply orders</span>
      </div>
      <div class="tqb-cork-grid">${J}</div>

      ${Z.length>0?`
        <div class="tqb-section-head">
          <span class="tqb-section-title">${O("sword_cross","px-icon-xs")} Regional Hunt Warrants</span>
          <span class="tqb-section-hint">Standing area bounties • Earn Quest Points, Scrolls & Forge Stones</span>
        </div>
        <div class="tqb-hunt-list">${R}</div>`:""}
    </div>
  `,e.querySelectorAll("[data-tqb-accept]").forEach(C=>{C.addEventListener("click",()=>{s.send({type:"board_accept_contract",boardId:v.id,contractId:C.dataset.tqbAccept})})}),e.querySelectorAll("[data-tqb-claim]").forEach(C=>{C.addEventListener("click",()=>{s.send({type:"board_claim_contract",boardId:v.id,contractId:C.dataset.tqbClaim})})}),e.querySelectorAll("[data-tqb-abandon]").forEach(C=>{C.addEventListener("click",()=>{s.send({type:"board_abandon_contract",contractId:C.dataset.tqbAbandon})})}),e.querySelector("#btn-tqb-claim-chest")?.addEventListener("click",()=>{s.send({type:"board_claim_daily_chest"})}),e.querySelectorAll("[data-tqb-hunt-accept]").forEach(C=>{C.addEventListener("click",()=>{s.send({type:"quest_dialogue_action",npcId:v.id,action:"accept_quest",questId:C.dataset.tqbHuntAccept})})}),e.querySelectorAll("[data-tqb-hunt-advance]").forEach(C=>{C.addEventListener("click",()=>{s.send({type:"quest_dialogue_action",npcId:v.id,action:"advance_quest",questId:C.dataset.tqbHuntAdvance})})}),e.querySelectorAll("[data-tqb-hunt-pin]").forEach(C=>{C.addEventListener("click",()=>{const j=C.dataset.tqbHuntPin;s.send({type:"pin_quest",questId:t.pinnedQuestId===j?null:j})})})}export{xe as A,ct as B,ze as C,So as D,pt as E,et as F,Mo as G,Ae as H,Eo as I,Pe as J,yo as K,bs as L,Ot as M,dt as N,Os as R,y as S,ms as _,Io as a,sl as b,$o as c,x as d,Uo as e,Xo as f,mo as g,Vo as h,Yo as i,Fe as j,Go as k,nt as l,n as m,Jo as n,fo as o,tl as p,a as q,el as r,Ns as s,Zo as t,Wo as u,Ko as v,ko as w,Be as x,na as y,je as z};
