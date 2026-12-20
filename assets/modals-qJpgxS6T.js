const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-D3CwuBaK.js","./sprites-CnBw7Roq.js","./shared-DtKV8dt9.js","./skillingPanel-C7ocAJpK.js","./atlasPanel-D4zv2iJ2.js"])))=>i.map(i=>d[i]);
import{t as be,u as P,e as Vs,f as Us,C as Qs,r as Gs,d as Js}from"./sprites-CnBw7Roq.js";import{I as ae,R as re,f as Es,J as Bs,d as Ws,K as Jt,s as Wt,L as Ks,N as Zt,O as Ys,C as dt,U as Xs,V as Zs,y as yt,X as ve,Y as $e,_ as ea,$ as Ts,a0 as De,a1 as je,a2 as ta,a3 as Is,a4 as Bt,a5 as ts,a6 as ss,a7 as Te,a8 as sa,a9 as xs,aa,ab as oa,ac as la,ad as ia,ae as na,af as Kt,ag as ra,ah as as,ai as Tt,aj as It,ak as pt,al as os,am as ca,an as da,ao as xt,ap as pa,aq as ua,ar as At,as as ls,at as ba,au as ga,av as fa,aw as St,Q as is,e as ns,ax as rs,ay as cs,az as ds,aA as Pt,aB as va,aC as ma,aD as ha,aE as ya,l as As,aF as Ps,aG as wt,aH as qt,aI as Rt,aJ as ps,aK as ct,aL as Rs,aM as $a,aN as us,aO as Ht,aP as bs,aQ as ut,aR as gs,aS as ka,aT as Sa,aU as _a,aV as zt,aW as wa,aX as qa,aY as La,aZ as Ca,a_ as Ma,a$ as Ea,b0 as Ot,b1 as Ba,b2 as jt,b3 as Dt,b4 as Nt,b5 as fs,b6 as Ta,A as Ue,b7 as Ia,b8 as vs,b9 as ms,ba as xa,bb as Aa,bc as Pa,bd as Ra}from"./shared-DtKV8dt9.js";const Ha="modulepreload",za=function(e,s){return new URL(e,s).href},hs={},es=function(s,t,a){let r=Promise.resolve();if(t&&t.length>0){let m=function(k){return Promise.all(k.map(T=>Promise.resolve(T).then(I=>({status:"fulfilled",value:I}),I=>({status:"rejected",reason:I}))))};const b=document.getElementsByTagName("link"),S=document.querySelector("meta[property=csp-nonce]"),L=S?.nonce||S?.getAttribute("nonce");r=m(t.map(k=>{if(k=za(k,a),k in hs)return;hs[k]=!0;const T=k.endsWith(".css"),I=T?'[rel="stylesheet"]':"";if(!!a)for(let U=b.length-1;U>=0;U--){const w=b[U];if(w.href===k&&(!T||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${k}"]${I}`))return;const V=document.createElement("link");if(V.rel=T?"stylesheet":Ha,T||(V.as="script"),V.crossOrigin="",V.href=k,L&&V.setAttribute("nonce",L),document.head.appendChild(V),T)return new Promise((U,w)=>{V.addEventListener("load",U),V.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${k}`)))})}))}function g(m){const b=new Event("vite:preloadError",{cancelable:!0});if(b.payload=m,window.dispatchEvent(b),!b.defaultPrevented)throw m}return r.then(m=>{for(const b of m||[])b.status==="rejected"&&g(b.reason);return s().catch(g)})},v={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},Hs={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:v.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:v.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:v.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:v.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:v.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:v.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:v.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:v.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:v.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:v.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.leaf}};function fo(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${be(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:v.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:v.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:v.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:v.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:v.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:v.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:v.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:v.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const a=Hs[e.id];if(a)return{svgHtml:a.iconSvg,color:a.rim,bg:a.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:v.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:v.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:v.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:v.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:v.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:v.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:v.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:v.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:v.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:v.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:v.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:v.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:v.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:v.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:v.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:v.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:v.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:v.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:v.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:v.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:v.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const r=v[t];return r?{svgHtml:r,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:v.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function ys(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function vo(e,s){return[...e].sort((t,a)=>{const r=ys(t)-ys(a);return r!==0?r:t.id.localeCompare(a.id)})}function Oa(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=ae[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function ja(){const e=[];for(const s of Object.values(ae)){if(s.kind!=="consumable")continue;const t=He(`item:${s.id}`);t&&e.push(t)}return e}function mo(e){return e==="knight"?v.sword:e==="wizard"?v.fireball:v.bow}function He(e){if(!e)return null;if(e.startsWith("item:")){const a=e.slice(5),r=ae[a];if(!r||r.kind!=="consumable")return null;const g=Oa(a),m=be(a),b=r.name.split(" "),S=a==="health_potion"?"HP Pot":a==="mana_potion"?"MP Pot":b[b.length-1].slice(0,7),L=r.defaultRarity?re[r.defaultRarity].color:g.rim;return{id:e,name:r.name,short:S,bg:g.bg,bg2:g.bg2,rim:a==="health_potion"||a==="mana_potion"?g.rim:L,fg:g.fg,iconSvg:`<img src="${m}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:a}}const s=Es[e];if(!s)return null;const t=Hs[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:v.bolt}}function Da(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function Ft(e,s){let t=0;for(const a of e.inventory)a.templateId===s&&(t+=a.quantity);return t}const E={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Na={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:v.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:v.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:v.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:v.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:E.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:v.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:E.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:E.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:E.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:E.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:E.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:E.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:v.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:v.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:E.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:E.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:E.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:E.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:E.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:E.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:E.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:E.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:v.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:E.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:v.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:E.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:v.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:v.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:E.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:v.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:E.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:E.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:E.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:E.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:E.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:E.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:v.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:v.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:E.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:E.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:E.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:v.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:E.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:v.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:E.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:v.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:v.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:v.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.quicksilver_draw}};function st(e){const s=Bs[e],t={fist:v.fist,stick:v.stick,wand:v.wand,slingshot:v.slingshot,sword:v.sword,fireball:v.fireball,bow:v.bow,cleave:v.cleave,meteor:v.meteor,frost:v.frost,arrow:v.arrow,volley:v.volley},r={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...r,iconSvg:t[s?.icon??"sword"]??v.sword}}function $s(e,s="#f2c15a"){const t=Na[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:v.arcane_brilliance}}function Fa(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function ho(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function yo(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function $o(e){return e.replace(/👑/g,P("crown","px-icon-xs")).replace(/🔥/g,P("flame","px-icon-xs")).replace(/🚩/g,P("flag","px-icon-xs")).replace(/🏆/g,P("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,P("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,P("sword_cross","px-icon-xs")).replace(/🪙|💰/g,P("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,P("hammer","px-icon-xs")).replace(/🍀/g,P("clover","px-icon-xs")).replace(/🧭/g,P("compass","px-icon-xs")).replace(/🍃/g,P("leaf","px-icon-xs")).replace(/📜/g,P("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,P("biome_skull","px-icon-xs")).replace(/✨/g,P("sparkle","px-icon-xs")).replace(/⭐|🌟/g,P("star","px-icon-xs")).replace(/🐾|🐶/g,P("paw","px-icon-xs")).replace(/🔔/g,P("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,P("node_pickaxe","px-icon-xs")).replace(/🐟/g,P("node_fish","px-icon-xs")).replace(/🌿/g,P("node_herb","px-icon-xs")).replace(/🪵|🌲/g,P("node_axe","px-icon-xs")).replace(/💎|🔮/g,P("node_rune","px-icon-xs")).replace(/📦/g,P("crate","px-icon-xs")).replace(/🏦/g,P("npc_banker","px-icon-xs"))}const ge=new Set,ye=new Set;function Va(){ge.clear(),ye.clear(),x("bank"),x("inventory")}const Ua={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},Qa={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},Ga=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function o(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Me(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const Ae={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},zs={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},Yt=["helm","armor","gloves","boots"],ks=["weapon","offhand","cape","amulet","ring"];function at(e,s,t,a=!1){if(!t||!s)return"";const r=e.equipment[t],g=Ys(s,r);if(!r){const T=g.map(I=>`<span class="cmp-chip cmp-up">${o(I.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${a?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${Ae[t]}:</span>
        ${T||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const m=`${r.name}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}`,b=g.filter(T=>T.delta>0).length,S=g.filter(T=>T.delta<0).length,L=b>0&&S===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':S>0&&b===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':b>0&&S>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",k=g.length>0?g.map(T=>`<span class="cmp-chip ${T.delta>0?"cmp-up":"cmp-down"}">${o(T.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${a?" is-compact":""}">
      ${L}
      <span class="compare-label">vs ${o(m)}:</span>
      ${k}
    </div>`}let Be=0,vt=null;function Xe(){vt!==null&&(window.clearTimeout(vt),vt=null)}function mt(e,s=!1){const t=Ks(e),a=Zt(e),r=a.count>0&&Date.now()<Be,g=s?`Junk (${t.totalGold}g)`:t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",m=r?`Confirm? (${a.totalGold}g)`:s?"Sell All":a.count>0?`Sell All (${a.count} • ${a.totalGold}g)`:"Sell All",b=!s||t.count>0;return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class and compact stacks">⇅ Sort</button>
      ${b?`<button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${g}</button>`:""}
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${a.count>0?" has-items":""}${r?" is-confirming":""}" ${a.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${m}</button>
    </div>`}function ht(e){const s=Zt(e);if(!(s.count>0&&Date.now()<Be)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const r=[];s.toolCount>0&&r.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&r.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&r.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const g=s.notableNames.length>0?` (${s.notableNames.map(m=>o(m)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${P("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${r.join(" &amp; ")}${g}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${P("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function Lt(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Be=0,Xe(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Be=0,Xe(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Be=0,Xe(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Be=0,Xe(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Be=0,Xe(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const a=Date.now();if(a<Be)Be=0,Xe(),s.send({type:"sell_all_bag"});else{const r=Zt(s.player),m=r.toolCount>0||r.rareOrHigherCount>0||r.upgradedCount>0?9e3:4500;Be=a+m,Xe(),vt=window.setTimeout(()=>{vt=null,e.isConnected&&t()},m+60),t()}})}function lt(e){let s;return typeof e=="string"?s=ae[e]?.classRestriction:"templateId"in e?s=e.classRestriction??ae[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function Pe(e,s,t={}){const a=typeof s=="string"?s:s?.classId,r=typeof s=="object"&&s?s:void 0,g=lt(e),m=!!(a&&g.classId&&g.classId!==a),b=m&&a?`${g.label} only (your hero is ${dt[a]?.name??a})`:g.title,S=t.mini?g.short:g.label,L=`<span class="item-class-pill ${g.cssMod}${m?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${g.classId??"all"}" title="${o(b)}">${o(S)}</span>`,k=typeof e=="string"?ae[e]:"templateId"in e?ae[e.templateId]:ae[e.id],T=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,I=typeof e=="string"?k?.kind:e.kind??k?.kind,W=typeof e=="string"?k?.slot:e.slot??k?.slot;if(!W||I!=="equipment"&&I!=="tool")return L;const V=typeof e=="string"?k?.requiredJobTier:e.requiredJobTier??k?.requiredJobTier,U=Xs({templateId:T,kind:I,slot:W,classRestriction:g.classId??void 0,requiredJobTier:V}),w=Math.max(1,typeof e=="string"?k?.minLevel??1:e.minLevel??k?.minLevel??1);if(I==="tool"){const d=k?.toolKind,_=d?Zs[d]:null,l=Math.max(1,k?.reqSkillLevel??1),p=_?_[0].toUpperCase()+_.slice(1):"Skill",C=r&&_?r.skills[_]?.level??1:null,O=C!==null&&C<l,A=O?" is-req-unmet":C!==null?" is-req-met":"";if(t.mini)return`${L}<span class="item-req-pill is-lvl is-mini${A}" title="${o(`${p} Lv.${l} required`)}">Lv.${l}</span>`;const G='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',D=`<span class="item-req-pill is-lvl${A}" title="${o(O?`Requires ${p} Lv.${l} (you are Lv.${C})`:`Requires ${p} Lv.${l}`)}">${o(`${p} Lv.${l}`)}</span>`;return`${L}${G}${D}`}const u=r?yt(r):null,h=u!==null&&u<U,B=r!==void 0&&r.level<w,R=h?" is-req-unmet":"",y=B?" is-req-unmet":r?" is-req-met":"";if(t.mini){const d=U>0?`<span class="item-req-pill is-job is-job-${U} is-mini${R}" title="${U===1?"1st Job required":"2nd Job required"}">${U===1?"1st":"2nd"}</span>`:"",_=`<span class="item-req-pill is-lvl is-mini${y}" title="Character Level ${w} required">Lv.${w}</span>`;return`${L}${d}${_}`}const f=U===2?"2nd Job":U===1?"1st Job":"Beginner+",i=U===2?`Requires 2nd Job (Lv.${ve}+)`:U===1?`Requires 1st Job (${g.classId?g.label:"Class"}, Lv.${$e}+)`:"Usable by Beginner (Lv.1+) and higher jobs",n=B?`Requires Character Level ${w} (you are Level ${r?.level??1})`:`Requires Character Level ${w}`,$=`<span class="item-req-pill is-job is-job-${U}${R}" title="${o(i)}">${f}</span>`,M=`<span class="item-req-pill is-lvl${y}" title="${o(n)}">Lv.${w}</span>`;return`${L}${$}${M}`}function Ja(){document.getElementById("equip-error-popup")?.remove()}function Ss(e,s){Ja();const t=s.filter(L=>L.trim().length>0);if(t.length===0)return;const a=document.createElement("div");a.id="equip-error-popup",a.className="equip-error-overlay",a.setAttribute("role","alertdialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Cannot Equip Item");const r=e?re[e.rarity].color:"#fca5a5",g=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",m=e?`
      <div class="equip-error-item-row">
        ${qe(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${r}">${o(e.name)}${g}</strong>
          <span>Equip requirements not met</span>
        </div>
      </div>`:"";a.innerHTML=`
    <div class="equip-error-dialog">
      <div class="equip-error-head">
        <span class="equip-error-badge" aria-hidden="true">!</span>
        <strong>Cannot Equip</strong>
        <button type="button" class="equip-tooltip-close" data-close-equip-err="1" aria-label="Close">✕</button>
      </div>
      ${m}
      <ul class="equip-error-reasons">
        ${t.map(L=>`<li>${o(L)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const b=()=>{window.removeEventListener("keydown",S),a.remove()},S=L=>{(L.key==="Escape"||L.key==="Enter")&&(L.preventDefault(),b())};a.addEventListener("click",L=>{L.target===a&&b()}),a.querySelectorAll("[data-close-equip-err]").forEach(L=>{L.addEventListener("click",b)}),window.addEventListener("keydown",S),document.body.appendChild(a)}function Je(e,s,t=""){const a=lt(e);if(!a.classId)return"";const r=!!(s&&a.classId!==s);return`<span class="item-tile-cls-pip ${a.cssMod}${r?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${a.short}</span>`}function qe(e,s,t={}){const a=re[s].color,r=be(e),g=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",m=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",b=Je(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${a}88; box-shadow: inset 0 0 12px ${a}24;">
      <img src="${r}" alt="" class="item-sprite-img" draggable="false" />
      ${b}
      ${g}
      ${m}
    </div>`}function _t(e,s){const t=e.getContext("2d");if(!t)return;const a=e.width,r=e.height;t.clearRect(0,0,a,r);const g=s.equipment.weapon?.upgradeLevel??0,m=g>=8?"rgba(255, 213, 79, 0.34)":g>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",b=t.createRadialGradient(a*.5,r*.48,8,a*.5,r*.48,a*.46);b.addColorStop(0,m),b.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=b,t.fillRect(0,0,a,r),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(a*.5,r*.87,a*.31,r*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(a*.5,r*.86,a*.29,r*.075,0,0,Math.PI*2),t.stroke();const S=Vs(s.equipment),L=Us(s.classId,Qe.pose,S,s.cosmetics),k=Math.round(a*.78),T=Math.round(k*(Qs/Gs)),I=k+T*2,W=Math.round((a-k)/2),V=Math.round(r*.86-k+4);t.save(),t.imageSmoothingEnabled=!1,Qe.flip&&(t.translate(a,0),t.scale(-1,1)),t.drawImage(L,W-T,V-T,I,I),t.restore()}const Qe={pose:"idle",flip:!1};function Wa(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function _s(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const c={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,confirmDeleteBarIdx:null,inspectedForgeScrollId:null,inspectedTreeNodeId:null,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchOpen:!1,bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:ta[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function Ct(e){if(e.kind!=="equipment")return"";const s=ae[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?Ts(s):5,a=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${a>0?` • +${a} Scrolled`:""}</span>`}function ot(e,s=!1){if(!e.legendaryAspect)return"";const t=ea[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${o(t.description)}"><strong>★ ${o(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${o(t.name)}</strong>
      <span>${o(t.description)}</span>
    </div>`:""}function ws(e,s){const t=e.equipment[s];if(!t){const b=be(zs[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${b}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${Ae[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${Ae[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const a=re[t.rarity],r=De(t),g=t.setId??ae[t.templateId]?.setId,m=g?`<span class="set-tag-pill" style="color:${je[g].color}">${o(je[g].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${a.color}66">
      ${qe(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${a.color}">${o(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${Ae[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?o(t.description):Me(r)}</div>
        ${ot(t,!0)}
        <div class="item-meta-pills">${Pe(t,e)}${Ct(t)}${m}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let xe=null,qs=!1;function ko(){return!!(xe&&xe.isConnected)}function x(e){if(e&&c.activeEquipTooltipOwner&&c.activeEquipTooltipOwner!==e)return;const s=e??c.activeEquipTooltipOwner;xe&&(xe.remove(),xe=null),(!e||e==="character")&&(c.inspectedEquipSlot=null,c.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(c.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(c.inspectedBagItemId=null,c.inspectedQuestPouchId=null),(!e||e==="spells")&&(c.inspectedSpellEntryId=null),(!e||e==="skills")&&(c.inspectedSkillKey=null,c.inspectedCollectionEntryId=null),(!e||e==="forge")&&(c.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(c.inspectedShopOfferId=null),(!e||e==="codex")&&(c.selectedBestiaryId=null),(!e||e==="world_map")&&(c.selectedWorldMapZoneId=null,c.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(c.selectedSellItemId=null,c.inspectedMarketListingId=null),(!e||e==="talents")&&(c.inspectedTreeNodeId=null),c.activeEquipTooltipOwner=null,c.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(a=>{a.classList.remove("is-selected");const r=a.dataset.baseBorderColor;r?a.style.borderColor=r:(a.classList.contains("equip-icon-btn")||a.classList.contains("compact-slot-tile"))&&a.style.removeProperty("border-color")})}function Ka(){qs||(qs=!0,document.addEventListener("pointerdown",e=>{if(!xe)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||x()}),window.addEventListener("resize",()=>x()))}function Ya(e,s,t){const a=s.getBoundingClientRect(),r=window.innerWidth,g=window.innerHeight,m=8,b=8,S=s.closest(".rpg-window");let L=m;S&&S.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(R=>{const y=R.getBoundingClientRect();y.width>0&&y.height>0&&y.bottom>L&&y.bottom<g*.68&&(L=Math.max(L,y.bottom+4))});const k=Math.max(160,g-m*2);e.style.maxHeight=`${k}px`,e.classList.toggle("is-scrollable",e.scrollHeight>k+2);const T=e.offsetWidth,I=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const W=a.right+b+T<=r-m,V=a.left-b-T>=m,U=S?.getBoundingClientRect()??null;let w=t;if(t==="right"){const B=U?a.right+b<U.right-8:!1,R=U?a.left-b-T<=U.left+8:!1,y=L>m+20&&a.top-4<L;V&&y&&B&&R?w="left":w=W?"right":V?"left":"vertical"}else t==="left"&&(w=V?"left":W?"right":"vertical");let u=m,h=m;if(w==="right"||w==="left"){u=w==="right"?a.right+b:a.left-b-T,u=Math.max(m,Math.min(r-T-m,u));const R=(U?u<U.right-4&&u+T>U.left+4:!1)&&g-I-m>=L?L:m;h=Math.max(R,Math.min(g-I-m,a.top-4));const y=Math.max(14,Math.min(I-14,a.top+a.height/2-h));e.classList.add(w==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(y)}px`)}else{const B=a.bottom+b+I<=g-m,R=a.top-b-I>=L,y=B||!R;h=y?a.bottom+b:a.top-b-I;const f=g-I-m>=L?L:m;h=Math.max(f,Math.min(g-I-m,h)),u=Math.max(m,Math.min(r-T-m,a.left+a.width/2-T/2));const i=Math.max(14,Math.min(T-14,a.left+a.width/2-u));e.classList.add(y?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(i)}px`)}e.style.left=`${Math.round(u)}px`,e.style.top=`${Math.round(h)}px`}function Re(e){Ka();const s=new Set([e.owner]);c.activeEquipTooltipOwner&&s.add(c.activeEquipTooltipOwner),s.forEach(b=>{document.querySelectorAll(`[data-tt-owner="${b}"].is-selected`).forEach(S=>{S.classList.remove("is-selected"),S.dataset.baseBorderColor&&(S.style.borderColor=S.dataset.baseBorderColor)})}),xe&&(xe.remove(),xe=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,a=document.createElement("div");a.id="equip-stat-tooltip",a.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.ariaLabel??"Details"),a.dataset.tooltipOwner=e.owner,a.style.borderColor=e.borderColor,a.innerHTML=e.html;const r=e.anchorEl.closest(".rpg-window"),g=Array.from(document.querySelectorAll(".rpg-window")).reduce((b,S)=>Math.max(b,parseInt(S.style.zIndex||"50",10)||50),50),m=r&&parseInt(r.style.zIndex||"50",10)||50;a.style.zIndex=String(Math.max(g,m)+25),a.style.visibility="hidden",a.style.left="8px",a.style.top="8px",t.appendChild(a),Ya(a,e.anchorEl,e.preferredSide??"right"),a.style.visibility="visible",e.bindEvents?.(a),xe=a,c.activeEquipTooltipOwner=e.owner,c.activeEquipTooltipKey=e.key}function Xa(e,s,t,a,r,g){Re({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:a,preferredSide:r,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:g})}function Ne(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{c.activeEquipTooltipOwner===s&&x(s)},{passive:!0}))}function Za(e,s,t,a,r,g,m=!1){const{player:b}=s,S=(k,T)=>{const I=ae[k.templateId];if(!I)return;c.inspectedShopOfferId=k.templateId;const W=I.defaultRarity??(k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common"),V=re[W],U=m&&b.inventory.some(y=>y.templateId===k.templateId),w=Jt(k.templateId),u=!!(w&&!Wt(b,w)),h=w?Is[w]:null,B=I.kind==="equipment"&&I.slot&&I.baseStats?at(b,I.baseStats,I.slot,!0):"",R=`
      <div class="equip-tooltip-head">
        ${qe(k.templateId,W,{compact:!0,viewerClassId:b.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${V.color}">${o(I.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Pe(I,b)}
            <span class="gold-pill">${k.price}g</span>
            ${U?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${o(I.description)}</div>
      ${B}
      ${u&&h?`<div class="quest-lock-note">${P("lock","px-icon-xs")} Complete <strong>${o(h.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${k.templateId}" ${u||b.gold<k.price?"disabled":""}>
          ${u?`${P("lock","px-icon-xs")} Quest Locked`:`Buy (${k.price}g)`}
        </button>
      </div>`;Re({owner:t,key:`shop:${k.templateId}`,anchorEl:T,html:R,borderColor:V.color,preferredSide:"right",ariaLabel:I.name,bindEvents:y=>{y.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x(t)}),y.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:k.templateId})})}})},L=a.map(k=>{const T=ae[k.templateId];if(!T)return"";const I=T.defaultRarity??(k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common"),W=re[I],V=Jt(k.templateId),U=!!(V&&!Wt(b,V)),w=m&&b.inventory.some(B=>B.templateId===k.templateId),u=c.activeEquipTooltipOwner===t&&c.inspectedShopOfferId===k.templateId,h=lt(T);return`
        <button
          type="button"
          class="compact-shop-tile${u?" is-selected":""}${U?" is-dimmed":""}"
          data-inspect-shop="${k.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${W.color}"
          style="border-color:${u?"#ffe07d":W.color};"
          title="${o(T.name)} • ${o(h.label)} (${k.price}g)"
        >
          <img src="${be(k.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${U?`<span class="compact-tile-warn">${P("lock","px-icon-xs")}</span>`:w?'<span class="compact-tile-key">✓</span>':""}
          ${Je(T,b.classId,"is-tr")}
          <span class="compact-shop-price">${k.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${r}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${L}</div>
  `,Ne(e,t),Lt(e,s,g),e.querySelectorAll("[data-inspect-shop]").forEach(k=>{k.addEventListener("click",()=>{const T=k.dataset.inspectShop,I=a.find(W=>W.templateId===T);I&&(c.activeEquipTooltipOwner===t&&c.activeEquipTooltipKey===`shop:${T}`?x(t):S(I,k))})}),c.activeEquipTooltipOwner===t&&c.inspectedShopOfferId){const k=a.find(I=>I.templateId===c.inspectedShopOfferId),T=k?e.querySelector(`[data-inspect-shop="${c.inspectedShopOfferId}"]`):null;k&&T?S(k,T):x(t)}}function So(e){Ws[e]&&(c.selectedWorldMapZoneId=e,c.pendingFocusWorldMapTooltip=!0)}const Ie=new Map;function eo(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(a=>a.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Os(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${eo(e).map(a=>`<button type="button" class="bank-split-chip${s===a.qty?" active":""}" data-split-qty="${a.qty}">${a.label}</button>`).join("")}
    </div>`}function to(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const Ls={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let bt="stock",Ze=null,it=null,Cs=null,ze=null,Oe=null,Ge=null,Vt=null,Ut=null,Qt=null;const Xt=new WeakMap;function et(){return ze?Promise.resolve(ze):(Vt||(Vt=es(()=>import("./socialPanel-D3CwuBaK.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(ze=e,e))),Vt)}function tt(){return Oe?Promise.resolve(Oe):(Ut||(Ut=es(()=>import("./skillingPanel-C7ocAJpK.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(Oe=e,e))),Ut)}function nt(){return Ge?Promise.resolve(Ge):(Qt||(Qt=es(()=>import("./atlasPanel-D4zv2iJ2.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(Ge=e,e))),Qt)}function _o(){const e=()=>{nt(),tt(),et()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function he(e,s,t,a,r,g){if(Xt.set(e,{modal:s,ctx:t}),a){g(a,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${o(so(s))}…</div>`),r().then(m=>{delete e.dataset.lazyLoading;const b=Xt.get(e);!e.isConnected||!b||b.modal!==s||g(m,e,b.ctx)})}function so(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function wo(e,s,t){switch(Xt.set(e,{modal:s,ctx:t}),s){case"character":oo(e,t);break;case"inventory":we(e,t);break;case"bank":rt(e,t);break;case"market":he(e,s,t,Ge,nt,(a,r,g)=>a.renderMarket(r,g));break;case"talents":co(e,t);break;case"jobs":uo(e,t);break;case"quests":io(e,t);break;case"dialogue":no(e,t);break;case"quest_complete":ro(e,t);break;case"forge":js(e,t);break;case"spells":Et(e,t);break;case"skills":he(e,s,t,Oe,tt,(a,r,g)=>a.renderSkills(r,g));break;case"slayer":he(e,s,t,Ge,nt,(a,r,g)=>a.renderSlayer(r,g));break;case"world_map":he(e,s,t,Ge,nt,(a,r,g)=>a.renderWorldMap(r,g));break;case"pets":he(e,s,t,Ge,nt,(a,r,g)=>a.renderPets(r,g));break;case"cooking":he(e,s,t,Oe,tt,(a,r,g)=>a.renderCooking(r,g));break;case"smithing":he(e,s,t,Oe,tt,(a,r,g)=>a.renderSmithing(r,g));break;case"herblore":he(e,s,t,Oe,tt,(a,r,g)=>a.renderHerblore(r,g));break;case"runecrafting":he(e,s,t,Oe,tt,(a,r,g)=>a.renderRunecrafting(r,g));break;case"skilling_vendor":he(e,s,t,Oe,tt,(a,r,g)=>a.renderSkillingVendor(r,g));break;case"party":he(e,s,t,ze,et,(a,r,g)=>a.renderPartyAndPq(r,g));break;case"guild":he(e,s,t,ze,et,(a,r,g)=>a.renderGuild(r,g));break;case"friends":he(e,s,t,ze,et,(a,r,g)=>a.renderFriends(r,g));break;case"inspect":he(e,s,t,ze,et,(a,r,g)=>a.renderInspect(r,g));break;case"trade":he(e,s,t,ze,et,(a,r,g)=>a.renderTrade(r,g));break;case"codex":he(e,s,t,Ge,nt,(a,r,g)=>a.renderCodex(r,g));break;case"chat":he(e,s,t,ze,et,(a,r,g)=>a.renderChat(r,g));break;case"merchant":ft(e,t);break;case"settings":Ds(e,t);break}}function Ms(e,s,t){const a=e.equipment[s];if(!a){const m=be(zs[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${Ae[s]} (Empty)"
        aria-label="${Ae[s]} Empty"
      >
        <img src="${m}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${Ua[s]}</span>
      </button>`}const r=re[a.rarity],g=lt(a);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${r.color}"
      style="border-color: ${t?"#ffe07d":r.color};"
      title="${o(a.name)}${a.upgradeLevel>0?` +${a.upgradeLevel}`:""} • ${o(g.label)}"
      aria-label="${o(a.name)} (${o(g.label)})"
    >
      <img src="${be(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${Je(a,e.classId)}
      ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
    </button>`}function ao(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${Ae[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${Ae[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const a=re[t.rarity],r=De(t),g=t.setId??ae[t.templateId]?.setId,m=g?`<span class="set-tag-pill" style="color:${je[g].color}">${o(je[g].name)}</span>`:"";return{borderColor:a.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${a.color}99;">
          <img src="${be(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${Je(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${a.color}">${o(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${a.color}">${a.label}</span>
            ${Pe(t,e)}
            <span class="equip-slot-tag">${Ae[s]}</span>
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?o(t.description):Me(r)}</div>
      ${ot(t,!0)}
      <div class="item-meta-pills">${Ct(t)}${m}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Gt(e,s,t,a){const{html:r,borderColor:g}=ao(s.player,t),m=Yt.includes(t)?"right":"left";Xa("character",a,r,g,m,b=>{b.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{x("character")}),b.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("inventory")}),b.querySelector("[data-unequip]")?.addEventListener("click",()=>{x("character"),s.send({type:"unequip_slot",slot:t})})}),Ne(e,"character")}function oo(e,s){const{player:t,compactPhone:a,characterSubTab:r}=s,g=As(t),m=dt[t.classId],b=t.subClass?Te[t.subClass]:null,S=Ps(t),L=ka(t).length,k=Sa(t),T=_a(t.toolBelt).length,I=`
    <div class="talents-tabs char-tabs-3" role="tablist">
      <button type="button" role="tab" aria-selected="${r==="gear"?"true":"false"}" class="talents-tab-btn${r==="gear"?" active":""}" data-char-subtab="gear">${P("sword_cross","px-icon-xs")} Gear</button>
      <button type="button" role="tab" aria-selected="${r==="belt"?"true":"false"}" class="talents-tab-btn${r==="belt"?" active":""}" data-char-subtab="belt">${P("node_anvil","px-icon-xs")} Belt (${T}/7)</button>
      <button type="button" role="tab" aria-selected="${r==="style"?"true":"false"}" class="talents-tab-btn${r==="style"?" active":""}" data-char-subtab="style">${P("sparkle","px-icon-xs")} Style (${L}/${zt.length})</button>
    </div>
  `;if(r==="belt"){c.activeEquipTooltipOwner==="character"&&x("character");const y=wa.map(f=>{const i=qa[f],n=t.toolBelt?.[f],$=n?re[n.rarity]:null,M=n?ae[n.templateId]?.toolTier??1:0;return`
        <div class="belt-slot-card" style="border-color:${n?`${$.color}66`:"rgba(255,255,255,0.1)"}; background:${n?"rgba(28,22,16,0.9)":"rgba(18,14,12,0.52)"};">
          <div class="belt-slot-top">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${n?$.color:"#475569"}; opacity:${n?1:.42}; flex-shrink:0;">
              <img src="${be(n?n.templateId:i.placeholderIcon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="belt-slot-meta">
              <div class="belt-slot-name" style="color:${n?$.color:"var(--ink-muted)"};" title="${o(n?n.name:i.shortLabel)}">
                ${o(n?n.name:i.shortLabel)}
              </div>
              <div class="belt-slot-sub">
                ${n?`${i.skillName} · Tier ${M}`:`Empty ${i.shortLabel} slot`}
              </div>
            </div>
          </div>
          ${n?`<div class="belt-slot-foot">
                   <span style="font-size:0.6rem; color:#86efac; font-weight:700;">Auto-drawn ✓</span>
                   <button type="button" class="btn-secondary btn-xs" data-belt-remove="${f}" title="Move back to Backpack">To Bag</button>
                 </div>`:""}
        </div>`}).join("");e.innerHTML=`
      ${I}
      <div style="font-size:0.68rem; color:var(--ink-muted); margin-bottom:6px; line-height:1.3;">
        Equipped gathering tools auto-draw while skilling — your combat weapon stays equipped. Tap any tool in <strong>Bag</strong> → <strong>To Tool Belt</strong>.
      </div>
      <div class="belt-slot-grid">${y}</div>
    `,e.querySelectorAll("[data-char-subtab]").forEach(f=>{f.addEventListener("click",()=>{s.onSetCharacterSubTab(f.dataset.charSubtab)})}),e.querySelectorAll("[data-belt-remove]").forEach(f=>{f.addEventListener("click",()=>{const i=f.dataset.beltRemove;i&&s.send({type:"tool_belt_remove",slot:i})})});return}if(r==="style"){c.activeEquipTooltipOwner==="character"&&x("character");const y=t.cosmetics?.hairStyle??"classic",f=t.cosmetics?.hairColor??"",i=t.cosmetics?.cloakTint??null,n=t.cosmetics?.titleId??null,$=La.map(p=>`<button type="button" class="style-chip-btn${y===p.id?" active":""}" data-cosmetic-hair-style="${p.id}">${o(p.label)}</button>`).join(""),M=Ca.map(p=>`<button type="button" class="style-swatch-btn${f===p.hex?" active":""}" data-cosmetic-hair-color="${p.hex??""}" style="background:${p.hex??"#666"};" title="Hair: ${o(p.label)}" aria-label="${o(p.label)}"></button>`).join(""),d=Ma.map(p=>`<button type="button" class="style-swatch-btn${(i??"")===(p.hex??"")?" active":""}${p.hex?"":" is-reset"}" data-cosmetic-cloak="${p.hex??""}" style="${p.hex?`background:${p.hex};`:""}" title="Cloak Dye: ${o(p.label)}" aria-label="${o(p.label)}">${p.hex?"":"↺"}</button>`).join(""),_=[`<button type="button" class="title-badge-btn${n?"":" active"}" data-cosmetic-title="">No Title</button>`,...zt.map(p=>{const C=p.isUnlocked(t),O=n===p.id;return`
          <button
            type="button"
            class="title-badge-btn${O?" active":""}${C?"":" is-locked"}"
            data-cosmetic-title="${p.id}"
            ${C?"":"disabled"}
            style="${C?`border-color:${p.badgeColor}66;`:""}"
            title="${o(C?`${p.label} — Tap to display above your hero`:`Locked: ${p.unlockHint}`)}"
          >
            <span style="color:${C?p.badgeColor:"var(--ink-muted)"}; font-weight:700;">${C?`«${o(p.label)}»`:`${P("lock","px-icon-xs")} ${o(p.label)}`}</span>
            <small>${C?O?"Equipped ✓":"Equip":o(p.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${I}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${o(t.name)}</strong>
          <div class="item-stats-line">${k?`<span style="color:${k.badgeColor}; font-weight:700;">«${o(k.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${$}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${M}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${d}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${L}/${zt.length})</h3>
        <div class="titles-grid">${_}</div>
      </div>
    `;const l=e.querySelector("#paper-doll-canvas");l&&_t(l,t),e.querySelectorAll("[data-char-subtab]").forEach(p=>{p.addEventListener("click",()=>{s.onSetCharacterSubTab(p.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(p=>{p.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:p.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(p=>{p.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:p.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(p=>{p.addEventListener("click",()=>{const C=p.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:C||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(p=>{p.addEventListener("click",()=>{const C=p.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:C||null})})});return}!a&&c.activeEquipTooltipOwner==="character"&&x("character");const W=a?Yt.map(y=>Ms(t,y,c.inspectedEquipSlot===y)).join(""):Yt.map(y=>ws(t,y)).join(""),V=a?ks.map(y=>Ms(t,y,c.inspectedEquipSlot===y)).join(""):ks.map(y=>ws(t,y)).join(""),U=g.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${g.activeSets.map(y=>{const i=je[y.id].tiers.map(n=>`<span class="set-tier-chip ${y.equippedCount>=n.pieces?"active":"inactive"}">(${n.pieces}pc) ${o(n.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${y.color}">${o(y.name)} (${y.equippedCount}/${y.totalPieces})</strong>
                    <div class="set-tier-chips">${i}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",w=wt.map(y=>`<div class="stat-box"><span>${qt[y].label}</span><strong>${S[y]}</strong></div>`).join(""),u=["Bossing","Farming","Skilling"],h=(y,f)=>{const i=t.loadouts?.[y]??null,n=i?.name??u[y]??`Set ${y+1}`;c.inspectedLoadoutSlot=y;const $=i?.equipmentNames?Object.entries(i.equipmentNames).filter(([,l])=>!!l):[],M=$.length>0?$.map(([l,p])=>`<div class="loadout-tt-row"><span>${o(Ae[l]??l)}</span><strong>${o(p)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',d=i?.actionBars?.length??0,_=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${y+1}: ${o(n)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${M}</div>
      ${d>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${d} action bar${d===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${o(n)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${i?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${i?"Save &amp; Rename":"Save Current"}</button>
        ${i?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;Re({owner:"character",key:`loadout:${y}`,anchorEl:f,html:_,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${y+1}`,bindEvents:l=>{l.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("character")}),l.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{x("character"),s.send({type:"apply_loadout",slot:y})});const p=l.querySelector("#btn-loadout-tt-save");p?.addEventListener("click",()=>{const O=l.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(i&&p.dataset.confirmed!=="1"){p.dataset.confirmed="1",p.textContent="Confirm Overwrite?",p.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:y,name:O||void 0})});const C=l.querySelector("#btn-loadout-tt-delete");C?.addEventListener("click",()=>{if(C.dataset.confirmed!=="1"){C.dataset.confirmed="1",C.textContent="Confirm Delete?";return}x("character"),s.send({type:"delete_loadout",slot:y})})}})},B=Array.from({length:Ea},(y,f)=>{const i=t.loadouts?.[f]??null,n=i?.name??u[f]??`Set ${f+1}`,$=i?Object.keys(i.equipmentIds??{}).length:0,M=c.activeEquipTooltipOwner==="character"&&c.inspectedLoadoutSlot===f;return`
      <div class="loadout-slot-card${i?" is-saved":""}${M?" is-selected":""}">
        <button
          type="button"
          class="loadout-slot-preview-btn"
          data-inspect-loadout="${f}"
          data-tt-anchor="1"
          data-tt-owner="character"
          title="Tap to preview gear, rename, or delete loadout #${f+1}"
        >
          <div class="loadout-slot-head">
            <span class="loadout-slot-num">${f+1}</span>
            <strong class="loadout-slot-name">${o(n)}</strong>
          </div>
          <div class="loadout-slot-count">${i?`${$} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${f}" ${i?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${f}" data-has-preset="${i?"1":"0"}" title="${i?"Overwrite saved gear & action bars in slot "+(f+1):"Save current worn gear & action bars into slot "+(f+1)}">Save</button>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${I}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${a?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${W}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${o(t.guildTag)}]</span> `:""}${o(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level} ${b?`<span style="color:${b.color}; font-weight:700;">${o(b.name)}</span>`:yt(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${o(m.name)} path)</span>`:o(m.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${_s(Qe.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${V}</div>
        </div>
      </div>
      <div class="char-landscape-right">
        ${U}
        <div>
          <div class="stats-summary">
            <div class="stat-box"><span>${t.classId==="wizard"?"MAGIC":"ATTACK"}</span><strong>${t.classId==="wizard"?g.magicPower:g.attackPower}</strong></div>
            <div class="stat-box"><span>DEFENSE</span><strong>${g.defense}</strong></div>
            <div class="stat-box"><span>CRIT</span><strong>${g.critChance}%</strong></div>
            <div class="stat-box"><span>${t.classId==="knight"?"MELEE LV":t.classId==="wizard"?"MAGIC LV":"DIST LV"}</span><strong>Lv.${g.primarySkillLevel}</strong></div>
          </div>
        </div>
        <div class="char-core-strip">
          <div class="stats-summary">${w}</div>
          ${(t.unspentAp??0)>0?`<button type="button" class="btn-secondary btn-xs char-ap-cta" data-goto-talents="1">Spend ${t.unspentAp} Stat Pts →</button>`:""}
        </div>
        <div class="loadout-presets-card">
          <div class="loadout-presets-head">
            <strong>Gear Loadout Presets</strong>
            <span>Tap preset to preview, rename, or delete</span>
          </div>
          <div class="loadout-presets-grid">${B}</div>
        </div>
      </div>
    </div>
  `;const R=e.querySelector("#paper-doll-canvas");if(R&&_t(R,t),e.querySelectorAll("[data-char-subtab]").forEach(y=>{y.addEventListener("click",()=>{s.onSetCharacterSubTab(y.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",y=>{const f=Wa(t.classId),i=f.indexOf(Qe.pose);Qe.pose=f[(i+1)%f.length],y.currentTarget.textContent=`Pose: ${_s(Qe.pose)}`,R&&_t(R,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Qe.flip=!Qe.flip,R&&_t(R,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(y=>{y.addEventListener("click",f=>{f.stopPropagation();const i=y.dataset.inspectSlot;if(c.inspectedEquipSlot===i&&c.activeEquipTooltipOwner==="character"){x("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(n=>{const $=n===y;n.classList.toggle("is-selected",$),$?n.style.borderColor="#ffe07d":n.dataset.baseBorderColor?n.style.borderColor=n.dataset.baseBorderColor:n.style.removeProperty("border-color")}),c.inspectedEquipSlot=i,Gt(e,s,i,y)})}),a&&c.inspectedEquipSlot&&c.activeEquipTooltipOwner==="character"){const y=e.querySelector(`[data-inspect-slot="${c.inspectedEquipSlot}"]`);if(y){const f=y.getBoundingClientRect();f.width>0&&f.height>0?Gt(e,s,c.inspectedEquipSlot,y):requestAnimationFrame(()=>{c.inspectedEquipSlot&&y.isConnected&&Gt(e,s,c.inspectedEquipSlot,y)})}else x("character")}e.querySelectorAll("[data-unequip]").forEach(y=>{y.addEventListener("click",()=>s.send({type:"unequip_slot",slot:y.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(y=>{y.addEventListener("click",()=>{const f=Number(y.dataset.inspectLoadout);Number.isFinite(f)&&(c.activeEquipTooltipOwner==="character"&&c.activeEquipTooltipKey===`loadout:${f}`?x("character"):h(f,y))})}),e.querySelectorAll("[data-save-loadout]").forEach(y=>{y.addEventListener("click",()=>{const f=Number(y.dataset.saveLoadout);if(Number.isFinite(f)){if(y.dataset.hasPreset==="1"&&y.dataset.confirmed!=="1"){y.dataset.confirmed="1",y.textContent="Overwrite?",y.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:f})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(y=>{y.addEventListener("click",()=>{const f=Number(y.dataset.applyLoadout);Number.isFinite(f)&&(x("character"),s.send({type:"apply_loadout",slot:f}))})})}function we(e,s){const{player:t,compactPhone:a,isBankOpen:r}=s,[g,m]=Ht(t),b=t.questItems??[],S=c.bagSearchQuery.trim().toLowerCase(),L=c.bagSubTab,k=Rs(t.resourcePouches),T=t.inventory.length>=bs,I=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${L==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${L==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Bag</span>
        <span class="bag-inv-tab-pill" style="${T?"color:#fca5a5; border-color:rgba(248,113,113,0.6);":""}">${t.inventory.length}/${bs}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${L==="pouches"?"true":"false"}"
        class="bag-inv-tab-btn${L==="pouches"?" active":""}"
        data-bag-subtab="pouches"
      >
        <span>Pouches</span>
        <span class="bag-inv-tab-pill">${k}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${L==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${L==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${P("scroll","px-icon-xs")} Quest</span>
        ${b.length>0?`<span class="bag-inv-tab-pill">${b.length}</span>`:""}
      </button>
    </div>
  `,W=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(w=>{w.addEventListener("click",()=>{const u=w.dataset.bagSubtab;!u||u===c.bagSubTab||(c.bagSubTab=u,x("inventory"),we(e,s))})})};if(L==="pouches"){const w=xa.map(u=>{const h=Aa[u],B=t.skills?.[h.skillKey]?.level??1,{capacity:R,nextTierLevel:y,nextCapacity:f}=Pa(B),i=Ra(t.resourcePouches,u),n=Math.min(100,Math.round(i/Math.max(1,R)*100)),$=Object.entries(t.resourcePouches?.[u]??{}).filter(([,d])=>d>0),M=$.length>0?$.map(([d,_])=>{const l=ae[d],p=l?re[l.defaultRarity??"common"].color:"#e2e8f0";return`
                  <span class="cook-ing-chip ok" style="border-color:${p}66; color:${p};">
                    <img src="${be(d)}" alt="" class="cook-ing-icon" draggable="false" />
                    ${o(l?.name??d)} ×${_}
                  </span>`}).join(""):`<span style="font-size:0.66rem; color:var(--ink-muted);">Empty — auto-fills when ${h.skillLabel.toLowerCase()}!</span>`;return`
        <div class="panel-card" style="padding:7px 9px; border-color:${h.color}55; display:flex; flex-direction:column; gap:5px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
            <strong style="color:${h.color}; font-size:0.78rem;">${o(h.name)} <span style="color:#f8fafc;">(${i}/${R})</span></strong>
            <span style="font-size:0.64rem; color:var(--ink-muted);">${h.skillLabel} Lv.${B}${y?` · Lv.${y} → ${f} cap`:" · MAX cap"}</span>
          </div>
          <div class="skill-xp-track" style="height:5px;">
            <div class="skill-xp-fill" style="width:${n}%; background:${h.color};"></div>
          </div>
          <div class="cook-ing-row" style="margin:0;">${M}</div>
          <div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:2px;">
            ${r?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-bank="${u}" ${i===0?"disabled":""}>Deposit to Bank (${i})</button>`:""}
            <button type="button" class="btn-secondary btn-xs" data-pouch-empty="${u}" ${i===0?"disabled":""}>Empty to Bag</button>
          </div>
        </div>`}).join("");e.innerHTML=`
      ${I}
      <div style="display:flex; flex-direction:column; gap:6px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
          <span style="font-size:0.66rem; color:var(--ink-muted);">Auto-fills on gather • Feeds Cooking &amp; Smithing • Tools live in <strong>Character → Belt</strong></span>
          ${r?'<button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-skilling-deposit-raw">Deposit All Raw</button>':""}
        </div>
        ${w}
      </div>
    `,W(),e.querySelectorAll("[data-pouch-empty]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.pouchEmpty;h&&s.send({type:"pouch_empty_to_bag",pouch:h})})}),e.querySelectorAll("[data-pouch-bank]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.pouchBank;h&&s.send({type:"pouch_deposit_bank",pouch:h})})}),e.querySelector("#btn-skilling-deposit-raw")?.addEventListener("click",()=>{s.send({type:"bank_deposit_resources"})});return}if(L==="quest"){const w=(h,B)=>{const R=h.quantity>1?` ×${h.quantity}`:"",y=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${be(h.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${o(h.name)}${R}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${o(h.description)}</div>
      `;c.inspectedBagItemId=null,c.inspectedQuestPouchId=h.id,Re({owner:"inventory",key:`qp:${h.id}`,anchorEl:B,html:y,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:h.name,bindEvents:f=>{f.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")})}})},u=b.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:a||r?`<div class="compact-icon-grid">${b.map(h=>{const B=c.inspectedQuestPouchId===h.id&&c.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${B?" is-selected":""}"
                    data-inspect-qp="${h.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="#d6a84c"
                    style="border-color:${B?"#ffe07d":"#d6a84c"};"
                    title="${o(h.name)} • Quest Item (Cannot be banked)"
                    aria-label="${o(h.name)} (Quest Item)"
                  >
                    <img src="${be(h.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    ${h.quantity>1?`<span class="compact-tile-qty">×${h.quantity}</span>`:""}
                  </button>`}).join("")}</div>`:`<div class="quest-inv-list">${b.map(h=>`
                  <div class="quest-inv-card" title="${o(h.description)}">
                    <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                      <img src="${be(h.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    </div>
                    <div class="quest-inv-card-body">
                      <div class="quest-inv-card-head">
                        <strong>${o(h.name)}${h.quantity>1?` ×${h.quantity}`:""}</strong>
                        <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                      </div>
                      <div class="quest-inv-card-desc">${o(h.description)}</div>
                    </div>
                  </div>`).join("")}</div>`;if(e.innerHTML=`
      ${I}
      ${r?`<div class="quest-inv-nonbank-banner" role="status">
               ${P("lock","px-icon-xs")}
               <span>Quest items stay in your Quest tab and cannot be banked.</span>
             </div>`:`<div class="quest-inv-header">
               <h3 class="section-heading" style="margin:0;">Quest Items</h3>
               <span class="quest-inv-note">Separate from Bag • Cannot be banked, sold, or traded</span>
             </div>`}
      ${u}
    `,W(),Ne(e,"inventory"),e.querySelectorAll("[data-inspect-qp]").forEach(h=>{h.addEventListener("click",()=>{const B=h.dataset.inspectQp;if(c.activeEquipTooltipOwner==="inventory"&&c.activeEquipTooltipKey===`qp:${B}`){x("inventory");return}const R=b.find(y=>y.id===B);R&&w(R,h)})}),c.activeEquipTooltipOwner==="inventory"&&c.inspectedQuestPouchId){const h=b.find(R=>R.id===c.inspectedQuestPouchId),B=h?e.querySelector(`[data-inspect-qp="${h.id}"]`):null;h&&B?w(h,B):x("inventory")}return}const V=(w,u)=>{if(w.kind==="quest")return!1;if(u&&c.bagRarityFilter!=="all"){const h=vs.indexOf(c.bagRarityFilter);if(vs.indexOf(w.rarity)<h)return!1}return S?w.name.toLowerCase().includes(S)||w.description.toLowerCase().includes(S)||w.rarity.toLowerCase().includes(S):!0};if(r){const w=s.bankVaultTab==="shared",u=new Set(t.inventory.filter(d=>!d.locked&&d.kind!=="quest").map(d=>d.id));for(const d of Array.from(ge))u.has(d)||ge.delete(d);const h=(d,_)=>{const l=re[d.rarity],p=d.kind==="equipment"?De(d):{},C=d.kind==="equipment"?Me(p):o(d.description),O=d.quantity>1?` ×${d.quantity}`:"",A=d.upgradeLevel>0?` +${d.upgradeLevel}`:"",G=d.kind==="equipment"&&d.slot?at(t,p,d.slot,!0):"",D=Math.max(1,Math.min(d.quantity,Ie.get(`bag:${d.id}`)??d.quantity));Ie.set(`bag:${d.id}`,D);const Y=w?ct(d,D):0,j=!w||t.gold>=Y,de=`
        <div class="equip-tooltip-head">
          ${qe(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,quantity:d.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${l.color}">${d.locked?`${P("lock","px-icon-xs")} `:""}${o(d.name)}${A}${O}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Pe(d,t)}
              <span class="item-rarity-pill" style="color:${l.color}">${l.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${C}</div>
        ${G}
        ${ot(d,!0)}
        ${d.locked?"":Os(d.quantity,D)}
        ${w&&!d.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${j?"#fde68a":"#fca5a5"}; margin-top:4px;">${P("coin","px-icon-xs")} Account Transfer Fee: <strong>${Y}g</strong>${j?"":` (Have ${t.gold}g)`}</div>`:""}
        ${d.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${d.id}">${P("unlock","px-icon-xs")} Unlock</button>
               </div>`:w?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${d.id}" ${j?"":"disabled"}>
                     Send${d.quantity>1?` ×${D}`:""} to Shared Vault (-${Y}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${d.id}">Deposit${d.quantity>1?` ×${D}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${d.id}" title="Lock item so Deposit All keeps it safe">${P("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;Re({owner:"inventory",key:`bank-bag:${d.id}`,anchorEl:_,html:de,borderColor:l.color,preferredSide:"vertical",ariaLabel:d.name,highlightAnchor:!!(d.locked||w),bindEvents:ee=>{let Q=D;const oe=ie=>{if(Q=Math.max(1,Math.min(d.quantity,ie)),Ie.set(`bag:${d.id}`,Q),ee.querySelectorAll("[data-split-qty]").forEach(ce=>{ce.classList.toggle("active",Number(ce.dataset.splitQty)===Q)}),w){const ce=ct(d,Q),ke=t.gold>=ce,ne=ee.querySelector("[data-tt-fee-line]");ne&&(ne.style.color=ke?"#fde68a":"#fca5a5",ne.innerHTML=`${P("coin","px-icon-xs")} Account Transfer Fee: <strong>${ce}g</strong>${ke?"":` (Have ${t.gold}g)`}`);const me=ee.querySelector("[data-tt-shared-deposit]");me&&(me.disabled=!ke,me.textContent=`Send${d.quantity>1?` ×${Q}`:""} to Shared Vault (-${ce}g)`)}else{const ce=ee.querySelector("[data-tt-deposit]");ce&&(ce.textContent=`Deposit${d.quantity>1?` ×${Q}`:""}`)}};ee.querySelectorAll("[data-split-qty]").forEach(ie=>{ie.addEventListener("click",()=>{oe(Number(ie.dataset.splitQty))})}),ee.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ge.delete(d.id),x("inventory"),we(e,s)}),ee.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{ge.delete(d.id),Ie.delete(`bag:${d.id}`),x("inventory"),s.send({type:"bank_deposit",itemId:d.id,quantity:Q})}),ee.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{ge.delete(d.id),Ie.delete(`bag:${d.id}`),x("inventory"),s.send({type:"shared_bank_deposit",itemId:d.id,quantity:Q})}),ee.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{ge.delete(d.id),x("inventory"),s.send({type:"toggle_lock_item",itemId:d.id})})}})},B=t.inventory.filter(d=>V(d,!1)),R=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':B.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${o(c.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${B.map(d=>{const _=re[d.rarity],l=lt(d),p=!w&&ge.has(d.id),C=w?` • Transfer Fee ${ct(d,d.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${p?" is-bank-picked":""}${d.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${d.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${_.color}"
                    style="border-color:${p?"#4ade80":_.color};"
                    title="${o(d.name)} • ${o(l.label)}${C}${d.locked?" (Locked)":""}"
                    aria-label="${o(d.name)} (${o(l.label)})"
                  >
                    <img src="${be(d.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${p?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${d.locked?`<span class="compact-tile-lock" aria-hidden="true">${P("lock","px-icon-xs")}</span>`:""}
                    ${d.upgradeLevel>0?`<span class="compact-tile-upg">+${d.upgradeLevel}</span>`:""}
                    ${d.quantity>1?`<span class="compact-tile-qty">×${d.quantity}</span>`:Je(d,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,y=ge.size,f=u.size,i=!!S,n=c.bagSearchOpen||i,$='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>';e.innerHTML=`
      ${I}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${w?"Shared Vault":"Banking"}</span>
        <span class="bank-mode-meta">${w?`${P("coin","px-icon-xs")} ${t.gold}g`:`${P("lock","px-icon-xs")} Locked safe`}</span>
        <button type="button" id="btn-bag-search-toggle" class="bag-search-toggle-btn${n?" is-active":""}" title="${n?"Hide search":"Search bag"}" aria-label="Search Backpack" aria-expanded="${n?"true":"false"}">
          ${$}${i?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
        </button>
      </div>
      ${n?`<div class="bag-search-bar">
               <input
                 id="bag-search-input"
                 class="bag-search-input"
                 type="text"
                 placeholder="Search bag..."
                 value="${o(c.bagSearchQuery)}"
                 aria-label="Search Backpack"
               />
               ${c.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
             </div>`:""}
      ${R}
      ${w?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${y>0?`<strong>${y}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${y>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${y===0?"disabled":""}>
                   ${y>0?`Deposit (${y})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${f===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${f})
                 </button>
               </div>
             </div>`}
    `,W(),Ne(e,"inventory"),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{n?(c.bagSearchOpen=!1,c.bagSearchQuery=""):c.bagSearchOpen=!0,x("inventory"),we(e,s),c.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const M=e.querySelector("#bag-search-input");if(M?.addEventListener("input",()=>{const d=M.selectionStart??M.value.length;c.bagSearchQuery=M.value,x("inventory"),we(e,s);const _=e.querySelector("#bag-search-input");_&&(_.focus(),_.setSelectionRange(d,d))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{c.bagSearchQuery="",x("inventory"),we(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.bankBagTile,l=t.inventory.find(O=>O.id===_);if(!l)return;if(w||l.locked){c.activeEquipTooltipOwner==="inventory"&&c.activeEquipTooltipKey===`bank-bag:${_}`?x("inventory"):h(l,d);return}ge.has(_)?ge.delete(_):ge.add(_);const p=e.closest(".rpg-window-scroll"),C=p?.scrollTop??0;if(we(e,s),p&&(p.scrollTop=C),ge.size===1){const[O]=Array.from(ge),A=t.inventory.find(D=>D.id===O),G=e.querySelector(`[data-bank-bag-tile="${O}"]`);A&&G&&h(A,G)}else x("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{ge.clear(),x("inventory"),we(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const d=Array.from(ge);d.length!==0&&(ge.clear(),x("inventory"),d.length===1?s.send({type:"bank_deposit",itemId:d[0]}):s.send({type:"bank_deposit_batch",itemIds:d}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{ge.clear(),x("inventory"),s.send({type:"bank_deposit_all"})}),c.activeEquipTooltipOwner==="inventory"&&c.activeEquipTooltipKey?.startsWith("bank-bag:")){const d=c.activeEquipTooltipKey.slice(9),_=t.inventory.find(p=>p.id===d),l=_?e.querySelector(`[data-bank-bag-tile="${d}"]`):null;_&&l&&(w||_.locked||ge.size===1)?h(_,l):x("inventory")}return}if(a){const w=(i,n)=>{const $=re[i.rarity],M=i.kind==="equipment"?De(i):{},d=i.kind==="equipment"?Me(M):o(i.description),_=i.quantity>1?` ×${i.quantity}`:"",l=i.upgradeLevel>0?` +${i.upgradeLevel}`:"",p=i.kind==="tool"?"Tool • Weapon":$.label,C=ae[i.templateId],O=i.kind==="consumable"&&!!(C?.healHp||C?.healMp||C?.foodBuff),A=O&&g===i.templateId,G=O&&m===i.templateId,D=i.reqStats??C?.reqStats,Y=ut(t,i),j=Y.ok&&i.kind==="equipment"&&D?`<div class="item-req-line met">Req: ${wt.filter(ne=>(D[ne]??0)>0).map(ne=>`${D[ne]} ${qt[ne].label}`).join(" • ")} ✓</div>`:"",de=Y.ok?j:Y.reasons.map(ne=>`<div class="item-req-line unmet">! ${o(ne)}</div>`).join(""),ee=i.setId??C?.setId,Q=ee?`<span class="set-tag-pill" style="color:${je[ee].color}">${o(je[ee].name)} Set</span>`:"",oe=Ct(i),ie=i.kind==="equipment"&&i.slot?at(t,M,i.slot,!0):"",ce=Y.isEquippable,ke=`
        <div class="equip-tooltip-head">
          ${qe(i.templateId,i.rarity,{upgradeLevel:i.upgradeLevel,quantity:i.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${$.color}">${i.locked?`${P("lock","px-icon-xs")} `:""}${o(i.name)}${l}${_}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Pe(i,t)}
              <span class="item-rarity-pill" style="color:${$.color}">${p}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${d}</div>
        ${ie}
        ${ot(i,!1)}
        ${de}
        ${oe||Q?`<div class="item-meta-pills">${oe}${Q}</div>`:""}
        <div class="equip-tooltip-actions">
          ${gs(i.templateId)?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-stow-tool="${i.id}">To Tool Belt</button>`:""}
          ${ce?`<button type="button" class="btn-primary btn-xs${Y.ok?"":" is-equip-blocked"}" data-equip="${i.id}">Equip</button>`:""}
          ${i.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${i.id}">Use</button>`:""}
          ${O?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${A?" is-bound":""}" data-bind-quick="0:${i.templateId}">${A?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${O?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${G?" is-bound":""}" data-bind-quick="1:${i.templateId}">${G?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${i.locked?" is-locked":""}" data-toggle-lock="${i.id}" title="${i.locked?"Unlock item":"Lock item to prevent selling or trading"}">${i.locked?`${P("lock","px-icon-xs")} Locked`:`${P("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${i.id}" ${i.locked?'disabled title="Unlock item first"':""}>Sell (${i.sellValue+i.upgradeLevel*15}g)</button>
        </div>
      `;c.inspectedQuestPouchId=null,c.inspectedBagItemId=i.id,Re({owner:"inventory",key:`bag:${i.id}`,anchorEl:n,html:ke,borderColor:$.color,preferredSide:"left",ariaLabel:i.name,bindEvents:ne=>{ne.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")}),ne.querySelector("[data-stow-tool]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"tool_belt_stow",itemId:i.id})}),ne.querySelector("[data-equip]")?.addEventListener("click",()=>{const me=ut(t,i);if(!me.ok){Ss(i,me.reasons);return}x("inventory"),s.send({type:"equip_item",itemId:i.id})}),ne.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:i.id})}),ne.querySelectorAll("[data-bind-quick]").forEach(me=>{me.addEventListener("click",()=>{const[We,Ke]=me.dataset.bindQuick.split(":"),Fe=Number(We),ue=[...Ht(t)];(Fe===0||Fe===1)&&(ue[Fe]=Ke,s.send({type:"set_quick_consumables",slots:ue}))})}),ne.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:i.id})}),ne.querySelector("[data-sell]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"sell_item",itemId:i.id})})}})},u=!!(S||c.bagRarityFilter!=="all"),h=c.bagSearchOpen||u,B='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',R=h?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${o(c.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${c.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(i=>{const n=i==="all"?"All":`${re[i].label}+`;return`<button type="button" class="bag-rarity-pill${c.bagRarityFilter===i?" active":""}" data-bag-rarity-filter="${i}">${n}</button>`}).join("")}
        </div>
      </div>
    `:"",y=t.inventory.filter(i=>V(i,!0)),f=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':y.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${y.map(i=>{const n=re[i.rarity],$=ae[i.templateId],M=lt(i),d=i.kind==="consumable"&&!!($?.healHp||$?.healMp||$?.foodBuff),_=d&&g===i.templateId?"Q":d&&m===i.templateId?"E":"",l=ut(t,i),p=l.isEquippable&&!l.ok,C=c.inspectedBagItemId===i.id&&c.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${C?" is-selected":""}${i.locked?" is-item-locked":""}"
                    data-inspect-bag="${i.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${n.color}"
                    style="border-color:${C?"#ffe07d":n.color};"
                    title="${o(i.name)} • ${o(M.label)}${i.locked?" (Locked)":""}"
                    aria-label="${o(i.name)} (${o(M.label)})"
                  >
                    <img src="${be(i.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${_?`<span class="compact-tile-key">${_}</span>`:p?'<span class="compact-tile-warn">!</span>':""}
                    ${i.locked?`<span class="compact-tile-lock" aria-hidden="true">${P("lock","px-icon-xs")}</span>`:""}
                    ${i.upgradeLevel>0?`<span class="compact-tile-upg">+${i.upgradeLevel}</span>`:""}
                    ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:Je(i,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${I}
      <div class="bag-toolbar-row">
        ${mt(t,!0)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${h?" is-active":""}"
            title="${h?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${h?"true":"false"}"
          >
            ${B}${u?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${R}
      ${ht(t)}
      ${f}
    `,Ne(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.inspectBag;if(c.activeEquipTooltipOwner==="inventory"&&c.activeEquipTooltipKey===`bag:${n}`){x("inventory");return}const $=t.inventory.find(M=>M.id===n);$&&w($,i)})}),c.activeEquipTooltipOwner==="inventory"&&c.inspectedBagItemId){const i=t.inventory.find($=>$.id===c.inspectedBagItemId),n=i?e.querySelector(`[data-inspect-bag="${i.id}"]`):null;i&&n?w(i,n):x("inventory")}}else{const w=!!(S||c.bagRarityFilter!=="all"),u=c.bagSearchOpen||w,h='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',B=u?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${o(c.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${c.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(f=>{const i=f==="all"?"All":`${re[f].label}+`;return`<button type="button" class="bag-rarity-pill${c.bagRarityFilter===f?" active":""}" data-bag-rarity-filter="${f}">${i}</button>`}).join("")}
        </div>
      </div>
    `:"",R=t.inventory.filter(f=>V(f,!0)),y=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':R.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':R.map(f=>{const i=re[f.rarity],n=f.kind==="equipment"?De(f):{},$=f.kind==="equipment"?Me(n):o(f.description),M=f.quantity>1?` ×${f.quantity}`:"",d=f.upgradeLevel>0?` +${f.upgradeLevel}`:"",_=f.kind==="tool"?"Tool • Belt":i.label,l=ae[f.templateId],p=f.kind==="consumable"&&!!(l?.healHp||l?.healMp||l?.foodBuff),C=p&&g===f.templateId,O=p&&m===f.templateId,A=f.reqStats??l?.reqStats,G=ut(t,f),D=G.ok&&f.kind==="equipment"&&A?`<div class="item-req-line met">Req: ${wt.filter(ie=>(A[ie]??0)>0).map(ie=>`${A[ie]} ${qt[ie].label}`).join(" • ")} ✓</div>`:"",Y=G.ok?D:G.reasons.map(ie=>`<div class="item-req-line unmet">! ${o(ie)}</div>`).join(""),j=f.setId??l?.setId,de=j?`<span class="set-tag-pill" style="color:${je[j].color}">${o(je[j].name)} Set</span>`:"",ee=Ct(f),Q=f.kind==="equipment"&&f.slot?at(t,n,f.slot,!1):"",oe=G.isEquippable;return`
                  <div class="item-card item-card-with-sprite${f.locked?" item-card-locked":""}" style="border-color: ${i.color}44">
                    ${qe(f.templateId,f.rarity,{upgradeLevel:f.upgradeLevel,quantity:f.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${i.color}">${f.locked?`${P("lock","px-icon-xs")} `:""}${o(f.name)}${d}${M}</span>
                        <span class="item-card-pills">
                          ${Pe(f,t)}
                          <span class="item-rarity-pill" style="color: ${i.color}">${_}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${$}</div>
                      ${Q}
                      ${ot(f)}
                      ${Y}
                      ${ee||de?`<div class="item-meta-pills">${ee}${de}</div>`:""}
                      <div class="item-actions">
                        ${gs(f.templateId)?`<button type="button" class="btn-primary bank-btn-emerald" data-stow-tool="${f.id}">To Tool Belt</button>`:""}
                        ${oe?`<button type="button" class="btn-secondary${G.ok?"":" is-equip-blocked"}" data-equip="${f.id}">Equip</button>`:""}
                        ${f.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${f.id}">Use</button>`:""}
                        ${p?`<button type="button" class="btn-secondary btn-bind-slot${C?" is-bound":""}" data-bind-quick="0:${f.templateId}">${C?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${p?`<button type="button" class="btn-secondary btn-bind-slot${O?" is-bound":""}" data-bind-quick="1:${f.templateId}">${O?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${f.locked?" is-locked":""}" data-toggle-lock="${f.id}" title="${f.locked?"Unlock item":"Lock item to protect from selling & trading"}">${f.locked?`${P("lock","px-icon-xs")} Locked`:`${P("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${f.id}" ${f.locked?'disabled title="Unlock item first"':""}>Sell (${f.sellValue+f.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${I}
      <div class="bag-toolbar-row">
        ${mt(t,!1)}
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
            ${h}${w?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${B}
      ${ht(t)}
      <div style="display:flex; flex-direction:column; gap:7px;">${y}</div>
    `}W(),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{c.bagSearchOpen||!!(c.bagSearchQuery.trim()||c.bagRarityFilter!=="all")?(c.bagSearchOpen=!1,c.bagSearchQuery="",c.bagRarityFilter="all"):c.bagSearchOpen=!0,x("inventory"),we(e,s),c.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const U=e.querySelector("#bag-search-input");U?.addEventListener("input",()=>{const w=U.selectionStart??U.value.length;c.bagSearchQuery=U.value,x("inventory"),we(e,s);const u=e.querySelector("#bag-search-input");u&&(u.focus(),u.setSelectionRange(w,w))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{c.bagSearchQuery="",x("inventory"),we(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(w=>{w.addEventListener("click",()=>{const u=w.dataset.bagRarityFilter;u&&(c.bagRarityFilter=u,x("inventory"),we(e,s))})}),Lt(e,s,()=>we(e,s)),e.querySelectorAll("[data-stow-tool]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"tool_belt_stow",itemId:w.dataset.stowTool}))}),e.querySelectorAll("[data-toggle-lock]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:w.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(w=>{w.addEventListener("click",()=>{const u=w.dataset.equip,h=t.inventory.find(B=>B.id===u);if(h){const B=ut(t,h);if(!B.ok){Ss(h,B.reasons);return}}s.send({type:"equip_item",itemId:u})})}),e.querySelectorAll("[data-use]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"use_item",itemId:w.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(w=>{w.addEventListener("click",()=>{const[u,h]=w.dataset.bindQuick.split(":"),B=Number(u),R=[...Ht(t)];(B===0||B===1)&&(R[B]=h,s.send({type:"set_quick_consumables",slots:R}))})}),e.querySelectorAll("[data-sell]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"sell_item",itemId:w.dataset.sell}))})}function js(e,s){const{player:t,compactPhone:a}=s,r=[];for(const u of Object.values(t.equipment))u&&r.push({item:u,equipped:!0});for(const u of t.inventory)u.kind==="equipment"&&r.push({item:u,equipped:!1});const g=t.inventory.find(u=>u.templateId==="starlight_stone")?.quantity??0,m=t.inventory.find(u=>u.templateId==="safe_charm")?.quantity??0,b=r.find(u=>u.item.id===s.selectedForgeItemId)?.item??r[0]?.item??null,S=b?ca(b.upgradeLevel):null,L=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${o(s.lastUpgradeResult.message)}</div>`:"",k=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${o(s.lastScrollResult.message)}</div>`:"";let T='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',I="";if(b){const u=re[b.rarity],h=De(b),B=S?De({...b,upgradeLevel:b.upgradeLevel+1}):h,R=ae[b.templateId],y=typeof b.scrollSlotsRemaining=="number"?b.scrollSlotsRemaining:R?Ts(R):5,f=b.scrollSuccesses??0,i=S!==null&&t.gold>=S.goldCost&&g>=S.stoneCost;T=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${qe(b.templateId,b.rarity,{upgradeLevel:b.upgradeLevel,compact:a,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${u.color}; font-size:${a?"0.84rem":"0.95rem"};">
                ${o(b.name)} +${b.upgradeLevel} ${S?`→ +${S.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${Pe(b,t)}
                <span class="item-rarity-pill" style="color:${u.color}">${u.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${Me(h)}</div>
            ${S?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${S.targetLevel}):</strong> ${Me(B)}</div>`:""}
            ${b.slot&&t.equipment[b.slot]?.id!==b.id?at(t,h,b.slot,a):""}
            ${ot(b,a)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${y}${f>0?` • Passed ×${f}`:""}</span>
              ${b.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${b.imbuedRune.color}; color:${b.imbuedRune.color};">◆ ${o(b.imbuedRune.name)} (${Me(b.imbuedRune.stats)})</span>`:""}
            </div>
          </div>
        </div>
        ${S?`
          <div class="forge-odds-row">
            <div class="stat-box"><span>SUCCESS</span><strong>${Math.round(S.successRate*100)}%</strong></div>
            <div class="stat-box"><span>GOLD</span><strong>${S.goldCost}g</strong></div>
            <div class="stat-box"><span>STONES</span><strong>${S.stoneCost} / ${g}</strong></div>
          </div>
          ${S.downgradeOnFail?`<label class="forge-checkbox">
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${m<1?"disabled":""} />
                  Use Warding Charm (${m} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${i?"":"disabled"}>
            Temper to +${S.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${da}) Achieved!</div>`}
        ${(()=>{const $=b.slot?t.equipment[b.slot]?.id===b.id:!1,M=b.rarity==="rare"||b.rarity==="epic"||b.rarity==="mythic",d=M&&t.gold>=xt&&g>=1,_=$?null:pa(b),l=!!(_&&!b.locked),p=Ze===b.id,C=t.skills?.runecrafting?.level??1,O=Object.values(ua).map(G=>{const D=t.inventory.find(j=>j.templateId===G.templateId)?.quantity??0,Y=D>0&&C>=G.reqRunecraftingLevel&&t.gold>=At;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${G.templateId}" ${Y?"":"disabled"} title="${o(G.summary)} • Requires Runecrafting Lv.${G.reqRunecraftingLevel} & ${At}g">
                ◆ ${o(G.name)} (×${D})
              </button>`}).join(""),A=_?`+${_.stones} Stone${_.stones===1?"":"s"}, +${_.essence} Essence, +${_.gold}g`:$?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${d?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${xt}g (+35 Smithing XP)">
                  ${P("hammer","px-icon-xs")} Reforge (${xt}g + 1 Stone)
                </button>
                <button type="button" class="${p?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${l?"":"disabled"} title="${o(A)}${b.locked?" (Unlock item first)":""}">
                  ${P("sparkle","px-icon-xs")} ${b.locked?"Locked (Salvage)":p&&_?`Confirm Salvage (${_.stones}S / ${_.essence}E / ${_.gold}g)`:_?`Salvage (+${_.stones} Stone, +${_.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${O}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${M?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${o(A)}. Rune Imbues cost ${At}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const n=($,M)=>{const d=ae[$],_=d?.scrollSpec;if(!d||!_)return;const l=t.inventory.find(G=>G.templateId===$)?.quantity??0,p=!_.targetSlots||(b.slot?_.targetSlots.includes(b.slot):!1),C=p&&y>0&&l>0,O=re[d.defaultRarity??"common"];c.inspectedForgeScrollId=$;const A=`
        <div class="equip-tooltip-head">
          ${qe(d.id,d.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${O.color}">${o(d.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(_.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${l}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${Me(_.stats)}${_.destroyOnFailChance?` • ${P("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${p?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${_.targetSlots?.join("/")}</div>`}
        ${y<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${d.id}" ${C?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Re({owner:"forge",key:`forge-scroll:${$}`,anchorEl:M,html:A,borderColor:O.color,preferredSide:"right",ariaLabel:d.name,bindEvents:G=>{G.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("forge")}),G.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const D=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:b.id,scrollTemplateId:$,useSafeCharm:!!(D?.checked??s.useSafeCharm)})})}})};if(a){const $=ls.map(M=>{const d=ae[M],_=d?.scrollSpec;if(!d||!_)return"";const l=t.inventory.find(A=>A.templateId===M)?.quantity??0,p=!_.targetSlots||(b.slot?_.targetSlots.includes(b.slot):!1),C=re[d.defaultRarity??"common"],O=c.activeEquipTooltipOwner==="forge"&&c.inspectedForgeScrollId===M;return`
          <button
            type="button"
            class="compact-icon-tile${O?" is-selected":""}${!p||l===0?" is-dimmed":""}"
            data-inspect-scroll="${M}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${C.color}"
            style="border-color:${O?"#ffe07d":C.color};"
            title="${o(d.name)}"
          >
            <img src="${be(d.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(_.successRate*100)}%</span>
            <span class="compact-tile-qty">×${l}</span>
          </button>`}).join("");I=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${y} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${m>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${m})
                </label>`:""}
          <div class="compact-icon-grid">${$}</div>
        </div>`}else{const $=ls.map(M=>{const d=ae[M],_=d?.scrollSpec;if(!d||!_)return"";const l=t.inventory.find(A=>A.templateId===M)?.quantity??0,p=!_.targetSlots||(b.slot?_.targetSlots.includes(b.slot):!1),C=p&&y>0&&l>0,O=re[d.defaultRarity??"common"];return`
          <div class="scroll-apply-card${p?"":" scroll-incompatible"}" style="border-color:${O.color}44;">
            ${qe(d.id,d.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${O.color}; font-size:0.77rem;">${o(d.name)}</strong>
                <span class="item-rarity-pill">${Math.round(_.successRate*100)}% • ×${l}</span>
              </div>
              <div class="item-stats-line">${Me(_.stats)}${_.destroyOnFailChance?` • ${P("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${p?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${_.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${M}" ${C?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");I=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${y} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${m>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${m} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${$}</div>
        </div>`}e.__openForgeScrollTooltip=n}const W=`
    <div>
      <h3 class="section-heading">${a?`Pick Gear (${r.length})`:`Select Equipment (${r.length})`}</h3>
      <div class="compact-icon-grid">
        ${r.map(({item:u,equipped:h})=>{const B=re[u.rarity],R=b?.id===u.id;return`
              <button
                type="button"
                class="compact-icon-tile${R?" is-selected":""}"
                data-pick-forge="${u.id}"
                style="border-color:${R?"#ffe07d":B.color};"
                title="${o(u.name)}${u.upgradeLevel>0?` +${u.upgradeLevel}`:""}${h?" (Equipped)":" (Bag)"}"
              >
                <img src="${be(u.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${h?'<span class="compact-tile-key">EQ</span>':""}
                ${u.upgradeLevel>0?`<span class="compact-tile-upg">+${u.upgradeLevel}</span>`:""}
                ${Je(u,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${g}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${m}</strong></span>
    </div>
    ${L}
    ${k}
    ${W}
    ${T}
    ${I}
  `,Ne(e,"forge");const V=e.querySelector("#forge-charm-toggle"),U=e.querySelector("#scroll-charm-toggle");V?.addEventListener("change",()=>s.onToggleSafeCharm(V.checked)),U?.addEventListener("change",()=>s.onToggleSafeCharm(U.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{b&&s.send({type:"upgrade_item",itemId:b.id,useSafeCharm:!!(V?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{b&&(Ze=null,s.send({type:"forge_reforge_item",itemId:b.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(b){if(Ze!==b.id){Ze=b.id,js(e,s);return}Ze=null,s.send({type:"forge_salvage_item",itemId:b.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(u=>{u.addEventListener("click",()=>{if(!b)return;Ze=null;const h=u.dataset.forgeImbue;h&&s.send({type:"forge_imbue_rune",itemId:b.id,runeTemplateId:h})})});const w=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.inspectScroll;c.activeEquipTooltipOwner==="forge"&&c.activeEquipTooltipKey===`forge-scroll:${h}`?x("forge"):w?.(h,u)})}),e.querySelectorAll("[data-apply-scroll]").forEach(u=>{u.addEventListener("click",()=>{if(!b)return;const h=u.dataset.applyScroll;h&&s.send({type:"apply_scroll",itemId:b.id,scrollTemplateId:h,useSafeCharm:!!(U?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(u=>{u.addEventListener("click",()=>{Ze=null,x("forge"),s.onSelectForgeItem(u.dataset.pickForge)})}),a&&c.activeEquipTooltipOwner==="forge"&&c.inspectedForgeScrollId&&w){const u=e.querySelector(`[data-inspect-scroll="${c.inspectedForgeScrollId}"]`);u?w(c.inspectedForgeScrollId,u):x("forge")}}const Mt={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},gt='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Et(e,s){const{player:t,compactPhone:a,abilitiesTab:r}=s,g=dt[t.classId],m=Mt[t.classId],b=yt(t),S=t.subClass?Te[t.subClass]:null,L=Math.max(0,Math.floor(t.unspentSp??0)),k=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${r==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Action Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${r==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Skill Tree${L>0?` <span class="tab-badge">${L}</span>`:""}
      </button>
    </div>
  `;if(r==="tree"){lo(e,s,k);return}c.activeEquipTooltipOwner==="spells"&&c.activeEquipTooltipKey?.startsWith("tree-node:")&&x("spells");const T=sa(),I=xs(t.classId),W=aa(t.classId,t.subClass),V=[...T,...I,...W],U=oa(t),w=la(t),u=ia(t),h=na(t),B=w?w.id:U.id,R=h?He(h.id)??st(u.id):st(u.id),y=h?h.name:u.name,f=Kt(t.classId,t.subClass),i=Da(t),n=Math.max(0,Math.min(i.length-1,t.activeActionBar??0)),$=Math.max(0,Math.min(i.length-1,s.selectedActionBarIdx)),M=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),d=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:ra(t.classId,t.level,t.subClass,b),_=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,l=_!==null,p=!l&&!!c.selectingMainAttackSlot,C=l?d[_]:i[$]?.[M]??"",O=q=>{const J=q.jobTier??(q.classId==="beginner"?0:q.requiredSubClass?2:1);return J===1&&b<1?`1st Job (${g.name}) • Lv.${q.unlockLevel}`:J===2&&!t.subClass?`2nd Job • Lv.${ve}`:q.requiredSubClass&&q.requiredSubClass!==t.subClass?`${Te[q.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${q.unlockLevel}`},A=q=>q.jobTier===1&&b<1?`1st Job (${g.name}) • Lv.${q.unlockLevel}`:q.jobTier===2&&!t.subClass?`2nd Job • Lv.${ve}`:q.requiredSubClass&&q.requiredSubClass!==t.subClass?`${Te[q.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${q.unlockLevel}`,G=q=>q===0?"Starter":q===1?"1st Job":"2nd Job",D=q=>pt(q)?'<span class="spell-role-tag tag-move">Dodge / Move</span>':q.isSpammable?'<span class="spell-role-tag tag-spam">Main OK</span>':q.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':q.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':q.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",Y=q=>q.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${Te[q.requiredSubClass].color}88; color:${Te[q.requiredSubClass].color}">${o(Te[q.requiredSubClass].name)}</span>`:"",j=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:f.filter(q=>q.jobTier===0),spells:T},{key:"job1",title:`1st Job — ${g.name}`,subtitle:`Lv.${$e}–29`,accent:g.accentColor,statusHtml:b>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=$e?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(m.name)} inside Valenhold's ${o(m.hall)} to advance!">Visit ${o(m.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${$e} Required</span>`,basicAttacks:f.filter(q=>q.jobTier===1),spells:I},{key:"job2",title:`2nd Job — ${S?S.name:"Specialization"}`,subtitle:`Lv.${ve}+`,accent:S?S.color:"#facc15",statusHtml:S?'<span class="ab-job-pill is-unlocked">Mastered</span>':b>=1&&t.level>=ve?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(m.name)} inside Valenhold's ${o(m.hall)} to choose your 2nd Job!">Visit ${o(m.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${ve} Required</span>`,basicAttacks:f.filter(q=>q.jobTier===2),spells:W}],de=i.map((q,J)=>{const H=!l&&J===$,N=J===n,le=(s.actionBarNames?.[J]??"").trim(),z=le?`${J+1}·${le}`:`Bar ${J+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${H?" is-selected":""}"
          data-select-bar-tab="${J}"
          title="${N?"Currently active in combat":`Edit Bar ${J+1}`}"
        >
          ${N?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${o(z)}</span>
        </button>`}).join(""),ee=i[$]??["","",""],Q=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${p?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to change your main spammable attack"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${R.bg2}, ${R.bg} 82%); border-color:${R.rim}; color:${R.fg};">${R.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${o(R.short)}</strong>
      </span>
    </button>
  `,oe=[0,1,2].map(q=>{const J=ee[q]??"",H=He(J),N=!p&&!l&&q===M,le=H?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${H.bg2}, ${H.bg} 82%); border-color:${H.rim}; color:${H.fg};">${H.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${v.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${N?" selected":""}"
          data-select-slot="${$}:${q}"
        >
          ${le}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Slot ${q+1}</span>
            <strong class="ab-dock-slot-name">${H?o(H.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),ie=[0,1].map(q=>{const J=d[q]??"",H=He(J),N=_===q,le=H?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${H.bg2}, ${H.bg} 82%); border-color:${H.rim}; color:${H.fg};">${H.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${v.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${N?" selected":""}"
          data-select-move-slot="${q}"
          title="Always ready next to Main Attack across all bars"
        >
          ${le}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Move ${q+1}</span>
            <strong class="ab-dock-slot-name">${H?o(H.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),ce=(s.actionBarNames?.[$]??"").trim(),ke=c.confirmDeleteBarIdx===$,ne=`
    <div class="ab-bars-dock">
      <div class="ab-dock-bar-tabs">
        ${de}
        ${i.length<as?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Create another action bar">+ Add Bar</button>':""}
        <span class="ab-dock-tab-actions">
          ${!l&&$!==n?`<button type="button" class="ab-dock-action-activate" data-activate-bar="${$}">Set Active</button>`:""}
          ${!l&&i.length>1?`<button type="button" class="ab-dock-action-del${ke?" is-confirm":""}" data-remove-bar="${$}" title="Delete Bar ${$+1}">${ke?"Confirm Del?":"Del Bar"}</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row" aria-label="Main Attack and Combat Bar Slots">
        ${Q}
        ${oe}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Dodge and Movement Slots">
        <span class="ab-dock-move-label" title="Always stays active next to Main Attack when you switch bars">DODGE</span>
        ${ie}
      </div>
    </div>
  `,me=l?"is-move":p?"is-main":"is-slot",We=l?`Move ${_+1}`:p?"MAIN":`Bar ${$+1} · Slot ${M+1}`,Ke=l?"Tap a Dodge skill":p?"Tap a Main Attack":"Tap ability below",Fe=l&&C?`<button type="button" class="ab-sticky-clear-btn" data-clear-move-slot="${_}">Clear Move ${_+1}</button>`:!p&&!l&&C?`<button type="button" class="ab-sticky-clear-btn" data-bind-entry="">Clear Slot ${M+1}</button>`:"",ue=`
    <div class="ab-target-sticky">
      <span class="ab-target-pill ${me}">${o(We)}</span>
      <span class="ab-target-text">${o(Ke)}</span>
      <span class="ab-target-actions">
        ${Fe}
        <button type="button" class="ab-sticky-top-btn" id="btn-scroll-bars-top" title="Scroll back up to Action Bars">↑ Bars</button>
      </span>
    </div>
  `,Le=ja();if(a){const q=(N,le)=>{const z=N.startsWith("basic:")?Bs[N.slice(6)]??null:null,F=z?null:V.find(te=>te.id===N)??null,X=!z&&!F?Le.find(te=>te.id===N)??null:null;if(!z&&!F&&!X)return;c.inspectedSpellEntryId=N;let K="",pe="#e5b864",fe="Ability Details";if(z){const te=Tt(t,z),Z=st(z.id),se=B===z.id,_e=z.range<=2.2?"Melee":`Ranged (${z.range})`;pe=se?"#4ade80":Z.rim,fe=z.name,K=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Z.bg2}, ${Z.bg} 82%); border-color:${Z.rim}; color:${Z.fg};">${Z.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?Z.rim:"var(--ink-muted)"}">${o(z.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">${_e} • ${Math.round(z.powerMultiplier*100)}% dmg</span>
                ${Y(z)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(z.description)}</div>
          <div class="equip-tooltip-actions">
            ${se?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':te?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${z.id}">Set as Main Attack</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(A(z))}</span>`}
          </div>`}else if(F){const te=It(t,F),Z=He(F.id),se=Ia(t,F),_e=se.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${o(se.shortBadge)}</span>`:`<span class="spell-role-tag ${se.ok?"tag-weapon":"tag-weapon-missing"}">${se.ok?o(se.shortBadge):`Needs ${o(se.shortBadge)}`}</span>`,Se=!p&&!l&&C===F.id,Ee=os(F),$t=pt(F),Ve=B===F.id,Ye=_!==null?_:d[0]&&!d[1]?1:0,kt=d[Ye]===F.id;pe=Ve?"#4ade80":kt?"#5eead4":Z.rim,fe=F.name;const Ns=F.cooldownMs<1e3?`${(F.cooldownMs/1e3).toFixed(2)}s`:`${(F.cooldownMs/1e3).toFixed(1)}s`,Fs=F.mpCost>0?`${F.mpCost} MP`:"No MP";K=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Z.bg2}, ${Z.bg} 82%); border-color:${Z.rim}; color:${Z.fg};">${Z.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?Z.rim:"var(--ink-muted)"}">${o(F.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${Fs} • ${Ns} CD</span>
                ${_e}${Y(F)}${D(F)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(F.description)}${!se.ok&&se.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${o(se.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${te?`${$t?`<button type="button" class="${l?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${Ye}:${F.id}">
                           ${kt?`In Move ${Ye+1} ✓`:`Put in Move ${Ye+1}`}
                         </button>`:l?'<span class="item-rarity-pill" style="color:#99f6e4;">Dodge / Move skills only for Move 1 &amp; 2</span>':""}${Ee?Ve?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="${p?"btn-primary":"btn-secondary"} btn-xs" data-tt-set-basic="${F.id}">${p?"Set as Main Attack":"Set as Main"}</button>`:""}${l?"":`<button type="button" class="${Ee&&p?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${F.id}">
                           ${Se?`In Slot ${M+1} ✓`:`Put in Slot ${M+1}`}
                         </button>`}`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(O(F))}</span>`}
          </div>`}else if(X){const te=X.itemId?Ft(t,X.itemId):0,Z=X.itemId?ae[X.itemId]:void 0,se=!l&&C===X.id;pe=X.rim,fe=X.name,K=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${X.rim}">${o(X.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${te}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(Z?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${X.id}">
              ${se?`In Slot ${M+1} ✓`:`Put in Slot ${M+1}`}
            </button>
          </div>`}Re({owner:"spells",key:`spell:${N}`,anchorEl:le,html:K,borderColor:pe,preferredSide:"right",ariaLabel:fe,bindEvents:te=>{te.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),te.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const Z=te.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;Z&&(c.confirmDeleteBarIdx=null,s.send({type:"set_basic_attack",attackId:Z}),x("spells"))}),te.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const Z=te.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[se,_e]=Z.split(":"),Se=Number(se)===1?1:0;if(_e){c.confirmDeleteBarIdx=null;const Ee=[d[0],d[1]];Ee[Se]=_e,s.send({type:"set_movement_slots",movementSlots:Ee}),x("spells")}}),te.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const Z=i.map(se=>[...se]);if(Z[$][M]=N,s.send({type:"set_action_bars",actionBars:Z,activeActionBar:n}),x("spells"),N){const se=Z[$].findIndex((_e,Se)=>!_e&&Se!==M);se!==-1&&s.onSelectActionSlot($,se)}})}})},J=j.map(N=>{const le=N.basicAttacks.map(F=>{const X=Tt(t,F),K=st(F.id),pe=B===F.id,fe=`basic:${F.id}`,te=c.activeEquipTooltipOwner==="spells"&&c.inspectedSpellEntryId===fe,Z=F.range<=2.2?"Melee":"Ranged";return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${te?" is-selected":""}${pe?" is-bound":""}${!X||l?" is-dimmed":""}"
                data-inspect-spell="${fe}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${o(F.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">${pe?"MAIN ✓":"MAIN"}</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${K.bg2}, ${K.bg} 82%); border-color:${K.rim}; color:${K.fg};">${K.iconSvg}</span>
                <span class="compact-orb-label">${o(K.short)}</span>
                <span class="compact-orb-sub">${pe?"Active":X?Z:`Lv.${F.unlockLevel}`}</span>
              </button>`}).join(""),z=N.spells.map(F=>{const X=It(t,F),K=He(F.id),pe=B===F.id,fe=d.indexOf(F.id),te=ee.indexOf(F.id),Z=pe||fe!==-1||te!==-1,se=c.activeEquipTooltipOwner==="spells"&&c.inspectedSpellEntryId===F.id,_e=!X||l&&!pt(F),Se=pe?'<span class="compact-orb-main-tag">MAIN</span>':fe!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">MOVE ${fe+1}</span>`:te!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${te+1}</span>`:pt(F)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">DODGE</span>':F.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">MAIN OK</span>':"",Ee=X?pe?"Main":fe!==-1?`Move ${fe+1}`:F.mpCost>0?`${F.mpCost} MP`:"Free":`Lv.${F.unlockLevel}`;return`
              <button
                type="button"
                class="compact-orb-tile${se?" is-selected":""}${Z?" is-bound":""}${_e?" is-dimmed":""}"
                data-inspect-spell="${F.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${o(F.name)}"
              >
                ${Se}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${K.bg2}, ${K.bg} 82%); border-color:${K.rim}; color:${K.fg};">${K.iconSvg}</span>
                <span class="compact-orb-label">${o(K.short)}</span>
                <span class="compact-orb-sub">${Ee}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${N.key}">
            <div class="ab-job-section-head" style="border-left-color:${N.accent};">
              <div>
                <strong style="color:${N.accent}">${o(N.title)}</strong>
                <span class="ab-job-section-sub">${o(N.subtitle)}</span>
              </div>
              ${N.statusHtml}
            </div>
            <div class="compact-orb-grid">${le}${z}</div>
          </div>`}).join(""),H=Le.map(N=>{const le=N.itemId?Ft(t,N.itemId):0,z=ee.indexOf(N.id);return`
          <button
            type="button"
            class="compact-orb-tile${c.activeEquipTooltipOwner==="spells"&&c.inspectedSpellEntryId===N.id?" is-selected":""}${z!==-1?" is-bound":""}${le===0||l?" is-dimmed":""}"
            data-inspect-spell="${N.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${o(N.name)}"
          >
            ${z!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${z+1}</span>`:""}
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${N.bg2}, ${N.bg} 82%); border-color:${N.rim}; color:${N.fg};">${N.iconSvg}</span>
            <span class="compact-orb-label">${o(N.short)}</span>
            <span class="compact-orb-sub">×${le}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${k}
      ${ne}
      ${ue}
      ${J}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${H}</div>
      </div>
    `,Ne(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(N=>{N.addEventListener("click",()=>{const le=N.dataset.inspectSpell;c.activeEquipTooltipOwner==="spells"&&c.activeEquipTooltipKey===`spell:${le}`?x("spells"):q(le,N)})}),c.activeEquipTooltipOwner==="spells"&&c.inspectedSpellEntryId){const N=e.querySelector(`[data-inspect-spell="${c.inspectedSpellEntryId}"]`);N?q(c.inspectedSpellEntryId,N):x("spells")}}else{const q=j.map(H=>{const N=H.basicAttacks.map(z=>{const F=Tt(t,z),X=st(z.id),K=B===z.id,pe=F?K?"Active Main Button ✓":`Set Main • Range ${z.range}t`:A(z);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${K?" bound-here":""}${!F||l?" locked":""}"
                data-set-basic-attack="${z.id}"
                ${F&&!K&&!l?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${F?X.rim:"var(--ink-muted)"}">${o(z.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${Y(z)}</strong>
                    <span class="item-rarity-pill">${o(pe)}</span>
                  </span>
                  <span class="ab-palette-desc">${o(z.description)}</span>
                </span>
              </button>
            `}).join(""),le=H.spells.map(z=>{const F=It(t,z),X=He(z.id),K=!p&&!l&&C===z.id,pe=B===z.id,fe=os(z),te=pt(z),Z=d.indexOf(z.id),se=_??0,_e=l&&d[_]===z.id,Se=!K&&i.some(kt=>kt.includes(z.id)),Ee=z.cooldownMs<1e3?`${(z.cooldownMs/1e3).toFixed(2)}s`:`${(z.cooldownMs/1e3).toFixed(1)}s`,$t=F?pe?"On Main Button ✓":Z!==-1?`On Move ${Z+1} ✓`:K?"Bound Here":Se?"Bound":`${z.mpCost} MP • ${Ee}`:O(z),Ve=l&&te?`data-bind-move-entry="${_}:${z.id}"`:p&&fe?`data-set-basic-attack="${z.id}"`:`data-bind-entry="${z.id}"`,Ye=!F||l&&!te;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${K||_e||p&&pe?" bound-here":""}${Ye?" locked":""}"
                  ${Ve}
                  ${Ye?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${F?X.rim:"var(--ink-muted)"}">${o(z.name)} ${Y(z)}${D(z)}</strong>
                      <span class="item-rarity-pill">${o($t)}</span>
                    </span>
                    <span class="ab-palette-desc">${o(z.description)}</span>
                  </span>
                </button>
                ${F&&te?`<button type="button" class="ab-set-main-mini${d[se]===z.id?" is-active":""}" data-bind-move-entry="${se}:${z.id}" ${d[se]===z.id?"disabled":""}>${d[se]===z.id?`M${se+1} ✓`:`Set M${se+1}`}</button>`:F&&fe?`<button type="button" class="ab-set-main-mini${pe?" is-active":""}" data-set-basic-attack="${z.id}" ${pe?"disabled":""}>${pe?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${H.key}">
            <div class="ab-job-section-head" style="border-left-color:${H.accent};">
              <div>
                <strong style="color:${H.accent}">${o(H.title)}</strong>
                <span class="ab-job-section-sub">${o(H.subtitle)}</span>
              </div>
              ${H.statusHtml}
            </div>
            <div class="ab-palette-list">${N}${le}</div>
          </div>`}).join(""),J=Le.map(H=>{const N=H.itemId?Ft(t,H.itemId):0,le=H.itemId?ae[H.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!p&&!l&&C===H.id?" bound-here":""}${l?" locked":""}"
            data-bind-entry="${H.id}"
            ${l?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${H.bg2}, ${H.bg} 82%); border-color:${H.rim}; color:${H.fg};">${H.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${H.rim}">${o(H.name)}</strong>
                <span class="item-rarity-pill">×${N}</span>
              </span>
              <span class="ab-palette-desc">${o(le?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${k}
      ${ne}
      ${ue}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${l?`Put in Move ${_+1} (Dodge / Move Skills Only)`:p?`Set Main Attack Button (Active: ${o(y)} • ${G(U.jobTier)})`:`Put in Bar ${$+1} · Slot ${M+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${$}"
              maxlength="12"
              placeholder="Name Bar ${$+1}..."
              value="${o(ce)}"
              aria-label="Label for Action Bar ${$+1}"
            />
          </div>
        </div>
        ${q}
        <div class="ab-job-section" data-job-section="consumables" style="margin-top:8px;">
          <div class="ab-job-section-head" style="border-left-color:#f5b041;">
            <div>
              <strong style="color:#f5b041">Consumables</strong>
              <span class="ab-job-section-sub">Optional Bar Bind</span>
            </div>
          </div>
          <div class="ab-palette-grid">${J}</div>
        </div>
      </div>
    `}e.querySelectorAll("[data-abilities-tab]").forEach(q=>{q.addEventListener("click",()=>{c.confirmDeleteBarIdx=null,x("spells");const J=q.dataset.abilitiesTab;J&&s.onSetAbilitiesTab(J)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(q=>{q.addEventListener("click",()=>{const J=Number(q.dataset.selectBarTab);c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,s.onSelectActionSlot(J,M)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{c.selectingMainAttackSlot=!0,c.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null),x("spells"),Et(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(q=>{q.addEventListener("click",()=>{c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null;const[J,H]=q.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(J,H)})}),e.querySelectorAll("[data-select-move-slot]").forEach(q=>{q.addEventListener("click",()=>{c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,x("spells");const J=Number(q.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(J)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(q=>{q.addEventListener("click",()=>{c.confirmDeleteBarIdx=null;const J=Number(q.dataset.clearMoveSlot)===1?1:0,H=[d[0],d[1]];H[J]="",s.send({type:"set_movement_slots",movementSlots:H})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(q=>{q.addEventListener("click",()=>{c.confirmDeleteBarIdx=null;const J=q.dataset.bindMoveEntry??"",[H,N]=J.split(":"),le=Number(H)===1?1:0;if(N){const z=[d[0],d[1]];z[le]=N,s.send({type:"set_movement_slots",movementSlots:z})}})}),e.querySelectorAll("[data-activate-bar]").forEach(q=>{q.addEventListener("click",()=>{const J=Number(q.dataset.activateBar);c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,s.onSelectActionSlot(J,0),s.send({type:"set_active_action_bar",index:J})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(i.length>=as)return;c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null;const q=[...i.map(H=>[...H]),["","",""]],J=q.length-1;s.onSelectActionSlot(J,0),s.send({type:"set_action_bars",actionBars:q,activeActionBar:n})}),e.querySelector("#btn-scroll-bars-top")?.addEventListener("click",()=>{(e.closest(".rpg-window-scroll")??e).scrollTo({top:0,behavior:"smooth"})}),e.querySelectorAll("[data-remove-bar]").forEach(q=>{q.addEventListener("click",()=>{if(i.length<=1)return;const J=Number(q.dataset.removeBar);if(c.confirmDeleteBarIdx!==J){c.confirmDeleteBarIdx=J,Et(e,s);return}c.confirmDeleteBarIdx=null;const H=i.map(le=>[...le]).filter((le,z)=>z!==J),N=Math.min(n,H.length-1);s.onSelectActionSlot(Math.min($,H.length-1),M),s.send({type:"set_action_bars",actionBars:H,activeActionBar:N})})}),e.querySelectorAll("[data-bind-entry]").forEach(q=>{q.addEventListener("click",()=>{c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const J=q.dataset.bindEntry??"",H=i.map(N=>[...N]);if(H[$][M]=J,s.send({type:"set_action_bars",actionBars:H,activeActionBar:n}),J){const N=H[$].findIndex((le,z)=>!le&&z!==M);N!==-1&&s.onSelectActionSlot($,N)}})});const Ce=new Map;e.querySelectorAll("[data-bar-name]").forEach(q=>{const J=()=>{const H=Number(q.dataset.barName);Number.isFinite(H)&&s.onRenameActionBar(H,q.value.trim().slice(0,12))};q.addEventListener("input",()=>{const H=Number(q.dataset.barName);if(!Number.isFinite(H))return;const N=Ce.get(H);N&&window.clearTimeout(N),Ce.set(H,window.setTimeout(()=>{Ce.delete(H),J()},350))}),q.addEventListener("change",()=>{const H=Number(q.dataset.barName),N=Ce.get(H);N&&(window.clearTimeout(N),Ce.delete(H)),J()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(q=>{q.addEventListener("click",()=>{const J=q.dataset.setBasicAttack;J&&s.send({type:"set_basic_attack",attackId:J})})})}function lo(e,s,t){const{player:a}=s,r=dt[a.classId],g=Mt[a.classId],m=Math.max(0,Math.floor(a.unspentSp??0)),b=yt(a),S=a.subClass?Te[a.subClass]:null,L=a.inventory.find(D=>D.templateId==="sp_reset_scroll");Cs!==a.id&&(Cs=a.id,it=null);const k=b<1,T=b<2||!S,I=T?k?0:1:2,W=it??I,V=W>I?I:W;it!==null&&it>I&&(it=I),c.activeEquipTooltipOwner==="spells"&&c.activeEquipTooltipKey&&!c.activeEquipTooltipKey.startsWith("tree-node:")&&x("spells");const U=Ot(a.classId,0),w=Ot(a.classId,1),u=Ot(a.classId,2,a.subClass),h=[...U,...w,...u],B=V===0?U:V===1?w:u,R=Ba(a.classId,a.subClass),y=jt(a,0),f=Dt(a.classId,0),i=jt(a,1),n=Dt(a.classId,1),$=jt(a,2),M=S?Dt(a.classId,2,S.id):14,d=k?{blocked:!1}:Nt(a,1),_=T?{blocked:!1}:Nt(a,2),l=Nt(a,V),p=(D,Y)=>{const j=R.find(q=>q.id===D);if(!j)return;const de=h.find(q=>q.id===j.branchId),ee=de?.accent??"#f2c15a",Q=$s(j.id,ee),oe=Ue(a,j.id),ie=ms(a,j.id),ce=oe>=j.maxRank,ke=j.exclusiveGroup?R.find(q=>q.id!==j.id&&q.exclusiveGroup===j.exclusiveGroup):void 0,ne=!!(ke&&oe===0&&Ue(a,ke.id)>0),me=fs(a,j.branchId),We=j.kind==="mutator"?"MUTATOR RUNE":j.kind==="passive"?"PASSIVE":"MASTERY",Ke=Array.from({length:j.maxRank},(q,J)=>`<span class="rank-pip${J<oe?" filled":""}"></span>`).join(""),ue=j.kind==="mastery"||j.reqBranchPoints===0?Es[j.spellId??de?.spellId??""]??null:null,Le=ue?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${ue.mpCost>0?`${ue.mpCost} MP`:"0 MP"} • ${(ue.cooldownMs/1e3).toFixed(1)}s CD${ue.range>0?` • ${ue.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${o(ue.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";c.inspectedTreeNodeId=D;const Ce=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${j.kind}" style="--node-bg:${Q.bg}; --node-bg2:${Q.bg2}; --node-rim:${Q.rim}; --node-fg:${Q.fg};">
          ${Q.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${ee}">${o(j.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${j.kind==="mutator"?"#f4b860":j.kind==="passive"?"#7dd3fc":"#fde68a"};">${We}</span>
            <span class="item-rarity-pill">Rank ${oe}/${j.maxRank}</span>
            ${de?`<span class="item-rarity-pill">${o(de.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${Ke}</div>
        <span class="tree-tt-req${me>=j.reqBranchPoints?" is-met":""}">${j.reqBranchPoints>0?`1 pt/rank • Req ${j.reqBranchPoints} pt${j.reqBranchPoints===1?"":"s"} (${me}/${j.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${Le}
      <div class="equip-tooltip-stats">${o(j.description)}</div>
      ${ke?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${o(ke.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${ce?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':ne?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':ie.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${j.id}">${j.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${m} left)`}</button>`:`<span class="tree-tt-lock-reason">${o(ie.reason??"Requirements not met")}</span>`}
      </div>`;Re({owner:"spells",key:`tree-node:${D}`,anchorEl:Y,html:Ce,borderColor:ce?"#4ade80":ee,preferredSide:"right",ariaLabel:j.name,bindEvents:q=>{q.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),q.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:j.id})})}})},C=B.map(D=>{const Y=fs(a,D.id),j=Ta(D.id),de=R.filter(K=>K.branchId===D.id),ee=de.find(K=>K.kind==="mastery"),Q=de.filter(K=>K.kind==="mutator"),oe=Q[0],ie=Q[1],ce=de.find(K=>K.kind==="passive"),ke=D.jobTier>b,ne=!!(D.requiredSubClass&&D.requiredSubClass!==a.subClass),me=(D.unlockLevel??1)>a.level,We=ke||ne||me||l.blocked,Ke=ke?`<span class="branch-pts-pill is-locked">${D.jobTier===1?"1st Job":"2nd Job"}</span>`:ne&&D.requiredSubClass?`<span class="branch-pts-pill is-locked">${o(Te[D.requiredSubClass].badge)}</span>`:me?`<span class="branch-pts-pill is-locked">Lv.${D.unlockLevel}</span>`:`<span class="branch-pts-pill${Y>=j?" is-maxed":""}">${Y}/${j}</span>`,Fe=ee?Ue(a,ee.id):0,ue=oe?Ue(a,oe.id):0,Le=ie?Ue(a,ie.id):0,Ce=ce?Ue(a,ce.id):0,q=Fe>0?"is-active":"is-locked",J=ue>0?"is-active":Le>0?"is-rival":Y>=1?"is-ready":"is-locked",H=Le>0?"is-active":ue>0?"is-rival":Y>=1?"is-ready":"is-locked",N=ue>0&&Ce>0?"is-active":ue>0&&Y>=2?"is-ready":Le>0?"is-rival":"is-locked",le=Le>0&&Ce>0?"is-active":Le>0&&Y>=2?"is-ready":ue>0?"is-rival":"is-locked",z=Y>=2&&ue===0&&Le===0?Ce>0?"is-active":"is-ready":"is-hidden",F=Ce>0?"is-active":Y>=2?"is-ready":"is-locked",X=(K,pe,fe)=>{const te=Ue(a,K.id),Z=ms(a,K.id),se=te>=K.maxRank,_e=!!K.exclusiveGroup&&te===0&&R.some(Ve=>Ve.id!==K.id&&Ve.exclusiveGroup===K.exclusiveGroup&&Ue(a,Ve.id)>0),Se=$s(K.id,D.accent),Ee=c.activeEquipTooltipOwner==="spells"&&c.inspectedTreeNodeId===K.id;return`
          <button
            type="button"
            class="tree-node-btn ${se?"is-maxed":_e?"is-rival-locked":te>0?Z.ok?"is-invested is-available":"is-invested":Z.ok?"is-available":"is-locked"}${Ee?" is-selected":""}"
            data-tree-node="${K.id}"
            data-node-kind="${K.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${pe}%; top:${fe}%; --node-bg:${Se.bg}; --node-bg2:${Se.bg2}; --node-rim:${Se.rim}; --node-fg:${Se.fg}; --branch-accent:${D.accent};"
            title="${o(K.name)} (${te}/${K.maxRank})"
            aria-label="${o(K.name)} (${te}/${K.maxRank})"
            ${l.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${K.kind}">
              ${Se.iconSvg}
              ${Z.ok&&!se?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${_e?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${te}/${K.maxRank}</span>
            </span>
            <span class="tree-node-label">${o(Se.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${We?" is-branch-locked":""}" style="--branch-accent:${D.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${D.accent}">${o(D.name)}</strong>
            ${Ke}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${q}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${J}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${H}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${z}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${N}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${le}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${F}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${ee?X(ee,50,16.5):""}
            ${oe?X(oe,25,49):""}
            ${ie?X(ie,75,49):""}
            ${ce?X(ce,50,81):""}
          </div>
        </div>`}).join(""),O=B.length<=2||B.length===4?" is-cols-2":"",A=V===0?"Starter Trees (Lv.1–9) • 20 pts max":V===1?`${r.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${S?S.name:"2nd Job"} Trees (Lv.30+) • ${M} pts max`,G=l.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${gt}</div>
          <div class="ability-tree-gate-title">${o(l.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${o(l.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${l.requiredTier??0}">
            Go to ${o(l.requiredTierLabel??"Beginner")} Abilities (${l.remaining} left)
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${m}</strong></div>
          <div class="talents-banner-sub">${o(A)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${L?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${L.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${V===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${y}/${f}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${V===1?" active":""}${k?" is-tier-locked":d.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${k?`disabled aria-disabled="true" title="Unlock 1st Job (${o(r.name)}) at Lv.${$e} via ${o(g.shortName)} in ${o(g.hall)}"`:d.blocked?`title="${o(d.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${k?`${gt}Lv.${$e}`:d.blocked?`${gt}${i}/${n}`:`${i}/${n}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${V===2?" active":""}${T?" is-tier-locked":_.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${T?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${ve} via ${o(g.shortName)} in ${o(g.hall)}"`:_.blocked?`title="${o(_.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${T?`${gt}Lv.${ve}`:_.blocked?`${gt}${$}/${M}`:`${$}/${M}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${l.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${O}"${l.blocked?' aria-hidden="true"':""}>${C}</div>
        ${G}
      </div>
    </div>
  `,Ne(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(D=>{D.addEventListener("click",()=>{x("spells");const Y=D.dataset.abilitiesTab;Y&&s.onSetAbilitiesTab(Y)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(D=>{D.addEventListener("click",()=>{if(D.disabled)return;const Y=D.dataset.treeTier??D.dataset.gotoTreeTier,j=Number(Y);j>I||(x("spells"),(j===0||j===1||j===2)&&(it=j,Et(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{L&&(x("spells"),s.send({type:"use_item",itemId:L.id}))}),l.blocked){x("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(D=>{D.addEventListener("click",()=>{const Y=D.dataset.treeNode;Y&&(c.activeEquipTooltipOwner==="spells"&&c.activeEquipTooltipKey===`tree-node:${Y}`?x("spells"):p(Y,D))})}),c.activeEquipTooltipOwner==="spells"&&c.inspectedTreeNodeId){const D=e.querySelector(`[data-tree-node="${c.inspectedTreeNodeId}"]`);D?p(c.inspectedTreeNodeId,D):x("spells")}}function ft(e,s){const{player:t,compactPhone:a}=s,r=t.buybackItems??[],g=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${bt==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${bt==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${r.length})</button>
    </div>`,m=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(S=>{S.addEventListener("click",()=>{const L=S.dataset.merchantTab==="buyback"?"buyback":"stock";L!==bt&&(bt=L,x("merchant"),ft(e,s))})})};if(bt==="buyback"){const S=r.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:r.map(L=>{const k=L.item,T=re[k.rarity],I=t.gold>=L.soldPrice,W=k.kind==="equipment"?De(k):{},V=k.kind==="equipment"?Me(W):o(k.description),U=k.upgradeLevel>0?` +${k.upgradeLevel}`:"",w=k.quantity>1?` ×${k.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${T.color}66;">
                  ${qe(k.templateId,k.rarity,{upgradeLevel:k.upgradeLevel,quantity:k.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${T.color};">${o(k.name)}${U}${w}</span>
                      <span class="item-card-pills">
                        ${Pe(k,t)}
                        <span class="gold-pill">${L.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${V}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${k.id}" ${I?"":"disabled"}>
                        Buy Back (${L.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${g}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${mt(t,a)}
      </div>
      ${ht(t)}
      <div class="shop-grid">${S}</div>
    `,m(),Lt(e,s,()=>ft(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(L=>{L.addEventListener("click",()=>{const k=L.dataset.buybackId;k&&s.send({type:"buyback_item",itemId:k})})});return}if(a){Za(e,s,"merchant",ss,`${g}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${mt(t,!0)}
      </div>${ht(t)}`,()=>ft(e,s),!1),m();return}const b=ss.map(S=>{const L=ae[S.templateId],k=S.templateId==="safe_charm"?"rare":S.templateId==="starlight_stone"?"uncommon":"common",T=Jt(S.templateId),I=!!(T&&!Wt(t,T)),W=T?Is[T]:null,V=L.kind==="equipment"&&L.slot&&L.baseStats?at(t,L.baseStats,L.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${I?" shop-item-locked":""}">
        ${qe(S.templateId,k,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${o(L.name)}</span>
            <span class="item-card-pills">
              ${Pe(L,t)}
              <span class="gold-pill">${S.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${o(L.description)}</div>
          ${V}
          ${I&&W?`<div class="quest-lock-note">${P("lock","px-icon-xs")} Quest Required: <strong>${o(W.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${S.templateId}" ${I||t.gold<S.price?"disabled":""}>
              ${I?`${P("lock","px-icon-xs")} Quest Locked`:`Buy (${S.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${g}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${mt(t,!1)}
    </div>
    ${ht(t)}
    <div class="shop-grid">${b}</div>
  `,m(),Lt(e,s,()=>ft(e,s)),e.querySelectorAll("[data-buy]").forEach(S=>{S.addEventListener("click",()=>s.send({type:"buy_item",templateId:S.dataset.buy}))})}function Ds(e,s){const t=Math.round(s.minimapScale*100),a=Math.round(s.musicVolume*100),r=Math.round(s.sfxVolume*100),m=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-l.scale)<.03?" active":""}" data-minimap-preset="${l.scale}" ${s.showMinimap?"":"disabled"}>${l.label}</button>`).join(""),S=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-l.vol)<.04?" active":""}" data-music-preset="${l.vol}" ${s.musicEnabled?"":"disabled"}>${l.label}</button>`).join(""),k=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-l.vol)<.04?" active":""}" data-sfx-preset="${l.vol}" ${s.soundEnabled?"":"disabled"}>${l.label}</button>`).join("");e.innerHTML=`
    <div class="settings-summary-card">
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Zone Background Music</strong>
          <span class="settings-toggle-desc">Whimsical area-themed music that crossfades as you travel between towns, lakes, forests, mines, ruins, and dungeons.</span>
          <span class="music-now-playing-pill">♪ Now Playing: <strong>${o(s.currentTrackTitle)}</strong> — ${o(s.currentTrackVibe)}</span>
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
          <span id="modal-music-vol-value" class="settings-range-value">${a}%</span>
        </div>
        <input
          id="modal-music-vol-slider"
          class="settings-range-slider"
          type="range"
          min="10"
          max="100"
          step="5"
          value="${a}"
          aria-label="Music Volume Percentage"
          ${s.musicEnabled?"":"disabled"}
        />
        <div class="settings-size-presets" role="group" aria-label="Music Volume Presets">
          ${S}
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
          ${k}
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
          ${["common","uncommon","rare","epic"].map(l=>{const p=s.player.lootSettings?.minLootRarity??"common",C=l==="common"?"All":`${re[l].label}+`;return`<button type="button" class="settings-preset-btn${p===l?" active":""}" data-loot-filter="${l}">${C}</button>`}).join("")}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Camera Zoom</strong>
          <span class="settings-toggle-desc">Adjust battlefield camera scale (100%, 125%, 82%).</span>
        </div>
        <button id="modal-btn-zoom" type="button" class="btn-secondary">${o(s.zoomLabel)}</button>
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
          ${Bt.filter(l=>ts(s.player,l.id)).length} / ${Bt.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${Bt.map(l=>{const p=ts(s.player,l.id),C=(s.player.damageSkin??"classic")===l.id;return`
            <button
              type="button"
              class="damage-skin-tile${C?" is-active":""}${p?"":" is-locked"}"
              data-damage-skin="${l.id}"
              ${p?"":"disabled"}
              title="${o(p?l.tagline:`Locked: ${l.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${l.hitColor}; font-family:${l.fontFamily}; text-shadow: 0 1px 0 ${l.critOutline}, 1px 0 0 ${l.critOutline}, -1px 0 0 ${l.critOutline}, 0 -1px 0 ${l.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${l.critColor}; font-family:${l.fontFamily}; text-shadow: 0 2px 0 ${l.critOutline}, 1px 0 0 ${l.critOutline}, -1px 0 0 ${l.critOutline}, 0 -1px 0 ${l.critOutline};">${o(l.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${o(l.name)}</strong>
                <span>${p?C?"Equipped ✓":"Tap to Equip":`${P("lock","px-icon-xs")} ${o(l.unlockLabel)}`}</span>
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
        ${Ga.map(l=>{const p=c.capturingKeybindAction===l.id,C=s.keybinds[l.id]??Qa[l.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${o(l.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${p?" is-capturing":""}"
                data-rebind-action="${l.id}"
                aria-label="Rebind ${o(l.label)}"
              >${p?"Press key...":o(to(C))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const T=e.querySelector("#modal-minimap-size-row"),I=e.querySelector("#modal-minimap-size-value"),W=e.querySelector("#modal-minimap-size-slider"),V=Array.from(e.querySelectorAll("[data-minimap-preset]")),U=(l,p)=>{const C=Math.round(l*100);I&&(I.textContent=`${C}%`),W&&(W.value=String(C),W.disabled=!p),T&&T.classList.toggle("settings-row-disabled",!p),V.forEach(O=>{const A=Number(O.dataset.minimapPreset);O.classList.toggle("active",Math.abs(l-A)<.03),O.disabled=!p})},w=e.querySelector("#modal-music-vol-row"),u=e.querySelector("#modal-music-vol-value"),h=e.querySelector("#modal-music-vol-slider"),B=Array.from(e.querySelectorAll("[data-music-preset]")),R=(l,p)=>{const C=Math.round(l*100);u&&(u.textContent=`${C}%`),h&&(h.value=String(C),h.disabled=!p),w&&w.classList.toggle("settings-row-disabled",!p),B.forEach(O=>{const A=Number(O.dataset.musicPreset);O.classList.toggle("active",Math.abs(l-A)<.04),O.disabled=!p})},y=e.querySelector("#modal-sfx-vol-row"),f=e.querySelector("#modal-sfx-vol-value"),i=e.querySelector("#modal-sfx-vol-slider"),n=Array.from(e.querySelectorAll("[data-sfx-preset]")),$=(l,p)=>{const C=Math.round(l*100);f&&(f.textContent=`${C}%`),i&&(i.value=String(C),i.disabled=!p),y&&y.classList.toggle("settings-row-disabled",!p),n.forEach(O=>{const A=Number(O.dataset.sfxPreset);O.classList.toggle("active",Math.abs(l-A)<.04),O.disabled=!p})};e.querySelector("#modal-toggle-music")?.addEventListener("change",l=>{const p=l.currentTarget.checked;s.onToggleMusic(p);const C=h?Number(h.value)/100:s.musicVolume;R(C,p)}),h?.addEventListener("input",()=>{const l=Number(h.value)/100;s.onChangeMusicVolume(l),R(l,!0)}),B.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.musicPreset);s.onChangeMusicVolume(p),R(p,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",l=>{const p=l.currentTarget.checked;s.onToggleMinimap(p);const C=W?Number(W.value)/100:s.minimapScale;U(C,p)}),W?.addEventListener("input",()=>{const l=Number(W.value)/100;s.onChangeMinimapScale(l),U(l,!0)}),V.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.minimapPreset);s.onChangeMinimapScale(p),U(p,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",l=>{const p=l.currentTarget.checked;s.onToggleSound(p);const C=i?Number(i.value)/100:s.sfxVolume;$(C,p)}),i?.addEventListener("input",()=>{const l=Number(i.value)/100;s.onChangeSfxVolume(l),$(l,!0)}),n.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.sfxPreset);s.onChangeSfxVolume(p),$(p,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",l=>{s.onToggleWeather(l.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",l=>{s.onToggleDayNightCycle(l.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",l=>{s.send({type:"set_loot_settings",autoGoldPickup:l.currentTarget.checked})});const M=Array.from(e.querySelectorAll("[data-loot-filter]"));M.forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.lootFilter;p&&(M.forEach(C=>C.classList.toggle("active",C===l)),s.send({type:"set_loot_settings",minLootRarity:p}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.hudLayout;p&&s.onChangeHudLayout(p)})});const d=Array.from(e.querySelectorAll("[data-ui-font-scale]"));d.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.uiFontScale),C=p===1.3?1.3:p===1.15?1.15:1;d.forEach(O=>O.classList.toggle("active",O===l)),s.onChangeUiFontScale(C)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",l=>{s.onToggleReducedShake(l.currentTarget.checked)});const _=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));_.forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.dmgTextScale;p&&(_.forEach(C=>C.classList.toggle("active",C===l)),s.onChangeDamageTextScale(p))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",l=>{s.onToggleColorblindMode(l.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",l=>{s.onToggleLeftHandedHud(l.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",l=>{s.onToggleCombatMeter(l.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",l=>{s.onToggleTapGroundToWalk(l.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.damageSkin;p&&s.send({type:"set_damage_skin",skinId:p})})}),e.querySelectorAll("[data-rebind-action]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.rebindAction;p&&(c.capturingKeybindAction=c.capturingKeybindAction===p?null:p,Ds(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{c.capturingKeybindAction=null,s.onResetKeybinds()})}function io(e,s){const{player:t,questsTab:a,miniEvent:r,serverNow:g}=s,m=ba(t),b=m.totalCount>0?Math.round(m.completedCount/m.totalCount*100):0,S=ga(t.dailyBounties,g),L=fa(S),k=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${a==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${m.completedCount}/${m.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${a==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${L>0?` <span class="tab-badge tab-badge-gold">${L}</span>`:""}
      </button>
    </div>`;if(a==="bounties"){const u=S.tasks.every(f=>f.progress>=f.target),h=S.tasks.filter(f=>f.progress>=f.target).length,B={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let R="";if(r){const f=r.state==="active"?Math.max(0,Math.ceil((r.endsAt-g)/1e3)):Math.max(0,Math.ceil((r.nextStartsAt-g)/1e3)),i=Math.floor(f/60),n=String(f%60).padStart(2,"0");R=`
        <div class="mini-event-card${r.state==="active"?" is-live":""}" style="--event-accent:${r.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${r.accentColor};">
              ${P(Fa(r.skill),"px-icon-sm")} ${o(r.name)}
            </strong>
            <span class="mini-event-timer">${r.state==="active"?`LIVE • ${i}:${n}`:`Next in ${i}:${n}`}</span>
          </div>
          <div class="mini-event-desc">${o(r.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${P("pin","px-icon-xs")} ${o(r.zoneName)} • +${r.bonusXpPct}% ${o(r.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const y=S.tasks.map(f=>{const i=B[f.category]??{name:"BOUNTY",color:"#facc15"},n=Math.min(100,Math.round(f.progress/Math.max(1,f.target)*100)),$=f.progress>=f.target&&!f.claimed;return`
          <div class="bounty-card${f.claimed?" is-claimed":$?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${i.color}; border-color:${i.color}66;">${i.name}</span>
              <strong class="bounty-title">${o(f.title)}</strong>
              <span class="bounty-reward-pill">+${f.rewardGold}g • +${f.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${o(f.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${n}%; background:${f.claimed||$?"#4ade80":i.color};"></div>
                </div>
                <span class="bounty-prog-text">${f.progress} / ${f.target}</span>
              </div>
              <button
                type="button"
                class="${$?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${o(f.id)}"
                ${$?"":"disabled"}
              >
                ${f.claimed?"Claimed ✓":$?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${k}
      ${R}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${h}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${o(S.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${P("node_fire","px-icon-xs")} Streak: ${S.streak}d</span>
      </div>
      <div class="bounty-list">${y}</div>
      <div class="bounty-bonus-chest${u&&!S.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${P("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${St.gold}g • +${St.xp} XP • ${St.starlightStones}× Starlight Stone • ${St.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${u&&!S.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${u&&!S.bonusClaimed?"":"disabled"}
        >
          ${S.bonusClaimed?"Bonus Claimed ✓":u?"Claim Bonus Chest!":`${h}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(f=>{f.addEventListener("click",()=>s.onSetQuestsTab(f.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{r&&(c.selectedWorldMapZoneId=r.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(f=>{f.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:f.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&is[s.selectedQuestId]){const u=is[s.selectedQuestId],h=ns(t,u.id),B=h.status,R=rs(t,u),y=B==="completed"?"Completed":B==="in_progress"?"In Progress":"Not Started";let f="";if(B==="not_started")f=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${o(u.startHint)}</p>
          <p class="quest-journal-sub">${o(u.shortSummary)}</p>
        </div>`;else{const _=u.stages.map((p,C)=>{if(B==="completed"||C<h.stage)return`<li class="quest-log-done"><s>${o(p.journalEntry)}</s></li>`;if(C===h.stage){const O=cs(t,u,C),A=O?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(O.current/Math.max(1,O.target)*100)}%"></div>
                   </div>
                   <span>${O.current} / ${O.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${o(p.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${o(p.journalEntry)}</div>
                ${A}
              </li>`}return""}).join(""),l=B==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${o(u.completionSummary)}</p>
             </div>`:"";f=`<ul class="quest-journal-list">${_}</ul>${l}`}const i=R.checks.length>0?R.checks.map(_=>`<span class="quest-req-chip${_.met?" met":" unmet"}">${_.met?"✓":"✗"} ${o(_.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',n=(u.rewards.items??[]).map(_=>{const l=ae[_.templateId];if(!l)return"";const p=_.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${be(l.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${p>1?`${p}× `:""}${o(l.name)}
          </span>`}).join(""),$=(u.rewards.unlocks??[]).map(_=>`<div class="quest-unlock-pill">${P("unlock","px-icon-xs")} ${o(ds(_))}</div>`).join(""),M=t.pinnedQuestId===u.id,d=B==="in_progress"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${M?" is-pinned":""}" data-pin-quest="${u.id}">${M?`${P("pin","px-icon-xs")} Pinned ✓`:`${P("pin","px-icon-xs")} Pin to HUD`}</button>`:"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${d}
          <span class="quest-qp-pill">${u.questPoints} QP • ${Ls[u.difficulty]??u.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${B}">
        <div class="quest-detail-title-row">
          <h3 class="quest-title-${B}">${o(u.name)}</h3>
          <span class="quest-status-badge status-${B}">${y}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${o(u.startNpcName)}</strong></span>
          <span>•</span>
          <span>${o(u.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${i}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${f}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${u.rewards.summaryLines.map(_=>`<li>${o(_)}</li>`).join("")}
        </ul>
        ${n?`<div class="quest-reward-items-row">${n}</div>`:""}
        ${$?`<div class="quest-unlocks-col">${$}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",_=>{const p=_.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:p})});return}const T=s.questSearch.trim().toLowerCase(),I=Pt.filter(u=>{const h=va(t,u.id);return s.questFilter!=="all"&&h!==s.questFilter?!1:T?u.name.toLowerCase().includes(T)||u.startNpcName.toLowerCase().includes(T)||u.startLocationHint.toLowerCase().includes(T)||u.shortSummary.toLowerCase().includes(T)||u.rewards.summaryLines.some(B=>B.toLowerCase().includes(T)):!0}),W=Pt.length-m.completedCount-m.inProgressCount,V=[{id:"all",label:`All (${Pt.length})`},{id:"not_started",label:`Unstarted (${W})`,dotClass:"dot-red"},{id:"in_progress",label:`In Progress (${m.inProgressCount})`,dotClass:"dot-yellow"},{id:"completed",label:`Completed (${m.completedCount})`,dotClass:"dot-green"}],U=I.length>0?I.map(u=>{const h=ns(t,u.id),B=h.status,R=rs(t,u),y=B==="in_progress"?u.stages[h.stage]:null,f=y?cs(t,u,h.stage):null,i=B==="in_progress"&&t.pinnedQuestId===u.id;let n="";if(B==="in_progress"&&y){const M=f?` (${f.current}/${f.target})`:"";n=`➤ ${o(y.objectiveLabel)}${o(M)}`}else if(B==="completed"){const M=(u.rewards.unlocks??[]).map(d=>ds(d)).join(", ");n=M?`✓ Unlocked: ${o(M)}`:`✓ ${o(u.shortSummary)}`}else if(R.met)n=`Speak to ${o(u.startNpcName)} • ${o(u.startLocationHint)}`;else{const M=R.checks.filter(d=>!d.met).map(d=>d.label).join(", ");n=`${P("lock","px-icon-xs")} Requires ${o(M)}`}const $=B==="in_progress"?`<button type="button" class="quest-row-pin-btn${i?" is-pinned":""}" data-pin-quest="${u.id}" title="${i?"Unpin from HUD":"Pin to HUD"}">${P("pin","px-icon-xs")}</button>`:"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${B}" data-quest-id="${u.id}">
                  <span class="quest-status-dot status-${B}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${B}">${o(u.name)}</span>
                      <span class="quest-row-badges">
                        <span class="quest-diff-tag">${Ls[u.difficulty]??u.difficulty}</span>
                        <span class="quest-qp-tag">${u.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${n}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${$}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${k}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${m.earned} / ${m.total}</span></strong>
          <div class="quest-overview-sub">Completed ${m.completedCount} of ${m.totalCount} Quests (${b}%) • Red = Unstarted • Yellow = In Progress • Green = Complete</div>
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
        value="${o(s.questSearch)}"
        autocomplete="off"
      />
      <div class="quest-filter-row">
        ${V.map(u=>`
          <button type="button" class="quest-filter-pill${s.questFilter===u.id?" active":""}" data-quest-filter="${u.id}">
            ${u.dotClass?`<span class="qf-dot ${u.dotClass}"></span>`:""}${o(u.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${U}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(u=>{u.addEventListener("click",()=>s.onSetQuestsTab(u.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(u=>{u.addEventListener("click",()=>s.onSelectQuest(u.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(u=>{u.addEventListener("click",h=>{h.stopPropagation(),s.send({type:"pin_quest",questId:u.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(u=>{u.addEventListener("click",()=>s.onSetQuestFilter(u.dataset.questFilter))});const w=e.querySelector("#quest-search-input");w?.addEventListener("input",()=>{s.onSetQuestSearch(w.value)})}function no(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const a=s.getNpcSpriteUrl(t.npc.sprite),r=t.choices.map(g=>`
        <button
          type="button"
          class="${g.tone==="turnin"?"btn-dialogue-choice tone-turnin":g.tone==="quest"?"btn-dialogue-choice tone-quest":g.tone==="primary"?"btn-dialogue-choice tone-primary":"btn-dialogue-choice tone-secondary"}"
          data-dlg-action="${g.action}"
          data-dlg-quest="${g.questId??""}"
          ${g.disabled?"disabled":""}
        >
          <span class="dlg-choice-label">${o(g.label)}</span>
          ${g.hint?`<span class="dlg-choice-hint">${o(g.hint)}</span>`:""}
        </button>`).join("");e.innerHTML=`
    <div class="npc-dialogue-card">
      <div class="npc-dialogue-header">
        <div class="npc-portrait-frame">
          ${a?`<img src="${a}" alt="${o(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:P(Js(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${o(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${o(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${o(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${r}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(g=>{g.addEventListener("click",()=>{const m=g.dataset.dlgAction,b=g.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,m,b)})})}function ro(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const a=(t.items??[]).map(m=>{const S=ae[m.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${qe(m.templateId,S,{compact:!0,quantity:m.quantity>1?m.quantity:void 0})}
          <span>${m.quantity>1?`${m.quantity}× `:""}${o(m.name)}</span>
        </div>`}).join(""),r=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&r.push(`+${t.gold} Gold`),t.xp&&r.push(`+${t.xp} Combat XP`);for(const m of t.skillXp??[]){const b=m.skill.charAt(0).toUpperCase()+m.skill.slice(1);r.push(`+${m.xp} ${b} XP`)}const g=t.unlockLabels.map(m=>`<div class="quest-unlock-pill">${P("unlock","px-icon-xs")} Unlocked: ${o(m)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${o(t.questName)}!</h3>
      <p class="qc-summary">${o(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${r.map(m=>`<span class="qc-stat-pill">${o(m)}</span>`).join("")}
      </div>

      ${a?`<div class="qc-items-grid">${a}</div>`:""}
      ${g?`<div class="quest-unlocks-col">${g}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function co(e,s){const{player:t}=s,a=As(t),r=Ps(t),g=Math.max(0,Math.floor(t.unspentAp??0)),m=t.inventory.find(S=>S.templateId==="ap_reset_scroll"),b=wt.map(S=>{const L=qt[S],k=r[S];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${L.color}66; color:${L.color}">${L.label}</span>
          <div class="ap-stat-info">
            <strong>${L.fullName}</strong>
            <span>${L.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${L.color}">${k}</strong>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${S}:1" ${g<1?"disabled":""}>+1</button>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${S}:5" ${g<5?"disabled":""}>+5</button>
        </div>
      </div>
    `}).join("");e.innerHTML=`
    <div class="talents-body">
      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Available Stat Points: <strong style="color:var(--gold-bright)">${g}</strong></div>
          <div class="talents-banner-sub">+5 Stat Points every level-up • High-tier gear (Lv.5+) checks core stats</div>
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
          <div class="stat-box"><span>ATTACK</span><strong>${a.attackPower}</strong></div>
          <div class="stat-box"><span>MAGIC</span><strong>${a.magicPower}</strong></div>
          <div class="stat-box"><span>DEFENSE</span><strong>${a.defense}</strong></div>
          <div class="stat-box"><span>CRIT</span><strong>${a.critChance}%</strong></div>
          <div class="stat-box"><span>CRIT DMG</span><strong>${Math.round(a.critDamageMultiplier*100)}%</strong></div>
          <div class="stat-box"><span>RANGE</span><strong>${a.attackRange}t</strong></div>
          <div class="stat-box"><span>CDR</span><strong>${Math.round((1-a.cooldownMultiplier)*100)}%</strong></div>
          <div class="stat-box"><span>MAX HP / MP</span><strong>${a.maxHp+Math.max(0,Math.round(t.shieldHp??0))} / ${a.maxMp}</strong></div>
        </div>
        <div class="hp-breakdown-strip">
          <span class="hp-bd-label">HP Breakdown</span>
          <span class="hp-bd-chip">Base &amp; Lv <strong>${a.hpBreakdown.base}</strong></span>
          ${a.hpBreakdown.gear>0?`<span class="hp-bd-chip">Gear <strong>+${a.hpBreakdown.gear}</strong></span>`:""}
          ${a.hpBreakdown.stats>0?`<span class="hp-bd-chip">Stats <strong>+${a.hpBreakdown.stats}</strong></span>`:""}
          ${a.hpBreakdown.skills>0?`<span class="hp-bd-chip">Abilities <strong>+${a.hpBreakdown.skills}</strong></span>`:""}
          ${Math.max(0,Math.round(t.shieldHp??0))>0?`<span class="hp-bd-chip is-shield">Active Shield <strong>+${Math.round(t.shieldHp)}</strong></span>`:""}
        </div>
      </div>
    </div>
  `,e.querySelectorAll("[data-alloc-ap]").forEach(S=>{S.addEventListener("click",()=>{const[L,k]=(S.dataset.allocAp??"").split(":");L&&s.send({type:"allocate_ap",stat:L,amount:Number(k)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{m&&s.send({type:"use_item",itemId:m.id})})}function po(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function uo(e,s){const{player:t,activeJobInstructor:a}=s,r=po(a,t.classId),g=r===t.classId,m=dt[r],b=dt[t.classId],S=Mt[t.classId],L=Mt[r],k=yt(t),T=t.subClass?Te[t.subClass]:null,I=g&&k<1&&t.level>=$e,W=g&&k>=1&&t.level>=ve&&!t.subClass,V=g&&k>=1,U=g&&V&&t.level>=ve,w=a?.sprite??L.npcId,u=s.getNpcSpriteUrl(w),h=a?.name??L.name,B=a?.dialogue??`Train hard to unlock your Level ${$e} 1st Job and Level ${ve} 2nd Job specialization!`,R=`
    <div class="job-instructor-hero" style="border-color:${m.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${m.accentColor}88;">
        ${u?`<img src="${u}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${m.accentColor}">${o(h)}</div>
        <div class="job-instructor-quote">${o(B)}</div>
      </div>
    </div>
  `,y=g?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${o(m.name)}</strong> job paths. To advance your <strong>${o(b.name)}</strong>, visit <strong>${o(S.shortName)}</strong> inside Valenhold's ${o(S.hall)}.
       </div>`,f=ma(r),i=ae[m.starterWeaponId],n=ae[m.beginnerWeaponId],$=xs(r).filter(A=>A.unlockLevel<=$e),M=Kt(r).find(A=>A.jobTier===1),d=r==="knight"?`${i?.name??"Iron Runeblade"} + Oak Buckler`:i?.name??"Class Weapon",_=M?(()=>{const A=st(M.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${A.bg2}, ${A.bg} 82%); border-color:${A.rim}; color:${A.fg};">${A.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${A.rim}">${o(M.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${M.range}t)</span></strong>
              <span>${o(M.description)}</span>
            </div>
          </div>`})():"",l=$.map(A=>{const G=He(A.id);return`
        <div class="subclass-spell-row">
          ${G?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${G.bg2}, ${G.bg} 82%); border-color:${G.rim}; color:${G.fg};">${G.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${A.color}">${o(A.name)} <span style="color:var(--ink-muted); font-weight:500;">(${A.mpCost} MP • ${(A.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${o(A.description)}</span>
          </div>
        </div>`}).join(""),p=`
    <div class="first-job-card${V?" is-chosen":I?" is-ready":""}" style="border-color:${V?m.accentColor:I?"#fde047":`${m.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${m.accentColor}88;">
          <img src="${be(m.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${m.accentColor}; margin:0;">1st Job — ${o(m.name)} (Lv.${$e})</h4>
          <span class="subclass-title">${o(m.title)} • Upgrades from Beginner (${o(n?.name??"Training Gear")})</span>
        </div>
        ${V?'<span class="skill-node-state state-active">COMPLETED ✓</span>':I?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${o(m.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${o(m.name)} weapons &amp; shields</strong> (grants <strong>${o(d)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${o(M?.name??`${m.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${o(m.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${$e})</div>
        ${_}${l}
      </div>
      <div class="subclass-footer">
        ${g?V?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${o(m.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${I?"":"disabled"}>${I?`Advance to 1st Job: ${o(m.name)} (+2 Pts)`:`Unlocks at Lv.${$e} (${t.level}/${$e})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${o(m.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,C=f.map(A=>{const G=g&&t.subClass===A.id,D=!U||!!t.subClass,Y=ha(A.id),j=Kt(r,A.id).find(Q=>Q.jobTier===2),de=j?(()=>{const Q=st(j.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${Q.bg2}, ${Q.bg} 82%); border-color:${Q.rim}; color:${Q.fg};">${Q.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${Q.rim}">${o(j.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${j.range}t)</span></strong>
                  <span>${o(j.description)}</span>
                </div>
              </div>`})():"",ee=Y.length>0||de?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${de}
              ${Y.map(Q=>{const oe=He(Q.id);return`
                    <div class="subclass-spell-row">
                      ${oe?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${oe.bg2}, ${oe.bg} 82%); border-color:${oe.rim}; color:${oe.fg};">${oe.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${Q.color}">${o(Q.name)} <span style="color:var(--ink-muted); font-weight:500;">(${Q.mpCost} MP • ${(Q.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${o(Q.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${G?" is-chosen":""}" style="border-color:${G?A.color:`${A.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${A.color}; color:${A.color}">${o(A.badge)}</span>
            <div>
              <h4 style="color:${A.color}; margin:0;">${o(A.name)}</h4>
              <span class="subclass-title">${o(A.title)}</span>
            </div>
            ${G?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${o(A.description)}</p>
          <ul class="subclass-perks">
            ${A.perks.map(Q=>`<li>${o(Q)}</li>`).join("")}
          </ul>
          ${ee}
          <div class="subclass-footer">
            ${g?G?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${A.id}">Switch to ${o(A.name)} (${t.inventory.some(Q=>Q.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${A.id}" ${D?"disabled":""}>${V?U?`Advance to ${o(A.name)} (+2 Pts)`:`Unlocks at Lv.${ve}`:`Requires 1st Job (Lv.${$e}) &amp; Lv.${ve}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${o(m.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),O=g?`
      <div class="job-roadmap-strip">
        <div class="job-step${k===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${k===1?" is-current":k>=2?" is-done":I?" is-ready":""}">
          <span class="job-step-lvl">Lv.${$e}</span>
          <strong>1st Job: ${o(m.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${k>=2?" is-current":W?" is-ready":""}">
          <span class="job-step-lvl">Lv.${ve}</span>
          <strong>2nd Job: ${T?o(T.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${T?T.color:k===0?"#d6cbb5":m.accentColor}">${o(ya(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${T?`You have mastered the 2nd Job path of the ${T.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:I?`You reached Level ${$e}! Advance to ${m.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:k===0?`Train as a Beginner until Level ${$e} to advance into your 1st Job (${m.name}), then specialize at Level ${ve}!`:U?`Choose your Level ${ve} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${ve} to specialize your ${m.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${R}
      ${y}
      ${O}
      ${p}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${ve})</h3>
      <div class="subclass-grid">${C}</div>
    </div>
  `,g&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(A=>{A.addEventListener("click",()=>{const G=A.dataset.chooseSubclass;G&&s.send({type:"choose_subclass",subClass:G})})}),e.querySelectorAll("[data-respec-subclass]").forEach(A=>{A.addEventListener("click",()=>{const G=A.dataset.respecSubclass;G&&s.send({type:"respec_subclass",subClass:G})})}))}function rt(e,s){const{player:t,bankFilter:a,bankVaultTab:r}=s,g=t.bank??[],m=t.sharedBank??[],b=r==="shared",S=b?m:g,L=b?Rt:ps(t);if(b)ye.clear();else{const n=new Set(g.map($=>$.id));for(const $ of Array.from(ye))n.has($)||ye.delete($)}const k=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${b?"":" active"}" data-bank-vault-tab="personal">
        ${P("npc_banker","px-icon-xs")} Personal (${g.length}/${ps(t)})
      </button>
      <button type="button" class="talents-tab-btn${b?" active":""}" data-bank-vault-tab="shared">
        ${P("crate","px-icon-xs")} Shared Account (${m.length}/${Rt})
      </button>
    </div>`,T=c.bankSearchQuery.trim().toLowerCase(),I=n=>{if(T&&!(n.name.toLowerCase().includes(T)||n.description.toLowerCase().includes(T)||n.rarity.toLowerCase().includes(T)))return!1;if(a==="all")return!0;const $=ae[n.templateId];return a==="scroll"?!!($?.scrollSpec||n.templateId.includes("reset_scroll")):a==="equipment"?n.kind==="equipment"||n.kind==="tool":a==="consumable"?n.kind==="consumable":n.kind==="material"&&!$?.scrollSpec},W=S.filter(I),U=[{id:"all",label:`All (${S.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(n=>`<button type="button" class="talents-tab-btn${a===n.id?" active":""}" data-bank-filter="${n.id}">${n.label}</button>`).join(""),w=(n,$)=>{const M=re[n.rarity],d=n.kind==="equipment"?De(n):{},_=n.kind==="equipment"?Me(d):o(n.description),l=n.upgradeLevel>0?` +${n.upgradeLevel}`:"",p=n.quantity>1?` ×${n.quantity}`:"",C=n.kind==="equipment"&&n.slot?at(t,d,n.slot,!0):"",O=Math.max(1,Math.min(n.quantity,Ie.get(`vault:${n.id}`)??n.quantity));Ie.set(`vault:${n.id}`,O);const A=b?ct(n,O):0,G=!b||t.gold>=A,D=`
      <div class="equip-tooltip-head">
        ${qe(n.templateId,n.rarity,{upgradeLevel:n.upgradeLevel,quantity:n.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${M.color}">${n.locked?`${P("lock","px-icon-xs")} `:""}${o(n.name)}${l}${p}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Pe(n,t)}
            <span class="item-rarity-pill" style="color:${M.color}">${M.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${_}</div>
      ${C}
      ${ot(n,!0)}
      ${Os(n.quantity,O)}
      ${b?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${G?"#fde68a":"#fca5a5"}; margin-top:4px;">${P("coin","px-icon-xs")} Royal Transfer Fee: <strong>${A}g</strong>${G?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${n.id}" ${G?"":"disabled"}>
                 Withdraw${n.quantity>1?` ×${O}`:""} to Bag (-${A}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${n.id}">
                 Withdraw${n.quantity>1?` ×${O}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Re({owner:"bank",key:`bank-vault:${n.id}`,anchorEl:$,html:D,borderColor:M.color,preferredSide:"vertical",ariaLabel:n.name,highlightAnchor:b,bindEvents:Y=>{let j=O;const de=ee=>{if(j=Math.max(1,Math.min(n.quantity,ee)),Ie.set(`vault:${n.id}`,j),Y.querySelectorAll("[data-split-qty]").forEach(Q=>{Q.classList.toggle("active",Number(Q.dataset.splitQty)===j)}),b){const Q=ct(n,j),oe=t.gold>=Q,ie=Y.querySelector("[data-tt-fee-line]");ie&&(ie.style.color=oe?"#fde68a":"#fca5a5",ie.innerHTML=`${P("coin","px-icon-xs")} Royal Transfer Fee: <strong>${Q}g</strong>${oe?"":` (Have ${t.gold}g)`}`);const ce=Y.querySelector("[data-tt-shared-withdraw]");ce&&(ce.disabled=!oe,ce.textContent=`Withdraw${n.quantity>1?` ×${j}`:""} to Bag (-${Q}g)`)}else{const Q=Y.querySelector("[data-tt-withdraw]");Q&&(Q.textContent=`Withdraw${n.quantity>1?` ×${j}`:""}`)}};Y.querySelectorAll("[data-split-qty]").forEach(ee=>{ee.addEventListener("click",()=>{de(Number(ee.dataset.splitQty))})}),Y.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ye.delete(n.id),x("bank"),rt(e,s)}),Y.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{ye.delete(n.id),Ie.delete(`vault:${n.id}`),x("bank"),s.send({type:"bank_withdraw",itemId:n.id,quantity:j})}),Y.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{Ie.delete(`vault:${n.id}`),x("bank"),s.send({type:"shared_bank_withdraw",itemId:n.id,quantity:j})})}})},u=W.length===0?T?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${o(c.bankSearchQuery)}".</p>`:b?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${W.map(n=>{const $=re[n.rarity],M=lt(n),d=!b&&ye.has(n.id),_=b?` • Withdraw Fee ${ct(n,n.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${d?" is-bank-picked":""}${n.locked?" is-item-locked":""}"
                data-bank-vault-tile="${n.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${$.color}"
                style="border-color:${d?"#4ade80":$.color};"
                title="${o(n.name)} • ${o(M.label)}${_}${n.locked?" (Locked)":""}"
                aria-label="${o(n.name)} (${o(M.label)})"
              >
                <img src="${be(n.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${d?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${n.locked?`<span class="compact-tile-lock" aria-hidden="true">${P("lock","px-icon-xs")}</span>`:""}
                ${n.upgradeLevel>0?`<span class="compact-tile-upg">+${n.upgradeLevel}</span>`:""}
                ${n.quantity>1?`<span class="compact-tile-qty">×${n.quantity}</span>`:Je(n,t.classId,"is-br")}
              </button>`}).join("")}</div>`,h=ye.size,B=$a,R=t.inventory.reduce((n,$)=>$.kind==="material"&&!$.locked?n+$.quantity:n,0),y=Rs(t.resourcePouches),f=R+y;e.innerHTML=`
    ${k}
    ${b?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${P("coin","px-icon-xs")} Account Shared Vault (${m.length}/${Rt})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${B.common}g · Uncommon ${B.uncommon}g · Rare ${B.rare}g · Epic ${B.epic}g · Mythic ${B.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${P("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${S.length}/${L}</strong>${L>us?` <span style="color:#86efac;">(+${L-us} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${P("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="${f>0?"btn-primary bank-btn-emerald":"btn-secondary"} btn-xs" id="btn-bank-deposit-resources" ${f===0?"disabled":""} title="Deposit all raw resources from Skill Pouches &amp; Backpack into Bank Vault">Deposit Raw${f>0?` (${f})`:""}</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${o(c.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${c.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${U}</div>
    ${u}
    ${b?`<div class="bank-batch-bar">
             <span class="bank-batch-status">Tap any item to withdraw (-Transfer Fee) • Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
           </div>`:`<div class="bank-batch-bar">
             <span class="bank-batch-status">${h>0?`<strong>${h}</strong> selected`:"Tap 1 or multiple items"}</span>
             <div class="bank-batch-actions">
               ${h>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-vault-clear">Clear</button>':""}
               <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bank-withdraw-selected" ${h===0?"disabled":""}>
                 ${h>0?`Withdraw (${h})`:"Withdraw Selected"}
               </button>
             </div>
           </div>`}
  `,Ne(e,"bank");const i=e.querySelector("#bank-search-input");if(i?.addEventListener("input",()=>{const n=i.selectionStart??i.value.length;c.bankSearchQuery=i.value,x("bank"),rt(e,s);const $=e.querySelector("#bank-search-input");$&&($.focus(),$.setSelectionRange(n,n))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{c.bankSearchQuery="",x("bank"),rt(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(n=>{n.addEventListener("click",()=>{const $=n.dataset.bankVaultTab==="shared"?"shared":"personal";$!==r&&(Va(),s.onSetBankVaultTab($))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(n=>{n.addEventListener("click",()=>{const $=n.dataset.bankVaultTile,M=S.find(l=>l.id===$);if(!M)return;if(b){c.activeEquipTooltipOwner==="bank"&&c.activeEquipTooltipKey===`bank-vault:${$}`?x("bank"):w(M,n);return}ye.has($)?ye.delete($):ye.add($);const d=e.closest(".rpg-window-scroll"),_=d?.scrollTop??0;if(rt(e,s),d&&(d.scrollTop=_),ye.size===1){const[l]=Array.from(ye),p=S.find(O=>O.id===l),C=e.querySelector(`[data-bank-vault-tile="${l}"]`);p&&C&&w(p,C)}else x("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{ye.clear(),x("bank"),rt(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const n=Array.from(ye);n.length!==0&&(ye.clear(),x("bank"),n.length===1?s.send({type:"bank_withdraw",itemId:n[0]}):s.send({type:"bank_withdraw_batch",itemIds:n}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(n=>{n.addEventListener("click",()=>{x("bank");const $=n.dataset.bankFilter;$&&s.onSetBankFilter($)})}),c.activeEquipTooltipOwner==="bank"&&c.activeEquipTooltipKey?.startsWith("bank-vault:")){const n=c.activeEquipTooltipKey.slice(11),$=S.find(d=>d.id===n),M=$?e.querySelector(`[data-bank-vault-tile="${n}"]`):null;$&&M&&(b||ye.size===1)?w($,M):x("bank")}}export{Pe as A,lt as B,Je as C,Qa as D,Xa as E,Ne as F,Za as G,Re as H,Fa as I,Ct as J,ot as K,Yt as L,ks as R,v as S,es as _,so as a,vo as b,Va as c,x as d,fo as e,So as f,Da as g,He as h,ko as i,mo as j,st as k,$o as l,c as m,Oa as n,o,_o as p,ho as q,wo as r,Ss as s,yo as t,Ua as u,qe as v,zs as w,Ae as x,Me as y,at as z};
