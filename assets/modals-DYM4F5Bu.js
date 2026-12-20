const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-wXyjFEk0.js","./sprites-CnBw7Roq.js","./shared-DtKV8dt9.js","./skillingPanel-C2xmlSKm.js","./atlasPanel-WTvuSiy7.js"])))=>i.map(i=>d[i]);
import{t as be,u as R,e as Qs,f as Gs,C as Js,r as Ws,d as Ks}from"./sprites-CnBw7Roq.js";import{I as se,R as re,f as Ts,J as Is,d as Ys,K as Kt,s as Yt,L as Xs,N as ts,O as Zs,C as pt,U as ea,V as ta,y as $t,X as me,Y as $e,_ as sa,$ as xs,a0 as Fe,a1 as Ne,a2 as aa,a3 as As,a4 as It,a5 as as,a6 as os,a7 as Te,a8 as oa,a9 as Ps,aa as la,ab as ia,ac as na,ad as ra,ae as ca,af as Xt,ag as da,ah as ls,ai as xt,aj as At,ak as ut,al as is,am as pa,an as ua,ao as Pt,ap as ba,aq as ga,ar as Rt,as as ns,at as fa,au as va,av as ma,aw as _t,Q as rs,e as cs,ax as ds,ay as ps,az as us,aA as Ht,aB as ha,aC as ya,aD as $a,aE as ka,l as Rs,aF as Hs,aG as qt,aH as Lt,aI as zt,aJ as bs,aK as dt,aL as zs,aM as Sa,aN as gs,aO as Ot,aP as fs,aQ as bt,aR as vs,aS as _a,aT as wa,aU as qa,aV as jt,aW as La,aX as Ca,aY as Ma,aZ as Ea,a_ as Ba,a$ as Ta,b0 as Dt,b1 as Ia,b2 as Nt,b3 as Ft,b4 as Vt,b5 as ms,b6 as xa,A as Ge,b7 as Aa,b8 as hs,b9 as ys,ba as Pa,bb as Ra,bc as Ha,bd as za}from"./shared-DtKV8dt9.js";const Oa="modulepreload",ja=function(e,s){return new URL(e,s).href},$s={},ss=function(s,t,a){let r=Promise.resolve();if(t&&t.length>0){let m=function(k){return Promise.all(k.map(T=>Promise.resolve(T).then(I=>({status:"fulfilled",value:I}),I=>({status:"rejected",reason:I}))))};const b=document.getElementsByTagName("link"),S=document.querySelector("meta[property=csp-nonce]"),q=S?.nonce||S?.getAttribute("nonce");r=m(t.map(k=>{if(k=ja(k,a),k in $s)return;$s[k]=!0;const T=k.endsWith(".css"),I=T?'[rel="stylesheet"]':"";if(!!a)for(let U=b.length-1;U>=0;U--){const w=b[U];if(w.href===k&&(!T||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${k}"]${I}`))return;const V=document.createElement("link");if(V.rel=T?"stylesheet":Oa,T||(V.as="script"),V.crossOrigin="",V.href=k,q&&V.setAttribute("nonce",q),document.head.appendChild(V),T)return new Promise((U,w)=>{V.addEventListener("load",U),V.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${k}`)))})}))}function g(m){const b=new Event("vite:preloadError",{cancelable:!0});if(b.payload=m,window.dispatchEvent(b),!b.defaultPrevented)throw m}return r.then(m=>{for(const b of m||[])b.status==="rejected"&&g(b.reason);return s().catch(g)})},v={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},Os={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:v.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:v.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:v.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:v.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:v.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:v.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:v.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:v.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:v.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:v.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.leaf}};function mo(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${be(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:v.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:v.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:v.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:v.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:v.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:v.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:v.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:v.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const a=Os[e.id];if(a)return{svgHtml:a.iconSvg,color:a.rim,bg:a.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:v.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:v.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:v.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:v.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:v.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:v.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:v.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:v.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:v.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:v.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:v.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:v.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:v.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:v.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:v.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:v.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:v.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:v.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:v.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:v.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:v.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const r=v[t];return r?{svgHtml:r,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:v.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function ks(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function ho(e,s){return[...e].sort((t,a)=>{const r=ks(t)-ks(a);return r!==0?r:t.id.localeCompare(a.id)})}function Da(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=se[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function Na(){const e=[];for(const s of Object.values(se)){if(s.kind!=="consumable")continue;const t=Oe(`item:${s.id}`);t&&e.push(t)}return e}function yo(e){return e==="knight"?v.sword:e==="wizard"?v.fireball:v.bow}function Oe(e){if(!e)return null;if(e.startsWith("item:")){const a=e.slice(5),r=se[a];if(!r||r.kind!=="consumable")return null;const g=Da(a),m=be(a),b=r.name.split(" "),S=a==="health_potion"?"HP Pot":a==="mana_potion"?"MP Pot":b[b.length-1].slice(0,7),q=r.defaultRarity?re[r.defaultRarity].color:g.rim;return{id:e,name:r.name,short:S,bg:g.bg,bg2:g.bg2,rim:a==="health_potion"||a==="mana_potion"?g.rim:q,fg:g.fg,iconSvg:`<img src="${m}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:a}}const s=Ts[e];if(!s)return null;const t=Os[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:v.bolt}}function Fa(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function Ut(e,s){let t=0;for(const a of e.inventory)a.templateId===s&&(t+=a.quantity);return t}const E={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Va={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:v.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:v.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:v.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:v.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:E.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:v.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:E.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:E.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:E.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:E.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:E.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:E.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:v.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:v.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:E.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:E.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:E.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:E.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:E.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:E.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:v.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:E.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:E.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:v.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:v.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:E.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:v.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:E.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:v.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:v.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:v.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:E.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:v.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:v.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:E.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:E.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:E.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:E.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:E.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:E.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:v.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:v.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:v.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:E.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:v.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:v.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:E.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:E.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:v.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:E.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:v.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:v.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:E.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:v.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:v.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:v.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:v.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:v.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:v.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:v.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:v.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:v.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:v.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.quicksilver_draw}};function at(e){const s=Is[e],t={fist:v.fist,stick:v.stick,wand:v.wand,slingshot:v.slingshot,sword:v.sword,fireball:v.fireball,bow:v.bow,cleave:v.cleave,meteor:v.meteor,frost:v.frost,arrow:v.arrow,volley:v.volley},r={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...r,iconSvg:t[s?.icon??"sword"]??v.sword}}function Ss(e,s="#f2c15a"){const t=Va[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:v.arcane_brilliance}}function Ua(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function $o(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function ko(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function So(e){return e.replace(/👑/g,R("crown","px-icon-xs")).replace(/🔥/g,R("flame","px-icon-xs")).replace(/🚩/g,R("flag","px-icon-xs")).replace(/🏆/g,R("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,R("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,R("sword_cross","px-icon-xs")).replace(/🪙|💰/g,R("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,R("hammer","px-icon-xs")).replace(/🍀/g,R("clover","px-icon-xs")).replace(/🧭/g,R("compass","px-icon-xs")).replace(/🍃/g,R("leaf","px-icon-xs")).replace(/📜/g,R("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,R("biome_skull","px-icon-xs")).replace(/✨/g,R("sparkle","px-icon-xs")).replace(/⭐|🌟/g,R("star","px-icon-xs")).replace(/🐾|🐶/g,R("paw","px-icon-xs")).replace(/🔔/g,R("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,R("node_pickaxe","px-icon-xs")).replace(/🐟/g,R("node_fish","px-icon-xs")).replace(/🌿/g,R("node_herb","px-icon-xs")).replace(/🪵|🌲/g,R("node_axe","px-icon-xs")).replace(/💎|🔮/g,R("node_rune","px-icon-xs")).replace(/📦/g,R("crate","px-icon-xs")).replace(/🏦/g,R("npc_banker","px-icon-xs"))}const fe=new Set,ye=new Set;function Qa(){fe.clear(),ye.clear(),x("bank"),x("inventory")}const Ga={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},Ja={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},Wa=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function o(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ce(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const Ae={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},js={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},Zt=["helm","armor","gloves","boots"],_s=["weapon","offhand","cape","amulet","ring"];function ot(e,s,t,a=!1){if(!t||!s)return"";const r=e.equipment[t],g=Zs(s,r);if(!r){const T=g.map(I=>`<span class="cmp-chip cmp-up">${o(I.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${a?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${Ae[t]}:</span>
        ${T||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const m=`${r.name}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}`,b=g.filter(T=>T.delta>0).length,S=g.filter(T=>T.delta<0).length,q=b>0&&S===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':S>0&&b===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':b>0&&S>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",k=g.length>0?g.map(T=>`<span class="cmp-chip ${T.delta>0?"cmp-up":"cmp-down"}">${o(T.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${a?" is-compact":""}">
      ${q}
      <span class="compare-label">vs ${o(m)}:</span>
      ${k}
    </div>`}let Be=0,mt=null;function Ze(){mt!==null&&(window.clearTimeout(mt),mt=null)}function ht(e,s=!1){const t=Xs(e),a=ts(e),r=a.count>0&&Date.now()<Be,g=s?`Junk (${t.totalGold}g)`:t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",m=r?`Confirm? (${a.totalGold}g)`:s?"Sell All":a.count>0?`Sell All (${a.count} • ${a.totalGold}g)`:"Sell All",b=!s||t.count>0;return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class and compact stacks">⇅ Sort</button>
      ${b?`<button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${g}</button>`:""}
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${a.count>0?" has-items":""}${r?" is-confirming":""}" ${a.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${m}</button>
    </div>`}function yt(e){const s=ts(e);if(!(s.count>0&&Date.now()<Be)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const r=[];s.toolCount>0&&r.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&r.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&r.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const g=s.notableNames.length>0?` (${s.notableNames.map(m=>o(m)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${R("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${r.join(" &amp; ")}${g}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${R("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function Ct(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Be=0,Ze(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Be=0,Ze(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Be=0,Ze(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Be=0,Ze(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Be=0,Ze(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const a=Date.now();if(a<Be)Be=0,Ze(),s.send({type:"sell_all_bag"});else{const r=ts(s.player),m=r.toolCount>0||r.rareOrHigherCount>0||r.upgradedCount>0?9e3:4500;Be=a+m,Ze(),mt=window.setTimeout(()=>{mt=null,e.isConnected&&t()},m+60),t()}})}function it(e){let s;return typeof e=="string"?s=se[e]?.classRestriction:"templateId"in e?s=e.classRestriction??se[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function Pe(e,s,t={}){const a=typeof s=="string"?s:s?.classId,r=typeof s=="object"&&s?s:void 0,g=it(e),m=!!(a&&g.classId&&g.classId!==a),b=m&&a?`${g.label} only (your hero is ${pt[a]?.name??a})`:g.title,S=t.mini?g.short:g.label,q=`<span class="item-class-pill ${g.cssMod}${m?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${g.classId??"all"}" title="${o(b)}">${o(S)}</span>`,k=typeof e=="string"?se[e]:"templateId"in e?se[e.templateId]:se[e.id],T=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,I=typeof e=="string"?k?.kind:e.kind??k?.kind,J=typeof e=="string"?k?.slot:e.slot??k?.slot;if(!J||I!=="equipment"&&I!=="tool")return q;const V=typeof e=="string"?k?.requiredJobTier:e.requiredJobTier??k?.requiredJobTier,U=ea({templateId:T,kind:I,slot:J,classRestriction:g.classId??void 0,requiredJobTier:V}),w=Math.max(1,typeof e=="string"?k?.minLevel??1:e.minLevel??k?.minLevel??1);if(I==="tool"){const d=k?.toolKind,_=d?ta[d]:null,l=Math.max(1,k?.reqSkillLevel??1),p=_?_[0].toUpperCase()+_.slice(1):"Skill",L=r&&_?r.skills[_]?.level??1:null,j=L!==null&&L<l,P=j?" is-req-unmet":L!==null?" is-req-met":"";if(t.mini)return`${q}<span class="item-req-pill is-lvl is-mini${P}" title="${o(`${p} Lv.${l} required`)}">Lv.${l}</span>`;const G='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',N=`<span class="item-req-pill is-lvl${P}" title="${o(j?`Requires ${p} Lv.${l} (you are Lv.${L})`:`Requires ${p} Lv.${l}`)}">${o(`${p} Lv.${l}`)}</span>`;return`${q}${G}${N}`}const u=r?$t(r):null,h=u!==null&&u<U,B=r!==void 0&&r.level<w,H=h?" is-req-unmet":"",y=B?" is-req-unmet":r?" is-req-met":"";if(t.mini){const d=U>0?`<span class="item-req-pill is-job is-job-${U} is-mini${H}" title="${U===1?"1st Job required":"2nd Job required"}">${U===1?"1st":"2nd"}</span>`:"",_=`<span class="item-req-pill is-lvl is-mini${y}" title="Character Level ${w} required">Lv.${w}</span>`;return`${q}${d}${_}`}const f=U===2?"2nd Job":U===1?"1st Job":"Beginner+",i=U===2?`Requires 2nd Job (Lv.${me}+)`:U===1?`Requires 1st Job (${g.classId?g.label:"Class"}, Lv.${$e}+)`:"Usable by Beginner (Lv.1+) and higher jobs",n=B?`Requires Character Level ${w} (you are Level ${r?.level??1})`:`Requires Character Level ${w}`,$=`<span class="item-req-pill is-job is-job-${U}${H}" title="${o(i)}">${f}</span>`,M=`<span class="item-req-pill is-lvl${y}" title="${o(n)}">Lv.${w}</span>`;return`${q}${$}${M}`}function Ka(){document.getElementById("equip-error-popup")?.remove()}function ws(e,s){Ka();const t=s.filter(q=>q.trim().length>0);if(t.length===0)return;const a=document.createElement("div");a.id="equip-error-popup",a.className="equip-error-overlay",a.setAttribute("role","alertdialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Cannot Equip Item");const r=e?re[e.rarity].color:"#fca5a5",g=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",m=e?`
      <div class="equip-error-item-row">
        ${Le(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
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
        ${t.map(q=>`<li>${o(q)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const b=()=>{window.removeEventListener("keydown",S),a.remove()},S=q=>{(q.key==="Escape"||q.key==="Enter")&&(q.preventDefault(),b())};a.addEventListener("click",q=>{q.target===a&&b()}),a.querySelectorAll("[data-close-equip-err]").forEach(q=>{q.addEventListener("click",b)}),window.addEventListener("keydown",S),document.body.appendChild(a)}function Ke(e,s,t=""){const a=it(e);if(!a.classId)return"";const r=!!(s&&a.classId!==s);return`<span class="item-tile-cls-pip ${a.cssMod}${r?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${a.short}</span>`}function Le(e,s,t={}){const a=re[s].color,r=be(e),g=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",m=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",b=Ke(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${a}88; box-shadow: inset 0 0 12px ${a}24;">
      <img src="${r}" alt="" class="item-sprite-img" draggable="false" />
      ${b}
      ${g}
      ${m}
    </div>`}function wt(e,s){const t=e.getContext("2d");if(!t)return;const a=e.width,r=e.height;t.clearRect(0,0,a,r);const g=s.equipment.weapon?.upgradeLevel??0,m=g>=8?"rgba(255, 213, 79, 0.34)":g>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",b=t.createRadialGradient(a*.5,r*.48,8,a*.5,r*.48,a*.46);b.addColorStop(0,m),b.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=b,t.fillRect(0,0,a,r),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(a*.5,r*.87,a*.31,r*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(a*.5,r*.86,a*.29,r*.075,0,0,Math.PI*2),t.stroke();const S=Qs(s.equipment),q=Gs(s.classId,Je.pose,S,s.cosmetics),k=Math.round(a*.78),T=Math.round(k*(Js/Ws)),I=k+T*2,J=Math.round((a-k)/2),V=Math.round(r*.86-k+4);t.save(),t.imageSmoothingEnabled=!1,Je.flip&&(t.translate(a,0),t.scale(-1,1)),t.drawImage(q,J-T,V-T,I,I),t.restore()}const Je={pose:"idle",flip:!1};function Ya(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function qs(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const c={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,confirmDeleteBarIdx:null,inspectedForgeScrollId:null,inspectedTreeNodeId:null,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchOpen:!1,bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:aa[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function Mt(e){if(e.kind!=="equipment")return"";const s=se[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?xs(s):5,a=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${a>0?` • +${a} Scrolled`:""}</span>`}function lt(e,s=!1){if(!e.legendaryAspect)return"";const t=sa[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${o(t.description)}"><strong>★ ${o(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${o(t.name)}</strong>
      <span>${o(t.description)}</span>
    </div>`:""}function Ls(e,s){const t=e.equipment[s];if(!t){const b=be(js[s]);return`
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
      </div>`}const a=re[t.rarity],r=Fe(t),g=t.setId??se[t.templateId]?.setId,m=g?`<span class="set-tag-pill" style="color:${Ne[g].color}">${o(Ne[g].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${a.color}66">
      ${Le(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${a.color}">${o(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${Ae[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?o(t.description):Ce(r)}</div>
        ${lt(t,!0)}
        <div class="item-meta-pills">${Pe(t,e)}${Mt(t)}${m}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let xe=null,Cs=!1;function _o(){return!!(xe&&xe.isConnected)}function x(e){if(e&&c.activeEquipTooltipOwner&&c.activeEquipTooltipOwner!==e)return;const s=e??c.activeEquipTooltipOwner;xe&&(xe.remove(),xe=null),(!e||e==="character")&&(c.inspectedEquipSlot=null,c.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(c.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(c.inspectedBagItemId=null,c.inspectedQuestPouchId=null),(!e||e==="spells")&&(c.inspectedSpellEntryId=null),(!e||e==="skills")&&(c.inspectedSkillKey=null,c.inspectedCollectionEntryId=null),(!e||e==="forge")&&(c.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(c.inspectedShopOfferId=null),(!e||e==="codex")&&(c.selectedBestiaryId=null),(!e||e==="world_map")&&(c.selectedWorldMapZoneId=null,c.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(c.selectedSellItemId=null,c.inspectedMarketListingId=null),(!e||e==="talents")&&(c.inspectedTreeNodeId=null),c.activeEquipTooltipOwner=null,c.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(a=>{a.classList.remove("is-selected");const r=a.dataset.baseBorderColor;r?a.style.borderColor=r:(a.classList.contains("equip-icon-btn")||a.classList.contains("compact-slot-tile"))&&a.style.removeProperty("border-color")})}function Xa(){Cs||(Cs=!0,document.addEventListener("pointerdown",e=>{if(!xe)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||x()}),window.addEventListener("resize",()=>x()))}function Za(e,s,t){const a=s.getBoundingClientRect(),r=window.innerWidth,g=window.innerHeight,m=8,b=8,S=s.closest(".rpg-window");let q=m;S&&S.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(H=>{const y=H.getBoundingClientRect();y.width>0&&y.height>0&&y.bottom>q&&y.bottom<g*.68&&(q=Math.max(q,y.bottom+4))});const k=Math.max(160,g-m*2);e.style.maxHeight=`${k}px`,e.classList.toggle("is-scrollable",e.scrollHeight>k+2);const T=e.offsetWidth,I=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const J=a.right+b+T<=r-m,V=a.left-b-T>=m,U=S?.getBoundingClientRect()??null;let w=t;if(t==="right"){const B=U?a.right+b<U.right-8:!1,H=U?a.left-b-T<=U.left+8:!1,y=q>m+20&&a.top-4<q;V&&y&&B&&H?w="left":w=J?"right":V?"left":"vertical"}else t==="left"&&(w=V?"left":J?"right":"vertical");let u=m,h=m;if(w==="right"||w==="left"){u=w==="right"?a.right+b:a.left-b-T,u=Math.max(m,Math.min(r-T-m,u));const H=(U?u<U.right-4&&u+T>U.left+4:!1)&&g-I-m>=q?q:m;h=Math.max(H,Math.min(g-I-m,a.top-4));const y=Math.max(14,Math.min(I-14,a.top+a.height/2-h));e.classList.add(w==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(y)}px`)}else{const B=a.bottom+b+I<=g-m,H=a.top-b-I>=q,y=B||!H;h=y?a.bottom+b:a.top-b-I;const f=g-I-m>=q?q:m;h=Math.max(f,Math.min(g-I-m,h)),u=Math.max(m,Math.min(r-T-m,a.left+a.width/2-T/2));const i=Math.max(14,Math.min(T-14,a.left+a.width/2-u));e.classList.add(y?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(i)}px`)}e.style.left=`${Math.round(u)}px`,e.style.top=`${Math.round(h)}px`}function Re(e){Xa();const s=new Set([e.owner]);c.activeEquipTooltipOwner&&s.add(c.activeEquipTooltipOwner),s.forEach(b=>{document.querySelectorAll(`[data-tt-owner="${b}"].is-selected`).forEach(S=>{S.classList.remove("is-selected"),S.dataset.baseBorderColor&&(S.style.borderColor=S.dataset.baseBorderColor)})}),xe&&(xe.remove(),xe=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,a=document.createElement("div");a.id="equip-stat-tooltip",a.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.ariaLabel??"Details"),a.dataset.tooltipOwner=e.owner,a.style.borderColor=e.borderColor,a.innerHTML=e.html;const r=e.anchorEl.closest(".rpg-window"),g=Array.from(document.querySelectorAll(".rpg-window")).reduce((b,S)=>Math.max(b,parseInt(S.style.zIndex||"50",10)||50),50),m=r&&parseInt(r.style.zIndex||"50",10)||50;a.style.zIndex=String(Math.max(g,m)+25),a.style.visibility="hidden",a.style.left="8px",a.style.top="8px",t.appendChild(a),Za(a,e.anchorEl,e.preferredSide??"right"),a.style.visibility="visible",e.bindEvents?.(a),xe=a,c.activeEquipTooltipOwner=e.owner,c.activeEquipTooltipKey=e.key}function eo(e,s,t,a,r,g){Re({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:a,preferredSide:r,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:g})}function Ve(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{c.activeEquipTooltipOwner===s&&x(s)},{passive:!0}))}function to(e,s,t,a,r,g,m=!1){const{player:b}=s,S=(k,T)=>{const I=se[k.templateId];if(!I)return;c.inspectedShopOfferId=k.templateId;const J=I.defaultRarity??(k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common"),V=re[J],U=m&&b.inventory.some(y=>y.templateId===k.templateId),w=Kt(k.templateId),u=!!(w&&!Yt(b,w)),h=w?As[w]:null,B=I.kind==="equipment"&&I.slot&&I.baseStats?ot(b,I.baseStats,I.slot,!0):"",H=`
      <div class="equip-tooltip-head">
        ${Le(k.templateId,J,{compact:!0,viewerClassId:b.classId})}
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
      ${u&&h?`<div class="quest-lock-note">${R("lock","px-icon-xs")} Complete <strong>${o(h.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${k.templateId}" ${u||b.gold<k.price?"disabled":""}>
          ${u?`${R("lock","px-icon-xs")} Quest Locked`:`Buy (${k.price}g)`}
        </button>
      </div>`;Re({owner:t,key:`shop:${k.templateId}`,anchorEl:T,html:H,borderColor:V.color,preferredSide:"right",ariaLabel:I.name,bindEvents:y=>{y.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x(t)}),y.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:k.templateId})})}})},q=a.map(k=>{const T=se[k.templateId];if(!T)return"";const I=T.defaultRarity??(k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common"),J=re[I],V=Kt(k.templateId),U=!!(V&&!Yt(b,V)),w=m&&b.inventory.some(B=>B.templateId===k.templateId),u=c.activeEquipTooltipOwner===t&&c.inspectedShopOfferId===k.templateId,h=it(T);return`
        <button
          type="button"
          class="compact-shop-tile${u?" is-selected":""}${U?" is-dimmed":""}"
          data-inspect-shop="${k.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${J.color}"
          style="border-color:${u?"#ffe07d":J.color};"
          title="${o(T.name)} • ${o(h.label)} (${k.price}g)"
        >
          <img src="${be(k.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${U?`<span class="compact-tile-warn">${R("lock","px-icon-xs")}</span>`:w?'<span class="compact-tile-key">✓</span>':""}
          ${Ke(T,b.classId,"is-tr")}
          <span class="compact-shop-price">${k.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${r}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${q}</div>
  `,Ve(e,t),Ct(e,s,g),e.querySelectorAll("[data-inspect-shop]").forEach(k=>{k.addEventListener("click",()=>{const T=k.dataset.inspectShop,I=a.find(J=>J.templateId===T);I&&(c.activeEquipTooltipOwner===t&&c.activeEquipTooltipKey===`shop:${T}`?x(t):S(I,k))})}),c.activeEquipTooltipOwner===t&&c.inspectedShopOfferId){const k=a.find(I=>I.templateId===c.inspectedShopOfferId),T=k?e.querySelector(`[data-inspect-shop="${c.inspectedShopOfferId}"]`):null;k&&T?S(k,T):x(t)}}function wo(e){Ys[e]&&(c.selectedWorldMapZoneId=e,c.pendingFocusWorldMapTooltip=!0)}const Ie=new Map;function so(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(a=>a.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Ds(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${so(e).map(a=>`<button type="button" class="bank-split-chip${s===a.qty?" active":""}" data-split-qty="${a.qty}">${a.label}</button>`).join("")}
    </div>`}function ao(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const Ms={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let gt="stock",et=null,nt=null,Es=null,je=null,De=null,We=null,Qt=null,Gt=null,Jt=null;const es=new WeakMap;function tt(){return je?Promise.resolve(je):(Qt||(Qt=ss(()=>import("./socialPanel-wXyjFEk0.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(je=e,e))),Qt)}function st(){return De?Promise.resolve(De):(Gt||(Gt=ss(()=>import("./skillingPanel-C2xmlSKm.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(De=e,e))),Gt)}function rt(){return We?Promise.resolve(We):(Jt||(Jt=ss(()=>import("./atlasPanel-WTvuSiy7.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(We=e,e))),Jt)}function qo(){const e=()=>{rt(),st(),tt()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function he(e,s,t,a,r,g){if(es.set(e,{modal:s,ctx:t}),a){g(a,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${o(oo(s))}…</div>`),r().then(m=>{delete e.dataset.lazyLoading;const b=es.get(e);!e.isConnected||!b||b.modal!==s||g(m,e,b.ctx)})}function oo(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function Lo(e,s,t){switch(es.set(e,{modal:s,ctx:t}),s){case"character":io(e,t);break;case"inventory":qe(e,t);break;case"bank":ct(e,t);break;case"market":he(e,s,t,We,rt,(a,r,g)=>a.renderMarket(r,g));break;case"talents":uo(e,t);break;case"jobs":go(e,t);break;case"quests":ro(e,t);break;case"dialogue":co(e,t);break;case"quest_complete":po(e,t);break;case"forge":Ns(e,t);break;case"spells":Bt(e,t);break;case"skills":he(e,s,t,De,st,(a,r,g)=>a.renderSkills(r,g));break;case"slayer":he(e,s,t,We,rt,(a,r,g)=>a.renderSlayer(r,g));break;case"world_map":he(e,s,t,We,rt,(a,r,g)=>a.renderWorldMap(r,g));break;case"pets":he(e,s,t,We,rt,(a,r,g)=>a.renderPets(r,g));break;case"cooking":he(e,s,t,De,st,(a,r,g)=>a.renderCooking(r,g));break;case"smithing":he(e,s,t,De,st,(a,r,g)=>a.renderSmithing(r,g));break;case"herblore":he(e,s,t,De,st,(a,r,g)=>a.renderHerblore(r,g));break;case"runecrafting":he(e,s,t,De,st,(a,r,g)=>a.renderRunecrafting(r,g));break;case"skilling_vendor":he(e,s,t,De,st,(a,r,g)=>a.renderSkillingVendor(r,g));break;case"party":he(e,s,t,je,tt,(a,r,g)=>a.renderPartyAndPq(r,g));break;case"guild":he(e,s,t,je,tt,(a,r,g)=>a.renderGuild(r,g));break;case"friends":he(e,s,t,je,tt,(a,r,g)=>a.renderFriends(r,g));break;case"inspect":he(e,s,t,je,tt,(a,r,g)=>a.renderInspect(r,g));break;case"trade":he(e,s,t,je,tt,(a,r,g)=>a.renderTrade(r,g));break;case"codex":he(e,s,t,We,rt,(a,r,g)=>a.renderCodex(r,g));break;case"chat":he(e,s,t,je,tt,(a,r,g)=>a.renderChat(r,g));break;case"merchant":vt(e,t);break;case"settings":Fs(e,t);break}}function Bs(e,s,t){const a=e.equipment[s];if(!a){const m=be(js[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${Ae[s]} (Empty)"
        aria-label="${Ae[s]} Empty"
      >
        <img src="${m}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${Ga[s]}</span>
      </button>`}const r=re[a.rarity],g=it(a);return`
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
      ${Ke(a,e.classId)}
      ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
    </button>`}function lo(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${Ae[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${Ae[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const a=re[t.rarity],r=Fe(t),g=t.setId??se[t.templateId]?.setId,m=g?`<span class="set-tag-pill" style="color:${Ne[g].color}">${o(Ne[g].name)}</span>`:"";return{borderColor:a.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${a.color}99;">
          <img src="${be(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${Ke(t,e.classId)}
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
      <div class="equip-tip-stats">${t.kind==="tool"?o(t.description):Ce(r)}</div>
      ${lt(t,!0)}
      <div class="item-meta-pills">${Mt(t)}${m}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Wt(e,s,t,a){const{html:r,borderColor:g}=lo(s.player,t),m=Zt.includes(t)?"right":"left";eo("character",a,r,g,m,b=>{b.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{x("character")}),b.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("inventory")}),b.querySelector("[data-unequip]")?.addEventListener("click",()=>{x("character"),s.send({type:"unequip_slot",slot:t})})}),Ve(e,"character")}function io(e,s){const{player:t,compactPhone:a,characterSubTab:r}=s,g=Rs(t),m=pt[t.classId],b=t.subClass?Te[t.subClass]:null,S=Hs(t),q=_a(t).length,k=wa(t),T=qa(t.toolBelt).length,I=`
    <div class="talents-tabs char-tabs-3" role="tablist">
      <button type="button" role="tab" aria-selected="${r==="gear"?"true":"false"}" class="talents-tab-btn${r==="gear"?" active":""}" data-char-subtab="gear">${R("sword_cross","px-icon-xs")} Gear</button>
      <button type="button" role="tab" aria-selected="${r==="belt"?"true":"false"}" class="talents-tab-btn${r==="belt"?" active":""}" data-char-subtab="belt">${R("node_anvil","px-icon-xs")} Belt (${T}/7)</button>
      <button type="button" role="tab" aria-selected="${r==="style"?"true":"false"}" class="talents-tab-btn${r==="style"?" active":""}" data-char-subtab="style">${R("sparkle","px-icon-xs")} Style (${q}/${jt.length})</button>
    </div>
  `;if(r==="belt"){c.activeEquipTooltipOwner==="character"&&x("character");const y=La.map(f=>{const i=Ca[f],n=t.toolBelt?.[f],$=n?re[n.rarity]:null,M=n?se[n.templateId]?.toolTier??1:0;return`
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
    `,e.querySelectorAll("[data-char-subtab]").forEach(f=>{f.addEventListener("click",()=>{s.onSetCharacterSubTab(f.dataset.charSubtab)})}),e.querySelectorAll("[data-belt-remove]").forEach(f=>{f.addEventListener("click",()=>{const i=f.dataset.beltRemove;i&&s.send({type:"tool_belt_remove",slot:i})})});return}if(r==="style"){c.activeEquipTooltipOwner==="character"&&x("character");const y=t.cosmetics?.hairStyle??"classic",f=t.cosmetics?.hairColor??"",i=t.cosmetics?.cloakTint??null,n=t.cosmetics?.titleId??null,$=Ma.map(p=>`<button type="button" class="style-chip-btn${y===p.id?" active":""}" data-cosmetic-hair-style="${p.id}">${o(p.label)}</button>`).join(""),M=Ea.map(p=>`<button type="button" class="style-swatch-btn${f===p.hex?" active":""}" data-cosmetic-hair-color="${p.hex??""}" style="background:${p.hex??"#666"};" title="Hair: ${o(p.label)}" aria-label="${o(p.label)}"></button>`).join(""),d=Ba.map(p=>`<button type="button" class="style-swatch-btn${(i??"")===(p.hex??"")?" active":""}${p.hex?"":" is-reset"}" data-cosmetic-cloak="${p.hex??""}" style="${p.hex?`background:${p.hex};`:""}" title="Cloak Dye: ${o(p.label)}" aria-label="${o(p.label)}">${p.hex?"":"↺"}</button>`).join(""),_=[`<button type="button" class="title-badge-btn${n?"":" active"}" data-cosmetic-title="">No Title</button>`,...jt.map(p=>{const L=p.isUnlocked(t),j=n===p.id;return`
          <button
            type="button"
            class="title-badge-btn${j?" active":""}${L?"":" is-locked"}"
            data-cosmetic-title="${p.id}"
            ${L?"":"disabled"}
            style="${L?`border-color:${p.badgeColor}66;`:""}"
            title="${o(L?`${p.label} — Tap to display above your hero`:`Locked: ${p.unlockHint}`)}"
          >
            <span style="color:${L?p.badgeColor:"var(--ink-muted)"}; font-weight:700;">${L?`«${o(p.label)}»`:`${R("lock","px-icon-xs")} ${o(p.label)}`}</span>
            <small>${L?j?"Equipped ✓":"Equip":o(p.unlockHint)}</small>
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
        <h3 class="section-heading">Earned Titles (${q}/${jt.length})</h3>
        <div class="titles-grid">${_}</div>
      </div>
    `;const l=e.querySelector("#paper-doll-canvas");l&&wt(l,t),e.querySelectorAll("[data-char-subtab]").forEach(p=>{p.addEventListener("click",()=>{s.onSetCharacterSubTab(p.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(p=>{p.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:p.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(p=>{p.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:p.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(p=>{p.addEventListener("click",()=>{const L=p.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:L||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(p=>{p.addEventListener("click",()=>{const L=p.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:L||null})})});return}!a&&c.activeEquipTooltipOwner==="character"&&x("character");const J=a?Zt.map(y=>Bs(t,y,c.inspectedEquipSlot===y)).join(""):Zt.map(y=>Ls(t,y)).join(""),V=a?_s.map(y=>Bs(t,y,c.inspectedEquipSlot===y)).join(""):_s.map(y=>Ls(t,y)).join(""),U=g.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${g.activeSets.map(y=>{const i=Ne[y.id].tiers.map(n=>`<span class="set-tier-chip ${y.equippedCount>=n.pieces?"active":"inactive"}">(${n.pieces}pc) ${o(n.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${y.color}">${o(y.name)} (${y.equippedCount}/${y.totalPieces})</strong>
                    <div class="set-tier-chips">${i}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",w=qt.map(y=>`<div class="stat-box"><span>${Lt[y].label}</span><strong>${S[y]}</strong></div>`).join(""),u=["Bossing","Farming","Skilling"],h=(y,f)=>{const i=t.loadouts?.[y]??null,n=i?.name??u[y]??`Set ${y+1}`;c.inspectedLoadoutSlot=y;const $=i?.equipmentNames?Object.entries(i.equipmentNames).filter(([,l])=>!!l):[],M=$.length>0?$.map(([l,p])=>`<div class="loadout-tt-row"><span>${o(Ae[l]??l)}</span><strong>${o(p)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',d=i?.actionBars?.length??0,_=`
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
      </div>`;Re({owner:"character",key:`loadout:${y}`,anchorEl:f,html:_,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${y+1}`,bindEvents:l=>{l.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("character")}),l.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{x("character"),s.send({type:"apply_loadout",slot:y})});const p=l.querySelector("#btn-loadout-tt-save");p?.addEventListener("click",()=>{const j=l.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(i&&p.dataset.confirmed!=="1"){p.dataset.confirmed="1",p.textContent="Confirm Overwrite?",p.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:y,name:j||void 0})});const L=l.querySelector("#btn-loadout-tt-delete");L?.addEventListener("click",()=>{if(L.dataset.confirmed!=="1"){L.dataset.confirmed="1",L.textContent="Confirm Delete?";return}x("character"),s.send({type:"delete_loadout",slot:y})})}})},B=Array.from({length:Ta},(y,f)=>{const i=t.loadouts?.[f]??null,n=i?.name??u[f]??`Set ${f+1}`,$=i?Object.keys(i.equipmentIds??{}).length:0,M=c.activeEquipTooltipOwner==="character"&&c.inspectedLoadoutSlot===f;return`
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
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${J}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${o(t.guildTag)}]</span> `:""}${o(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level} ${b?`<span style="color:${b.color}; font-weight:700;">${o(b.name)}</span>`:$t(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${o(m.name)} path)</span>`:o(m.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${qs(Je.pose)}</button>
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
  `;const H=e.querySelector("#paper-doll-canvas");if(H&&wt(H,t),e.querySelectorAll("[data-char-subtab]").forEach(y=>{y.addEventListener("click",()=>{s.onSetCharacterSubTab(y.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",y=>{const f=Ya(t.classId),i=f.indexOf(Je.pose);Je.pose=f[(i+1)%f.length],y.currentTarget.textContent=`Pose: ${qs(Je.pose)}`,H&&wt(H,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Je.flip=!Je.flip,H&&wt(H,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(y=>{y.addEventListener("click",f=>{f.stopPropagation();const i=y.dataset.inspectSlot;if(c.inspectedEquipSlot===i&&c.activeEquipTooltipOwner==="character"){x("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(n=>{const $=n===y;n.classList.toggle("is-selected",$),$?n.style.borderColor="#ffe07d":n.dataset.baseBorderColor?n.style.borderColor=n.dataset.baseBorderColor:n.style.removeProperty("border-color")}),c.inspectedEquipSlot=i,Wt(e,s,i,y)})}),a&&c.inspectedEquipSlot&&c.activeEquipTooltipOwner==="character"){const y=e.querySelector(`[data-inspect-slot="${c.inspectedEquipSlot}"]`);if(y){const f=y.getBoundingClientRect();f.width>0&&f.height>0?Wt(e,s,c.inspectedEquipSlot,y):requestAnimationFrame(()=>{c.inspectedEquipSlot&&y.isConnected&&Wt(e,s,c.inspectedEquipSlot,y)})}else x("character")}e.querySelectorAll("[data-unequip]").forEach(y=>{y.addEventListener("click",()=>s.send({type:"unequip_slot",slot:y.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(y=>{y.addEventListener("click",()=>{const f=Number(y.dataset.inspectLoadout);Number.isFinite(f)&&(c.activeEquipTooltipOwner==="character"&&c.activeEquipTooltipKey===`loadout:${f}`?x("character"):h(f,y))})}),e.querySelectorAll("[data-save-loadout]").forEach(y=>{y.addEventListener("click",()=>{const f=Number(y.dataset.saveLoadout);if(Number.isFinite(f)){if(y.dataset.hasPreset==="1"&&y.dataset.confirmed!=="1"){y.dataset.confirmed="1",y.textContent="Overwrite?",y.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:f})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(y=>{y.addEventListener("click",()=>{const f=Number(y.dataset.applyLoadout);Number.isFinite(f)&&(x("character"),s.send({type:"apply_loadout",slot:f}))})})}function qe(e,s){const{player:t,compactPhone:a,isBankOpen:r}=s,[g,m]=Ot(t),b=t.questItems??[],S=c.bagSearchQuery.trim().toLowerCase(),q=c.bagSubTab,k=zs(t.resourcePouches),T=t.inventory.length>=fs,I=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${q==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${q==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Bag</span>
        <span class="bag-inv-tab-pill" style="${T?"color:#fca5a5; border-color:rgba(248,113,113,0.6);":""}">${t.inventory.length}/${fs}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${q==="pouches"?"true":"false"}"
        class="bag-inv-tab-btn${q==="pouches"?" active":""}"
        data-bag-subtab="pouches"
      >
        <span>Pouches</span>
        <span class="bag-inv-tab-pill">${k}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${q==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${q==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${R("scroll","px-icon-xs")} Quest</span>
        ${b.length>0?`<span class="bag-inv-tab-pill">${b.length}</span>`:""}
      </button>
    </div>
  `,J=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(w=>{w.addEventListener("click",()=>{const u=w.dataset.bagSubtab;!u||u===c.bagSubTab||(c.bagSubTab=u,x("inventory"),qe(e,s))})})};if(q==="pouches"){const w=Pa.map(u=>{const h=Ra[u],B=t.skills?.[h.skillKey]?.level??1,{capacity:H,nextTierLevel:y,nextCapacity:f}=Ha(B),i=za(t.resourcePouches,u),n=Math.min(100,Math.round(i/Math.max(1,H)*100)),$=Object.entries(t.resourcePouches?.[u]??{}).filter(([,d])=>d>0),M=$.length>0?$.map(([d,_])=>{const l=se[d],p=l?re[l.defaultRarity??"common"].color:"#e2e8f0";return`
                  <span class="cook-ing-chip ok" style="border-color:${p}66; color:${p};">
                    <img src="${be(d)}" alt="" class="cook-ing-icon" draggable="false" />
                    ${o(l?.name??d)} ×${_}
                  </span>`}).join(""):`<span style="font-size:0.66rem; color:var(--ink-muted);">Empty — auto-fills when ${h.skillLabel.toLowerCase()}!</span>`;return`
        <div class="panel-card" style="padding:7px 9px; border-color:${h.color}55; display:flex; flex-direction:column; gap:5px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
            <strong style="color:${h.color}; font-size:0.78rem;">${o(h.name)} <span style="color:#f8fafc;">(${i}/${H})</span></strong>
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
    `,J(),e.querySelectorAll("[data-pouch-empty]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.pouchEmpty;h&&s.send({type:"pouch_empty_to_bag",pouch:h})})}),e.querySelectorAll("[data-pouch-bank]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.pouchBank;h&&s.send({type:"pouch_deposit_bank",pouch:h})})}),e.querySelector("#btn-skilling-deposit-raw")?.addEventListener("click",()=>{s.send({type:"bank_deposit_resources"})});return}if(q==="quest"){const w=(h,B)=>{const H=h.quantity>1?` ×${h.quantity}`:"",y=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${be(h.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${o(h.name)}${H}</strong>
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
               ${R("lock","px-icon-xs")}
               <span>Quest items stay in your Quest tab and cannot be banked.</span>
             </div>`:`<div class="quest-inv-header">
               <h3 class="section-heading" style="margin:0;">Quest Items</h3>
               <span class="quest-inv-note">Separate from Bag • Cannot be banked, sold, or traded</span>
             </div>`}
      ${u}
    `,J(),Ve(e,"inventory"),e.querySelectorAll("[data-inspect-qp]").forEach(h=>{h.addEventListener("click",()=>{const B=h.dataset.inspectQp;if(c.activeEquipTooltipOwner==="inventory"&&c.activeEquipTooltipKey===`qp:${B}`){x("inventory");return}const H=b.find(y=>y.id===B);H&&w(H,h)})}),c.activeEquipTooltipOwner==="inventory"&&c.inspectedQuestPouchId){const h=b.find(H=>H.id===c.inspectedQuestPouchId),B=h?e.querySelector(`[data-inspect-qp="${h.id}"]`):null;h&&B?w(h,B):x("inventory")}return}const V=(w,u)=>{if(w.kind==="quest")return!1;if(u&&c.bagRarityFilter!=="all"){const h=hs.indexOf(c.bagRarityFilter);if(hs.indexOf(w.rarity)<h)return!1}return S?w.name.toLowerCase().includes(S)||w.description.toLowerCase().includes(S)||w.rarity.toLowerCase().includes(S):!0};if(r){const w=s.bankVaultTab==="shared",u=new Set(t.inventory.filter(d=>!d.locked&&d.kind!=="quest").map(d=>d.id));for(const d of Array.from(fe))u.has(d)||fe.delete(d);const h=(d,_)=>{const l=re[d.rarity],p=d.kind==="equipment"?Fe(d):{},L=d.kind==="equipment"?Ce(p):o(d.description),j=d.quantity>1?` ×${d.quantity}`:"",P=d.upgradeLevel>0?` +${d.upgradeLevel}`:"",G=d.kind==="equipment"&&d.slot?ot(t,p,d.slot,!0):"",N=Math.max(1,Math.min(d.quantity,Ie.get(`bag:${d.id}`)??d.quantity));Ie.set(`bag:${d.id}`,N);const K=w?dt(d,N):0,D=!w||t.gold>=K,pe=`
        <div class="equip-tooltip-head">
          ${Le(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,quantity:d.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${l.color}">${d.locked?`${R("lock","px-icon-xs")} `:""}${o(d.name)}${P}${j}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Pe(d,t)}
              <span class="item-rarity-pill" style="color:${l.color}">${l.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${L}</div>
        ${G}
        ${lt(d,!0)}
        ${d.locked?"":Ds(d.quantity,N)}
        ${w&&!d.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${D?"#fde68a":"#fca5a5"}; margin-top:4px;">${R("coin","px-icon-xs")} Account Transfer Fee: <strong>${K}g</strong>${D?"":` (Have ${t.gold}g)`}</div>`:""}
        ${d.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${d.id}">${R("unlock","px-icon-xs")} Unlock</button>
               </div>`:w?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${d.id}" ${D?"":"disabled"}>
                     Send${d.quantity>1?` ×${N}`:""} to Shared Vault (-${K}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${d.id}">Deposit${d.quantity>1?` ×${N}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${d.id}" title="Lock item so Deposit All keeps it safe">${R("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;Re({owner:"inventory",key:`bank-bag:${d.id}`,anchorEl:_,html:pe,borderColor:l.color,preferredSide:"vertical",ariaLabel:d.name,highlightAnchor:!!(d.locked||w),bindEvents:Z=>{let Q=N;const ae=le=>{if(Q=Math.max(1,Math.min(d.quantity,le)),Ie.set(`bag:${d.id}`,Q),Z.querySelectorAll("[data-split-qty]").forEach(ce=>{ce.classList.toggle("active",Number(ce.dataset.splitQty)===Q)}),w){const ce=dt(d,Q),Se=t.gold>=ce,de=Z.querySelector("[data-tt-fee-line]");de&&(de.style.color=Se?"#fde68a":"#fca5a5",de.innerHTML=`${R("coin","px-icon-xs")} Account Transfer Fee: <strong>${ce}g</strong>${Se?"":` (Have ${t.gold}g)`}`);const ve=Z.querySelector("[data-tt-shared-deposit]");ve&&(ve.disabled=!Se,ve.textContent=`Send${d.quantity>1?` ×${Q}`:""} to Shared Vault (-${ce}g)`)}else{const ce=Z.querySelector("[data-tt-deposit]");ce&&(ce.textContent=`Deposit${d.quantity>1?` ×${Q}`:""}`)}};Z.querySelectorAll("[data-split-qty]").forEach(le=>{le.addEventListener("click",()=>{ae(Number(le.dataset.splitQty))})}),Z.querySelector("[data-close-tt]")?.addEventListener("click",()=>{fe.delete(d.id),x("inventory"),qe(e,s)}),Z.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{fe.delete(d.id),Ie.delete(`bag:${d.id}`),x("inventory"),s.send({type:"bank_deposit",itemId:d.id,quantity:Q})}),Z.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{fe.delete(d.id),Ie.delete(`bag:${d.id}`),x("inventory"),s.send({type:"shared_bank_deposit",itemId:d.id,quantity:Q})}),Z.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{fe.delete(d.id),x("inventory"),s.send({type:"toggle_lock_item",itemId:d.id})})}})},B=t.inventory.filter(d=>V(d,!1)),H=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':B.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${o(c.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${B.map(d=>{const _=re[d.rarity],l=it(d),p=!w&&fe.has(d.id),L=w?` • Transfer Fee ${dt(d,d.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${p?" is-bank-picked":""}${d.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${d.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${_.color}"
                    style="border-color:${p?"#4ade80":_.color};"
                    title="${o(d.name)} • ${o(l.label)}${L}${d.locked?" (Locked)":""}"
                    aria-label="${o(d.name)} (${o(l.label)})"
                  >
                    <img src="${be(d.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${p?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${d.locked?`<span class="compact-tile-lock" aria-hidden="true">${R("lock","px-icon-xs")}</span>`:""}
                    ${d.upgradeLevel>0?`<span class="compact-tile-upg">+${d.upgradeLevel}</span>`:""}
                    ${d.quantity>1?`<span class="compact-tile-qty">×${d.quantity}</span>`:Ke(d,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,y=fe.size,f=u.size,i=!!S,n=c.bagSearchOpen||i,$='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>';e.innerHTML=`
      ${I}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${w?"Shared Vault":"Banking"}</span>
        <span class="bank-mode-meta">${w?`${R("coin","px-icon-xs")} ${t.gold}g`:`${R("lock","px-icon-xs")} Locked safe`}</span>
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
      ${H}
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
    `,J(),Ve(e,"inventory"),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{n?(c.bagSearchOpen=!1,c.bagSearchQuery=""):c.bagSearchOpen=!0,x("inventory"),qe(e,s),c.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const M=e.querySelector("#bag-search-input");if(M?.addEventListener("input",()=>{const d=M.selectionStart??M.value.length;c.bagSearchQuery=M.value,x("inventory"),qe(e,s);const _=e.querySelector("#bag-search-input");_&&(_.focus(),_.setSelectionRange(d,d))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{c.bagSearchQuery="",x("inventory"),qe(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.bankBagTile,l=t.inventory.find(j=>j.id===_);if(!l)return;if(w||l.locked){c.activeEquipTooltipOwner==="inventory"&&c.activeEquipTooltipKey===`bank-bag:${_}`?x("inventory"):h(l,d);return}fe.has(_)?fe.delete(_):fe.add(_);const p=e.closest(".rpg-window-scroll"),L=p?.scrollTop??0;if(qe(e,s),p&&(p.scrollTop=L),fe.size===1){const[j]=Array.from(fe),P=t.inventory.find(N=>N.id===j),G=e.querySelector(`[data-bank-bag-tile="${j}"]`);P&&G&&h(P,G)}else x("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{fe.clear(),x("inventory"),qe(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const d=Array.from(fe);d.length!==0&&(fe.clear(),x("inventory"),d.length===1?s.send({type:"bank_deposit",itemId:d[0]}):s.send({type:"bank_deposit_batch",itemIds:d}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{fe.clear(),x("inventory"),s.send({type:"bank_deposit_all"})}),c.activeEquipTooltipOwner==="inventory"&&c.activeEquipTooltipKey?.startsWith("bank-bag:")){const d=c.activeEquipTooltipKey.slice(9),_=t.inventory.find(p=>p.id===d),l=_?e.querySelector(`[data-bank-bag-tile="${d}"]`):null;_&&l&&(w||_.locked||fe.size===1)?h(_,l):x("inventory")}return}if(a){const w=(i,n)=>{const $=re[i.rarity],M=i.kind==="equipment"?Fe(i):{},d=i.kind==="equipment"?Ce(M):o(i.description),_=i.quantity>1?` ×${i.quantity}`:"",l=i.upgradeLevel>0?` +${i.upgradeLevel}`:"",p=i.kind==="tool"?"Tool • Weapon":$.label,L=se[i.templateId],j=i.kind==="consumable"&&!!(L?.healHp||L?.healMp||L?.foodBuff),P=j&&g===i.templateId,G=j&&m===i.templateId,N=i.reqStats??L?.reqStats,K=bt(t,i),D=K.ok&&i.kind==="equipment"&&N?`<div class="item-req-line met">Req: ${qt.filter(de=>(N[de]??0)>0).map(de=>`${N[de]} ${Lt[de].label}`).join(" • ")} ✓</div>`:"",pe=K.ok?D:K.reasons.map(de=>`<div class="item-req-line unmet">! ${o(de)}</div>`).join(""),Z=i.setId??L?.setId,Q=Z?`<span class="set-tag-pill" style="color:${Ne[Z].color}">${o(Ne[Z].name)} Set</span>`:"",ae=Mt(i),le=i.kind==="equipment"&&i.slot?ot(t,M,i.slot,!0):"",ce=K.isEquippable,Se=`
        <div class="equip-tooltip-head">
          ${Le(i.templateId,i.rarity,{upgradeLevel:i.upgradeLevel,quantity:i.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${$.color}">${i.locked?`${R("lock","px-icon-xs")} `:""}${o(i.name)}${l}${_}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Pe(i,t)}
              <span class="item-rarity-pill" style="color:${$.color}">${p}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${d}</div>
        ${le}
        ${lt(i,!1)}
        ${pe}
        ${ae||Q?`<div class="item-meta-pills">${ae}${Q}</div>`:""}
        <div class="equip-tooltip-actions">
          ${vs(i.templateId)?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-stow-tool="${i.id}">To Tool Belt</button>`:""}
          ${ce?`<button type="button" class="btn-primary btn-xs${K.ok?"":" is-equip-blocked"}" data-equip="${i.id}">Equip</button>`:""}
          ${i.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${i.id}">Use</button>`:""}
          ${j?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${P?" is-bound":""}" data-bind-quick="0:${i.templateId}">${P?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${j?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${G?" is-bound":""}" data-bind-quick="1:${i.templateId}">${G?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${i.locked?" is-locked":""}" data-toggle-lock="${i.id}" title="${i.locked?"Unlock item":"Lock item to prevent selling or trading"}">${i.locked?`${R("lock","px-icon-xs")} Locked`:`${R("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${i.id}" ${i.locked?'disabled title="Unlock item first"':""}>Sell (${i.sellValue+i.upgradeLevel*15}g)</button>
        </div>
      `;c.inspectedQuestPouchId=null,c.inspectedBagItemId=i.id,Re({owner:"inventory",key:`bag:${i.id}`,anchorEl:n,html:Se,borderColor:$.color,preferredSide:"left",ariaLabel:i.name,bindEvents:de=>{de.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")}),de.querySelector("[data-stow-tool]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"tool_belt_stow",itemId:i.id})}),de.querySelector("[data-equip]")?.addEventListener("click",()=>{const ve=bt(t,i);if(!ve.ok){ws(i,ve.reasons);return}x("inventory"),s.send({type:"equip_item",itemId:i.id})}),de.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:i.id})}),de.querySelectorAll("[data-bind-quick]").forEach(ve=>{ve.addEventListener("click",()=>{const[Ue,Ye]=ve.dataset.bindQuick.split(":"),Qe=Number(Ue),ge=[...Ot(t)];(Qe===0||Qe===1)&&(ge[Qe]=Ye,s.send({type:"set_quick_consumables",slots:ge}))})}),de.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:i.id})}),de.querySelector("[data-sell]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"sell_item",itemId:i.id})})}})},u=!!(S||c.bagRarityFilter!=="all"),h=c.bagSearchOpen||u,B='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',H=h?`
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
    `:"",y=t.inventory.filter(i=>V(i,!0)),f=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':y.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${y.map(i=>{const n=re[i.rarity],$=se[i.templateId],M=it(i),d=i.kind==="consumable"&&!!($?.healHp||$?.healMp||$?.foodBuff),_=d&&g===i.templateId?"Q":d&&m===i.templateId?"E":"",l=bt(t,i),p=l.isEquippable&&!l.ok,L=c.inspectedBagItemId===i.id&&c.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${L?" is-selected":""}${i.locked?" is-item-locked":""}"
                    data-inspect-bag="${i.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${n.color}"
                    style="border-color:${L?"#ffe07d":n.color};"
                    title="${o(i.name)} • ${o(M.label)}${i.locked?" (Locked)":""}"
                    aria-label="${o(i.name)} (${o(M.label)})"
                  >
                    <img src="${be(i.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${_?`<span class="compact-tile-key">${_}</span>`:p?'<span class="compact-tile-warn">!</span>':""}
                    ${i.locked?`<span class="compact-tile-lock" aria-hidden="true">${R("lock","px-icon-xs")}</span>`:""}
                    ${i.upgradeLevel>0?`<span class="compact-tile-upg">+${i.upgradeLevel}</span>`:""}
                    ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:Ke(i,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${I}
      <div class="bag-toolbar-row">
        ${ht(t,!0)}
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
      ${H}
      ${yt(t)}
      ${f}
    `,Ve(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.inspectBag;if(c.activeEquipTooltipOwner==="inventory"&&c.activeEquipTooltipKey===`bag:${n}`){x("inventory");return}const $=t.inventory.find(M=>M.id===n);$&&w($,i)})}),c.activeEquipTooltipOwner==="inventory"&&c.inspectedBagItemId){const i=t.inventory.find($=>$.id===c.inspectedBagItemId),n=i?e.querySelector(`[data-inspect-bag="${i.id}"]`):null;i&&n?w(i,n):x("inventory")}}else{const w=!!(S||c.bagRarityFilter!=="all"),u=c.bagSearchOpen||w,h='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',B=u?`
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
    `:"",H=t.inventory.filter(f=>V(f,!0)),y=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':H.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':H.map(f=>{const i=re[f.rarity],n=f.kind==="equipment"?Fe(f):{},$=f.kind==="equipment"?Ce(n):o(f.description),M=f.quantity>1?` ×${f.quantity}`:"",d=f.upgradeLevel>0?` +${f.upgradeLevel}`:"",_=f.kind==="tool"?"Tool • Belt":i.label,l=se[f.templateId],p=f.kind==="consumable"&&!!(l?.healHp||l?.healMp||l?.foodBuff),L=p&&g===f.templateId,j=p&&m===f.templateId,P=f.reqStats??l?.reqStats,G=bt(t,f),N=G.ok&&f.kind==="equipment"&&P?`<div class="item-req-line met">Req: ${qt.filter(le=>(P[le]??0)>0).map(le=>`${P[le]} ${Lt[le].label}`).join(" • ")} ✓</div>`:"",K=G.ok?N:G.reasons.map(le=>`<div class="item-req-line unmet">! ${o(le)}</div>`).join(""),D=f.setId??l?.setId,pe=D?`<span class="set-tag-pill" style="color:${Ne[D].color}">${o(Ne[D].name)} Set</span>`:"",Z=Mt(f),Q=f.kind==="equipment"&&f.slot?ot(t,n,f.slot,!1):"",ae=G.isEquippable;return`
                  <div class="item-card item-card-with-sprite${f.locked?" item-card-locked":""}" style="border-color: ${i.color}44">
                    ${Le(f.templateId,f.rarity,{upgradeLevel:f.upgradeLevel,quantity:f.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${i.color}">${f.locked?`${R("lock","px-icon-xs")} `:""}${o(f.name)}${d}${M}</span>
                        <span class="item-card-pills">
                          ${Pe(f,t)}
                          <span class="item-rarity-pill" style="color: ${i.color}">${_}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${$}</div>
                      ${Q}
                      ${lt(f)}
                      ${K}
                      ${Z||pe?`<div class="item-meta-pills">${Z}${pe}</div>`:""}
                      <div class="item-actions">
                        ${vs(f.templateId)?`<button type="button" class="btn-primary bank-btn-emerald" data-stow-tool="${f.id}">To Tool Belt</button>`:""}
                        ${ae?`<button type="button" class="btn-secondary${G.ok?"":" is-equip-blocked"}" data-equip="${f.id}">Equip</button>`:""}
                        ${f.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${f.id}">Use</button>`:""}
                        ${p?`<button type="button" class="btn-secondary btn-bind-slot${L?" is-bound":""}" data-bind-quick="0:${f.templateId}">${L?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${p?`<button type="button" class="btn-secondary btn-bind-slot${j?" is-bound":""}" data-bind-quick="1:${f.templateId}">${j?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${f.locked?" is-locked":""}" data-toggle-lock="${f.id}" title="${f.locked?"Unlock item":"Lock item to protect from selling & trading"}">${f.locked?`${R("lock","px-icon-xs")} Locked`:`${R("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${f.id}" ${f.locked?'disabled title="Unlock item first"':""}>Sell (${f.sellValue+f.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${I}
      <div class="bag-toolbar-row">
        ${ht(t,!1)}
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
      ${yt(t)}
      <div style="display:flex; flex-direction:column; gap:7px;">${y}</div>
    `}J(),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{c.bagSearchOpen||!!(c.bagSearchQuery.trim()||c.bagRarityFilter!=="all")?(c.bagSearchOpen=!1,c.bagSearchQuery="",c.bagRarityFilter="all"):c.bagSearchOpen=!0,x("inventory"),qe(e,s),c.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const U=e.querySelector("#bag-search-input");U?.addEventListener("input",()=>{const w=U.selectionStart??U.value.length;c.bagSearchQuery=U.value,x("inventory"),qe(e,s);const u=e.querySelector("#bag-search-input");u&&(u.focus(),u.setSelectionRange(w,w))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{c.bagSearchQuery="",x("inventory"),qe(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(w=>{w.addEventListener("click",()=>{const u=w.dataset.bagRarityFilter;u&&(c.bagRarityFilter=u,x("inventory"),qe(e,s))})}),Ct(e,s,()=>qe(e,s)),e.querySelectorAll("[data-stow-tool]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"tool_belt_stow",itemId:w.dataset.stowTool}))}),e.querySelectorAll("[data-toggle-lock]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:w.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(w=>{w.addEventListener("click",()=>{const u=w.dataset.equip,h=t.inventory.find(B=>B.id===u);if(h){const B=bt(t,h);if(!B.ok){ws(h,B.reasons);return}}s.send({type:"equip_item",itemId:u})})}),e.querySelectorAll("[data-use]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"use_item",itemId:w.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(w=>{w.addEventListener("click",()=>{const[u,h]=w.dataset.bindQuick.split(":"),B=Number(u),H=[...Ot(t)];(B===0||B===1)&&(H[B]=h,s.send({type:"set_quick_consumables",slots:H}))})}),e.querySelectorAll("[data-sell]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"sell_item",itemId:w.dataset.sell}))})}function Ns(e,s){const{player:t,compactPhone:a}=s,r=[];for(const u of Object.values(t.equipment))u&&r.push({item:u,equipped:!0});for(const u of t.inventory)u.kind==="equipment"&&r.push({item:u,equipped:!1});const g=t.inventory.find(u=>u.templateId==="starlight_stone")?.quantity??0,m=t.inventory.find(u=>u.templateId==="safe_charm")?.quantity??0,b=r.find(u=>u.item.id===s.selectedForgeItemId)?.item??r[0]?.item??null,S=b?pa(b.upgradeLevel):null,q=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${o(s.lastUpgradeResult.message)}</div>`:"",k=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${o(s.lastScrollResult.message)}</div>`:"";let T='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',I="";if(b){const u=re[b.rarity],h=Fe(b),B=S?Fe({...b,upgradeLevel:b.upgradeLevel+1}):h,H=se[b.templateId],y=typeof b.scrollSlotsRemaining=="number"?b.scrollSlotsRemaining:H?xs(H):5,f=b.scrollSuccesses??0,i=S!==null&&t.gold>=S.goldCost&&g>=S.stoneCost;T=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${Le(b.templateId,b.rarity,{upgradeLevel:b.upgradeLevel,compact:a,viewerClassId:t.classId})}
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
            <div class="item-stats-line"><strong>Current:</strong> ${Ce(h)}</div>
            ${S?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${S.targetLevel}):</strong> ${Ce(B)}</div>`:""}
            ${b.slot&&t.equipment[b.slot]?.id!==b.id?ot(t,h,b.slot,a):""}
            ${lt(b,a)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${y}${f>0?` • Passed ×${f}`:""}</span>
              ${b.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${b.imbuedRune.color}; color:${b.imbuedRune.color};">◆ ${o(b.imbuedRune.name)} (${Ce(b.imbuedRune.stats)})</span>`:""}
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
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${ua}) Achieved!</div>`}
        ${(()=>{const $=b.slot?t.equipment[b.slot]?.id===b.id:!1,M=b.rarity==="rare"||b.rarity==="epic"||b.rarity==="mythic",d=M&&t.gold>=Pt&&g>=1,_=$?null:ba(b),l=!!(_&&!b.locked),p=et===b.id,L=t.skills?.runecrafting?.level??1,j=Object.values(ga).map(G=>{const N=t.inventory.find(D=>D.templateId===G.templateId)?.quantity??0,K=N>0&&L>=G.reqRunecraftingLevel&&t.gold>=Rt;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${G.templateId}" ${K?"":"disabled"} title="${o(G.summary)} • Requires Runecrafting Lv.${G.reqRunecraftingLevel} & ${Rt}g">
                ◆ ${o(G.name)} (×${N})
              </button>`}).join(""),P=_?`+${_.stones} Stone${_.stones===1?"":"s"}, +${_.essence} Essence, +${_.gold}g`:$?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${d?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${Pt}g (+35 Smithing XP)">
                  ${R("hammer","px-icon-xs")} Reforge (${Pt}g + 1 Stone)
                </button>
                <button type="button" class="${p?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${l?"":"disabled"} title="${o(P)}${b.locked?" (Unlock item first)":""}">
                  ${R("sparkle","px-icon-xs")} ${b.locked?"Locked (Salvage)":p&&_?`Confirm Salvage (${_.stones}S / ${_.essence}E / ${_.gold}g)`:_?`Salvage (+${_.stones} Stone, +${_.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${j}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${M?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${o(P)}. Rune Imbues cost ${Rt}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const n=($,M)=>{const d=se[$],_=d?.scrollSpec;if(!d||!_)return;const l=t.inventory.find(G=>G.templateId===$)?.quantity??0,p=!_.targetSlots||(b.slot?_.targetSlots.includes(b.slot):!1),L=p&&y>0&&l>0,j=re[d.defaultRarity??"common"];c.inspectedForgeScrollId=$;const P=`
        <div class="equip-tooltip-head">
          ${Le(d.id,d.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${j.color}">${o(d.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(_.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${l}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${Ce(_.stats)}${_.destroyOnFailChance?` • ${R("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${p?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${_.targetSlots?.join("/")}</div>`}
        ${y<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${d.id}" ${L?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Re({owner:"forge",key:`forge-scroll:${$}`,anchorEl:M,html:P,borderColor:j.color,preferredSide:"right",ariaLabel:d.name,bindEvents:G=>{G.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("forge")}),G.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const N=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:b.id,scrollTemplateId:$,useSafeCharm:!!(N?.checked??s.useSafeCharm)})})}})};if(a){const $=ns.map(M=>{const d=se[M],_=d?.scrollSpec;if(!d||!_)return"";const l=t.inventory.find(P=>P.templateId===M)?.quantity??0,p=!_.targetSlots||(b.slot?_.targetSlots.includes(b.slot):!1),L=re[d.defaultRarity??"common"],j=c.activeEquipTooltipOwner==="forge"&&c.inspectedForgeScrollId===M;return`
          <button
            type="button"
            class="compact-icon-tile${j?" is-selected":""}${!p||l===0?" is-dimmed":""}"
            data-inspect-scroll="${M}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${L.color}"
            style="border-color:${j?"#ffe07d":L.color};"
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
        </div>`}else{const $=ns.map(M=>{const d=se[M],_=d?.scrollSpec;if(!d||!_)return"";const l=t.inventory.find(P=>P.templateId===M)?.quantity??0,p=!_.targetSlots||(b.slot?_.targetSlots.includes(b.slot):!1),L=p&&y>0&&l>0,j=re[d.defaultRarity??"common"];return`
          <div class="scroll-apply-card${p?"":" scroll-incompatible"}" style="border-color:${j.color}44;">
            ${Le(d.id,d.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${j.color}; font-size:0.77rem;">${o(d.name)}</strong>
                <span class="item-rarity-pill">${Math.round(_.successRate*100)}% • ×${l}</span>
              </div>
              <div class="item-stats-line">${Ce(_.stats)}${_.destroyOnFailChance?` • ${R("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${p?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${_.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${M}" ${L?"":"disabled"}>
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
        </div>`}e.__openForgeScrollTooltip=n}const J=`
    <div>
      <h3 class="section-heading">${a?`Pick Gear (${r.length})`:`Select Equipment (${r.length})`}</h3>
      <div class="compact-icon-grid">
        ${r.map(({item:u,equipped:h})=>{const B=re[u.rarity],H=b?.id===u.id;return`
              <button
                type="button"
                class="compact-icon-tile${H?" is-selected":""}"
                data-pick-forge="${u.id}"
                style="border-color:${H?"#ffe07d":B.color};"
                title="${o(u.name)}${u.upgradeLevel>0?` +${u.upgradeLevel}`:""}${h?" (Equipped)":" (Bag)"}"
              >
                <img src="${be(u.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${h?'<span class="compact-tile-key">EQ</span>':""}
                ${u.upgradeLevel>0?`<span class="compact-tile-upg">+${u.upgradeLevel}</span>`:""}
                ${Ke(u,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${g}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${m}</strong></span>
    </div>
    ${q}
    ${k}
    ${J}
    ${T}
    ${I}
  `,Ve(e,"forge");const V=e.querySelector("#forge-charm-toggle"),U=e.querySelector("#scroll-charm-toggle");V?.addEventListener("change",()=>s.onToggleSafeCharm(V.checked)),U?.addEventListener("change",()=>s.onToggleSafeCharm(U.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{b&&s.send({type:"upgrade_item",itemId:b.id,useSafeCharm:!!(V?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{b&&(et=null,s.send({type:"forge_reforge_item",itemId:b.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(b){if(et!==b.id){et=b.id,Ns(e,s);return}et=null,s.send({type:"forge_salvage_item",itemId:b.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(u=>{u.addEventListener("click",()=>{if(!b)return;et=null;const h=u.dataset.forgeImbue;h&&s.send({type:"forge_imbue_rune",itemId:b.id,runeTemplateId:h})})});const w=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.inspectScroll;c.activeEquipTooltipOwner==="forge"&&c.activeEquipTooltipKey===`forge-scroll:${h}`?x("forge"):w?.(h,u)})}),e.querySelectorAll("[data-apply-scroll]").forEach(u=>{u.addEventListener("click",()=>{if(!b)return;const h=u.dataset.applyScroll;h&&s.send({type:"apply_scroll",itemId:b.id,scrollTemplateId:h,useSafeCharm:!!(U?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(u=>{u.addEventListener("click",()=>{et=null,x("forge"),s.onSelectForgeItem(u.dataset.pickForge)})}),a&&c.activeEquipTooltipOwner==="forge"&&c.inspectedForgeScrollId&&w){const u=e.querySelector(`[data-inspect-scroll="${c.inspectedForgeScrollId}"]`);u?w(c.inspectedForgeScrollId,u):x("forge")}}const Et={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},ft='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Bt(e,s){const{player:t,compactPhone:a,abilitiesTab:r}=s,g=pt[t.classId],m=Et[t.classId],b=$t(t),S=t.subClass?Te[t.subClass]:null,q=Math.max(0,Math.floor(t.unspentSp??0)),k=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${r==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Action Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${r==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Skill Tree${q>0?` <span class="tab-badge">${q}</span>`:""}
      </button>
    </div>
  `;if(r==="tree"){no(e,s,k);return}c.activeEquipTooltipOwner==="spells"&&c.activeEquipTooltipKey?.startsWith("tree-node:")&&x("spells");const T=oa(),I=Ps(t.classId),J=la(t.classId,t.subClass),V=[...T,...I,...J],U=ia(t),w=na(t),u=ra(t),h=ca(t),B=w?w.id:U.id,H=h?Oe(h.id)??at(u.id):at(u.id),y=h?h.name:u.name,f=Xt(t.classId,t.subClass),i=Fa(t),n=Math.max(0,Math.min(i.length-1,t.activeActionBar??0)),$=Math.max(0,Math.min(i.length-1,s.selectedActionBarIdx)),M=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),d=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:da(t.classId,t.level,t.subClass,b),_=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,l=_!==null,p=!l&&!!c.selectingMainAttackSlot,L=l?d[_]:i[$]?.[M]??"",j=C=>{const W=C.jobTier??(C.classId==="beginner"?0:C.requiredSubClass?2:1);return W===1&&b<1?`1st Job (${g.name}) • Lv.${C.unlockLevel}`:W===2&&!t.subClass?`2nd Job • Lv.${me}`:C.requiredSubClass&&C.requiredSubClass!==t.subClass?`${Te[C.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${C.unlockLevel}`},P=C=>C.jobTier===1&&b<1?`1st Job (${g.name}) • Lv.${C.unlockLevel}`:C.jobTier===2&&!t.subClass?`2nd Job • Lv.${me}`:C.requiredSubClass&&C.requiredSubClass!==t.subClass?`${Te[C.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${C.unlockLevel}`,G=C=>C===0?"Starter":C===1?"1st Job":"2nd Job",N=C=>ut(C)?'<span class="spell-role-tag tag-move">Dodge / Move</span>':C.isSpammable?'<span class="spell-role-tag tag-spam">Main OK</span>':C.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':C.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':C.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",K=C=>C.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${Te[C.requiredSubClass].color}88; color:${Te[C.requiredSubClass].color}">${o(Te[C.requiredSubClass].name)}</span>`:"",D=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:f.filter(C=>C.jobTier===0),spells:T},{key:"job1",title:`1st Job — ${g.name}`,subtitle:`Lv.${$e}–29`,accent:g.accentColor,statusHtml:b>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=$e?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(m.name)} inside Valenhold's ${o(m.hall)} to advance!">Visit ${o(m.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${$e} Required</span>`,basicAttacks:f.filter(C=>C.jobTier===1),spells:I},{key:"job2",title:`2nd Job — ${S?S.name:"Specialization"}`,subtitle:`Lv.${me}+`,accent:S?S.color:"#facc15",statusHtml:S?'<span class="ab-job-pill is-unlocked">Mastered</span>':b>=1&&t.level>=me?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(m.name)} inside Valenhold's ${o(m.hall)} to choose your 2nd Job!">Visit ${o(m.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${me} Required</span>`,basicAttacks:f.filter(C=>C.jobTier===2),spells:J}],pe=i.map((C,W)=>{const z=!l&&W===$,F=W===n,oe=(s.actionBarNames?.[W]??"").trim(),O=oe?`${W+1}·${oe}`:`Bar ${W+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${z?" is-selected":""}"
          data-select-bar-tab="${W}"
          title="${F?"Currently active in combat":`Edit Bar ${W+1}`}"
        >
          ${F?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${o(O)}</span>
        </button>`}).join(""),Z=i[$]??["","",""],Q=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${p?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to change your main spammable attack"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${H.bg2}, ${H.bg} 82%); border-color:${H.rim}; color:${H.fg};">${H.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${o(H.short)}</strong>
      </span>
    </button>
  `,ae=["←","↖","↑"],le=[0,1,2].map(C=>{const W=Z[C]??"",z=Oe(W),F=!p&&!l&&C===M,oe=z?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${z.bg2}, ${z.bg} 82%); border-color:${z.rim}; color:${z.fg};">${z.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${v.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${F?" selected":""}"
          data-select-slot="${$}:${C}"
        >
          ${oe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Slot ${C+1} ${ae[C]}</span>
            <strong class="ab-dock-slot-name">${z?o(z.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),ce=["↓","↑"],Se=[0,1].map(C=>{const W=d[C]??"",z=Oe(W),F=_===C,oe=z?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${z.bg2}, ${z.bg} 82%); border-color:${z.rim}; color:${z.fg};">${z.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${v.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${F?" selected":""}"
          data-select-move-slot="${C}"
          title="Always ready next to Main Attack across all bars"
        >
          ${oe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Move ${C+1} ${ce[C]}</span>
            <strong class="ab-dock-slot-name">${z?o(z.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),de=(s.actionBarNames?.[$]??"").trim(),ve=c.confirmDeleteBarIdx===$,Ue=`
    <div class="ab-bars-dock">
      <div class="ab-dock-bar-tabs">
        ${pe}
        ${i.length<ls?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Create another action bar">+ Add Bar</button>':""}
        <span class="ab-dock-tab-actions">
          ${!l&&$!==n?`<button type="button" class="ab-dock-action-activate" data-activate-bar="${$}">Set Active</button>`:""}
          ${!l&&i.length>1?`<button type="button" class="ab-dock-action-del${ve?" is-confirm":""}" data-remove-bar="${$}" title="Delete Bar ${$+1}">${ve?"Confirm Del?":"Del Bar"}</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row" aria-label="Main Attack and Combat Bar Slots">
        ${Q}
        ${le}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Dodge and Movement Slots">
        <span class="ab-dock-move-label" title="Always stays active next to Main Attack when you switch bars">DODGE</span>
        ${Se}
      </div>
    </div>
  `,Ye=l?"is-move":p?"is-main":"is-slot",Qe=l?`Move ${_+1}`:p?"MAIN":`Bar ${$+1} · Slot ${M+1}`,ge=l?"Tap a Dodge skill":p?"Tap a Main Attack":"Tap ability below",Me=l&&L?`<button type="button" class="ab-sticky-clear-btn" data-clear-move-slot="${_}">Clear Move ${_+1}</button>`:!p&&!l&&L?`<button type="button" class="ab-sticky-clear-btn" data-bind-entry="">Clear Slot ${M+1}</button>`:"",He=`
    <div class="ab-target-sticky">
      <span class="ab-target-pill ${Ye}">${o(Qe)}</span>
      <span class="ab-target-text">${o(ge)}</span>
      <span class="ab-target-actions">
        ${Me}
        <button type="button" class="ab-sticky-top-btn" id="btn-scroll-bars-top" title="Scroll back up to Action Bars">↑ Bars</button>
      </span>
    </div>
  `,ke=Na();if(a){const C=(F,oe)=>{const O=F.startsWith("basic:")?Is[F.slice(6)]??null:null,A=O?null:V.find(te=>te.id===F)??null,Y=!O&&!A?ke.find(te=>te.id===F)??null:null;if(!O&&!A&&!Y)return;c.inspectedSpellEntryId=F;let ie="",ne="#e5b864",ue="Ability Details";if(O){const te=xt(t,O),ee=at(O.id),X=B===O.id,_e=O.range<=2.2?"Melee":`Ranged (${O.range})`;ne=X?"#4ade80":ee.rim,ue=O.name,ie=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?ee.rim:"var(--ink-muted)"}">${o(O.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">${_e} • ${Math.round(O.powerMultiplier*100)}% dmg</span>
                ${K(O)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(O.description)}</div>
          <div class="equip-tooltip-actions">
            ${X?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':te?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${O.id}">Set as Main Attack</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(P(O))}</span>`}
          </div>`}else if(A){const te=At(t,A),ee=Oe(A.id),X=Aa(t,A),_e=X.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${o(X.shortBadge)}</span>`:`<span class="spell-role-tag ${X.ok?"tag-weapon":"tag-weapon-missing"}">${X.ok?o(X.shortBadge):`Needs ${o(X.shortBadge)}`}</span>`,Ee=!p&&!l&&L===A.id,we=is(A),Tt=ut(A),kt=B===A.id,Xe=_!==null?_:d[0]&&!d[1]?1:0,St=d[Xe]===A.id;ne=kt?"#4ade80":St?"#5eead4":ee.rim,ue=A.name;const Vs=A.cooldownMs<1e3?`${(A.cooldownMs/1e3).toFixed(2)}s`:`${(A.cooldownMs/1e3).toFixed(1)}s`,Us=A.mpCost>0?`${A.mpCost} MP`:"No MP";ie=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?ee.rim:"var(--ink-muted)"}">${o(A.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${Us} • ${Vs} CD</span>
                ${_e}${K(A)}${N(A)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(A.description)}${!X.ok&&X.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${o(X.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${te?`${Tt?`<button type="button" class="${l?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${Xe}:${A.id}">
                           ${St?`In Move ${Xe+1} ✓`:`Put in Move ${Xe+1}`}
                         </button>`:l?'<span class="item-rarity-pill" style="color:#99f6e4;">Dodge / Move skills only for Move 1 &amp; 2</span>':""}${we?kt?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="${p?"btn-primary":"btn-secondary"} btn-xs" data-tt-set-basic="${A.id}">${p?"Set as Main Attack":"Set as Main"}</button>`:""}${l?"":`<button type="button" class="${we&&p?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${A.id}">
                           ${Ee?`In Slot ${M+1} ✓`:`Put in Slot ${M+1}`}
                         </button>`}`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(j(A))}</span>`}
          </div>`}else if(Y){const te=Y.itemId?Ut(t,Y.itemId):0,ee=Y.itemId?se[Y.itemId]:void 0,X=!l&&L===Y.id;ne=Y.rim,ue=Y.name,ie=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Y.bg2}, ${Y.bg} 82%); border-color:${Y.rim}; color:${Y.fg};">${Y.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${Y.rim}">${o(Y.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${te}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(ee?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${Y.id}">
              ${X?`In Slot ${M+1} ✓`:`Put in Slot ${M+1}`}
            </button>
          </div>`}Re({owner:"spells",key:`spell:${F}`,anchorEl:oe,html:ie,borderColor:ne,preferredSide:"right",ariaLabel:ue,bindEvents:te=>{te.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),te.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const ee=te.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;ee&&(c.confirmDeleteBarIdx=null,s.send({type:"set_basic_attack",attackId:ee}),x("spells"))}),te.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const ee=te.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[X,_e]=ee.split(":"),Ee=Number(X)===1?1:0;if(_e){c.confirmDeleteBarIdx=null;const we=[d[0],d[1]];we[Ee]=_e,s.send({type:"set_movement_slots",movementSlots:we}),x("spells")}}),te.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const ee=i.map(X=>[...X]);if(ee[$][M]=F,s.send({type:"set_action_bars",actionBars:ee,activeActionBar:n}),x("spells"),F){const X=ee[$].findIndex((_e,Ee)=>!_e&&Ee!==M);X!==-1&&s.onSelectActionSlot($,X)}})}})},W=D.map(F=>{const oe=F.basicAttacks.map(A=>{const Y=xt(t,A),ie=at(A.id),ne=B===A.id,ue=`basic:${A.id}`,te=c.activeEquipTooltipOwner==="spells"&&c.inspectedSpellEntryId===ue,ee=A.range<=2.2?"Melee":"Ranged";return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${te?" is-selected":""}${ne?" is-bound":""}${!Y||l?" is-dimmed":""}"
                data-inspect-spell="${ue}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${o(A.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">${ne?"MAIN ✓":"MAIN"}</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${ie.bg2}, ${ie.bg} 82%); border-color:${ie.rim}; color:${ie.fg};">${ie.iconSvg}</span>
                <span class="compact-orb-label">${o(ie.short)}</span>
                <span class="compact-orb-sub">${ne?"Active":Y?ee:`Lv.${A.unlockLevel}`}</span>
              </button>`}).join(""),O=F.spells.map(A=>{const Y=At(t,A),ie=Oe(A.id),ne=B===A.id,ue=d.indexOf(A.id),te=Z.indexOf(A.id),ee=ne||ue!==-1||te!==-1,X=c.activeEquipTooltipOwner==="spells"&&c.inspectedSpellEntryId===A.id,_e=!Y||l&&!ut(A),Ee=ne?'<span class="compact-orb-main-tag">MAIN</span>':ue!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">MOVE ${ue+1}</span>`:te!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${te+1}</span>`:ut(A)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">DODGE</span>':A.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">MAIN OK</span>':"",we=Y?ne?"Main":ue!==-1?`Move ${ue+1}`:A.mpCost>0?`${A.mpCost} MP`:"Free":`Lv.${A.unlockLevel}`;return`
              <button
                type="button"
                class="compact-orb-tile${X?" is-selected":""}${ee?" is-bound":""}${_e?" is-dimmed":""}"
                data-inspect-spell="${A.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${o(A.name)}"
              >
                ${Ee}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${ie.bg2}, ${ie.bg} 82%); border-color:${ie.rim}; color:${ie.fg};">${ie.iconSvg}</span>
                <span class="compact-orb-label">${o(ie.short)}</span>
                <span class="compact-orb-sub">${we}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${F.key}">
            <div class="ab-job-section-head" style="border-left-color:${F.accent};">
              <div>
                <strong style="color:${F.accent}">${o(F.title)}</strong>
                <span class="ab-job-section-sub">${o(F.subtitle)}</span>
              </div>
              ${F.statusHtml}
            </div>
            <div class="compact-orb-grid">${oe}${O}</div>
          </div>`}).join(""),z=ke.map(F=>{const oe=F.itemId?Ut(t,F.itemId):0,O=Z.indexOf(F.id);return`
          <button
            type="button"
            class="compact-orb-tile${c.activeEquipTooltipOwner==="spells"&&c.inspectedSpellEntryId===F.id?" is-selected":""}${O!==-1?" is-bound":""}${oe===0||l?" is-dimmed":""}"
            data-inspect-spell="${F.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${o(F.name)}"
          >
            ${O!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${O+1}</span>`:""}
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${F.bg2}, ${F.bg} 82%); border-color:${F.rim}; color:${F.fg};">${F.iconSvg}</span>
            <span class="compact-orb-label">${o(F.short)}</span>
            <span class="compact-orb-sub">×${oe}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${k}
      ${Ue}
      ${He}
      ${W}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${z}</div>
      </div>
    `,Ve(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(F=>{F.addEventListener("click",()=>{const oe=F.dataset.inspectSpell;c.activeEquipTooltipOwner==="spells"&&c.activeEquipTooltipKey===`spell:${oe}`?x("spells"):C(oe,F)})}),c.activeEquipTooltipOwner==="spells"&&c.inspectedSpellEntryId){const F=e.querySelector(`[data-inspect-spell="${c.inspectedSpellEntryId}"]`);F?C(c.inspectedSpellEntryId,F):x("spells")}}else{const C=D.map(z=>{const F=z.basicAttacks.map(O=>{const A=xt(t,O),Y=at(O.id),ie=B===O.id,ne=A?ie?"Active Main Button ✓":`Set Main • Range ${O.range}t`:P(O);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${ie?" bound-here":""}${!A||l?" locked":""}"
                data-set-basic-attack="${O.id}"
                ${A&&!ie&&!l?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Y.bg2}, ${Y.bg} 82%); border-color:${Y.rim}; color:${Y.fg};">${Y.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${A?Y.rim:"var(--ink-muted)"}">${o(O.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${K(O)}</strong>
                    <span class="item-rarity-pill">${o(ne)}</span>
                  </span>
                  <span class="ab-palette-desc">${o(O.description)}</span>
                </span>
              </button>
            `}).join(""),oe=z.spells.map(O=>{const A=At(t,O),Y=Oe(O.id),ie=!p&&!l&&L===O.id,ne=B===O.id,ue=is(O),te=ut(O),ee=d.indexOf(O.id),X=_??0,_e=l&&d[_]===O.id,Ee=!ie&&i.some(St=>St.includes(O.id)),we=O.cooldownMs<1e3?`${(O.cooldownMs/1e3).toFixed(2)}s`:`${(O.cooldownMs/1e3).toFixed(1)}s`,Tt=A?ne?"On Main Button ✓":ee!==-1?`On Move ${ee+1} ✓`:ie?"Bound Here":Ee?"Bound":`${O.mpCost} MP • ${we}`:j(O),kt=l&&te?`data-bind-move-entry="${_}:${O.id}"`:p&&ue?`data-set-basic-attack="${O.id}"`:`data-bind-entry="${O.id}"`,Xe=!A||l&&!te;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${ie||_e||p&&ne?" bound-here":""}${Xe?" locked":""}"
                  ${kt}
                  ${Xe?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Y.bg2}, ${Y.bg} 82%); border-color:${Y.rim}; color:${Y.fg};">${Y.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${A?Y.rim:"var(--ink-muted)"}">${o(O.name)} ${K(O)}${N(O)}</strong>
                      <span class="item-rarity-pill">${o(Tt)}</span>
                    </span>
                    <span class="ab-palette-desc">${o(O.description)}</span>
                  </span>
                </button>
                ${A&&te?`<button type="button" class="ab-set-main-mini${d[X]===O.id?" is-active":""}" data-bind-move-entry="${X}:${O.id}" ${d[X]===O.id?"disabled":""}>${d[X]===O.id?`M${X+1} ✓`:`Set M${X+1}`}</button>`:A&&ue?`<button type="button" class="ab-set-main-mini${ne?" is-active":""}" data-set-basic-attack="${O.id}" ${ne?"disabled":""}>${ne?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${z.key}">
            <div class="ab-job-section-head" style="border-left-color:${z.accent};">
              <div>
                <strong style="color:${z.accent}">${o(z.title)}</strong>
                <span class="ab-job-section-sub">${o(z.subtitle)}</span>
              </div>
              ${z.statusHtml}
            </div>
            <div class="ab-palette-list">${F}${oe}</div>
          </div>`}).join(""),W=ke.map(z=>{const F=z.itemId?Ut(t,z.itemId):0,oe=z.itemId?se[z.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!p&&!l&&L===z.id?" bound-here":""}${l?" locked":""}"
            data-bind-entry="${z.id}"
            ${l?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${z.bg2}, ${z.bg} 82%); border-color:${z.rim}; color:${z.fg};">${z.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${z.rim}">${o(z.name)}</strong>
                <span class="item-rarity-pill">×${F}</span>
              </span>
              <span class="ab-palette-desc">${o(oe?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${k}
      ${Ue}
      ${He}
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
              value="${o(de)}"
              aria-label="Label for Action Bar ${$+1}"
            />
          </div>
        </div>
        ${C}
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
    `}e.querySelectorAll("[data-abilities-tab]").forEach(C=>{C.addEventListener("click",()=>{c.confirmDeleteBarIdx=null,x("spells");const W=C.dataset.abilitiesTab;W&&s.onSetAbilitiesTab(W)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(C=>{C.addEventListener("click",()=>{const W=Number(C.dataset.selectBarTab);c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,s.onSelectActionSlot(W,M)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{c.selectingMainAttackSlot=!0,c.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null),x("spells"),Bt(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(C=>{C.addEventListener("click",()=>{c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null;const[W,z]=C.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(W,z)})}),e.querySelectorAll("[data-select-move-slot]").forEach(C=>{C.addEventListener("click",()=>{c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,x("spells");const W=Number(C.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(W)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(C=>{C.addEventListener("click",()=>{c.confirmDeleteBarIdx=null;const W=Number(C.dataset.clearMoveSlot)===1?1:0,z=[d[0],d[1]];z[W]="",s.send({type:"set_movement_slots",movementSlots:z})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(C=>{C.addEventListener("click",()=>{c.confirmDeleteBarIdx=null;const W=C.dataset.bindMoveEntry??"",[z,F]=W.split(":"),oe=Number(z)===1?1:0;if(F){const O=[d[0],d[1]];O[oe]=F,s.send({type:"set_movement_slots",movementSlots:O})}})}),e.querySelectorAll("[data-activate-bar]").forEach(C=>{C.addEventListener("click",()=>{const W=Number(C.dataset.activateBar);c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,s.onSelectActionSlot(W,0),s.send({type:"set_active_action_bar",index:W})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(i.length>=ls)return;c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null;const C=[...i.map(z=>[...z]),["","",""]],W=C.length-1;s.onSelectActionSlot(W,0),s.send({type:"set_action_bars",actionBars:C,activeActionBar:n})}),e.querySelector("#btn-scroll-bars-top")?.addEventListener("click",()=>{(e.closest(".rpg-window-scroll")??e).scrollTo({top:0,behavior:"smooth"})}),e.querySelectorAll("[data-remove-bar]").forEach(C=>{C.addEventListener("click",()=>{if(i.length<=1)return;const W=Number(C.dataset.removeBar);if(c.confirmDeleteBarIdx!==W){c.confirmDeleteBarIdx=W,Bt(e,s);return}c.confirmDeleteBarIdx=null;const z=i.map(oe=>[...oe]).filter((oe,O)=>O!==W),F=Math.min(n,z.length-1);s.onSelectActionSlot(Math.min($,z.length-1),M),s.send({type:"set_action_bars",actionBars:z,activeActionBar:F})})}),e.querySelectorAll("[data-bind-entry]").forEach(C=>{C.addEventListener("click",()=>{c.selectingMainAttackSlot=!1,c.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const W=C.dataset.bindEntry??"",z=i.map(F=>[...F]);if(z[$][M]=W,s.send({type:"set_action_bars",actionBars:z,activeActionBar:n}),W){const F=z[$].findIndex((oe,O)=>!oe&&O!==M);F!==-1&&s.onSelectActionSlot($,F)}})});const ze=new Map;e.querySelectorAll("[data-bar-name]").forEach(C=>{const W=()=>{const z=Number(C.dataset.barName);Number.isFinite(z)&&s.onRenameActionBar(z,C.value.trim().slice(0,12))};C.addEventListener("input",()=>{const z=Number(C.dataset.barName);if(!Number.isFinite(z))return;const F=ze.get(z);F&&window.clearTimeout(F),ze.set(z,window.setTimeout(()=>{ze.delete(z),W()},350))}),C.addEventListener("change",()=>{const z=Number(C.dataset.barName),F=ze.get(z);F&&(window.clearTimeout(F),ze.delete(z)),W()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(C=>{C.addEventListener("click",()=>{const W=C.dataset.setBasicAttack;W&&s.send({type:"set_basic_attack",attackId:W})})})}function no(e,s,t){const{player:a}=s,r=pt[a.classId],g=Et[a.classId],m=Math.max(0,Math.floor(a.unspentSp??0)),b=$t(a),S=a.subClass?Te[a.subClass]:null,q=a.inventory.find(N=>N.templateId==="sp_reset_scroll");Es!==a.id&&(Es=a.id,nt=null);const k=b<1,T=b<2||!S,I=T?k?0:1:2,J=nt??I,V=J>I?I:J;nt!==null&&nt>I&&(nt=I),c.activeEquipTooltipOwner==="spells"&&c.activeEquipTooltipKey&&!c.activeEquipTooltipKey.startsWith("tree-node:")&&x("spells");const U=Dt(a.classId,0),w=Dt(a.classId,1),u=Dt(a.classId,2,a.subClass),h=[...U,...w,...u],B=V===0?U:V===1?w:u,H=Ia(a.classId,a.subClass),y=Nt(a,0),f=Ft(a.classId,0),i=Nt(a,1),n=Ft(a.classId,1),$=Nt(a,2),M=S?Ft(a.classId,2,S.id):14,d=k?{blocked:!1}:Vt(a,1),_=T?{blocked:!1}:Vt(a,2),l=Vt(a,V),p=(N,K)=>{const D=H.find(ke=>ke.id===N);if(!D)return;const pe=h.find(ke=>ke.id===D.branchId),Z=pe?.accent??"#f2c15a",Q=Ss(D.id,Z),ae=Ge(a,D.id),le=ys(a,D.id),ce=ae>=D.maxRank,Se=D.exclusiveGroup?H.find(ke=>ke.id!==D.id&&ke.exclusiveGroup===D.exclusiveGroup):void 0,de=!!(Se&&ae===0&&Ge(a,Se.id)>0),ve=ms(a,D.branchId),Ue=D.kind==="mutator"?"MUTATOR RUNE":D.kind==="passive"?"PASSIVE":"MASTERY",Ye=Array.from({length:D.maxRank},(ke,ze)=>`<span class="rank-pip${ze<ae?" filled":""}"></span>`).join(""),ge=D.kind==="mastery"||D.reqBranchPoints===0?Ts[D.spellId??pe?.spellId??""]??null:null,Me=ge?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${ge.mpCost>0?`${ge.mpCost} MP`:"0 MP"} • ${(ge.cooldownMs/1e3).toFixed(1)}s CD${ge.range>0?` • ${ge.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${o(ge.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";c.inspectedTreeNodeId=N;const He=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${D.kind}" style="--node-bg:${Q.bg}; --node-bg2:${Q.bg2}; --node-rim:${Q.rim}; --node-fg:${Q.fg};">
          ${Q.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${Z}">${o(D.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${D.kind==="mutator"?"#f4b860":D.kind==="passive"?"#7dd3fc":"#fde68a"};">${Ue}</span>
            <span class="item-rarity-pill">Rank ${ae}/${D.maxRank}</span>
            ${pe?`<span class="item-rarity-pill">${o(pe.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${Ye}</div>
        <span class="tree-tt-req${ve>=D.reqBranchPoints?" is-met":""}">${D.reqBranchPoints>0?`1 pt/rank • Req ${D.reqBranchPoints} pt${D.reqBranchPoints===1?"":"s"} (${ve}/${D.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${Me}
      <div class="equip-tooltip-stats">${o(D.description)}</div>
      ${Se?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${o(Se.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${ce?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':de?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':le.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${D.id}">${D.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${m} left)`}</button>`:`<span class="tree-tt-lock-reason">${o(le.reason??"Requirements not met")}</span>`}
      </div>`;Re({owner:"spells",key:`tree-node:${N}`,anchorEl:K,html:He,borderColor:ce?"#4ade80":Z,preferredSide:"right",ariaLabel:D.name,bindEvents:ke=>{ke.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),ke.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:D.id})})}})},L=B.map(N=>{const K=ms(a,N.id),D=xa(N.id),pe=H.filter(A=>A.branchId===N.id),Z=pe.find(A=>A.kind==="mastery"),Q=pe.filter(A=>A.kind==="mutator"),ae=Q[0],le=Q[1],ce=pe.find(A=>A.kind==="passive"),Se=N.jobTier>b,de=!!(N.requiredSubClass&&N.requiredSubClass!==a.subClass),ve=(N.unlockLevel??1)>a.level,Ue=Se||de||ve||l.blocked,Ye=Se?`<span class="branch-pts-pill is-locked">${N.jobTier===1?"1st Job":"2nd Job"}</span>`:de&&N.requiredSubClass?`<span class="branch-pts-pill is-locked">${o(Te[N.requiredSubClass].badge)}</span>`:ve?`<span class="branch-pts-pill is-locked">Lv.${N.unlockLevel}</span>`:`<span class="branch-pts-pill${K>=D?" is-maxed":""}">${K}/${D}</span>`,Qe=Z?Ge(a,Z.id):0,ge=ae?Ge(a,ae.id):0,Me=le?Ge(a,le.id):0,He=ce?Ge(a,ce.id):0,ke=Qe>0?"is-active":"is-locked",ze=ge>0?"is-active":Me>0?"is-rival":K>=1?"is-ready":"is-locked",C=Me>0?"is-active":ge>0?"is-rival":K>=1?"is-ready":"is-locked",W=ge>0&&He>0?"is-active":ge>0&&K>=2?"is-ready":Me>0?"is-rival":"is-locked",z=Me>0&&He>0?"is-active":Me>0&&K>=2?"is-ready":ge>0?"is-rival":"is-locked",F=K>=2&&ge===0&&Me===0?He>0?"is-active":"is-ready":"is-hidden",oe=He>0?"is-active":K>=2?"is-ready":"is-locked",O=(A,Y,ie)=>{const ne=Ge(a,A.id),ue=ys(a,A.id),te=ne>=A.maxRank,ee=!!A.exclusiveGroup&&ne===0&&H.some(we=>we.id!==A.id&&we.exclusiveGroup===A.exclusiveGroup&&Ge(a,we.id)>0),X=Ss(A.id,N.accent),_e=c.activeEquipTooltipOwner==="spells"&&c.inspectedTreeNodeId===A.id;return`
          <button
            type="button"
            class="tree-node-btn ${te?"is-maxed":ee?"is-rival-locked":ne>0?ue.ok?"is-invested is-available":"is-invested":ue.ok?"is-available":"is-locked"}${_e?" is-selected":""}"
            data-tree-node="${A.id}"
            data-node-kind="${A.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${Y}%; top:${ie}%; --node-bg:${X.bg}; --node-bg2:${X.bg2}; --node-rim:${X.rim}; --node-fg:${X.fg}; --branch-accent:${N.accent};"
            title="${o(A.name)} (${ne}/${A.maxRank})"
            aria-label="${o(A.name)} (${ne}/${A.maxRank})"
            ${l.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${A.kind}">
              ${X.iconSvg}
              ${ue.ok&&!te?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${ee?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${ne}/${A.maxRank}</span>
            </span>
            <span class="tree-node-label">${o(X.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${Ue?" is-branch-locked":""}" style="--branch-accent:${N.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${N.accent}">${o(N.name)}</strong>
            ${Ye}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${ke}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${ze}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${C}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${F}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${W}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${z}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${oe}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${Z?O(Z,50,16.5):""}
            ${ae?O(ae,25,49):""}
            ${le?O(le,75,49):""}
            ${ce?O(ce,50,81):""}
          </div>
        </div>`}).join(""),j=B.length<=2||B.length===4?" is-cols-2":"",P=V===0?"Starter Trees (Lv.1–9) • 20 pts max":V===1?`${r.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${S?S.name:"2nd Job"} Trees (Lv.30+) • ${M} pts max`,G=l.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${ft}</div>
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
          <div class="talents-banner-sub">${o(P)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${q?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${q.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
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
          <span class="ability-tree-tier-count">${k?`${ft}Lv.${$e}`:d.blocked?`${ft}${i}/${n}`:`${i}/${n}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${V===2?" active":""}${T?" is-tier-locked":_.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${T?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${me} via ${o(g.shortName)} in ${o(g.hall)}"`:_.blocked?`title="${o(_.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${T?`${ft}Lv.${me}`:_.blocked?`${ft}${$}/${M}`:`${$}/${M}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${l.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${j}"${l.blocked?' aria-hidden="true"':""}>${L}</div>
        ${G}
      </div>
    </div>
  `,Ve(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(N=>{N.addEventListener("click",()=>{x("spells");const K=N.dataset.abilitiesTab;K&&s.onSetAbilitiesTab(K)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(N=>{N.addEventListener("click",()=>{if(N.disabled)return;const K=N.dataset.treeTier??N.dataset.gotoTreeTier,D=Number(K);D>I||(x("spells"),(D===0||D===1||D===2)&&(nt=D,Bt(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{q&&(x("spells"),s.send({type:"use_item",itemId:q.id}))}),l.blocked){x("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(N=>{N.addEventListener("click",()=>{const K=N.dataset.treeNode;K&&(c.activeEquipTooltipOwner==="spells"&&c.activeEquipTooltipKey===`tree-node:${K}`?x("spells"):p(K,N))})}),c.activeEquipTooltipOwner==="spells"&&c.inspectedTreeNodeId){const N=e.querySelector(`[data-tree-node="${c.inspectedTreeNodeId}"]`);N?p(c.inspectedTreeNodeId,N):x("spells")}}function vt(e,s){const{player:t,compactPhone:a}=s,r=t.buybackItems??[],g=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${gt==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${gt==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${r.length})</button>
    </div>`,m=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(S=>{S.addEventListener("click",()=>{const q=S.dataset.merchantTab==="buyback"?"buyback":"stock";q!==gt&&(gt=q,x("merchant"),vt(e,s))})})};if(gt==="buyback"){const S=r.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:r.map(q=>{const k=q.item,T=re[k.rarity],I=t.gold>=q.soldPrice,J=k.kind==="equipment"?Fe(k):{},V=k.kind==="equipment"?Ce(J):o(k.description),U=k.upgradeLevel>0?` +${k.upgradeLevel}`:"",w=k.quantity>1?` ×${k.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${T.color}66;">
                  ${Le(k.templateId,k.rarity,{upgradeLevel:k.upgradeLevel,quantity:k.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${T.color};">${o(k.name)}${U}${w}</span>
                      <span class="item-card-pills">
                        ${Pe(k,t)}
                        <span class="gold-pill">${q.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${V}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${k.id}" ${I?"":"disabled"}>
                        Buy Back (${q.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${g}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${ht(t,a)}
      </div>
      ${yt(t)}
      <div class="shop-grid">${S}</div>
    `,m(),Ct(e,s,()=>vt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(q=>{q.addEventListener("click",()=>{const k=q.dataset.buybackId;k&&s.send({type:"buyback_item",itemId:k})})});return}if(a){to(e,s,"merchant",os,`${g}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${ht(t,!0)}
      </div>${yt(t)}`,()=>vt(e,s),!1),m();return}const b=os.map(S=>{const q=se[S.templateId],k=S.templateId==="safe_charm"?"rare":S.templateId==="starlight_stone"?"uncommon":"common",T=Kt(S.templateId),I=!!(T&&!Yt(t,T)),J=T?As[T]:null,V=q.kind==="equipment"&&q.slot&&q.baseStats?ot(t,q.baseStats,q.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${I?" shop-item-locked":""}">
        ${Le(S.templateId,k,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${o(q.name)}</span>
            <span class="item-card-pills">
              ${Pe(q,t)}
              <span class="gold-pill">${S.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${o(q.description)}</div>
          ${V}
          ${I&&J?`<div class="quest-lock-note">${R("lock","px-icon-xs")} Quest Required: <strong>${o(J.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${S.templateId}" ${I||t.gold<S.price?"disabled":""}>
              ${I?`${R("lock","px-icon-xs")} Quest Locked`:`Buy (${S.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${g}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${ht(t,!1)}
    </div>
    ${yt(t)}
    <div class="shop-grid">${b}</div>
  `,m(),Ct(e,s,()=>vt(e,s)),e.querySelectorAll("[data-buy]").forEach(S=>{S.addEventListener("click",()=>s.send({type:"buy_item",templateId:S.dataset.buy}))})}function Fs(e,s){const t=Math.round(s.minimapScale*100),a=Math.round(s.musicVolume*100),r=Math.round(s.sfxVolume*100),m=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-l.scale)<.03?" active":""}" data-minimap-preset="${l.scale}" ${s.showMinimap?"":"disabled"}>${l.label}</button>`).join(""),S=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-l.vol)<.04?" active":""}" data-music-preset="${l.vol}" ${s.musicEnabled?"":"disabled"}>${l.label}</button>`).join(""),k=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-l.vol)<.04?" active":""}" data-sfx-preset="${l.vol}" ${s.soundEnabled?"":"disabled"}>${l.label}</button>`).join("");e.innerHTML=`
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
          ${["common","uncommon","rare","epic"].map(l=>{const p=s.player.lootSettings?.minLootRarity??"common",L=l==="common"?"All":`${re[l].label}+`;return`<button type="button" class="settings-preset-btn${p===l?" active":""}" data-loot-filter="${l}">${L}</button>`}).join("")}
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
          ${It.filter(l=>as(s.player,l.id)).length} / ${It.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${It.map(l=>{const p=as(s.player,l.id),L=(s.player.damageSkin??"classic")===l.id;return`
            <button
              type="button"
              class="damage-skin-tile${L?" is-active":""}${p?"":" is-locked"}"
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
                <span>${p?L?"Equipped ✓":"Tap to Equip":`${R("lock","px-icon-xs")} ${o(l.unlockLabel)}`}</span>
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
        ${Wa.map(l=>{const p=c.capturingKeybindAction===l.id,L=s.keybinds[l.id]??Ja[l.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${o(l.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${p?" is-capturing":""}"
                data-rebind-action="${l.id}"
                aria-label="Rebind ${o(l.label)}"
              >${p?"Press key...":o(ao(L))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const T=e.querySelector("#modal-minimap-size-row"),I=e.querySelector("#modal-minimap-size-value"),J=e.querySelector("#modal-minimap-size-slider"),V=Array.from(e.querySelectorAll("[data-minimap-preset]")),U=(l,p)=>{const L=Math.round(l*100);I&&(I.textContent=`${L}%`),J&&(J.value=String(L),J.disabled=!p),T&&T.classList.toggle("settings-row-disabled",!p),V.forEach(j=>{const P=Number(j.dataset.minimapPreset);j.classList.toggle("active",Math.abs(l-P)<.03),j.disabled=!p})},w=e.querySelector("#modal-music-vol-row"),u=e.querySelector("#modal-music-vol-value"),h=e.querySelector("#modal-music-vol-slider"),B=Array.from(e.querySelectorAll("[data-music-preset]")),H=(l,p)=>{const L=Math.round(l*100);u&&(u.textContent=`${L}%`),h&&(h.value=String(L),h.disabled=!p),w&&w.classList.toggle("settings-row-disabled",!p),B.forEach(j=>{const P=Number(j.dataset.musicPreset);j.classList.toggle("active",Math.abs(l-P)<.04),j.disabled=!p})},y=e.querySelector("#modal-sfx-vol-row"),f=e.querySelector("#modal-sfx-vol-value"),i=e.querySelector("#modal-sfx-vol-slider"),n=Array.from(e.querySelectorAll("[data-sfx-preset]")),$=(l,p)=>{const L=Math.round(l*100);f&&(f.textContent=`${L}%`),i&&(i.value=String(L),i.disabled=!p),y&&y.classList.toggle("settings-row-disabled",!p),n.forEach(j=>{const P=Number(j.dataset.sfxPreset);j.classList.toggle("active",Math.abs(l-P)<.04),j.disabled=!p})};e.querySelector("#modal-toggle-music")?.addEventListener("change",l=>{const p=l.currentTarget.checked;s.onToggleMusic(p);const L=h?Number(h.value)/100:s.musicVolume;H(L,p)}),h?.addEventListener("input",()=>{const l=Number(h.value)/100;s.onChangeMusicVolume(l),H(l,!0)}),B.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.musicPreset);s.onChangeMusicVolume(p),H(p,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",l=>{const p=l.currentTarget.checked;s.onToggleMinimap(p);const L=J?Number(J.value)/100:s.minimapScale;U(L,p)}),J?.addEventListener("input",()=>{const l=Number(J.value)/100;s.onChangeMinimapScale(l),U(l,!0)}),V.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.minimapPreset);s.onChangeMinimapScale(p),U(p,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",l=>{const p=l.currentTarget.checked;s.onToggleSound(p);const L=i?Number(i.value)/100:s.sfxVolume;$(L,p)}),i?.addEventListener("input",()=>{const l=Number(i.value)/100;s.onChangeSfxVolume(l),$(l,!0)}),n.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.sfxPreset);s.onChangeSfxVolume(p),$(p,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",l=>{s.onToggleWeather(l.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",l=>{s.onToggleDayNightCycle(l.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",l=>{s.send({type:"set_loot_settings",autoGoldPickup:l.currentTarget.checked})});const M=Array.from(e.querySelectorAll("[data-loot-filter]"));M.forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.lootFilter;p&&(M.forEach(L=>L.classList.toggle("active",L===l)),s.send({type:"set_loot_settings",minLootRarity:p}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.hudLayout;p&&s.onChangeHudLayout(p)})});const d=Array.from(e.querySelectorAll("[data-ui-font-scale]"));d.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.uiFontScale),L=p===1.3?1.3:p===1.15?1.15:1;d.forEach(j=>j.classList.toggle("active",j===l)),s.onChangeUiFontScale(L)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",l=>{s.onToggleReducedShake(l.currentTarget.checked)});const _=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));_.forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.dmgTextScale;p&&(_.forEach(L=>L.classList.toggle("active",L===l)),s.onChangeDamageTextScale(p))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",l=>{s.onToggleColorblindMode(l.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",l=>{s.onToggleLeftHandedHud(l.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",l=>{s.onToggleCombatMeter(l.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",l=>{s.onToggleTapGroundToWalk(l.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.damageSkin;p&&s.send({type:"set_damage_skin",skinId:p})})}),e.querySelectorAll("[data-rebind-action]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.rebindAction;p&&(c.capturingKeybindAction=c.capturingKeybindAction===p?null:p,Fs(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{c.capturingKeybindAction=null,s.onResetKeybinds()})}function ro(e,s){const{player:t,questsTab:a,miniEvent:r,serverNow:g}=s,m=fa(t),b=m.totalCount>0?Math.round(m.completedCount/m.totalCount*100):0,S=va(t.dailyBounties,g),q=ma(S),k=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${a==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${m.completedCount}/${m.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${a==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${q>0?` <span class="tab-badge tab-badge-gold">${q}</span>`:""}
      </button>
    </div>`;if(a==="bounties"){const u=S.tasks.every(f=>f.progress>=f.target),h=S.tasks.filter(f=>f.progress>=f.target).length,B={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let H="";if(r){const f=r.state==="active"?Math.max(0,Math.ceil((r.endsAt-g)/1e3)):Math.max(0,Math.ceil((r.nextStartsAt-g)/1e3)),i=Math.floor(f/60),n=String(f%60).padStart(2,"0");H=`
        <div class="mini-event-card${r.state==="active"?" is-live":""}" style="--event-accent:${r.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${r.accentColor};">
              ${R(Ua(r.skill),"px-icon-sm")} ${o(r.name)}
            </strong>
            <span class="mini-event-timer">${r.state==="active"?`LIVE • ${i}:${n}`:`Next in ${i}:${n}`}</span>
          </div>
          <div class="mini-event-desc">${o(r.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${R("pin","px-icon-xs")} ${o(r.zoneName)} • +${r.bonusXpPct}% ${o(r.skill.toUpperCase())} XP</span>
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
      ${H}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${h}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${o(S.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${R("node_fire","px-icon-xs")} Streak: ${S.streak}d</span>
      </div>
      <div class="bounty-list">${y}</div>
      <div class="bounty-bonus-chest${u&&!S.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${R("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${_t.gold}g • +${_t.xp} XP • ${_t.starlightStones}× Starlight Stone • ${_t.wardingCharms}× Warding Charm</span>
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
    `,e.querySelectorAll("[data-quests-tab]").forEach(f=>{f.addEventListener("click",()=>s.onSetQuestsTab(f.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{r&&(c.selectedWorldMapZoneId=r.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(f=>{f.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:f.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&rs[s.selectedQuestId]){const u=rs[s.selectedQuestId],h=cs(t,u.id),B=h.status,H=ds(t,u),y=B==="completed"?"Completed":B==="in_progress"?"In Progress":"Not Started";let f="";if(B==="not_started")f=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${o(u.startHint)}</p>
          <p class="quest-journal-sub">${o(u.shortSummary)}</p>
        </div>`;else{const _=u.stages.map((p,L)=>{if(B==="completed"||L<h.stage)return`<li class="quest-log-done"><s>${o(p.journalEntry)}</s></li>`;if(L===h.stage){const j=ps(t,u,L),P=j?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(j.current/Math.max(1,j.target)*100)}%"></div>
                   </div>
                   <span>${j.current} / ${j.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${o(p.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${o(p.journalEntry)}</div>
                ${P}
              </li>`}return""}).join(""),l=B==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${o(u.completionSummary)}</p>
             </div>`:"";f=`<ul class="quest-journal-list">${_}</ul>${l}`}const i=H.checks.length>0?H.checks.map(_=>`<span class="quest-req-chip${_.met?" met":" unmet"}">${_.met?"✓":"✗"} ${o(_.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',n=(u.rewards.items??[]).map(_=>{const l=se[_.templateId];if(!l)return"";const p=_.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${be(l.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${p>1?`${p}× `:""}${o(l.name)}
          </span>`}).join(""),$=(u.rewards.unlocks??[]).map(_=>`<div class="quest-unlock-pill">${R("unlock","px-icon-xs")} ${o(us(_))}</div>`).join(""),M=t.pinnedQuestId===u.id,d=B==="in_progress"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${M?" is-pinned":""}" data-pin-quest="${u.id}">${M?`${R("pin","px-icon-xs")} Pinned ✓`:`${R("pin","px-icon-xs")} Pin to HUD`}</button>`:"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${d}
          <span class="quest-qp-pill">${u.questPoints} QP • ${Ms[u.difficulty]??u.difficulty}</span>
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
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",_=>{const p=_.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:p})});return}const T=s.questSearch.trim().toLowerCase(),I=Ht.filter(u=>{const h=ha(t,u.id);return s.questFilter!=="all"&&h!==s.questFilter?!1:T?u.name.toLowerCase().includes(T)||u.startNpcName.toLowerCase().includes(T)||u.startLocationHint.toLowerCase().includes(T)||u.shortSummary.toLowerCase().includes(T)||u.rewards.summaryLines.some(B=>B.toLowerCase().includes(T)):!0}),J=Ht.length-m.completedCount-m.inProgressCount,V=[{id:"all",label:`All (${Ht.length})`},{id:"not_started",label:`Unstarted (${J})`,dotClass:"dot-red"},{id:"in_progress",label:`In Progress (${m.inProgressCount})`,dotClass:"dot-yellow"},{id:"completed",label:`Completed (${m.completedCount})`,dotClass:"dot-green"}],U=I.length>0?I.map(u=>{const h=cs(t,u.id),B=h.status,H=ds(t,u),y=B==="in_progress"?u.stages[h.stage]:null,f=y?ps(t,u,h.stage):null,i=B==="in_progress"&&t.pinnedQuestId===u.id;let n="";if(B==="in_progress"&&y){const M=f?` (${f.current}/${f.target})`:"";n=`➤ ${o(y.objectiveLabel)}${o(M)}`}else if(B==="completed"){const M=(u.rewards.unlocks??[]).map(d=>us(d)).join(", ");n=M?`✓ Unlocked: ${o(M)}`:`✓ ${o(u.shortSummary)}`}else if(H.met)n=`Speak to ${o(u.startNpcName)} • ${o(u.startLocationHint)}`;else{const M=H.checks.filter(d=>!d.met).map(d=>d.label).join(", ");n=`${R("lock","px-icon-xs")} Requires ${o(M)}`}const $=B==="in_progress"?`<button type="button" class="quest-row-pin-btn${i?" is-pinned":""}" data-pin-quest="${u.id}" title="${i?"Unpin from HUD":"Pin to HUD"}">${R("pin","px-icon-xs")}</button>`:"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${B}" data-quest-id="${u.id}">
                  <span class="quest-status-dot status-${B}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${B}">${o(u.name)}</span>
                      <span class="quest-row-badges">
                        <span class="quest-diff-tag">${Ms[u.difficulty]??u.difficulty}</span>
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
  `,e.querySelectorAll("[data-quests-tab]").forEach(u=>{u.addEventListener("click",()=>s.onSetQuestsTab(u.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(u=>{u.addEventListener("click",()=>s.onSelectQuest(u.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(u=>{u.addEventListener("click",h=>{h.stopPropagation(),s.send({type:"pin_quest",questId:u.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(u=>{u.addEventListener("click",()=>s.onSetQuestFilter(u.dataset.questFilter))});const w=e.querySelector("#quest-search-input");w?.addEventListener("input",()=>{s.onSetQuestSearch(w.value)})}function co(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const a=s.getNpcSpriteUrl(t.npc.sprite),r=t.choices.map(g=>`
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
          ${a?`<img src="${a}" alt="${o(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:R(Ks(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${o(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${o(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${o(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${r}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(g=>{g.addEventListener("click",()=>{const m=g.dataset.dlgAction,b=g.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,m,b)})})}function po(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const a=(t.items??[]).map(m=>{const S=se[m.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${Le(m.templateId,S,{compact:!0,quantity:m.quantity>1?m.quantity:void 0})}
          <span>${m.quantity>1?`${m.quantity}× `:""}${o(m.name)}</span>
        </div>`}).join(""),r=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&r.push(`+${t.gold} Gold`),t.xp&&r.push(`+${t.xp} Combat XP`);for(const m of t.skillXp??[]){const b=m.skill.charAt(0).toUpperCase()+m.skill.slice(1);r.push(`+${m.xp} ${b} XP`)}const g=t.unlockLabels.map(m=>`<div class="quest-unlock-pill">${R("unlock","px-icon-xs")} Unlocked: ${o(m)}</div>`).join("");e.innerHTML=`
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
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function uo(e,s){const{player:t}=s,a=Rs(t),r=Hs(t),g=Math.max(0,Math.floor(t.unspentAp??0)),m=t.inventory.find(S=>S.templateId==="ap_reset_scroll"),b=qt.map(S=>{const q=Lt[S],k=r[S];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${q.color}66; color:${q.color}">${q.label}</span>
          <div class="ap-stat-info">
            <strong>${q.fullName}</strong>
            <span>${q.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${q.color}">${k}</strong>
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
  `,e.querySelectorAll("[data-alloc-ap]").forEach(S=>{S.addEventListener("click",()=>{const[q,k]=(S.dataset.allocAp??"").split(":");q&&s.send({type:"allocate_ap",stat:q,amount:Number(k)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{m&&s.send({type:"use_item",itemId:m.id})})}function bo(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function go(e,s){const{player:t,activeJobInstructor:a}=s,r=bo(a,t.classId),g=r===t.classId,m=pt[r],b=pt[t.classId],S=Et[t.classId],q=Et[r],k=$t(t),T=t.subClass?Te[t.subClass]:null,I=g&&k<1&&t.level>=$e,J=g&&k>=1&&t.level>=me&&!t.subClass,V=g&&k>=1,U=g&&V&&t.level>=me,w=a?.sprite??q.npcId,u=s.getNpcSpriteUrl(w),h=a?.name??q.name,B=a?.dialogue??`Train hard to unlock your Level ${$e} 1st Job and Level ${me} 2nd Job specialization!`,H=`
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
       </div>`,f=ya(r),i=se[m.starterWeaponId],n=se[m.beginnerWeaponId],$=Ps(r).filter(P=>P.unlockLevel<=$e),M=Xt(r).find(P=>P.jobTier===1),d=r==="knight"?`${i?.name??"Iron Runeblade"} + Oak Buckler`:i?.name??"Class Weapon",_=M?(()=>{const P=at(M.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${P.bg2}, ${P.bg} 82%); border-color:${P.rim}; color:${P.fg};">${P.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${P.rim}">${o(M.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${M.range}t)</span></strong>
              <span>${o(M.description)}</span>
            </div>
          </div>`})():"",l=$.map(P=>{const G=Oe(P.id);return`
        <div class="subclass-spell-row">
          ${G?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${G.bg2}, ${G.bg} 82%); border-color:${G.rim}; color:${G.fg};">${G.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${P.color}">${o(P.name)} <span style="color:var(--ink-muted); font-weight:500;">(${P.mpCost} MP • ${(P.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${o(P.description)}</span>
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
  `,L=f.map(P=>{const G=g&&t.subClass===P.id,N=!U||!!t.subClass,K=$a(P.id),D=Xt(r,P.id).find(Q=>Q.jobTier===2),pe=D?(()=>{const Q=at(D.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${Q.bg2}, ${Q.bg} 82%); border-color:${Q.rim}; color:${Q.fg};">${Q.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${Q.rim}">${o(D.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${D.range}t)</span></strong>
                  <span>${o(D.description)}</span>
                </div>
              </div>`})():"",Z=K.length>0||pe?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${pe}
              ${K.map(Q=>{const ae=Oe(Q.id);return`
                    <div class="subclass-spell-row">
                      ${ae?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${ae.bg2}, ${ae.bg} 82%); border-color:${ae.rim}; color:${ae.fg};">${ae.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${Q.color}">${o(Q.name)} <span style="color:var(--ink-muted); font-weight:500;">(${Q.mpCost} MP • ${(Q.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${o(Q.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${G?" is-chosen":""}" style="border-color:${G?P.color:`${P.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${P.color}; color:${P.color}">${o(P.badge)}</span>
            <div>
              <h4 style="color:${P.color}; margin:0;">${o(P.name)}</h4>
              <span class="subclass-title">${o(P.title)}</span>
            </div>
            ${G?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${o(P.description)}</p>
          <ul class="subclass-perks">
            ${P.perks.map(Q=>`<li>${o(Q)}</li>`).join("")}
          </ul>
          ${Z}
          <div class="subclass-footer">
            ${g?G?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${P.id}">Switch to ${o(P.name)} (${t.inventory.some(Q=>Q.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${P.id}" ${N?"disabled":""}>${V?U?`Advance to ${o(P.name)} (+2 Pts)`:`Unlocks at Lv.${me}`:`Requires 1st Job (Lv.${$e}) &amp; Lv.${me}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${o(m.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),j=g?`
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
        <div class="job-step${k>=2?" is-current":J?" is-ready":""}">
          <span class="job-step-lvl">Lv.${me}</span>
          <strong>2nd Job: ${T?o(T.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${T?T.color:k===0?"#d6cbb5":m.accentColor}">${o(ka(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${T?`You have mastered the 2nd Job path of the ${T.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:I?`You reached Level ${$e}! Advance to ${m.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:k===0?`Train as a Beginner until Level ${$e} to advance into your 1st Job (${m.name}), then specialize at Level ${me}!`:U?`Choose your Level ${me} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${me} to specialize your ${m.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${H}
      ${y}
      ${j}
      ${p}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${me})</h3>
      <div class="subclass-grid">${L}</div>
    </div>
  `,g&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(P=>{P.addEventListener("click",()=>{const G=P.dataset.chooseSubclass;G&&s.send({type:"choose_subclass",subClass:G})})}),e.querySelectorAll("[data-respec-subclass]").forEach(P=>{P.addEventListener("click",()=>{const G=P.dataset.respecSubclass;G&&s.send({type:"respec_subclass",subClass:G})})}))}function ct(e,s){const{player:t,bankFilter:a,bankVaultTab:r}=s,g=t.bank??[],m=t.sharedBank??[],b=r==="shared",S=b?m:g,q=b?zt:bs(t);if(b)ye.clear();else{const n=new Set(g.map($=>$.id));for(const $ of Array.from(ye))n.has($)||ye.delete($)}const k=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${b?"":" active"}" data-bank-vault-tab="personal">
        ${R("npc_banker","px-icon-xs")} Personal (${g.length}/${bs(t)})
      </button>
      <button type="button" class="talents-tab-btn${b?" active":""}" data-bank-vault-tab="shared">
        ${R("crate","px-icon-xs")} Shared Account (${m.length}/${zt})
      </button>
    </div>`,T=c.bankSearchQuery.trim().toLowerCase(),I=n=>{if(T&&!(n.name.toLowerCase().includes(T)||n.description.toLowerCase().includes(T)||n.rarity.toLowerCase().includes(T)))return!1;if(a==="all")return!0;const $=se[n.templateId];return a==="scroll"?!!($?.scrollSpec||n.templateId.includes("reset_scroll")):a==="equipment"?n.kind==="equipment"||n.kind==="tool":a==="consumable"?n.kind==="consumable":n.kind==="material"&&!$?.scrollSpec},J=S.filter(I),U=[{id:"all",label:`All (${S.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(n=>`<button type="button" class="talents-tab-btn${a===n.id?" active":""}" data-bank-filter="${n.id}">${n.label}</button>`).join(""),w=(n,$)=>{const M=re[n.rarity],d=n.kind==="equipment"?Fe(n):{},_=n.kind==="equipment"?Ce(d):o(n.description),l=n.upgradeLevel>0?` +${n.upgradeLevel}`:"",p=n.quantity>1?` ×${n.quantity}`:"",L=n.kind==="equipment"&&n.slot?ot(t,d,n.slot,!0):"",j=Math.max(1,Math.min(n.quantity,Ie.get(`vault:${n.id}`)??n.quantity));Ie.set(`vault:${n.id}`,j);const P=b?dt(n,j):0,G=!b||t.gold>=P,N=`
      <div class="equip-tooltip-head">
        ${Le(n.templateId,n.rarity,{upgradeLevel:n.upgradeLevel,quantity:n.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${M.color}">${n.locked?`${R("lock","px-icon-xs")} `:""}${o(n.name)}${l}${p}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Pe(n,t)}
            <span class="item-rarity-pill" style="color:${M.color}">${M.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${_}</div>
      ${L}
      ${lt(n,!0)}
      ${Ds(n.quantity,j)}
      ${b?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${G?"#fde68a":"#fca5a5"}; margin-top:4px;">${R("coin","px-icon-xs")} Royal Transfer Fee: <strong>${P}g</strong>${G?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${n.id}" ${G?"":"disabled"}>
                 Withdraw${n.quantity>1?` ×${j}`:""} to Bag (-${P}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${n.id}">
                 Withdraw${n.quantity>1?` ×${j}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Re({owner:"bank",key:`bank-vault:${n.id}`,anchorEl:$,html:N,borderColor:M.color,preferredSide:"vertical",ariaLabel:n.name,highlightAnchor:b,bindEvents:K=>{let D=j;const pe=Z=>{if(D=Math.max(1,Math.min(n.quantity,Z)),Ie.set(`vault:${n.id}`,D),K.querySelectorAll("[data-split-qty]").forEach(Q=>{Q.classList.toggle("active",Number(Q.dataset.splitQty)===D)}),b){const Q=dt(n,D),ae=t.gold>=Q,le=K.querySelector("[data-tt-fee-line]");le&&(le.style.color=ae?"#fde68a":"#fca5a5",le.innerHTML=`${R("coin","px-icon-xs")} Royal Transfer Fee: <strong>${Q}g</strong>${ae?"":` (Have ${t.gold}g)`}`);const ce=K.querySelector("[data-tt-shared-withdraw]");ce&&(ce.disabled=!ae,ce.textContent=`Withdraw${n.quantity>1?` ×${D}`:""} to Bag (-${Q}g)`)}else{const Q=K.querySelector("[data-tt-withdraw]");Q&&(Q.textContent=`Withdraw${n.quantity>1?` ×${D}`:""}`)}};K.querySelectorAll("[data-split-qty]").forEach(Z=>{Z.addEventListener("click",()=>{pe(Number(Z.dataset.splitQty))})}),K.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ye.delete(n.id),x("bank"),ct(e,s)}),K.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{ye.delete(n.id),Ie.delete(`vault:${n.id}`),x("bank"),s.send({type:"bank_withdraw",itemId:n.id,quantity:D})}),K.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{Ie.delete(`vault:${n.id}`),x("bank"),s.send({type:"shared_bank_withdraw",itemId:n.id,quantity:D})})}})},u=J.length===0?T?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${o(c.bankSearchQuery)}".</p>`:b?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${J.map(n=>{const $=re[n.rarity],M=it(n),d=!b&&ye.has(n.id),_=b?` • Withdraw Fee ${dt(n,n.quantity)}g`:"";return`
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
                ${n.locked?`<span class="compact-tile-lock" aria-hidden="true">${R("lock","px-icon-xs")}</span>`:""}
                ${n.upgradeLevel>0?`<span class="compact-tile-upg">+${n.upgradeLevel}</span>`:""}
                ${n.quantity>1?`<span class="compact-tile-qty">×${n.quantity}</span>`:Ke(n,t.classId,"is-br")}
              </button>`}).join("")}</div>`,h=ye.size,B=Sa,H=t.inventory.reduce((n,$)=>$.kind==="material"&&!$.locked?n+$.quantity:n,0),y=zs(t.resourcePouches),f=H+y;e.innerHTML=`
    ${k}
    ${b?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${R("coin","px-icon-xs")} Account Shared Vault (${m.length}/${zt})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${B.common}g · Uncommon ${B.uncommon}g · Rare ${B.rare}g · Epic ${B.epic}g · Mythic ${B.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${R("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${S.length}/${q}</strong>${q>gs?` <span style="color:#86efac;">(+${q-gs} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${R("crate","px-icon-xs")} Quick-Stack</button>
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
  `,Ve(e,"bank");const i=e.querySelector("#bank-search-input");if(i?.addEventListener("input",()=>{const n=i.selectionStart??i.value.length;c.bankSearchQuery=i.value,x("bank"),ct(e,s);const $=e.querySelector("#bank-search-input");$&&($.focus(),$.setSelectionRange(n,n))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{c.bankSearchQuery="",x("bank"),ct(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(n=>{n.addEventListener("click",()=>{const $=n.dataset.bankVaultTab==="shared"?"shared":"personal";$!==r&&(Qa(),s.onSetBankVaultTab($))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(n=>{n.addEventListener("click",()=>{const $=n.dataset.bankVaultTile,M=S.find(l=>l.id===$);if(!M)return;if(b){c.activeEquipTooltipOwner==="bank"&&c.activeEquipTooltipKey===`bank-vault:${$}`?x("bank"):w(M,n);return}ye.has($)?ye.delete($):ye.add($);const d=e.closest(".rpg-window-scroll"),_=d?.scrollTop??0;if(ct(e,s),d&&(d.scrollTop=_),ye.size===1){const[l]=Array.from(ye),p=S.find(j=>j.id===l),L=e.querySelector(`[data-bank-vault-tile="${l}"]`);p&&L&&w(p,L)}else x("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{ye.clear(),x("bank"),ct(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const n=Array.from(ye);n.length!==0&&(ye.clear(),x("bank"),n.length===1?s.send({type:"bank_withdraw",itemId:n[0]}):s.send({type:"bank_withdraw_batch",itemIds:n}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(n=>{n.addEventListener("click",()=>{x("bank");const $=n.dataset.bankFilter;$&&s.onSetBankFilter($)})}),c.activeEquipTooltipOwner==="bank"&&c.activeEquipTooltipKey?.startsWith("bank-vault:")){const n=c.activeEquipTooltipKey.slice(11),$=S.find(d=>d.id===n),M=$?e.querySelector(`[data-bank-vault-tile="${n}"]`):null;$&&M&&(b||ye.size===1)?w($,M):x("bank")}}export{Pe as A,it as B,Ke as C,Ja as D,eo as E,Ve as F,to as G,Re as H,Ua as I,Mt as J,lt as K,Zt as L,_s as R,v as S,ss as _,oo as a,ho as b,Qa as c,x as d,mo as e,wo as f,Fa as g,Oe as h,_o as i,yo as j,at as k,So as l,c as m,Da as n,o,qo as p,$o as q,Lo as r,ws as s,ko as t,Ga as u,Le as v,js as w,Ae as x,Ce as y,ot as z};
