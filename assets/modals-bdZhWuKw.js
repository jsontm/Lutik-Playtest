const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-CKhAPoJF.js","./sprites-CxSWHw8K.js","./shared-Be6D0J8a.js","./skillingPanel-BM0L8PzS.js","./atlasPanel-BovuMZtk.js"])))=>i.map(i=>d[i]);
import{t as be,u as H,e as Ws,f as Ks,C as Ys,r as Xs,d as Zs}from"./sprites-CxSWHw8K.js";import{I as se,R as ce,h as xs,K as Is,d as ea,L as Zt,t as es,N as ta,O as os,U as sa,C as pt,V as aa,X as oa,z as kt,Y as me,_ as $e,$ as la,a0 as As,a1 as Fe,a2 as De,a3 as ia,a4 as Ps,a5 as It,a6 as is,a7 as ns,a8 as Be,a9 as na,aa as Rs,ab as ra,ac as ca,ad as da,ae as pa,af as ua,ag as ts,ah as ba,ai as rs,aj as At,ak as Pt,al as ut,am as cs,an as ga,ao as fa,ap as Rt,aq as va,ar as ma,as as Ht,at as ds,au as ha,av as ya,aw as $a,ax as wt,Q as ps,e as zt,ay as Ot,az as Nt,aA as us,aB as bt,aC as bs,aD as ka,aE as Sa,aF as _a,aG as wa,m as Hs,aH as zs,aI as Lt,aJ as Ct,aK as Os,aL as qa,aM as jt,aN as gs,aO as dt,aP as Ns,aQ as La,aR as fs,aS as Dt,aT as vs,aU as gt,aV as ms,aW as Ca,aX as Ma,aY as Ea,aZ as Ft,a_ as Ta,a$ as Ba,b0 as xa,b1 as Ia,b2 as Aa,b3 as Pa,b4 as Ra,b5 as Ut,b6 as Ha,b7 as Vt,b8 as Qt,b9 as Gt,ba as hs,bb as za,B as Ge,bc as Oa,bd as Na,be as ys,bf as $s,bg as ja,bh as Da,bi as Fa,bj as Ua,bk as Va}from"./shared-Be6D0J8a.js";const Qa="modulepreload",Ga=function(e,s){return new URL(e,s).href},ks={},ls=function(s,t,a){let p=Promise.resolve();if(t&&t.length>0){let f=function(k){return Promise.all(k.map(E=>Promise.resolve(E).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};const u=document.getElementsByTagName("link"),$=document.querySelector("meta[property=csp-nonce]"),M=$?.nonce||$?.getAttribute("nonce");p=f(t.map(k=>{if(k=Ga(k,a),k in ks)return;ks[k]=!0;const E=k.endsWith(".css"),w=E?'[rel="stylesheet"]':"";if(!!a)for(let Q=u.length-1;Q>=0;Q--){const q=u[Q];if(q.href===k&&(!E||q.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${k}"]${w}`))return;const D=document.createElement("link");if(D.rel=E?"stylesheet":Qa,E||(D.as="script"),D.crossOrigin="",D.href=k,M&&D.setAttribute("nonce",M),document.head.appendChild(D),E)return new Promise((Q,q)=>{D.addEventListener("load",Q),D.addEventListener("error",()=>q(new Error(`Unable to preload CSS for ${k}`)))})}))}function b(f){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=f,window.dispatchEvent(u),!u.defaultPrevented)throw f}return p.then(f=>{for(const u of f||[])u.status==="rejected"&&b(u.reason);return s().catch(b)})},g={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},js={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:g.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:g.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:g.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:g.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:g.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:g.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:g.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:g.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:g.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:g.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:g.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:g.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:g.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:g.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:g.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:g.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:g.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:g.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:g.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.leaf}};function _o(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${be(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:g.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:g.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:g.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:g.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:g.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:g.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:g.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:g.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const a=js[e.id];if(a)return{svgHtml:a.iconSvg,color:a.rim,bg:a.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:g.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:g.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:g.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:g.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:g.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:g.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:g.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:g.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:g.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:g.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:g.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:g.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:g.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:g.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:g.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:g.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:g.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:g.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:g.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:g.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:g.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const p=g[t];return p?{svgHtml:p,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:g.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function Ss(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function wo(e,s){return[...e].sort((t,a)=>{const p=Ss(t)-Ss(a);return p!==0?p:t.id.localeCompare(a.id)})}function Ja(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=se[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function Wa(){const e=[];for(const s of Object.values(se)){if(s.kind!=="consumable")continue;const t=Oe(`item:${s.id}`);t&&e.push(t)}return e}function qo(e){return e==="knight"?g.sword:e==="wizard"?g.fireball:g.bow}function Oe(e){if(!e)return null;if(e.startsWith("item:")){const a=e.slice(5),p=se[a];if(!p||p.kind!=="consumable")return null;const b=Ja(a),f=be(a),u=p.name.split(" "),$=a==="health_potion"?"HP Pot":a==="mana_potion"?"MP Pot":u[u.length-1].slice(0,7),M=p.defaultRarity?ce[p.defaultRarity].color:b.rim;return{id:e,name:p.name,short:$,bg:b.bg,bg2:b.bg2,rim:a==="health_potion"||a==="mana_potion"?b.rim:M,fg:b.fg,iconSvg:`<img src="${f}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:a}}const s=xs[e];if(!s)return null;const t=js[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:g.bolt}}function Ka(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function Jt(e,s){let t=0;for(const a of e.inventory)a.templateId===s&&(t+=a.quantity);return t}const T={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Ya={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:g.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:g.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:T.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:g.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:g.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:g.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:T.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:T.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:g.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:T.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:T.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:g.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:T.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:T.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:T.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:g.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:T.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:T.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:T.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:T.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:g.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:T.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:g.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:T.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:T.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:T.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:T.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:g.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:T.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:T.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:T.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:g.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:T.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:T.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:T.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:g.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:T.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:T.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:T.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:T.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:g.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:g.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:T.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:T.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:g.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:g.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:T.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:T.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:T.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:T.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:g.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:T.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:g.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:T.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:T.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:T.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:T.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:g.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:T.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:T.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:T.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:T.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:T.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:T.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:T.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:g.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:g.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:T.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:T.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:g.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:T.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:g.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:T.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:g.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:T.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:T.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:T.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:g.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:T.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:g.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:T.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:g.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:T.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:T.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:g.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:g.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:g.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:T.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:g.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:g.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:g.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:T.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:T.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.quicksilver_draw}};function at(e){const s=Is[e],t={fist:g.fist,stick:g.stick,wand:g.wand,slingshot:g.slingshot,sword:g.sword,fireball:g.fireball,bow:g.bow,cleave:g.cleave,meteor:g.meteor,frost:g.frost,arrow:g.arrow,volley:g.volley},p={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...p,iconSvg:t[s?.icon??"sword"]??g.sword}}function _s(e,s="#f2c15a"){const t=Ya[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:g.arcane_brilliance}}function Xa(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function Lo(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function Co(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function Mo(e){return e.replace(/👑/g,H("crown","px-icon-xs")).replace(/🔥/g,H("flame","px-icon-xs")).replace(/🚩/g,H("flag","px-icon-xs")).replace(/🏆/g,H("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,H("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,H("sword_cross","px-icon-xs")).replace(/🪙|💰/g,H("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,H("hammer","px-icon-xs")).replace(/🍀/g,H("clover","px-icon-xs")).replace(/🧭/g,H("compass","px-icon-xs")).replace(/🍃/g,H("leaf","px-icon-xs")).replace(/📜/g,H("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,H("biome_skull","px-icon-xs")).replace(/✨/g,H("sparkle","px-icon-xs")).replace(/⭐|🌟/g,H("star","px-icon-xs")).replace(/🐾|🐶/g,H("paw","px-icon-xs")).replace(/🔔/g,H("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,H("node_pickaxe","px-icon-xs")).replace(/🐟/g,H("node_fish","px-icon-xs")).replace(/🌿/g,H("node_herb","px-icon-xs")).replace(/🪵|🌲/g,H("node_axe","px-icon-xs")).replace(/💎|🔮/g,H("node_rune","px-icon-xs")).replace(/📦/g,H("crate","px-icon-xs")).replace(/🏦/g,H("npc_banker","px-icon-xs"))}const fe=new Set,ye=new Set;function Za(){fe.clear(),ye.clear(),x("bank"),x("inventory")}const eo={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},to={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},so=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function o(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ce(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const Ae={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},Ds={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},ss=["helm","armor","gloves","boots"],ws=["weapon","offhand","cape","amulet","ring"];function ot(e,s,t,a=!1){if(!t||!s)return"";const p=e.equipment[t],b=sa(s,p);if(!p){const E=b.map(w=>`<span class="cmp-chip cmp-up">${o(w.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${a?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${Ae[t]}:</span>
        ${E||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const f=`${p.name}${p.upgradeLevel>0?` +${p.upgradeLevel}`:""}`,u=b.filter(E=>E.delta>0).length,$=b.filter(E=>E.delta<0).length,M=u>0&&$===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':$>0&&u===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':u>0&&$>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",k=b.length>0?b.map(E=>`<span class="cmp-chip ${E.delta>0?"cmp-up":"cmp-down"}">${o(E.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${a?" is-compact":""}">
      ${M}
      <span class="compare-label">vs ${o(f)}:</span>
      ${k}
    </div>`}let Te=0,ht=null;function Ze(){ht!==null&&(window.clearTimeout(ht),ht=null)}function yt(e,s=!1){const t=ta(e),a=os(e),p=a.count>0&&Date.now()<Te,b=s?`Junk (${t.totalGold}g)`:t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",f=p?`Confirm? (${a.totalGold}g)`:s?"Sell All":a.count>0?`Sell All (${a.count} • ${a.totalGold}g)`:"Sell All",u=!s||t.count>0;return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class and compact stacks">⇅ Sort</button>
      ${u?`<button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${b}</button>`:""}
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${a.count>0?" has-items":""}${p?" is-confirming":""}" ${a.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${f}</button>
    </div>`}function $t(e){const s=os(e);if(!(s.count>0&&Date.now()<Te)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const p=[];s.toolCount>0&&p.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&p.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&p.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const b=s.notableNames.length>0?` (${s.notableNames.map(f=>o(f)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${H("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${p.join(" &amp; ")}${b}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${H("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function Mt(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Te=0,Ze(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Te=0,Ze(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Te=0,Ze(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Te=0,Ze(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Te=0,Ze(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const a=Date.now();if(a<Te)Te=0,Ze(),s.send({type:"sell_all_bag"});else{const p=os(s.player),f=p.toolCount>0||p.rareOrHigherCount>0||p.upgradedCount>0?9e3:4500;Te=a+f,Ze(),ht=window.setTimeout(()=>{ht=null,e.isConnected&&t()},f+60),t()}})}function it(e){let s;return typeof e=="string"?s=se[e]?.classRestriction:"templateId"in e?s=e.classRestriction??se[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function Pe(e,s,t={}){const a=typeof s=="string"?s:s?.classId,p=typeof s=="object"&&s?s:void 0,b=it(e),f=!!(a&&b.classId&&b.classId!==a),u=f&&a?`${b.label} only (your hero is ${pt[a]?.name??a})`:b.title,$=t.mini?b.short:b.label,M=`<span class="item-class-pill ${b.cssMod}${f?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${b.classId??"all"}" title="${o(u)}">${o($)}</span>`,k=typeof e=="string"?se[e]:"templateId"in e?se[e.templateId]:se[e.id],E=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,w=typeof e=="string"?k?.kind:e.kind??k?.kind,j=typeof e=="string"?k?.slot:e.slot??k?.slot;if(!j||w!=="equipment"&&w!=="tool")return M;const D=typeof e=="string"?k?.requiredJobTier:e.requiredJobTier??k?.requiredJobTier,Q=aa({templateId:E,kind:w,slot:j,classRestriction:b.classId??void 0,requiredJobTier:D}),q=Math.max(1,typeof e=="string"?k?.minLevel??1:e.minLevel??k?.minLevel??1);if(w==="tool"){const n=k?.toolKind,_=n?oa[n]:null,i=Math.max(1,k?.reqSkillLevel??1),v=_?_[0].toUpperCase()+_.slice(1):"Skill",y=p&&_?p.skills[_]?.level??1:null,A=y!==null&&y<i,B=A?" is-req-unmet":y!==null?" is-req-met":"";if(t.mini)return`${M}<span class="item-req-pill is-lvl is-mini${B}" title="${o(`${v} Lv.${i} required`)}">Lv.${i}</span>`;const G='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',P=`<span class="item-req-pill is-lvl${B}" title="${o(A?`Requires ${v} Lv.${i} (you are Lv.${y})`:`Requires ${v} Lv.${i}`)}">${o(`${v} Lv.${i}`)}</span>`;return`${M}${G}${P}`}const S=p?kt(p):null,h=S!==null&&S<Q,z=p!==void 0&&p.level<q,F=h?" is-req-unmet":"",U=z?" is-req-unmet":p?" is-req-met":"";if(t.mini){const n=Q>0?`<span class="item-req-pill is-job is-job-${Q} is-mini${F}" title="${Q===1?"1st Job required":"2nd Job required"}">${Q===1?"1st":"2nd"}</span>`:"",_=`<span class="item-req-pill is-lvl is-mini${U}" title="Character Level ${q} required">Lv.${q}</span>`;return`${M}${n}${_}`}const l=Q===2?"2nd Job":Q===1?"1st Job":"Beginner+",r=Q===2?`Requires 2nd Job (Lv.${me}+)`:Q===1?`Requires 1st Job (${b.classId?b.label:"Class"}, Lv.${$e}+)`:"Usable by Beginner (Lv.1+) and higher jobs",c=z?`Requires Character Level ${q} (you are Level ${p?.level??1})`:`Requires Character Level ${q}`,m=`<span class="item-req-pill is-job is-job-${Q}${F}" title="${o(r)}">${l}</span>`,L=`<span class="item-req-pill is-lvl${U}" title="${o(c)}">Lv.${q}</span>`;return`${M}${m}${L}`}function ao(){document.getElementById("equip-error-popup")?.remove()}function qs(e,s){ao();const t=s.filter(M=>M.trim().length>0);if(t.length===0)return;const a=document.createElement("div");a.id="equip-error-popup",a.className="equip-error-overlay",a.setAttribute("role","alertdialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Cannot Equip Item");const p=e?ce[e.rarity].color:"#fca5a5",b=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",f=e?`
      <div class="equip-error-item-row">
        ${Le(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${p}">${o(e.name)}${b}</strong>
          <span>Equip requirements not met</span>
        </div>
      </div>`:"";a.innerHTML=`
    <div class="equip-error-dialog">
      <div class="equip-error-head">
        <span class="equip-error-badge" aria-hidden="true">!</span>
        <strong>Cannot Equip</strong>
        <button type="button" class="equip-tooltip-close" data-close-equip-err="1" aria-label="Close">✕</button>
      </div>
      ${f}
      <ul class="equip-error-reasons">
        ${t.map(M=>`<li>${o(M)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const u=()=>{window.removeEventListener("keydown",$),a.remove()},$=M=>{(M.key==="Escape"||M.key==="Enter")&&(M.preventDefault(),u())};a.addEventListener("click",M=>{M.target===a&&u()}),a.querySelectorAll("[data-close-equip-err]").forEach(M=>{M.addEventListener("click",u)}),window.addEventListener("keydown",$),document.body.appendChild(a)}function Ke(e,s,t=""){const a=it(e);if(!a.classId)return"";const p=!!(s&&a.classId!==s);return`<span class="item-tile-cls-pip ${a.cssMod}${p?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${a.short}</span>`}function Le(e,s,t={}){const a=ce[s].color,p=be(e),b=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",f=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",u=Ke(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${a}88; box-shadow: inset 0 0 12px ${a}24;">
      <img src="${p}" alt="" class="item-sprite-img" draggable="false" />
      ${u}
      ${b}
      ${f}
    </div>`}function qt(e,s){const t=e.getContext("2d");if(!t)return;const a=e.width,p=e.height;t.clearRect(0,0,a,p);const b=s.equipment.weapon?.upgradeLevel??0,f=b>=8?"rgba(255, 213, 79, 0.34)":b>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",u=t.createRadialGradient(a*.5,p*.48,8,a*.5,p*.48,a*.46);u.addColorStop(0,f),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(0,0,a,p),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(a*.5,p*.87,a*.31,p*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(a*.5,p*.86,a*.29,p*.075,0,0,Math.PI*2),t.stroke();const $=Ws(s.equipment),M=Ks(s.classId,Je.pose,$,s.cosmetics),k=Math.round(a*.78),E=Math.round(k*(Ys/Xs)),w=k+E*2,j=Math.round((a-k)/2),D=Math.round(p*.86-k+4);t.save(),t.imageSmoothingEnabled=!1,Je.flip&&(t.translate(a,0),t.scale(-1,1)),t.drawImage(M,j-E,D-E,w,w),t.restore()}const Je={pose:"idle",flip:!1};function oo(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function Ls(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const d={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,confirmDeleteBarIdx:null,inspectedForgeScrollId:null,inspectedTreeNodeId:null,gearLadderExpanded:!1,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchOpen:!1,bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:ia[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function Et(e){if(e.kind!=="equipment")return"";const s=se[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?As(s):5,a=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${a>0?` • +${a} Scrolled`:""}</span>`}function lt(e,s=!1){if(!e.legendaryAspect)return"";const t=la[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${o(t.description)}"><strong>★ ${o(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${o(t.name)}</strong>
      <span>${o(t.description)}</span>
    </div>`:""}function Cs(e,s){const t=e.equipment[s];if(!t){const u=be(Ds[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${u}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${Ae[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${Ae[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const a=ce[t.rarity],p=Fe(t),b=t.setId??se[t.templateId]?.setId,f=b?`<span class="set-tag-pill" style="color:${De[b].color}">${o(De[b].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${a.color}66">
      ${Le(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${a.color}">${o(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${Ae[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?o(t.description):Ce(p)}</div>
        ${lt(t,!0)}
        <div class="item-meta-pills">${Pe(t,e)}${Et(t)}${f}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let Ie=null,Ms=!1;function Eo(){return!!(Ie&&Ie.isConnected)}function x(e){if(e&&d.activeEquipTooltipOwner&&d.activeEquipTooltipOwner!==e)return;const s=e??d.activeEquipTooltipOwner;Ie&&(Ie.remove(),Ie=null),(!e||e==="character")&&(d.inspectedEquipSlot=null,d.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(d.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(d.inspectedBagItemId=null,d.inspectedQuestPouchId=null),(!e||e==="spells")&&(d.inspectedSpellEntryId=null),(!e||e==="skills")&&(d.inspectedSkillKey=null,d.inspectedCollectionEntryId=null),(!e||e==="forge")&&(d.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(d.inspectedShopOfferId=null),(!e||e==="codex")&&(d.selectedBestiaryId=null),(!e||e==="world_map")&&(d.selectedWorldMapZoneId=null,d.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(d.selectedSellItemId=null,d.inspectedMarketListingId=null),(!e||e==="talents")&&(d.inspectedTreeNodeId=null),d.activeEquipTooltipOwner=null,d.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(a=>{a.classList.remove("is-selected");const p=a.dataset.baseBorderColor;p?a.style.borderColor=p:(a.classList.contains("equip-icon-btn")||a.classList.contains("compact-slot-tile"))&&a.style.removeProperty("border-color")})}function lo(){Ms||(Ms=!0,document.addEventListener("pointerdown",e=>{if(!Ie)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||x()}),window.addEventListener("resize",()=>x()))}function io(e,s,t){const a=s.getBoundingClientRect(),p=window.innerWidth,b=window.innerHeight,f=8,u=8,$=s.closest(".rpg-window");let M=f;$&&$.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(F=>{const U=F.getBoundingClientRect();U.width>0&&U.height>0&&U.bottom>M&&U.bottom<b*.68&&(M=Math.max(M,U.bottom+4))});const k=Math.max(160,b-f*2);e.style.maxHeight=`${k}px`,e.classList.toggle("is-scrollable",e.scrollHeight>k+2);const E=e.offsetWidth,w=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const j=a.right+u+E<=p-f,D=a.left-u-E>=f,Q=$?.getBoundingClientRect()??null;let q=t;if(t==="right"){const z=Q?a.right+u<Q.right-8:!1,F=Q?a.left-u-E<=Q.left+8:!1,U=M>f+20&&a.top-4<M;D&&U&&z&&F?q="left":q=j?"right":D?"left":"vertical"}else t==="left"&&(q=D?"left":j?"right":"vertical");let S=f,h=f;if(q==="right"||q==="left"){S=q==="right"?a.right+u:a.left-u-E,S=Math.max(f,Math.min(p-E-f,S));const F=(Q?S<Q.right-4&&S+E>Q.left+4:!1)&&b-w-f>=M?M:f;h=Math.max(F,Math.min(b-w-f,a.top-4));const U=Math.max(14,Math.min(w-14,a.top+a.height/2-h));e.classList.add(q==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(U)}px`)}else{const z=a.bottom+u+w<=b-f,F=a.top-u-w>=M,U=z||!F;h=U?a.bottom+u:a.top-u-w;const l=b-w-f>=M?M:f;h=Math.max(l,Math.min(b-w-f,h)),S=Math.max(f,Math.min(p-E-f,a.left+a.width/2-E/2));const r=Math.max(14,Math.min(E-14,a.left+a.width/2-S));e.classList.add(U?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(r)}px`)}e.style.left=`${Math.round(S)}px`,e.style.top=`${Math.round(h)}px`}function Re(e){lo();const s=new Set([e.owner]);d.activeEquipTooltipOwner&&s.add(d.activeEquipTooltipOwner),s.forEach(u=>{document.querySelectorAll(`[data-tt-owner="${u}"].is-selected`).forEach($=>{$.classList.remove("is-selected"),$.dataset.baseBorderColor&&($.style.borderColor=$.dataset.baseBorderColor)})}),Ie&&(Ie.remove(),Ie=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,a=document.createElement("div");a.id="equip-stat-tooltip",a.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.ariaLabel??"Details"),a.dataset.tooltipOwner=e.owner,a.style.borderColor=e.borderColor,a.innerHTML=e.html;const p=e.anchorEl.closest(".rpg-window"),b=Array.from(document.querySelectorAll(".rpg-window")).reduce((u,$)=>Math.max(u,parseInt($.style.zIndex||"50",10)||50),50),f=p&&parseInt(p.style.zIndex||"50",10)||50;a.style.zIndex=String(Math.max(b,f)+25),a.style.visibility="hidden",a.style.left="8px",a.style.top="8px",t.appendChild(a),io(a,e.anchorEl,e.preferredSide??"right"),a.style.visibility="visible",e.bindEvents?.(a),Ie=a,d.activeEquipTooltipOwner=e.owner,d.activeEquipTooltipKey=e.key}function no(e,s,t,a,p,b){Re({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:a,preferredSide:p,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:b})}function Ue(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{d.activeEquipTooltipOwner===s&&x(s)},{passive:!0}))}function ro(e,s,t,a,p,b,f=!1){const{player:u}=s,$=(k,E)=>{const w=se[k.templateId];if(!w)return;d.inspectedShopOfferId=k.templateId;const j=w.defaultRarity??(k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common"),D=ce[j],Q=f&&u.inventory.some(U=>U.templateId===k.templateId),q=Zt(k.templateId),S=!!(q&&!es(u,q)),h=q?Ps[q]:null,z=w.kind==="equipment"&&w.slot&&w.baseStats?ot(u,w.baseStats,w.slot,!0):"",F=`
      <div class="equip-tooltip-head">
        ${Le(k.templateId,j,{compact:!0,viewerClassId:u.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${D.color}">${o(w.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Pe(w,u)}
            <span class="gold-pill">${k.price}g</span>
            ${Q?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${o(w.description)}</div>
      ${z}
      ${S&&h?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Complete <strong>${o(h.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${k.templateId}" ${S||u.gold<k.price?"disabled":""}>
          ${S?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${k.price}g)`}
        </button>
      </div>`;Re({owner:t,key:`shop:${k.templateId}`,anchorEl:E,html:F,borderColor:D.color,preferredSide:"right",ariaLabel:w.name,bindEvents:U=>{U.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x(t)}),U.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:k.templateId})})}})},M=a.map(k=>{const E=se[k.templateId];if(!E)return"";const w=E.defaultRarity??(k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common"),j=ce[w],D=Zt(k.templateId),Q=!!(D&&!es(u,D)),q=f&&u.inventory.some(z=>z.templateId===k.templateId),S=d.activeEquipTooltipOwner===t&&d.inspectedShopOfferId===k.templateId,h=it(E);return`
        <button
          type="button"
          class="compact-shop-tile${S?" is-selected":""}${Q?" is-dimmed":""}"
          data-inspect-shop="${k.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${j.color}"
          style="border-color:${S?"#ffe07d":j.color};"
          title="${o(E.name)} • ${o(h.label)} (${k.price}g)"
        >
          <img src="${be(k.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${Q?`<span class="compact-tile-warn">${H("lock","px-icon-xs")}</span>`:q?'<span class="compact-tile-key">✓</span>':""}
          ${Ke(E,u.classId,"is-tr")}
          <span class="compact-shop-price">${k.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${p}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${M}</div>
  `,Ue(e,t),Mt(e,s,b),e.querySelectorAll("[data-inspect-shop]").forEach(k=>{k.addEventListener("click",()=>{const E=k.dataset.inspectShop,w=a.find(j=>j.templateId===E);w&&(d.activeEquipTooltipOwner===t&&d.activeEquipTooltipKey===`shop:${E}`?x(t):$(w,k))})}),d.activeEquipTooltipOwner===t&&d.inspectedShopOfferId){const k=a.find(w=>w.templateId===d.inspectedShopOfferId),E=k?e.querySelector(`[data-inspect-shop="${d.inspectedShopOfferId}"]`):null;k&&E?$(k,E):x(t)}}function To(e){ea[e]&&(d.selectedWorldMapZoneId=e,d.pendingFocusWorldMapTooltip=!0)}const xe=new Map;function co(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(a=>a.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Fs(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${co(e).map(a=>`<button type="button" class="bank-split-chip${s===a.qty?" active":""}" data-split-qty="${a.qty}">${a.label}</button>`).join("")}
    </div>`}function po(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const Es={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let ft="stock",et=null,nt=null,Ts=null,Ne=null,je=null,We=null,Wt=null,Kt=null,Yt=null;const as=new WeakMap;function tt(){return Ne?Promise.resolve(Ne):(Wt||(Wt=ls(()=>import("./socialPanel-CKhAPoJF.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(Ne=e,e))),Wt)}function st(){return je?Promise.resolve(je):(Kt||(Kt=ls(()=>import("./skillingPanel-BM0L8PzS.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(je=e,e))),Kt)}function rt(){return We?Promise.resolve(We):(Yt||(Yt=ls(()=>import("./atlasPanel-BovuMZtk.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(We=e,e))),Yt)}function Bo(){const e=()=>{rt(),st(),tt()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function he(e,s,t,a,p,b){if(as.set(e,{modal:s,ctx:t}),a){b(a,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${o(uo(s))}…</div>`),p().then(f=>{delete e.dataset.lazyLoading;const u=as.get(e);!e.isConnected||!u||u.modal!==s||b(f,e,u.ctx)})}function uo(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function xo(e,s,t){switch(as.set(e,{modal:s,ctx:t}),s){case"character":go(e,t);break;case"inventory":qe(e,t);break;case"bank":ct(e,t);break;case"market":he(e,s,t,We,rt,(a,p,b)=>a.renderMarket(p,b));break;case"talents":Qs(e,t);break;case"jobs":$o(e,t);break;case"quests":vo(e,t);break;case"dialogue":mo(e,t);break;case"quest_complete":ho(e,t);break;case"forge":Us(e,t);break;case"spells":Bt(e,t);break;case"skills":he(e,s,t,je,st,(a,p,b)=>a.renderSkills(p,b));break;case"slayer":he(e,s,t,We,rt,(a,p,b)=>a.renderSlayer(p,b));break;case"world_map":he(e,s,t,We,rt,(a,p,b)=>a.renderWorldMap(p,b));break;case"pets":he(e,s,t,We,rt,(a,p,b)=>a.renderPets(p,b));break;case"cooking":he(e,s,t,je,st,(a,p,b)=>a.renderCooking(p,b));break;case"smithing":he(e,s,t,je,st,(a,p,b)=>a.renderSmithing(p,b));break;case"herblore":he(e,s,t,je,st,(a,p,b)=>a.renderHerblore(p,b));break;case"runecrafting":he(e,s,t,je,st,(a,p,b)=>a.renderRunecrafting(p,b));break;case"skilling_vendor":he(e,s,t,je,st,(a,p,b)=>a.renderSkillingVendor(p,b));break;case"party":he(e,s,t,Ne,tt,(a,p,b)=>a.renderPartyAndPq(p,b));break;case"guild":he(e,s,t,Ne,tt,(a,p,b)=>a.renderGuild(p,b));break;case"friends":he(e,s,t,Ne,tt,(a,p,b)=>a.renderFriends(p,b));break;case"inspect":he(e,s,t,Ne,tt,(a,p,b)=>a.renderInspect(p,b));break;case"trade":he(e,s,t,Ne,tt,(a,p,b)=>a.renderTrade(p,b));break;case"codex":he(e,s,t,We,rt,(a,p,b)=>a.renderCodex(p,b));break;case"chat":he(e,s,t,Ne,tt,(a,p,b)=>a.renderChat(p,b));break;case"merchant":mt(e,t);break;case"settings":Vs(e,t);break}}function Bs(e,s,t){const a=e.equipment[s];if(!a){const f=be(Ds[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${Ae[s]} (Empty)"
        aria-label="${Ae[s]} Empty"
      >
        <img src="${f}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${eo[s]}</span>
      </button>`}const p=ce[a.rarity],b=it(a);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${p.color}"
      style="border-color: ${t?"#ffe07d":p.color};"
      title="${o(a.name)}${a.upgradeLevel>0?` +${a.upgradeLevel}`:""} • ${o(b.label)}"
      aria-label="${o(a.name)} (${o(b.label)})"
    >
      <img src="${be(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${Ke(a,e.classId)}
      ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
    </button>`}function bo(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${Ae[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${Ae[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const a=ce[t.rarity],p=Fe(t),b=t.setId??se[t.templateId]?.setId,f=b?`<span class="set-tag-pill" style="color:${De[b].color}">${o(De[b].name)}</span>`:"";return{borderColor:a.color,html:`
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
            ${t.kind==="equipment"?(()=>{const u=ja(t.minLevel??1);return`<span class="gear-tier-pill" style="border-color:${u.accentColor}77; color:${u.accentColor}">Era ${u.era} · Lv.${u.reqLevel} Tier</span>`})():""}
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?o(t.description):Ce(p)}</div>
      ${lt(t,!0)}
      <div class="item-meta-pills">${Et(t)}${f}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Xt(e,s,t,a){const{html:p,borderColor:b}=bo(s.player,t),f=ss.includes(t)?"right":"left";no("character",a,p,b,f,u=>{u.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{x("character")}),u.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("inventory")}),u.querySelector("[data-unequip]")?.addEventListener("click",()=>{x("character"),s.send({type:"unequip_slot",slot:t})})}),Ue(e,"character")}function go(e,s){const{player:t,compactPhone:a,characterSubTab:p}=s,b=Hs(t),f=pt[t.classId],u=t.subClass?Be[t.subClass]:null,$=zs(t),M=Ca(t).length,k=Ma(t),E=Ea(t.toolBelt).length,w=`
    <div class="talents-tabs char-tabs-3" role="tablist">
      <button type="button" role="tab" aria-selected="${p==="gear"?"true":"false"}" class="talents-tab-btn${p==="gear"?" active":""}" data-char-subtab="gear">${H("sword_cross","px-icon-xs")} Gear</button>
      <button type="button" role="tab" aria-selected="${p==="belt"?"true":"false"}" class="talents-tab-btn${p==="belt"?" active":""}" data-char-subtab="belt">${H("node_anvil","px-icon-xs")} Belt (${E}/7)</button>
      <button type="button" role="tab" aria-selected="${p==="style"?"true":"false"}" class="talents-tab-btn${p==="style"?" active":""}" data-char-subtab="style">${H("sparkle","px-icon-xs")} Style (${M}/${Ft.length})</button>
    </div>
  `;if(p==="belt"){d.activeEquipTooltipOwner==="character"&&x("character");const l=Ta.map(r=>{const c=Ba[r],m=t.toolBelt?.[r],L=m?ce[m.rarity]:null,n=m?se[m.templateId]?.toolTier??1:0;return`
        <div class="belt-slot-card" style="border-color:${m?`${L.color}66`:"rgba(255,255,255,0.1)"}; background:${m?"rgba(28,22,16,0.9)":"rgba(18,14,12,0.52)"};">
          <div class="belt-slot-top">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${m?L.color:"#475569"}; opacity:${m?1:.42}; flex-shrink:0;">
              <img src="${be(m?m.templateId:c.placeholderIcon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="belt-slot-meta">
              <div class="belt-slot-name" style="color:${m?L.color:"var(--ink-muted)"};" title="${o(m?m.name:c.shortLabel)}">
                ${o(m?m.name:c.shortLabel)}
              </div>
              <div class="belt-slot-sub">
                ${m?`${c.skillName} · Tier ${n}`:`Empty ${c.shortLabel} slot`}
              </div>
            </div>
          </div>
          ${m?`<div class="belt-slot-foot">
                   <span style="font-size:0.6rem; color:#86efac; font-weight:700;">Auto-drawn ✓</span>
                   <button type="button" class="btn-secondary btn-xs" data-belt-remove="${r}" title="Move back to Backpack">To Bag</button>
                 </div>`:""}
        </div>`}).join("");e.innerHTML=`
      ${w}
      <div style="font-size:0.68rem; color:var(--ink-muted); margin-bottom:6px; line-height:1.3;">
        Equipped gathering tools auto-draw while skilling — your combat weapon stays equipped. Tap any tool in <strong>Bag</strong> → <strong>To Tool Belt</strong>.
      </div>
      <div class="belt-slot-grid">${l}</div>
    `,e.querySelectorAll("[data-char-subtab]").forEach(r=>{r.addEventListener("click",()=>{s.onSetCharacterSubTab(r.dataset.charSubtab)})}),e.querySelectorAll("[data-belt-remove]").forEach(r=>{r.addEventListener("click",()=>{const c=r.dataset.beltRemove;c&&s.send({type:"tool_belt_remove",slot:c})})});return}if(p==="style"){d.activeEquipTooltipOwner==="character"&&x("character");const l=t.cosmetics?.hairStyle??"classic",r=t.cosmetics?.hairColor??"",c=t.cosmetics?.cloakTint??null,m=t.cosmetics?.titleId??null,L=xa.map(y=>`<button type="button" class="style-chip-btn${l===y.id?" active":""}" data-cosmetic-hair-style="${y.id}">${o(y.label)}</button>`).join(""),n=Ia.map(y=>`<button type="button" class="style-swatch-btn${r===y.hex?" active":""}" data-cosmetic-hair-color="${y.hex??""}" style="background:${y.hex??"#666"};" title="Hair: ${o(y.label)}" aria-label="${o(y.label)}"></button>`).join(""),_=Aa.map(y=>`<button type="button" class="style-swatch-btn${(c??"")===(y.hex??"")?" active":""}${y.hex?"":" is-reset"}" data-cosmetic-cloak="${y.hex??""}" style="${y.hex?`background:${y.hex};`:""}" title="Cloak Dye: ${o(y.label)}" aria-label="${o(y.label)}">${y.hex?"":"↺"}</button>`).join(""),i=[`<button type="button" class="title-badge-btn${m?"":" active"}" data-cosmetic-title="">No Title</button>`,...Ft.map(y=>{const A=y.isUnlocked(t),B=m===y.id;return`
          <button
            type="button"
            class="title-badge-btn${B?" active":""}${A?"":" is-locked"}"
            data-cosmetic-title="${y.id}"
            ${A?"":"disabled"}
            style="${A?`border-color:${y.badgeColor}66;`:""}"
            title="${o(A?`${y.label} — Tap to display above your hero`:`Locked: ${y.unlockHint}`)}"
          >
            <span style="color:${A?y.badgeColor:"var(--ink-muted)"}; font-weight:700;">${A?`«${o(y.label)}»`:`${H("lock","px-icon-xs")} ${o(y.label)}`}</span>
            <small>${A?B?"Equipped ✓":"Equip":o(y.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${w}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${o(t.name)}</strong>
          <div class="item-stats-line">${k?`<span style="color:${k.badgeColor}; font-weight:700;">«${o(k.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${L}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${n}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${_}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${M}/${Ft.length})</h3>
        <div class="titles-grid">${i}</div>
      </div>
    `;const v=e.querySelector("#paper-doll-canvas");v&&qt(v,t),e.querySelectorAll("[data-char-subtab]").forEach(y=>{y.addEventListener("click",()=>{s.onSetCharacterSubTab(y.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(y=>{y.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:y.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(y=>{y.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:y.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(y=>{y.addEventListener("click",()=>{const A=y.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:A||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(y=>{y.addEventListener("click",()=>{const A=y.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:A||null})})});return}!a&&d.activeEquipTooltipOwner==="character"&&x("character");const j=a?ss.map(l=>Bs(t,l,d.inspectedEquipSlot===l)).join(""):ss.map(l=>Cs(t,l)).join(""),D=a?ws.map(l=>Bs(t,l,d.inspectedEquipSlot===l)).join(""):ws.map(l=>Cs(t,l)).join(""),Q=b.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${b.activeSets.map(l=>{const c=De[l.id].tiers.map(m=>`<span class="set-tier-chip ${l.equippedCount>=m.pieces?"active":"inactive"}">(${m.pieces}pc) ${o(m.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${l.color}">${o(l.name)} (${l.equippedCount}/${l.totalPieces})</strong>
                    <div class="set-tier-chips">${c}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",q=Lt.map(l=>`<div class="stat-box"><span>${Ct[l].label}</span><strong>${$[l]}</strong></div>`).join(""),S=["Bossing","Farming","Skilling"],h=(l,r)=>{const c=t.loadouts?.[l]??null,m=c?.name??S[l]??`Set ${l+1}`;d.inspectedLoadoutSlot=l;const L=c?.equipmentNames?Object.entries(c.equipmentNames).filter(([,v])=>!!v):[],n=L.length>0?L.map(([v,y])=>`<div class="loadout-tt-row"><span>${o(Ae[v]??v)}</span><strong>${o(y)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',_=c?.actionBars?.length??0,i=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${l+1}: ${o(m)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${n}</div>
      ${_>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${_} action bar${_===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${o(m)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${c?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${c?"Save &amp; Rename":"Save Current"}</button>
        ${c?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;Re({owner:"character",key:`loadout:${l}`,anchorEl:r,html:i,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${l+1}`,bindEvents:v=>{v.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("character")}),v.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{x("character"),s.send({type:"apply_loadout",slot:l})});const y=v.querySelector("#btn-loadout-tt-save");y?.addEventListener("click",()=>{const B=v.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(c&&y.dataset.confirmed!=="1"){y.dataset.confirmed="1",y.textContent="Confirm Overwrite?",y.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:l,name:B||void 0})});const A=v.querySelector("#btn-loadout-tt-delete");A?.addEventListener("click",()=>{if(A.dataset.confirmed!=="1"){A.dataset.confirmed="1",A.textContent="Confirm Delete?";return}x("character"),s.send({type:"delete_loadout",slot:l})})}})},z=Array.from({length:Pa},(l,r)=>{const c=t.loadouts?.[r]??null,m=c?.name??S[r]??`Set ${r+1}`,L=c?Object.keys(c.equipmentIds??{}).length:0,n=d.activeEquipTooltipOwner==="character"&&d.inspectedLoadoutSlot===r;return`
      <div class="loadout-slot-card${c?" is-saved":""}${n?" is-selected":""}">
        <button
          type="button"
          class="loadout-slot-preview-btn"
          data-inspect-loadout="${r}"
          data-tt-anchor="1"
          data-tt-owner="character"
          title="Tap to preview gear, rename, or delete loadout #${r+1}"
        >
          <div class="loadout-slot-head">
            <span class="loadout-slot-num">${r+1}</span>
            <strong class="loadout-slot-name">${o(m)}</strong>
          </div>
          <div class="loadout-slot-count">${c?`${L} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${r}" ${c?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${r}" data-has-preset="${c?"1":"0"}" title="${c?"Overwrite saved gear & action bars in slot "+(r+1):"Save current worn gear & action bars into slot "+(r+1)}">Save</button>
        </div>
      </div>`}).join(""),F=Os(t);e.innerHTML=`
    ${w}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${a?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${j}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${o(t.guildTag)}]</span> `:""}${o(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level}<span style="opacity:0.65;">/${Ra}</span> ${u?`<span style="color:${u.color}; font-weight:700;">${o(u.name)}</span>`:kt(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${o(f.name)} path)</span>`:o(f.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
              <div class="char-era-strip">
                <span class="char-era-pill" style="border-color:${F.era.color}66; color:${F.era.color};">Era ${F.era.era} · ${o(F.era.name)}</span>
                <span class="char-era-pill">Total Lv.${F.totalLevel}/${F.maxTotalLevel}</span>
              </div>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${Ls(Je.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${D}</div>
        </div>
      </div>
      <div class="char-landscape-right">
        ${Q}
        <div>
          <div class="stats-summary">
            <div class="stat-box"><span>${t.classId==="wizard"?"MAGIC":"ATTACK"}</span><strong>${t.classId==="wizard"?b.magicPower:b.attackPower}</strong></div>
            <div class="stat-box"><span>DEFENSE</span><strong>${b.defense}</strong></div>
            <div class="stat-box"><span>CRIT</span><strong>${b.critChance}%</strong></div>
            <div class="stat-box"><span>${t.classId==="knight"?"MELEE LV":t.classId==="wizard"?"MAGIC LV":"DIST LV"}</span><strong>Lv.${b.primarySkillLevel}</strong></div>
          </div>
        </div>
        <div class="char-core-strip">
          <div class="stats-summary">${q}</div>
          ${(t.unspentAp??0)>0?`<button type="button" class="btn-secondary btn-xs char-ap-cta" data-goto-talents="1">Spend ${t.unspentAp} Stat Pts →</button>`:""}
        </div>
        <div class="loadout-presets-card">
          <div class="loadout-presets-head">
            <strong>Gear Loadout Presets</strong>
            <span>Tap preset to preview, rename, or delete</span>
          </div>
          <div class="loadout-presets-grid">${z}</div>
        </div>
      </div>
    </div>
  `;const U=e.querySelector("#paper-doll-canvas");if(U&&qt(U,t),e.querySelectorAll("[data-char-subtab]").forEach(l=>{l.addEventListener("click",()=>{s.onSetCharacterSubTab(l.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",l=>{const r=oo(t.classId),c=r.indexOf(Je.pose);Je.pose=r[(c+1)%r.length],l.currentTarget.textContent=`Pose: ${Ls(Je.pose)}`,U&&qt(U,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Je.flip=!Je.flip,U&&qt(U,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(l=>{l.addEventListener("click",r=>{r.stopPropagation();const c=l.dataset.inspectSlot;if(d.inspectedEquipSlot===c&&d.activeEquipTooltipOwner==="character"){x("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(m=>{const L=m===l;m.classList.toggle("is-selected",L),L?m.style.borderColor="#ffe07d":m.dataset.baseBorderColor?m.style.borderColor=m.dataset.baseBorderColor:m.style.removeProperty("border-color")}),d.inspectedEquipSlot=c,Xt(e,s,c,l)})}),a&&d.inspectedEquipSlot&&d.activeEquipTooltipOwner==="character"){const l=e.querySelector(`[data-inspect-slot="${d.inspectedEquipSlot}"]`);if(l){const r=l.getBoundingClientRect();r.width>0&&r.height>0?Xt(e,s,d.inspectedEquipSlot,l):requestAnimationFrame(()=>{d.inspectedEquipSlot&&l.isConnected&&Xt(e,s,d.inspectedEquipSlot,l)})}else x("character")}e.querySelectorAll("[data-unequip]").forEach(l=>{l.addEventListener("click",()=>s.send({type:"unequip_slot",slot:l.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(l=>{l.addEventListener("click",()=>{const r=Number(l.dataset.inspectLoadout);Number.isFinite(r)&&(d.activeEquipTooltipOwner==="character"&&d.activeEquipTooltipKey===`loadout:${r}`?x("character"):h(r,l))})}),e.querySelectorAll("[data-save-loadout]").forEach(l=>{l.addEventListener("click",()=>{const r=Number(l.dataset.saveLoadout);if(Number.isFinite(r)){if(l.dataset.hasPreset==="1"&&l.dataset.confirmed!=="1"){l.dataset.confirmed="1",l.textContent="Overwrite?",l.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:r})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(l=>{l.addEventListener("click",()=>{const r=Number(l.dataset.applyLoadout);Number.isFinite(r)&&(x("character"),s.send({type:"apply_loadout",slot:r}))})})}function qe(e,s){const{player:t,compactPhone:a,isBankOpen:p}=s,[b,f]=Dt(t),u=t.questItems??[],$=d.bagSearchQuery.trim().toLowerCase(),M=d.bagSubTab,k=Ns(t.resourcePouches),E=t.inventory.length>=vs,w=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${M==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${M==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Bag</span>
        <span class="bag-inv-tab-pill" style="${E?"color:#fca5a5; border-color:rgba(248,113,113,0.6);":""}">${t.inventory.length}/${vs}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${M==="pouches"?"true":"false"}"
        class="bag-inv-tab-btn${M==="pouches"?" active":""}"
        data-bag-subtab="pouches"
      >
        <span>Pouches</span>
        <span class="bag-inv-tab-pill">${k}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${M==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${M==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${H("scroll","px-icon-xs")} Quest</span>
        ${u.length>0?`<span class="bag-inv-tab-pill">${u.length}</span>`:""}
      </button>
    </div>
  `,j=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(q=>{q.addEventListener("click",()=>{const S=q.dataset.bagSubtab;!S||S===d.bagSubTab||(d.bagSubTab=S,x("inventory"),qe(e,s))})})};if(M==="pouches"){const q=Da.map(S=>{const h=Fa[S],z=t.skills?.[h.skillKey]?.level??1,{capacity:F,nextTierLevel:U,nextCapacity:l}=Ua(z),r=Va(t.resourcePouches,S),c=Math.min(100,Math.round(r/Math.max(1,F)*100)),m=Object.entries(t.resourcePouches?.[S]??{}).filter(([,n])=>n>0),L=m.length>0?m.map(([n,_])=>{const i=se[n],v=i?ce[i.defaultRarity??"common"].color:"#e2e8f0";return`
                  <span class="cook-ing-chip ok" style="border-color:${v}66; color:${v};">
                    <img src="${be(n)}" alt="" class="cook-ing-icon" draggable="false" />
                    ${o(i?.name??n)} ×${_}
                  </span>`}).join(""):`<span style="font-size:0.66rem; color:var(--ink-muted);">Empty — auto-fills when ${h.skillLabel.toLowerCase()}!</span>`;return`
        <div class="panel-card" style="padding:7px 9px; border-color:${h.color}55; display:flex; flex-direction:column; gap:5px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
            <strong style="color:${h.color}; font-size:0.78rem;">${o(h.name)} <span style="color:#f8fafc;">(${r}/${F})</span></strong>
            <span style="font-size:0.64rem; color:var(--ink-muted);">${h.skillLabel} Lv.${z}${U?` · Lv.${U} → ${l} cap`:" · MAX cap"}</span>
          </div>
          <div class="skill-xp-track" style="height:5px;">
            <div class="skill-xp-fill" style="width:${c}%; background:${h.color};"></div>
          </div>
          <div class="cook-ing-row" style="margin:0;">${L}</div>
          <div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:2px;">
            ${p?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-bank="${S}" ${r===0?"disabled":""}>Deposit to Bank (${r})</button>`:""}
            <button type="button" class="btn-secondary btn-xs" data-pouch-empty="${S}" ${r===0?"disabled":""}>Empty to Bag</button>
          </div>
        </div>`}).join("");e.innerHTML=`
      ${w}
      <div style="display:flex; flex-direction:column; gap:6px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
          <span style="font-size:0.66rem; color:var(--ink-muted);">Auto-fills on gather • Feeds Cooking &amp; Smithing • Tools live in <strong>Character → Belt</strong></span>
          ${p?'<button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-skilling-deposit-raw">Deposit All Raw</button>':""}
        </div>
        ${q}
      </div>
    `,j(),e.querySelectorAll("[data-pouch-empty]").forEach(S=>{S.addEventListener("click",()=>{const h=S.dataset.pouchEmpty;h&&s.send({type:"pouch_empty_to_bag",pouch:h})})}),e.querySelectorAll("[data-pouch-bank]").forEach(S=>{S.addEventListener("click",()=>{const h=S.dataset.pouchBank;h&&s.send({type:"pouch_deposit_bank",pouch:h})})}),e.querySelector("#btn-skilling-deposit-raw")?.addEventListener("click",()=>{s.send({type:"bank_deposit_resources"})});return}if(M==="quest"){const q=(h,z)=>{const F=h.quantity>1?` ×${h.quantity}`:"",U=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${be(h.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${o(h.name)}${F}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${o(h.description)}</div>
      `;d.inspectedBagItemId=null,d.inspectedQuestPouchId=h.id,Re({owner:"inventory",key:`qp:${h.id}`,anchorEl:z,html:U,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:h.name,bindEvents:l=>{l.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")})}})},S=u.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:a||p?`<div class="compact-icon-grid">${u.map(h=>{const z=d.inspectedQuestPouchId===h.id&&d.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${z?" is-selected":""}"
                    data-inspect-qp="${h.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="#d6a84c"
                    style="border-color:${z?"#ffe07d":"#d6a84c"};"
                    title="${o(h.name)} • Quest Item (Cannot be banked)"
                    aria-label="${o(h.name)} (Quest Item)"
                  >
                    <img src="${be(h.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    ${h.quantity>1?`<span class="compact-tile-qty">×${h.quantity}</span>`:""}
                  </button>`}).join("")}</div>`:`<div class="quest-inv-list">${u.map(h=>`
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
      ${w}
      ${p?`<div class="quest-inv-nonbank-banner" role="status">
               ${H("lock","px-icon-xs")}
               <span>Quest items stay in your Quest tab and cannot be banked.</span>
             </div>`:`<div class="quest-inv-header">
               <h3 class="section-heading" style="margin:0;">Quest Items</h3>
               <span class="quest-inv-note">Separate from Bag • Cannot be banked, sold, or traded</span>
             </div>`}
      ${S}
    `,j(),Ue(e,"inventory"),e.querySelectorAll("[data-inspect-qp]").forEach(h=>{h.addEventListener("click",()=>{const z=h.dataset.inspectQp;if(d.activeEquipTooltipOwner==="inventory"&&d.activeEquipTooltipKey===`qp:${z}`){x("inventory");return}const F=u.find(U=>U.id===z);F&&q(F,h)})}),d.activeEquipTooltipOwner==="inventory"&&d.inspectedQuestPouchId){const h=u.find(F=>F.id===d.inspectedQuestPouchId),z=h?e.querySelector(`[data-inspect-qp="${h.id}"]`):null;h&&z?q(h,z):x("inventory")}return}const D=(q,S)=>{if(q.kind==="quest")return!1;if(S&&d.bagRarityFilter!=="all"){const h=ys.indexOf(d.bagRarityFilter);if(ys.indexOf(q.rarity)<h)return!1}return $?q.name.toLowerCase().includes($)||q.description.toLowerCase().includes($)||q.rarity.toLowerCase().includes($):!0};if(p){const q=s.bankVaultTab==="shared",S=new Set(t.inventory.filter(n=>!n.locked&&n.kind!=="quest").map(n=>n.id));for(const n of Array.from(fe))S.has(n)||fe.delete(n);const h=(n,_)=>{const i=ce[n.rarity],v=n.kind==="equipment"?Fe(n):{},y=n.kind==="equipment"?Ce(v):o(n.description),A=n.quantity>1?` ×${n.quantity}`:"",B=n.upgradeLevel>0?` +${n.upgradeLevel}`:"",G=n.kind==="equipment"&&n.slot?ot(t,v,n.slot,!0):"",P=Math.max(1,Math.min(n.quantity,xe.get(`bag:${n.id}`)??n.quantity));xe.set(`bag:${n.id}`,P);const J=q?dt(n,P):0,R=!q||t.gold>=J,re=`
        <div class="equip-tooltip-head">
          ${Le(n.templateId,n.rarity,{upgradeLevel:n.upgradeLevel,quantity:n.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${i.color}">${n.locked?`${H("lock","px-icon-xs")} `:""}${o(n.name)}${B}${A}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Pe(n,t)}
              <span class="item-rarity-pill" style="color:${i.color}">${i.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${y}</div>
        ${G}
        ${lt(n,!0)}
        ${n.locked?"":Fs(n.quantity,P)}
        ${q&&!n.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${R?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${J}g</strong>${R?"":` (Have ${t.gold}g)`}</div>`:""}
        ${n.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${n.id}">${H("unlock","px-icon-xs")} Unlock</button>
               </div>`:q?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${n.id}" ${R?"":"disabled"}>
                     Send${n.quantity>1?` ×${P}`:""} to Shared Vault (-${J}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${n.id}">Deposit${n.quantity>1?` ×${P}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${n.id}" title="Lock item so Deposit All keeps it safe">${H("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;Re({owner:"inventory",key:`bank-bag:${n.id}`,anchorEl:_,html:re,borderColor:i.color,preferredSide:"vertical",ariaLabel:n.name,highlightAnchor:!!(n.locked||q),bindEvents:Y=>{let W=P;const ae=le=>{if(W=Math.max(1,Math.min(n.quantity,le)),xe.set(`bag:${n.id}`,W),Y.querySelectorAll("[data-split-qty]").forEach(de=>{de.classList.toggle("active",Number(de.dataset.splitQty)===W)}),q){const de=dt(n,W),Se=t.gold>=de,pe=Y.querySelector("[data-tt-fee-line]");pe&&(pe.style.color=Se?"#fde68a":"#fca5a5",pe.innerHTML=`${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${de}g</strong>${Se?"":` (Have ${t.gold}g)`}`);const ve=Y.querySelector("[data-tt-shared-deposit]");ve&&(ve.disabled=!Se,ve.textContent=`Send${n.quantity>1?` ×${W}`:""} to Shared Vault (-${de}g)`)}else{const de=Y.querySelector("[data-tt-deposit]");de&&(de.textContent=`Deposit${n.quantity>1?` ×${W}`:""}`)}};Y.querySelectorAll("[data-split-qty]").forEach(le=>{le.addEventListener("click",()=>{ae(Number(le.dataset.splitQty))})}),Y.querySelector("[data-close-tt]")?.addEventListener("click",()=>{fe.delete(n.id),x("inventory"),qe(e,s)}),Y.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{fe.delete(n.id),xe.delete(`bag:${n.id}`),x("inventory"),s.send({type:"bank_deposit",itemId:n.id,quantity:W})}),Y.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{fe.delete(n.id),xe.delete(`bag:${n.id}`),x("inventory"),s.send({type:"shared_bank_deposit",itemId:n.id,quantity:W})}),Y.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{fe.delete(n.id),x("inventory"),s.send({type:"toggle_lock_item",itemId:n.id})})}})},z=t.inventory.filter(n=>D(n,!1)),F=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':z.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${o(d.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${z.map(n=>{const _=ce[n.rarity],i=it(n),v=!q&&fe.has(n.id),y=q?` • Transfer Fee ${dt(n,n.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${v?" is-bank-picked":""}${n.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${n.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${_.color}"
                    style="border-color:${v?"#4ade80":_.color};"
                    title="${o(n.name)} • ${o(i.label)}${y}${n.locked?" (Locked)":""}"
                    aria-label="${o(n.name)} (${o(i.label)})"
                  >
                    <img src="${be(n.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${v?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${n.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${n.upgradeLevel>0?`<span class="compact-tile-upg">+${n.upgradeLevel}</span>`:""}
                    ${n.quantity>1?`<span class="compact-tile-qty">×${n.quantity}</span>`:Ke(n,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,U=fe.size,l=S.size,r=!!$,c=d.bagSearchOpen||r,m='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>';e.innerHTML=`
      ${w}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${q?"Shared Vault":"Banking"}</span>
        <span class="bank-mode-meta">${q?`${H("coin","px-icon-xs")} ${t.gold}g`:`${H("lock","px-icon-xs")} Locked safe`}</span>
        <button type="button" id="btn-bag-search-toggle" class="bag-search-toggle-btn${c?" is-active":""}" title="${c?"Hide search":"Search bag"}" aria-label="Search Backpack" aria-expanded="${c?"true":"false"}">
          ${m}${r?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
        </button>
      </div>
      ${c?`<div class="bag-search-bar">
               <input
                 id="bag-search-input"
                 class="bag-search-input"
                 type="text"
                 placeholder="Search bag..."
                 value="${o(d.bagSearchQuery)}"
                 aria-label="Search Backpack"
               />
               ${d.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
             </div>`:""}
      ${F}
      ${q?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${U>0?`<strong>${U}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${U>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${U===0?"disabled":""}>
                   ${U>0?`Deposit (${U})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${l===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${l})
                 </button>
               </div>
             </div>`}
    `,j(),Ue(e,"inventory"),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{c?(d.bagSearchOpen=!1,d.bagSearchQuery=""):d.bagSearchOpen=!0,x("inventory"),qe(e,s),d.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const L=e.querySelector("#bag-search-input");if(L?.addEventListener("input",()=>{const n=L.selectionStart??L.value.length;d.bagSearchQuery=L.value,x("inventory"),qe(e,s);const _=e.querySelector("#bag-search-input");_&&(_.focus(),_.setSelectionRange(n,n))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{d.bagSearchQuery="",x("inventory"),qe(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(n=>{n.addEventListener("click",()=>{const _=n.dataset.bankBagTile,i=t.inventory.find(A=>A.id===_);if(!i)return;if(q||i.locked){d.activeEquipTooltipOwner==="inventory"&&d.activeEquipTooltipKey===`bank-bag:${_}`?x("inventory"):h(i,n);return}fe.has(_)?fe.delete(_):fe.add(_);const v=e.closest(".rpg-window-scroll"),y=v?.scrollTop??0;if(qe(e,s),v&&(v.scrollTop=y),fe.size===1){const[A]=Array.from(fe),B=t.inventory.find(P=>P.id===A),G=e.querySelector(`[data-bank-bag-tile="${A}"]`);B&&G&&h(B,G)}else x("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{fe.clear(),x("inventory"),qe(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const n=Array.from(fe);n.length!==0&&(fe.clear(),x("inventory"),n.length===1?s.send({type:"bank_deposit",itemId:n[0]}):s.send({type:"bank_deposit_batch",itemIds:n}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{fe.clear(),x("inventory"),s.send({type:"bank_deposit_all"})}),d.activeEquipTooltipOwner==="inventory"&&d.activeEquipTooltipKey?.startsWith("bank-bag:")){const n=d.activeEquipTooltipKey.slice(9),_=t.inventory.find(v=>v.id===n),i=_?e.querySelector(`[data-bank-bag-tile="${n}"]`):null;_&&i&&(q||_.locked||fe.size===1)?h(_,i):x("inventory")}return}if(a){const q=(r,c)=>{const m=ce[r.rarity],L=r.kind==="equipment"?Fe(r):{},n=r.kind==="equipment"?Ce(L):o(r.description),_=r.quantity>1?` ×${r.quantity}`:"",i=r.upgradeLevel>0?` +${r.upgradeLevel}`:"",v=r.kind==="tool"?"Tool • Weapon":m.label,y=se[r.templateId],A=r.kind==="consumable"&&!!(y?.healHp||y?.healMp||y?.foodBuff),B=A&&b===r.templateId,G=A&&f===r.templateId,P=r.reqStats??y?.reqStats,J=gt(t,r),R=J.ok&&r.kind==="equipment"&&P?`<div class="item-req-line met">Req: ${Lt.filter(pe=>(P[pe]??0)>0).map(pe=>`${P[pe]} ${Ct[pe].label}`).join(" • ")} ✓</div>`:"",re=J.ok?R:J.reasons.map(pe=>`<div class="item-req-line unmet">! ${o(pe)}</div>`).join(""),Y=r.setId??y?.setId,W=Y?`<span class="set-tag-pill" style="color:${De[Y].color}">${o(De[Y].name)} Set</span>`:"",ae=Et(r),le=r.kind==="equipment"&&r.slot?ot(t,L,r.slot,!0):"",de=J.isEquippable,Se=`
        <div class="equip-tooltip-head">
          ${Le(r.templateId,r.rarity,{upgradeLevel:r.upgradeLevel,quantity:r.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${m.color}">${r.locked?`${H("lock","px-icon-xs")} `:""}${o(r.name)}${i}${_}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Pe(r,t)}
              <span class="item-rarity-pill" style="color:${m.color}">${v}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${n}</div>
        ${le}
        ${lt(r,!1)}
        ${re}
        ${ae||W?`<div class="item-meta-pills">${ae}${W}</div>`:""}
        <div class="equip-tooltip-actions">
          ${ms(r.templateId)?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-stow-tool="${r.id}">To Tool Belt</button>`:""}
          ${de?`<button type="button" class="btn-primary btn-xs${J.ok?"":" is-equip-blocked"}" data-equip="${r.id}">Equip</button>`:""}
          ${r.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${r.id}">Use</button>`:""}
          ${A?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${B?" is-bound":""}" data-bind-quick="0:${r.templateId}">${B?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${A?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${G?" is-bound":""}" data-bind-quick="1:${r.templateId}">${G?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${r.locked?" is-locked":""}" data-toggle-lock="${r.id}" title="${r.locked?"Unlock item":"Lock item to prevent selling or trading"}">${r.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${r.id}" ${r.locked?'disabled title="Unlock item first"':""}>Sell (${r.sellValue+r.upgradeLevel*15}g)</button>
        </div>
      `;d.inspectedQuestPouchId=null,d.inspectedBagItemId=r.id,Re({owner:"inventory",key:`bag:${r.id}`,anchorEl:c,html:Se,borderColor:m.color,preferredSide:"left",ariaLabel:r.name,bindEvents:pe=>{pe.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")}),pe.querySelector("[data-stow-tool]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"tool_belt_stow",itemId:r.id})}),pe.querySelector("[data-equip]")?.addEventListener("click",()=>{const ve=gt(t,r);if(!ve.ok){qs(r,ve.reasons);return}x("inventory"),s.send({type:"equip_item",itemId:r.id})}),pe.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:r.id})}),pe.querySelectorAll("[data-bind-quick]").forEach(ve=>{ve.addEventListener("click",()=>{const[Ve,Ye]=ve.dataset.bindQuick.split(":"),Qe=Number(Ve),ge=[...Dt(t)];(Qe===0||Qe===1)&&(ge[Qe]=Ye,s.send({type:"set_quick_consumables",slots:ge}))})}),pe.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:r.id})}),pe.querySelector("[data-sell]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"sell_item",itemId:r.id})})}})},S=!!($||d.bagRarityFilter!=="all"),h=d.bagSearchOpen||S,z='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',F=h?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${o(d.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${d.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(r=>{const c=r==="all"?"All":`${ce[r].label}+`;return`<button type="button" class="bag-rarity-pill${d.bagRarityFilter===r?" active":""}" data-bag-rarity-filter="${r}">${c}</button>`}).join("")}
        </div>
      </div>
    `:"",U=t.inventory.filter(r=>D(r,!0)),l=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':U.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${U.map(r=>{const c=ce[r.rarity],m=se[r.templateId],L=it(r),n=r.kind==="consumable"&&!!(m?.healHp||m?.healMp||m?.foodBuff),_=n&&b===r.templateId?"Q":n&&f===r.templateId?"E":"",i=gt(t,r),v=i.isEquippable&&!i.ok,y=d.inspectedBagItemId===r.id&&d.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${y?" is-selected":""}${r.locked?" is-item-locked":""}"
                    data-inspect-bag="${r.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${c.color}"
                    style="border-color:${y?"#ffe07d":c.color};"
                    title="${o(r.name)} • ${o(L.label)}${r.locked?" (Locked)":""}"
                    aria-label="${o(r.name)} (${o(L.label)})"
                  >
                    <img src="${be(r.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${_?`<span class="compact-tile-key">${_}</span>`:v?'<span class="compact-tile-warn">!</span>':""}
                    ${r.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${r.upgradeLevel>0?`<span class="compact-tile-upg">+${r.upgradeLevel}</span>`:""}
                    ${r.quantity>1?`<span class="compact-tile-qty">×${r.quantity}</span>`:Ke(r,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${w}
      <div class="bag-toolbar-row">
        ${yt(t,!0)}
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
            ${z}${S?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${F}
      ${$t(t)}
      ${l}
    `,Ue(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(r=>{r.addEventListener("click",()=>{const c=r.dataset.inspectBag;if(d.activeEquipTooltipOwner==="inventory"&&d.activeEquipTooltipKey===`bag:${c}`){x("inventory");return}const m=t.inventory.find(L=>L.id===c);m&&q(m,r)})}),d.activeEquipTooltipOwner==="inventory"&&d.inspectedBagItemId){const r=t.inventory.find(m=>m.id===d.inspectedBagItemId),c=r?e.querySelector(`[data-inspect-bag="${r.id}"]`):null;r&&c?q(r,c):x("inventory")}}else{const q=!!($||d.bagRarityFilter!=="all"),S=d.bagSearchOpen||q,h='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',z=S?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${o(d.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${d.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(l=>{const r=l==="all"?"All":`${ce[l].label}+`;return`<button type="button" class="bag-rarity-pill${d.bagRarityFilter===l?" active":""}" data-bag-rarity-filter="${l}">${r}</button>`}).join("")}
        </div>
      </div>
    `:"",F=t.inventory.filter(l=>D(l,!0)),U=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':F.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':F.map(l=>{const r=ce[l.rarity],c=l.kind==="equipment"?Fe(l):{},m=l.kind==="equipment"?Ce(c):o(l.description),L=l.quantity>1?` ×${l.quantity}`:"",n=l.upgradeLevel>0?` +${l.upgradeLevel}`:"",_=l.kind==="tool"?"Tool • Belt":r.label,i=se[l.templateId],v=l.kind==="consumable"&&!!(i?.healHp||i?.healMp||i?.foodBuff),y=v&&b===l.templateId,A=v&&f===l.templateId,B=l.reqStats??i?.reqStats,G=gt(t,l),P=G.ok&&l.kind==="equipment"&&B?`<div class="item-req-line met">Req: ${Lt.filter(le=>(B[le]??0)>0).map(le=>`${B[le]} ${Ct[le].label}`).join(" • ")} ✓</div>`:"",J=G.ok?P:G.reasons.map(le=>`<div class="item-req-line unmet">! ${o(le)}</div>`).join(""),R=l.setId??i?.setId,re=R?`<span class="set-tag-pill" style="color:${De[R].color}">${o(De[R].name)} Set</span>`:"",Y=Et(l),W=l.kind==="equipment"&&l.slot?ot(t,c,l.slot,!1):"",ae=G.isEquippable;return`
                  <div class="item-card item-card-with-sprite${l.locked?" item-card-locked":""}" style="border-color: ${r.color}44">
                    ${Le(l.templateId,l.rarity,{upgradeLevel:l.upgradeLevel,quantity:l.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${r.color}">${l.locked?`${H("lock","px-icon-xs")} `:""}${o(l.name)}${n}${L}</span>
                        <span class="item-card-pills">
                          ${Pe(l,t)}
                          <span class="item-rarity-pill" style="color: ${r.color}">${_}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${m}</div>
                      ${W}
                      ${lt(l)}
                      ${J}
                      ${Y||re?`<div class="item-meta-pills">${Y}${re}</div>`:""}
                      <div class="item-actions">
                        ${ms(l.templateId)?`<button type="button" class="btn-primary bank-btn-emerald" data-stow-tool="${l.id}">To Tool Belt</button>`:""}
                        ${ae?`<button type="button" class="btn-secondary${G.ok?"":" is-equip-blocked"}" data-equip="${l.id}">Equip</button>`:""}
                        ${l.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${l.id}">Use</button>`:""}
                        ${v?`<button type="button" class="btn-secondary btn-bind-slot${y?" is-bound":""}" data-bind-quick="0:${l.templateId}">${y?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${v?`<button type="button" class="btn-secondary btn-bind-slot${A?" is-bound":""}" data-bind-quick="1:${l.templateId}">${A?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${l.locked?" is-locked":""}" data-toggle-lock="${l.id}" title="${l.locked?"Unlock item":"Lock item to protect from selling & trading"}">${l.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${l.id}" ${l.locked?'disabled title="Unlock item first"':""}>Sell (${l.sellValue+l.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${w}
      <div class="bag-toolbar-row">
        ${yt(t,!1)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${S?" is-active":""}"
            title="${S?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${S?"true":"false"}"
          >
            ${h}${q?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${z}
      ${$t(t)}
      <div style="display:flex; flex-direction:column; gap:7px;">${U}</div>
    `}j(),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{d.bagSearchOpen||!!(d.bagSearchQuery.trim()||d.bagRarityFilter!=="all")?(d.bagSearchOpen=!1,d.bagSearchQuery="",d.bagRarityFilter="all"):d.bagSearchOpen=!0,x("inventory"),qe(e,s),d.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const Q=e.querySelector("#bag-search-input");Q?.addEventListener("input",()=>{const q=Q.selectionStart??Q.value.length;d.bagSearchQuery=Q.value,x("inventory"),qe(e,s);const S=e.querySelector("#bag-search-input");S&&(S.focus(),S.setSelectionRange(q,q))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{d.bagSearchQuery="",x("inventory"),qe(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(q=>{q.addEventListener("click",()=>{const S=q.dataset.bagRarityFilter;S&&(d.bagRarityFilter=S,x("inventory"),qe(e,s))})}),Mt(e,s,()=>qe(e,s)),e.querySelectorAll("[data-stow-tool]").forEach(q=>{q.addEventListener("click",()=>s.send({type:"tool_belt_stow",itemId:q.dataset.stowTool}))}),e.querySelectorAll("[data-toggle-lock]").forEach(q=>{q.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:q.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(q=>{q.addEventListener("click",()=>{const S=q.dataset.equip,h=t.inventory.find(z=>z.id===S);if(h){const z=gt(t,h);if(!z.ok){qs(h,z.reasons);return}}s.send({type:"equip_item",itemId:S})})}),e.querySelectorAll("[data-use]").forEach(q=>{q.addEventListener("click",()=>s.send({type:"use_item",itemId:q.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(q=>{q.addEventListener("click",()=>{const[S,h]=q.dataset.bindQuick.split(":"),z=Number(S),F=[...Dt(t)];(z===0||z===1)&&(F[z]=h,s.send({type:"set_quick_consumables",slots:F}))})}),e.querySelectorAll("[data-sell]").forEach(q=>{q.addEventListener("click",()=>s.send({type:"sell_item",itemId:q.dataset.sell}))})}function Us(e,s){const{player:t,compactPhone:a}=s,p=[];for(const S of Object.values(t.equipment))S&&p.push({item:S,equipped:!0});for(const S of t.inventory)S.kind==="equipment"&&p.push({item:S,equipped:!1});const b=t.inventory.find(S=>S.templateId==="starlight_stone")?.quantity??0,f=t.inventory.find(S=>S.templateId==="safe_charm")?.quantity??0,u=p.find(S=>S.item.id===s.selectedForgeItemId)?.item??p[0]?.item??null,$=u?ga(u.upgradeLevel):null,M=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${o(s.lastUpgradeResult.message)}</div>`:"",k=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${o(s.lastScrollResult.message)}</div>`:"";let E='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',w="";if(u){const S=ce[u.rarity],h=Fe(u),z=$?Fe({...u,upgradeLevel:u.upgradeLevel+1}):h,F=se[u.templateId],U=typeof u.scrollSlotsRemaining=="number"?u.scrollSlotsRemaining:F?As(F):5,l=u.scrollSuccesses??0,r=$!==null&&t.gold>=$.goldCost&&b>=$.stoneCost;E=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${Le(u.templateId,u.rarity,{upgradeLevel:u.upgradeLevel,compact:a,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${S.color}; font-size:${a?"0.84rem":"0.95rem"};">
                ${o(u.name)} +${u.upgradeLevel} ${$?`→ +${$.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${Pe(u,t)}
                <span class="item-rarity-pill" style="color:${S.color}">${S.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${Ce(h)}</div>
            ${$?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${$.targetLevel}):</strong> ${Ce(z)}</div>`:""}
            ${u.slot&&t.equipment[u.slot]?.id!==u.id?ot(t,h,u.slot,a):""}
            ${lt(u,a)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${U}${l>0?` • Passed ×${l}`:""}</span>
              ${u.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${u.imbuedRune.color}; color:${u.imbuedRune.color};">◆ ${o(u.imbuedRune.name)} (${Ce(u.imbuedRune.stats)})</span>`:""}
            </div>
          </div>
        </div>
        ${$?`
          <div class="forge-odds-row">
            <div class="stat-box"><span>SUCCESS</span><strong>${Math.round($.successRate*100)}%</strong></div>
            <div class="stat-box"><span>GOLD</span><strong>${$.goldCost}g</strong></div>
            <div class="stat-box"><span>STONES</span><strong>${$.stoneCost} / ${b}</strong></div>
          </div>
          ${$.downgradeOnFail?`<label class="forge-checkbox">
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${f<1?"disabled":""} />
                  Use Warding Charm (${f} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${r?"":"disabled"}>
            Temper to +${$.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${fa}) Achieved!</div>`}
        ${(()=>{const m=u.slot?t.equipment[u.slot]?.id===u.id:!1,L=u.rarity==="rare"||u.rarity==="epic"||u.rarity==="mythic",n=L&&t.gold>=Rt&&b>=1,_=m?null:va(u),i=!!(_&&!u.locked),v=et===u.id,y=t.skills?.runecrafting?.level??1,A=Object.values(ma).map(G=>{const P=t.inventory.find(R=>R.templateId===G.templateId)?.quantity??0,J=P>0&&y>=G.reqRunecraftingLevel&&t.gold>=Ht;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${G.templateId}" ${J?"":"disabled"} title="${o(G.summary)} • Requires Runecrafting Lv.${G.reqRunecraftingLevel} & ${Ht}g">
                ◆ ${o(G.name)} (×${P})
              </button>`}).join(""),B=_?`+${_.stones} Stone${_.stones===1?"":"s"}, +${_.essence} Essence, +${_.gold}g`:m?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${n?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${Rt}g (+35 Smithing XP)">
                  ${H("hammer","px-icon-xs")} Reforge (${Rt}g + 1 Stone)
                </button>
                <button type="button" class="${v?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${i?"":"disabled"} title="${o(B)}${u.locked?" (Unlock item first)":""}">
                  ${H("sparkle","px-icon-xs")} ${u.locked?"Locked (Salvage)":v&&_?`Confirm Salvage (${_.stones}S / ${_.essence}E / ${_.gold}g)`:_?`Salvage (+${_.stones} Stone, +${_.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${A}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${L?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${o(B)}. Rune Imbues cost ${Ht}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const c=(m,L)=>{const n=se[m],_=n?.scrollSpec;if(!n||!_)return;const i=t.inventory.find(G=>G.templateId===m)?.quantity??0,v=!_.targetSlots||(u.slot?_.targetSlots.includes(u.slot):!1),y=v&&U>0&&i>0,A=ce[n.defaultRarity??"common"];d.inspectedForgeScrollId=m;const B=`
        <div class="equip-tooltip-head">
          ${Le(n.id,n.defaultRarity??"common",{quantity:i>0?i:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${A.color}">${o(n.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(_.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${i}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${Ce(_.stats)}${_.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${v?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${_.targetSlots?.join("/")}</div>`}
        ${U<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${n.id}" ${y?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Re({owner:"forge",key:`forge-scroll:${m}`,anchorEl:L,html:B,borderColor:A.color,preferredSide:"right",ariaLabel:n.name,bindEvents:G=>{G.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("forge")}),G.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const P=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:u.id,scrollTemplateId:m,useSafeCharm:!!(P?.checked??s.useSafeCharm)})})}})};if(a){const m=ds.map(L=>{const n=se[L],_=n?.scrollSpec;if(!n||!_)return"";const i=t.inventory.find(B=>B.templateId===L)?.quantity??0,v=!_.targetSlots||(u.slot?_.targetSlots.includes(u.slot):!1),y=ce[n.defaultRarity??"common"],A=d.activeEquipTooltipOwner==="forge"&&d.inspectedForgeScrollId===L;return`
          <button
            type="button"
            class="compact-icon-tile${A?" is-selected":""}${!v||i===0?" is-dimmed":""}"
            data-inspect-scroll="${L}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${y.color}"
            style="border-color:${A?"#ffe07d":y.color};"
            title="${o(n.name)}"
          >
            <img src="${be(n.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(_.successRate*100)}%</span>
            <span class="compact-tile-qty">×${i}</span>
          </button>`}).join("");w=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${U} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${f>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${f})
                </label>`:""}
          <div class="compact-icon-grid">${m}</div>
        </div>`}else{const m=ds.map(L=>{const n=se[L],_=n?.scrollSpec;if(!n||!_)return"";const i=t.inventory.find(B=>B.templateId===L)?.quantity??0,v=!_.targetSlots||(u.slot?_.targetSlots.includes(u.slot):!1),y=v&&U>0&&i>0,A=ce[n.defaultRarity??"common"];return`
          <div class="scroll-apply-card${v?"":" scroll-incompatible"}" style="border-color:${A.color}44;">
            ${Le(n.id,n.defaultRarity??"common",{quantity:i>0?i:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${A.color}; font-size:0.77rem;">${o(n.name)}</strong>
                <span class="item-rarity-pill">${Math.round(_.successRate*100)}% • ×${i}</span>
              </div>
              <div class="item-stats-line">${Ce(_.stats)}${_.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${v?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${_.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${L}" ${y?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");w=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${U} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${f>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${f} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${m}</div>
        </div>`}e.__openForgeScrollTooltip=c}const j=`
    <div>
      <h3 class="section-heading">${a?`Pick Gear (${p.length})`:`Select Equipment (${p.length})`}</h3>
      <div class="compact-icon-grid">
        ${p.map(({item:S,equipped:h})=>{const z=ce[S.rarity],F=u?.id===S.id;return`
              <button
                type="button"
                class="compact-icon-tile${F?" is-selected":""}"
                data-pick-forge="${S.id}"
                style="border-color:${F?"#ffe07d":z.color};"
                title="${o(S.name)}${S.upgradeLevel>0?` +${S.upgradeLevel}`:""}${h?" (Equipped)":" (Bag)"}"
              >
                <img src="${be(S.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${h?'<span class="compact-tile-key">EQ</span>':""}
                ${S.upgradeLevel>0?`<span class="compact-tile-upg">+${S.upgradeLevel}</span>`:""}
                ${Ke(S,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${b}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${f}</strong></span>
    </div>
    ${M}
    ${k}
    ${j}
    ${E}
    ${w}
  `,Ue(e,"forge");const D=e.querySelector("#forge-charm-toggle"),Q=e.querySelector("#scroll-charm-toggle");D?.addEventListener("change",()=>s.onToggleSafeCharm(D.checked)),Q?.addEventListener("change",()=>s.onToggleSafeCharm(Q.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{u&&s.send({type:"upgrade_item",itemId:u.id,useSafeCharm:!!(D?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{u&&(et=null,s.send({type:"forge_reforge_item",itemId:u.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(u){if(et!==u.id){et=u.id,Us(e,s);return}et=null,s.send({type:"forge_salvage_item",itemId:u.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(S=>{S.addEventListener("click",()=>{if(!u)return;et=null;const h=S.dataset.forgeImbue;h&&s.send({type:"forge_imbue_rune",itemId:u.id,runeTemplateId:h})})});const q=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(S=>{S.addEventListener("click",()=>{const h=S.dataset.inspectScroll;d.activeEquipTooltipOwner==="forge"&&d.activeEquipTooltipKey===`forge-scroll:${h}`?x("forge"):q?.(h,S)})}),e.querySelectorAll("[data-apply-scroll]").forEach(S=>{S.addEventListener("click",()=>{if(!u)return;const h=S.dataset.applyScroll;h&&s.send({type:"apply_scroll",itemId:u.id,scrollTemplateId:h,useSafeCharm:!!(Q?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(S=>{S.addEventListener("click",()=>{et=null,x("forge"),s.onSelectForgeItem(S.dataset.pickForge)})}),a&&d.activeEquipTooltipOwner==="forge"&&d.inspectedForgeScrollId&&q){const S=e.querySelector(`[data-inspect-scroll="${d.inspectedForgeScrollId}"]`);S?q(d.inspectedForgeScrollId,S):x("forge")}}const Tt={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},vt='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Bt(e,s){const{player:t,compactPhone:a,abilitiesTab:p}=s,b=pt[t.classId],f=Tt[t.classId],u=kt(t),$=t.subClass?Be[t.subClass]:null,M=Math.max(0,Math.floor(t.unspentSp??0)),k=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${p==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Action Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${p==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Skill Tree${M>0?` <span class="tab-badge">${M}</span>`:""}
      </button>
    </div>
  `;if(p==="tree"){fo(e,s,k);return}d.activeEquipTooltipOwner==="spells"&&d.activeEquipTooltipKey?.startsWith("tree-node:")&&x("spells");const E=na(),w=Rs(t.classId),j=ra(t.classId,t.subClass),D=[...E,...w,...j],Q=ca(t),q=da(t),S=pa(t),h=ua(t),z=q?q.id:Q.id,F=h?Oe(h.id)??at(S.id):at(S.id),U=h?h.name:S.name,l=ts(t.classId,t.subClass),r=Ka(t),c=Math.max(0,Math.min(r.length-1,t.activeActionBar??0)),m=Math.max(0,Math.min(r.length-1,s.selectedActionBarIdx)),L=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),n=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:ba(t.classId,t.level,t.subClass,u),_=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,i=_!==null,v=!i&&!!d.selectingMainAttackSlot,y=i?n[_]:r[m]?.[L]??"",A=C=>{const K=C.jobTier??(C.classId==="beginner"?0:C.requiredSubClass?2:1);return K===1&&u<1?`1st Job (${b.name}) • Lv.${C.unlockLevel}`:K===2&&!t.subClass?`2nd Job • Lv.${me}`:C.requiredSubClass&&C.requiredSubClass!==t.subClass?`${Be[C.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${C.unlockLevel}`},B=C=>C.jobTier===1&&u<1?`1st Job (${b.name}) • Lv.${C.unlockLevel}`:C.jobTier===2&&!t.subClass?`2nd Job • Lv.${me}`:C.requiredSubClass&&C.requiredSubClass!==t.subClass?`${Be[C.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${C.unlockLevel}`,G=C=>C===0?"Starter":C===1?"1st Job":"2nd Job",P=C=>ut(C)?'<span class="spell-role-tag tag-move">Dodge / Move</span>':C.isSpammable?'<span class="spell-role-tag tag-spam">Main OK</span>':C.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':C.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':C.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",J=C=>C.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${Be[C.requiredSubClass].color}88; color:${Be[C.requiredSubClass].color}">${o(Be[C.requiredSubClass].name)}</span>`:"",R=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:l.filter(C=>C.jobTier===0),spells:E},{key:"job1",title:`1st Job — ${b.name}`,subtitle:`Lv.${$e}–29`,accent:b.accentColor,statusHtml:u>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=$e?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(f.name)} inside Valenhold's ${o(f.hall)} to advance!">Visit ${o(f.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${$e} Required</span>`,basicAttacks:l.filter(C=>C.jobTier===1),spells:w},{key:"job2",title:`2nd Job — ${$?$.name:"Specialization"}`,subtitle:`Lv.${me}+`,accent:$?$.color:"#facc15",statusHtml:$?'<span class="ab-job-pill is-unlocked">Mastered</span>':u>=1&&t.level>=me?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(f.name)} inside Valenhold's ${o(f.hall)} to choose your 2nd Job!">Visit ${o(f.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${me} Required</span>`,basicAttacks:l.filter(C=>C.jobTier===2),spells:j}],re=r.map((C,K)=>{const O=!i&&K===m,V=K===c,oe=(s.actionBarNames?.[K]??"").trim(),N=oe?`${K+1}·${oe}`:`Bar ${K+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${O?" is-selected":""}"
          data-select-bar-tab="${K}"
          title="${V?"Currently active in combat":`Edit Bar ${K+1}`}"
        >
          ${V?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${o(N)}</span>
        </button>`}).join(""),Y=r[m]??["","",""],W=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${v?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to change your main spammable attack"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${F.bg2}, ${F.bg} 82%); border-color:${F.rim}; color:${F.fg};">${F.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${o(F.short)}</strong>
      </span>
    </button>
  `,ae=["←","↖","↑"],le=[0,1,2].map(C=>{const K=Y[C]??"",O=Oe(K),V=!v&&!i&&C===L,oe=O?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${O.bg2}, ${O.bg} 82%); border-color:${O.rim}; color:${O.fg};">${O.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${g.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${V?" selected":""}"
          data-select-slot="${m}:${C}"
        >
          ${oe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Slot ${C+1} ${ae[C]}</span>
            <strong class="ab-dock-slot-name">${O?o(O.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),de=["↓","↑"],Se=[0,1].map(C=>{const K=n[C]??"",O=Oe(K),V=_===C,oe=O?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${O.bg2}, ${O.bg} 82%); border-color:${O.rim}; color:${O.fg};">${O.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${g.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${V?" selected":""}"
          data-select-move-slot="${C}"
          title="Always ready next to Main Attack across all bars"
        >
          ${oe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Move ${C+1} ${de[C]}</span>
            <strong class="ab-dock-slot-name">${O?o(O.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),pe=(s.actionBarNames?.[m]??"").trim(),ve=d.confirmDeleteBarIdx===m,Ve=`
    <div class="ab-bars-dock">
      <div class="ab-dock-bar-tabs">
        ${re}
        ${r.length<rs?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Create another action bar">+ Add Bar</button>':""}
        <span class="ab-dock-tab-actions">
          ${!i&&m!==c?`<button type="button" class="ab-dock-action-activate" data-activate-bar="${m}">Set Active</button>`:""}
          ${!i&&r.length>1?`<button type="button" class="ab-dock-action-del${ve?" is-confirm":""}" data-remove-bar="${m}" title="Delete Bar ${m+1}">${ve?"Confirm Del?":"Del Bar"}</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row" aria-label="Main Attack and Combat Bar Slots">
        ${W}
        ${le}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Dodge and Movement Slots">
        <span class="ab-dock-move-label" title="Always stays active next to Main Attack when you switch bars">DODGE</span>
        ${Se}
      </div>
    </div>
  `,Ye=i?"is-move":v?"is-main":"is-slot",Qe=i?`Move ${_+1}`:v?"MAIN":`Bar ${m+1} · Slot ${L+1}`,ge=i?"Tap a Dodge skill":v?"Tap a Main Attack":"Tap ability below",Me=i&&y?`<button type="button" class="ab-sticky-clear-btn" data-clear-move-slot="${_}">Clear Move ${_+1}</button>`:!v&&!i&&y?`<button type="button" class="ab-sticky-clear-btn" data-bind-entry="">Clear Slot ${L+1}</button>`:"",He=`
    <div class="ab-target-sticky">
      <span class="ab-target-pill ${Ye}">${o(Qe)}</span>
      <span class="ab-target-text">${o(ge)}</span>
      <span class="ab-target-actions">
        ${Me}
        <button type="button" class="ab-sticky-top-btn" id="btn-scroll-bars-top" title="Scroll back up to Action Bars">↑ Bars</button>
      </span>
    </div>
  `,ke=Wa();if(a){const C=(V,oe)=>{const N=V.startsWith("basic:")?Is[V.slice(6)]??null:null,I=N?null:D.find(te=>te.id===V)??null,X=!N&&!I?ke.find(te=>te.id===V)??null:null;if(!N&&!I&&!X)return;d.inspectedSpellEntryId=V;let ie="",ne="#e5b864",ue="Ability Details";if(N){const te=At(t,N),ee=at(N.id),Z=z===N.id,_e=N.range<=2.2?"Melee":`Ranged (${N.range})`;ne=Z?"#4ade80":ee.rim,ue=N.name,ie=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?ee.rim:"var(--ink-muted)"}">${o(N.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">${_e} • ${Math.round(N.powerMultiplier*100)}% dmg</span>
                ${J(N)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(N.description)}</div>
          <div class="equip-tooltip-actions">
            ${Z?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':te?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${N.id}">Set as Main Attack</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(B(N))}</span>`}
          </div>`}else if(I){const te=Pt(t,I),ee=Oe(I.id),Z=Oa(t,I),_e=Z.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${o(Z.shortBadge)}</span>`:`<span class="spell-role-tag ${Z.ok?"tag-weapon":"tag-weapon-missing"}">${Z.ok?o(Z.shortBadge):`Needs ${o(Z.shortBadge)}`}</span>`,Ee=!v&&!i&&y===I.id,we=cs(I),xt=ut(I),St=z===I.id,Xe=_!==null?_:n[0]&&!n[1]?1:0,_t=n[Xe]===I.id;ne=St?"#4ade80":_t?"#5eead4":ee.rim,ue=I.name;const Gs=I.cooldownMs<1e3?`${(I.cooldownMs/1e3).toFixed(2)}s`:`${(I.cooldownMs/1e3).toFixed(1)}s`,Js=I.mpCost>0?`${I.mpCost} MP`:"No MP";ie=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?ee.rim:"var(--ink-muted)"}">${o(I.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${Js} • ${Gs} CD</span>
                ${_e}${J(I)}${P(I)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(I.description)}${!Z.ok&&Z.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${o(Z.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${te?`${xt?`<button type="button" class="${i?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${Xe}:${I.id}">
                           ${_t?`In Move ${Xe+1} ✓`:`Put in Move ${Xe+1}`}
                         </button>`:i?'<span class="item-rarity-pill" style="color:#99f6e4;">Dodge / Move skills only for Move 1 &amp; 2</span>':""}${we?St?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="${v?"btn-primary":"btn-secondary"} btn-xs" data-tt-set-basic="${I.id}">${v?"Set as Main Attack":"Set as Main"}</button>`:""}${i?"":`<button type="button" class="${we&&v?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${I.id}">
                           ${Ee?`In Slot ${L+1} ✓`:`Put in Slot ${L+1}`}
                         </button>`}`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(A(I))}</span>`}
          </div>`}else if(X){const te=X.itemId?Jt(t,X.itemId):0,ee=X.itemId?se[X.itemId]:void 0,Z=!i&&y===X.id;ne=X.rim,ue=X.name,ie=`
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
          <div class="equip-tooltip-stats">${o(ee?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${X.id}">
              ${Z?`In Slot ${L+1} ✓`:`Put in Slot ${L+1}`}
            </button>
          </div>`}Re({owner:"spells",key:`spell:${V}`,anchorEl:oe,html:ie,borderColor:ne,preferredSide:"right",ariaLabel:ue,bindEvents:te=>{te.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),te.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const ee=te.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;ee&&(d.confirmDeleteBarIdx=null,s.send({type:"set_basic_attack",attackId:ee}),x("spells"))}),te.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const ee=te.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[Z,_e]=ee.split(":"),Ee=Number(Z)===1?1:0;if(_e){d.confirmDeleteBarIdx=null;const we=[n[0],n[1]];we[Ee]=_e,s.send({type:"set_movement_slots",movementSlots:we}),x("spells")}}),te.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const ee=r.map(Z=>[...Z]);if(ee[m][L]=V,s.send({type:"set_action_bars",actionBars:ee,activeActionBar:c}),x("spells"),V){const Z=ee[m].findIndex((_e,Ee)=>!_e&&Ee!==L);Z!==-1&&s.onSelectActionSlot(m,Z)}})}})},K=R.map(V=>{const oe=V.basicAttacks.map(I=>{const X=At(t,I),ie=at(I.id),ne=z===I.id,ue=`basic:${I.id}`,te=d.activeEquipTooltipOwner==="spells"&&d.inspectedSpellEntryId===ue,ee=I.range<=2.2?"Melee":"Ranged";return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${te?" is-selected":""}${ne?" is-bound":""}${!X||i?" is-dimmed":""}"
                data-inspect-spell="${ue}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${o(I.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">${ne?"MAIN ✓":"MAIN"}</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${ie.bg2}, ${ie.bg} 82%); border-color:${ie.rim}; color:${ie.fg};">${ie.iconSvg}</span>
                <span class="compact-orb-label">${o(ie.short)}</span>
                <span class="compact-orb-sub">${ne?"Active":X?ee:`Lv.${I.unlockLevel}`}</span>
              </button>`}).join(""),N=V.spells.map(I=>{const X=Pt(t,I),ie=Oe(I.id),ne=z===I.id,ue=n.indexOf(I.id),te=Y.indexOf(I.id),ee=ne||ue!==-1||te!==-1,Z=d.activeEquipTooltipOwner==="spells"&&d.inspectedSpellEntryId===I.id,_e=!X||i&&!ut(I),Ee=ne?'<span class="compact-orb-main-tag">MAIN</span>':ue!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">MOVE ${ue+1}</span>`:te!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${te+1}</span>`:ut(I)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">DODGE</span>':I.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">MAIN OK</span>':"",we=X?ne?"Main":ue!==-1?`Move ${ue+1}`:I.mpCost>0?`${I.mpCost} MP`:"Free":`Lv.${I.unlockLevel}`;return`
              <button
                type="button"
                class="compact-orb-tile${Z?" is-selected":""}${ee?" is-bound":""}${_e?" is-dimmed":""}"
                data-inspect-spell="${I.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${o(I.name)}"
              >
                ${Ee}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${ie.bg2}, ${ie.bg} 82%); border-color:${ie.rim}; color:${ie.fg};">${ie.iconSvg}</span>
                <span class="compact-orb-label">${o(ie.short)}</span>
                <span class="compact-orb-sub">${we}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${V.key}">
            <div class="ab-job-section-head" style="border-left-color:${V.accent};">
              <div>
                <strong style="color:${V.accent}">${o(V.title)}</strong>
                <span class="ab-job-section-sub">${o(V.subtitle)}</span>
              </div>
              ${V.statusHtml}
            </div>
            <div class="compact-orb-grid">${oe}${N}</div>
          </div>`}).join(""),O=ke.map(V=>{const oe=V.itemId?Jt(t,V.itemId):0,N=Y.indexOf(V.id);return`
          <button
            type="button"
            class="compact-orb-tile${d.activeEquipTooltipOwner==="spells"&&d.inspectedSpellEntryId===V.id?" is-selected":""}${N!==-1?" is-bound":""}${oe===0||i?" is-dimmed":""}"
            data-inspect-spell="${V.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${o(V.name)}"
          >
            ${N!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${N+1}</span>`:""}
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${V.bg2}, ${V.bg} 82%); border-color:${V.rim}; color:${V.fg};">${V.iconSvg}</span>
            <span class="compact-orb-label">${o(V.short)}</span>
            <span class="compact-orb-sub">×${oe}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${k}
      ${Ve}
      ${He}
      ${K}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${O}</div>
      </div>
    `,Ue(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(V=>{V.addEventListener("click",()=>{const oe=V.dataset.inspectSpell;d.activeEquipTooltipOwner==="spells"&&d.activeEquipTooltipKey===`spell:${oe}`?x("spells"):C(oe,V)})}),d.activeEquipTooltipOwner==="spells"&&d.inspectedSpellEntryId){const V=e.querySelector(`[data-inspect-spell="${d.inspectedSpellEntryId}"]`);V?C(d.inspectedSpellEntryId,V):x("spells")}}else{const C=R.map(O=>{const V=O.basicAttacks.map(N=>{const I=At(t,N),X=at(N.id),ie=z===N.id,ne=I?ie?"Active Main Button ✓":`Set Main • Range ${N.range}t`:B(N);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${ie?" bound-here":""}${!I||i?" locked":""}"
                data-set-basic-attack="${N.id}"
                ${I&&!ie&&!i?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${I?X.rim:"var(--ink-muted)"}">${o(N.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${J(N)}</strong>
                    <span class="item-rarity-pill">${o(ne)}</span>
                  </span>
                  <span class="ab-palette-desc">${o(N.description)}</span>
                </span>
              </button>
            `}).join(""),oe=O.spells.map(N=>{const I=Pt(t,N),X=Oe(N.id),ie=!v&&!i&&y===N.id,ne=z===N.id,ue=cs(N),te=ut(N),ee=n.indexOf(N.id),Z=_??0,_e=i&&n[_]===N.id,Ee=!ie&&r.some(_t=>_t.includes(N.id)),we=N.cooldownMs<1e3?`${(N.cooldownMs/1e3).toFixed(2)}s`:`${(N.cooldownMs/1e3).toFixed(1)}s`,xt=I?ne?"On Main Button ✓":ee!==-1?`On Move ${ee+1} ✓`:ie?"Bound Here":Ee?"Bound":`${N.mpCost} MP • ${we}`:A(N),St=i&&te?`data-bind-move-entry="${_}:${N.id}"`:v&&ue?`data-set-basic-attack="${N.id}"`:`data-bind-entry="${N.id}"`,Xe=!I||i&&!te;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${ie||_e||v&&ne?" bound-here":""}${Xe?" locked":""}"
                  ${St}
                  ${Xe?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${I?X.rim:"var(--ink-muted)"}">${o(N.name)} ${J(N)}${P(N)}</strong>
                      <span class="item-rarity-pill">${o(xt)}</span>
                    </span>
                    <span class="ab-palette-desc">${o(N.description)}</span>
                  </span>
                </button>
                ${I&&te?`<button type="button" class="ab-set-main-mini${n[Z]===N.id?" is-active":""}" data-bind-move-entry="${Z}:${N.id}" ${n[Z]===N.id?"disabled":""}>${n[Z]===N.id?`M${Z+1} ✓`:`Set M${Z+1}`}</button>`:I&&ue?`<button type="button" class="ab-set-main-mini${ne?" is-active":""}" data-set-basic-attack="${N.id}" ${ne?"disabled":""}>${ne?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${O.key}">
            <div class="ab-job-section-head" style="border-left-color:${O.accent};">
              <div>
                <strong style="color:${O.accent}">${o(O.title)}</strong>
                <span class="ab-job-section-sub">${o(O.subtitle)}</span>
              </div>
              ${O.statusHtml}
            </div>
            <div class="ab-palette-list">${V}${oe}</div>
          </div>`}).join(""),K=ke.map(O=>{const V=O.itemId?Jt(t,O.itemId):0,oe=O.itemId?se[O.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!v&&!i&&y===O.id?" bound-here":""}${i?" locked":""}"
            data-bind-entry="${O.id}"
            ${i?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${O.bg2}, ${O.bg} 82%); border-color:${O.rim}; color:${O.fg};">${O.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${O.rim}">${o(O.name)}</strong>
                <span class="item-rarity-pill">×${V}</span>
              </span>
              <span class="ab-palette-desc">${o(oe?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${k}
      ${Ve}
      ${He}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${i?`Put in Move ${_+1} (Dodge / Move Skills Only)`:v?`Set Main Attack Button (Active: ${o(U)} • ${G(Q.jobTier)})`:`Put in Bar ${m+1} · Slot ${L+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${m}"
              maxlength="12"
              placeholder="Name Bar ${m+1}..."
              value="${o(pe)}"
              aria-label="Label for Action Bar ${m+1}"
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
          <div class="ab-palette-grid">${K}</div>
        </div>
      </div>
    `}e.querySelectorAll("[data-abilities-tab]").forEach(C=>{C.addEventListener("click",()=>{d.confirmDeleteBarIdx=null,x("spells");const K=C.dataset.abilitiesTab;K&&s.onSetAbilitiesTab(K)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(C=>{C.addEventListener("click",()=>{const K=Number(C.dataset.selectBarTab);d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,s.onSelectActionSlot(K,L)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{d.selectingMainAttackSlot=!0,d.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null),x("spells"),Bt(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(C=>{C.addEventListener("click",()=>{d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null;const[K,O]=C.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(K,O)})}),e.querySelectorAll("[data-select-move-slot]").forEach(C=>{C.addEventListener("click",()=>{d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,x("spells");const K=Number(C.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(K)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(C=>{C.addEventListener("click",()=>{d.confirmDeleteBarIdx=null;const K=Number(C.dataset.clearMoveSlot)===1?1:0,O=[n[0],n[1]];O[K]="",s.send({type:"set_movement_slots",movementSlots:O})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(C=>{C.addEventListener("click",()=>{d.confirmDeleteBarIdx=null;const K=C.dataset.bindMoveEntry??"",[O,V]=K.split(":"),oe=Number(O)===1?1:0;if(V){const N=[n[0],n[1]];N[oe]=V,s.send({type:"set_movement_slots",movementSlots:N})}})}),e.querySelectorAll("[data-activate-bar]").forEach(C=>{C.addEventListener("click",()=>{const K=Number(C.dataset.activateBar);d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,s.onSelectActionSlot(K,0),s.send({type:"set_active_action_bar",index:K})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(r.length>=rs)return;d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null;const C=[...r.map(O=>[...O]),["","",""]],K=C.length-1;s.onSelectActionSlot(K,0),s.send({type:"set_action_bars",actionBars:C,activeActionBar:c})}),e.querySelector("#btn-scroll-bars-top")?.addEventListener("click",()=>{(e.closest(".rpg-window-scroll")??e).scrollTo({top:0,behavior:"smooth"})}),e.querySelectorAll("[data-remove-bar]").forEach(C=>{C.addEventListener("click",()=>{if(r.length<=1)return;const K=Number(C.dataset.removeBar);if(d.confirmDeleteBarIdx!==K){d.confirmDeleteBarIdx=K,Bt(e,s);return}d.confirmDeleteBarIdx=null;const O=r.map(oe=>[...oe]).filter((oe,N)=>N!==K),V=Math.min(c,O.length-1);s.onSelectActionSlot(Math.min(m,O.length-1),L),s.send({type:"set_action_bars",actionBars:O,activeActionBar:V})})}),e.querySelectorAll("[data-bind-entry]").forEach(C=>{C.addEventListener("click",()=>{d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const K=C.dataset.bindEntry??"",O=r.map(V=>[...V]);if(O[m][L]=K,s.send({type:"set_action_bars",actionBars:O,activeActionBar:c}),K){const V=O[m].findIndex((oe,N)=>!oe&&N!==L);V!==-1&&s.onSelectActionSlot(m,V)}})});const ze=new Map;e.querySelectorAll("[data-bar-name]").forEach(C=>{const K=()=>{const O=Number(C.dataset.barName);Number.isFinite(O)&&s.onRenameActionBar(O,C.value.trim().slice(0,12))};C.addEventListener("input",()=>{const O=Number(C.dataset.barName);if(!Number.isFinite(O))return;const V=ze.get(O);V&&window.clearTimeout(V),ze.set(O,window.setTimeout(()=>{ze.delete(O),K()},350))}),C.addEventListener("change",()=>{const O=Number(C.dataset.barName),V=ze.get(O);V&&(window.clearTimeout(V),ze.delete(O)),K()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(C=>{C.addEventListener("click",()=>{const K=C.dataset.setBasicAttack;K&&s.send({type:"set_basic_attack",attackId:K})})})}function fo(e,s,t){const{player:a}=s,p=pt[a.classId],b=Tt[a.classId],f=Math.max(0,Math.floor(a.unspentSp??0)),u=kt(a),$=a.subClass?Be[a.subClass]:null,M=a.inventory.find(P=>P.templateId==="sp_reset_scroll");Ts!==a.id&&(Ts=a.id,nt=null);const k=u<1,E=u<2||!$,w=E?k?0:1:2,j=nt??w,D=j>w?w:j;nt!==null&&nt>w&&(nt=w),d.activeEquipTooltipOwner==="spells"&&d.activeEquipTooltipKey&&!d.activeEquipTooltipKey.startsWith("tree-node:")&&x("spells");const Q=Ut(a.classId,0),q=Ut(a.classId,1),S=Ut(a.classId,2,a.subClass),h=[...Q,...q,...S],z=D===0?Q:D===1?q:S,F=Ha(a.classId,a.subClass),U=Vt(a,0),l=Qt(a.classId,0),r=Vt(a,1),c=Qt(a.classId,1),m=Vt(a,2),L=$?Qt(a.classId,2,$.id):14,n=k?{blocked:!1}:Gt(a,1),_=E?{blocked:!1}:Gt(a,2),i=Gt(a,D),v=(P,J)=>{const R=F.find(ke=>ke.id===P);if(!R)return;const re=h.find(ke=>ke.id===R.branchId),Y=re?.accent??"#f2c15a",W=_s(R.id,Y),ae=Ge(a,R.id),le=$s(a,R.id),de=ae>=R.maxRank,Se=R.exclusiveGroup?F.find(ke=>ke.id!==R.id&&ke.exclusiveGroup===R.exclusiveGroup):void 0,pe=!!(Se&&ae===0&&Ge(a,Se.id)>0),ve=hs(a,R.branchId),Ve=R.kind==="mutator"?"MUTATOR RUNE":R.kind==="passive"?"PASSIVE":"MASTERY",Ye=Array.from({length:R.maxRank},(ke,ze)=>`<span class="rank-pip${ze<ae?" filled":""}"></span>`).join(""),ge=R.kind==="mastery"||R.reqBranchPoints===0?xs[R.spellId??re?.spellId??""]??null:null,Me=ge?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${ge.mpCost>0?`${ge.mpCost} MP`:"0 MP"} • ${(ge.cooldownMs/1e3).toFixed(1)}s CD${ge.range>0?` • ${ge.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${o(ge.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";d.inspectedTreeNodeId=P;const He=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${R.kind}" style="--node-bg:${W.bg}; --node-bg2:${W.bg2}; --node-rim:${W.rim}; --node-fg:${W.fg};">
          ${W.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${Y}">${o(R.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${R.kind==="mutator"?"#f4b860":R.kind==="passive"?"#7dd3fc":"#fde68a"};">${Ve}</span>
            <span class="item-rarity-pill">Rank ${ae}/${R.maxRank}</span>
            ${re?`<span class="item-rarity-pill">${o(re.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${Ye}</div>
        <span class="tree-tt-req${ve>=R.reqBranchPoints?" is-met":""}">${R.reqBranchPoints>0?`1 pt/rank • Req ${R.reqBranchPoints} pt${R.reqBranchPoints===1?"":"s"} (${ve}/${R.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${Me}
      <div class="equip-tooltip-stats">${o(R.description)}</div>
      ${Se?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${o(Se.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${de?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':pe?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':le.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${R.id}">${R.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${f} left)`}</button>`:`<span class="tree-tt-lock-reason">${o(le.reason??"Requirements not met")}</span>`}
      </div>`;Re({owner:"spells",key:`tree-node:${P}`,anchorEl:J,html:He,borderColor:de?"#4ade80":Y,preferredSide:"right",ariaLabel:R.name,bindEvents:ke=>{ke.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),ke.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:R.id})})}})},y=z.map(P=>{const J=hs(a,P.id),R=za(P.id),re=F.filter(I=>I.branchId===P.id),Y=re.find(I=>I.kind==="mastery"),W=re.filter(I=>I.kind==="mutator"),ae=W[0],le=W[1],de=re.find(I=>I.kind==="passive"),Se=P.jobTier>u,pe=!!(P.requiredSubClass&&P.requiredSubClass!==a.subClass),ve=(P.unlockLevel??1)>a.level,Ve=Se||pe||ve||i.blocked,Ye=Se?`<span class="branch-pts-pill is-locked">${P.jobTier===1?"1st Job":"2nd Job"}</span>`:pe&&P.requiredSubClass?`<span class="branch-pts-pill is-locked">${o(Be[P.requiredSubClass].badge)}</span>`:ve?`<span class="branch-pts-pill is-locked">Lv.${P.unlockLevel}</span>`:`<span class="branch-pts-pill${J>=R?" is-maxed":""}">${J}/${R}</span>`,Qe=Y?Ge(a,Y.id):0,ge=ae?Ge(a,ae.id):0,Me=le?Ge(a,le.id):0,He=de?Ge(a,de.id):0,ke=Qe>0?"is-active":"is-locked",ze=ge>0?"is-active":Me>0?"is-rival":J>=1?"is-ready":"is-locked",C=Me>0?"is-active":ge>0?"is-rival":J>=1?"is-ready":"is-locked",K=ge>0&&He>0?"is-active":ge>0&&J>=2?"is-ready":Me>0?"is-rival":"is-locked",O=Me>0&&He>0?"is-active":Me>0&&J>=2?"is-ready":ge>0?"is-rival":"is-locked",V=J>=2&&ge===0&&Me===0?He>0?"is-active":"is-ready":"is-hidden",oe=He>0?"is-active":J>=2?"is-ready":"is-locked",N=(I,X,ie)=>{const ne=Ge(a,I.id),ue=$s(a,I.id),te=ne>=I.maxRank,ee=!!I.exclusiveGroup&&ne===0&&F.some(we=>we.id!==I.id&&we.exclusiveGroup===I.exclusiveGroup&&Ge(a,we.id)>0),Z=_s(I.id,P.accent),_e=d.activeEquipTooltipOwner==="spells"&&d.inspectedTreeNodeId===I.id;return`
          <button
            type="button"
            class="tree-node-btn ${te?"is-maxed":ee?"is-rival-locked":ne>0?ue.ok?"is-invested is-available":"is-invested":ue.ok?"is-available":"is-locked"}${_e?" is-selected":""}"
            data-tree-node="${I.id}"
            data-node-kind="${I.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${X}%; top:${ie}%; --node-bg:${Z.bg}; --node-bg2:${Z.bg2}; --node-rim:${Z.rim}; --node-fg:${Z.fg}; --branch-accent:${P.accent};"
            title="${o(I.name)} (${ne}/${I.maxRank})"
            aria-label="${o(I.name)} (${ne}/${I.maxRank})"
            ${i.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${I.kind}">
              ${Z.iconSvg}
              ${ue.ok&&!te?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${ee?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${ne}/${I.maxRank}</span>
            </span>
            <span class="tree-node-label">${o(Z.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${Ve?" is-branch-locked":""}" style="--branch-accent:${P.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${P.accent}">${o(P.name)}</strong>
            ${Ye}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${ke}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${ze}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${C}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${V}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${K}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${O}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${oe}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${Y?N(Y,50,16.5):""}
            ${ae?N(ae,25,49):""}
            ${le?N(le,75,49):""}
            ${de?N(de,50,81):""}
          </div>
        </div>`}).join(""),A=z.length<=2||z.length===4?" is-cols-2":"",B=D===0?"Starter Trees (Lv.1–9) • 20 pts max":D===1?`${p.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${$?$.name:"2nd Job"} Trees (Lv.30+) • ${L} pts max`,G=i.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${vt}</div>
          <div class="ability-tree-gate-title">${o(i.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${o(i.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${i.requiredTier??0}">
            Go to ${o(i.requiredTierLabel??"Beginner")} Abilities (${i.remaining} left)
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${f}</strong></div>
          <div class="talents-banner-sub">${o(B)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${M?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${M.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${D===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${U}/${l}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${D===1?" active":""}${k?" is-tier-locked":n.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${k?`disabled aria-disabled="true" title="Unlock 1st Job (${o(p.name)}) at Lv.${$e} via ${o(b.shortName)} in ${o(b.hall)}"`:n.blocked?`title="${o(n.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${k?`${vt}Lv.${$e}`:n.blocked?`${vt}${r}/${c}`:`${r}/${c}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${D===2?" active":""}${E?" is-tier-locked":_.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${E?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${me} via ${o(b.shortName)} in ${o(b.hall)}"`:_.blocked?`title="${o(_.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${E?`${vt}Lv.${me}`:_.blocked?`${vt}${m}/${L}`:`${m}/${L}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${i.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${A}"${i.blocked?' aria-hidden="true"':""}>${y}</div>
        ${G}
      </div>
    </div>
  `,Ue(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(P=>{P.addEventListener("click",()=>{x("spells");const J=P.dataset.abilitiesTab;J&&s.onSetAbilitiesTab(J)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(P=>{P.addEventListener("click",()=>{if(P.disabled)return;const J=P.dataset.treeTier??P.dataset.gotoTreeTier,R=Number(J);R>w||(x("spells"),(R===0||R===1||R===2)&&(nt=R,Bt(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{M&&(x("spells"),s.send({type:"use_item",itemId:M.id}))}),i.blocked){x("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(P=>{P.addEventListener("click",()=>{const J=P.dataset.treeNode;J&&(d.activeEquipTooltipOwner==="spells"&&d.activeEquipTooltipKey===`tree-node:${J}`?x("spells"):v(J,P))})}),d.activeEquipTooltipOwner==="spells"&&d.inspectedTreeNodeId){const P=e.querySelector(`[data-tree-node="${d.inspectedTreeNodeId}"]`);P?v(d.inspectedTreeNodeId,P):x("spells")}}function mt(e,s){const{player:t,compactPhone:a}=s,p=t.buybackItems??[],b=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${ft==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${ft==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${p.length})</button>
    </div>`,f=()=>{e.querySelectorAll("[data-merchant-tab]").forEach($=>{$.addEventListener("click",()=>{const M=$.dataset.merchantTab==="buyback"?"buyback":"stock";M!==ft&&(ft=M,x("merchant"),mt(e,s))})})};if(ft==="buyback"){const $=p.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:p.map(M=>{const k=M.item,E=ce[k.rarity],w=t.gold>=M.soldPrice,j=k.kind==="equipment"?Fe(k):{},D=k.kind==="equipment"?Ce(j):o(k.description),Q=k.upgradeLevel>0?` +${k.upgradeLevel}`:"",q=k.quantity>1?` ×${k.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${E.color}66;">
                  ${Le(k.templateId,k.rarity,{upgradeLevel:k.upgradeLevel,quantity:k.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${E.color};">${o(k.name)}${Q}${q}</span>
                      <span class="item-card-pills">
                        ${Pe(k,t)}
                        <span class="gold-pill">${M.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${D}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${k.id}" ${w?"":"disabled"}>
                        Buy Back (${M.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${b}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${yt(t,a)}
      </div>
      ${$t(t)}
      <div class="shop-grid">${$}</div>
    `,f(),Mt(e,s,()=>mt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(M=>{M.addEventListener("click",()=>{const k=M.dataset.buybackId;k&&s.send({type:"buyback_item",itemId:k})})});return}if(a){ro(e,s,"merchant",ns,`${b}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${yt(t,!0)}
      </div>${$t(t)}`,()=>mt(e,s),!1),f();return}const u=ns.map($=>{const M=se[$.templateId],k=$.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common",E=Zt($.templateId),w=!!(E&&!es(t,E)),j=E?Ps[E]:null,D=M.kind==="equipment"&&M.slot&&M.baseStats?ot(t,M.baseStats,M.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${w?" shop-item-locked":""}">
        ${Le($.templateId,k,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${o(M.name)}</span>
            <span class="item-card-pills">
              ${Pe(M,t)}
              <span class="gold-pill">${$.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${o(M.description)}</div>
          ${D}
          ${w&&j?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Quest Required: <strong>${o(j.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${$.templateId}" ${w||t.gold<$.price?"disabled":""}>
              ${w?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${$.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${b}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${yt(t,!1)}
    </div>
    ${$t(t)}
    <div class="shop-grid">${u}</div>
  `,f(),Mt(e,s,()=>mt(e,s)),e.querySelectorAll("[data-buy]").forEach($=>{$.addEventListener("click",()=>s.send({type:"buy_item",templateId:$.dataset.buy}))})}function Vs(e,s){const t=Math.round(s.minimapScale*100),a=Math.round(s.musicVolume*100),p=Math.round(s.sfxVolume*100),f=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(i=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-i.scale)<.03?" active":""}" data-minimap-preset="${i.scale}" ${s.showMinimap?"":"disabled"}>${i.label}</button>`).join(""),$=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(i=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-i.vol)<.04?" active":""}" data-music-preset="${i.vol}" ${s.musicEnabled?"":"disabled"}>${i.label}</button>`).join(""),k=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(i=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-i.vol)<.04?" active":""}" data-sfx-preset="${i.vol}" ${s.soundEnabled?"":"disabled"}>${i.label}</button>`).join("");e.innerHTML=`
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
          ${$}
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
          <span id="modal-sfx-vol-value" class="settings-range-value">${p}%</span>
        </div>
        <input
          id="modal-sfx-vol-slider"
          class="settings-range-slider"
          type="range"
          min="0"
          max="100"
          step="5"
          value="${p}"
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
          ${f}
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
          ${["common","uncommon","rare","epic"].map(i=>{const v=s.player.lootSettings?.minLootRarity??"common",y=i==="common"?"All":`${ce[i].label}+`;return`<button type="button" class="settings-preset-btn${v===i?" active":""}" data-loot-filter="${i}">${y}</button>`}).join("")}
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
          ${It.filter(i=>is(s.player,i.id)).length} / ${It.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${It.map(i=>{const v=is(s.player,i.id),y=(s.player.damageSkin??"classic")===i.id;return`
            <button
              type="button"
              class="damage-skin-tile${y?" is-active":""}${v?"":" is-locked"}"
              data-damage-skin="${i.id}"
              ${v?"":"disabled"}
              title="${o(v?i.tagline:`Locked: ${i.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${i.hitColor}; font-family:${i.fontFamily}; text-shadow: 0 1px 0 ${i.critOutline}, 1px 0 0 ${i.critOutline}, -1px 0 0 ${i.critOutline}, 0 -1px 0 ${i.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${i.critColor}; font-family:${i.fontFamily}; text-shadow: 0 2px 0 ${i.critOutline}, 1px 0 0 ${i.critOutline}, -1px 0 0 ${i.critOutline}, 0 -1px 0 ${i.critOutline};">${o(i.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${o(i.name)}</strong>
                <span>${v?y?"Equipped ✓":"Tap to Equip":`${H("lock","px-icon-xs")} ${o(i.unlockLabel)}`}</span>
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
        ${so.map(i=>{const v=d.capturingKeybindAction===i.id,y=s.keybinds[i.id]??to[i.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${o(i.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${v?" is-capturing":""}"
                data-rebind-action="${i.id}"
                aria-label="Rebind ${o(i.label)}"
              >${v?"Press key...":o(po(y))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const E=e.querySelector("#modal-minimap-size-row"),w=e.querySelector("#modal-minimap-size-value"),j=e.querySelector("#modal-minimap-size-slider"),D=Array.from(e.querySelectorAll("[data-minimap-preset]")),Q=(i,v)=>{const y=Math.round(i*100);w&&(w.textContent=`${y}%`),j&&(j.value=String(y),j.disabled=!v),E&&E.classList.toggle("settings-row-disabled",!v),D.forEach(A=>{const B=Number(A.dataset.minimapPreset);A.classList.toggle("active",Math.abs(i-B)<.03),A.disabled=!v})},q=e.querySelector("#modal-music-vol-row"),S=e.querySelector("#modal-music-vol-value"),h=e.querySelector("#modal-music-vol-slider"),z=Array.from(e.querySelectorAll("[data-music-preset]")),F=(i,v)=>{const y=Math.round(i*100);S&&(S.textContent=`${y}%`),h&&(h.value=String(y),h.disabled=!v),q&&q.classList.toggle("settings-row-disabled",!v),z.forEach(A=>{const B=Number(A.dataset.musicPreset);A.classList.toggle("active",Math.abs(i-B)<.04),A.disabled=!v})},U=e.querySelector("#modal-sfx-vol-row"),l=e.querySelector("#modal-sfx-vol-value"),r=e.querySelector("#modal-sfx-vol-slider"),c=Array.from(e.querySelectorAll("[data-sfx-preset]")),m=(i,v)=>{const y=Math.round(i*100);l&&(l.textContent=`${y}%`),r&&(r.value=String(y),r.disabled=!v),U&&U.classList.toggle("settings-row-disabled",!v),c.forEach(A=>{const B=Number(A.dataset.sfxPreset);A.classList.toggle("active",Math.abs(i-B)<.04),A.disabled=!v})};e.querySelector("#modal-toggle-music")?.addEventListener("change",i=>{const v=i.currentTarget.checked;s.onToggleMusic(v);const y=h?Number(h.value)/100:s.musicVolume;F(y,v)}),h?.addEventListener("input",()=>{const i=Number(h.value)/100;s.onChangeMusicVolume(i),F(i,!0)}),z.forEach(i=>{i.addEventListener("click",()=>{const v=Number(i.dataset.musicPreset);s.onChangeMusicVolume(v),F(v,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",i=>{const v=i.currentTarget.checked;s.onToggleMinimap(v);const y=j?Number(j.value)/100:s.minimapScale;Q(y,v)}),j?.addEventListener("input",()=>{const i=Number(j.value)/100;s.onChangeMinimapScale(i),Q(i,!0)}),D.forEach(i=>{i.addEventListener("click",()=>{const v=Number(i.dataset.minimapPreset);s.onChangeMinimapScale(v),Q(v,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",i=>{const v=i.currentTarget.checked;s.onToggleSound(v);const y=r?Number(r.value)/100:s.sfxVolume;m(y,v)}),r?.addEventListener("input",()=>{const i=Number(r.value)/100;s.onChangeSfxVolume(i),m(i,!0)}),c.forEach(i=>{i.addEventListener("click",()=>{const v=Number(i.dataset.sfxPreset);s.onChangeSfxVolume(v),m(v,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",i=>{s.onToggleWeather(i.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",i=>{s.onToggleDayNightCycle(i.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",i=>{s.send({type:"set_loot_settings",autoGoldPickup:i.currentTarget.checked})});const L=Array.from(e.querySelectorAll("[data-loot-filter]"));L.forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.lootFilter;v&&(L.forEach(y=>y.classList.toggle("active",y===i)),s.send({type:"set_loot_settings",minLootRarity:v}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.hudLayout;v&&s.onChangeHudLayout(v)})});const n=Array.from(e.querySelectorAll("[data-ui-font-scale]"));n.forEach(i=>{i.addEventListener("click",()=>{const v=Number(i.dataset.uiFontScale),y=v===1.3?1.3:v===1.15?1.15:1;n.forEach(A=>A.classList.toggle("active",A===i)),s.onChangeUiFontScale(y)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",i=>{s.onToggleReducedShake(i.currentTarget.checked)});const _=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));_.forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.dmgTextScale;v&&(_.forEach(y=>y.classList.toggle("active",y===i)),s.onChangeDamageTextScale(v))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",i=>{s.onToggleColorblindMode(i.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",i=>{s.onToggleLeftHandedHud(i.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",i=>{s.onToggleCombatMeter(i.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",i=>{s.onToggleTapGroundToWalk(i.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.damageSkin;v&&s.send({type:"set_damage_skin",skinId:v})})}),e.querySelectorAll("[data-rebind-action]").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.rebindAction;v&&(d.capturingKeybindAction=d.capturingKeybindAction===v?null:v,Vs(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{d.capturingKeybindAction=null,s.onResetKeybinds()})}function vo(e,s){const{player:t,questsTab:a,miniEvent:p,serverNow:b}=s,f=ha(t),u=f.totalCount>0?Math.round(f.completedCount/f.totalCount*100):0,$=ya(t.dailyBounties,b),M=$a($),k=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${a==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${f.completedCount}/${f.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${a==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${M>0?` <span class="tab-badge tab-badge-gold">${M}</span>`:""}
      </button>
    </div>`;if(a==="bounties"){const l=$.tasks.every(n=>n.progress>=n.target),r=$.tasks.filter(n=>n.progress>=n.target).length,c={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let m="";if(p){const n=p.state==="active"?Math.max(0,Math.ceil((p.endsAt-b)/1e3)):Math.max(0,Math.ceil((p.nextStartsAt-b)/1e3)),_=Math.floor(n/60),i=String(n%60).padStart(2,"0");m=`
        <div class="mini-event-card${p.state==="active"?" is-live":""}" style="--event-accent:${p.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${p.accentColor};">
              ${H(Xa(p.skill),"px-icon-sm")} ${o(p.name)}
            </strong>
            <span class="mini-event-timer">${p.state==="active"?`LIVE • ${_}:${i}`:`Next in ${_}:${i}`}</span>
          </div>
          <div class="mini-event-desc">${o(p.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${H("pin","px-icon-xs")} ${o(p.zoneName)} • +${p.bonusXpPct}% ${o(p.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const L=$.tasks.map(n=>{const _=c[n.category]??{name:"BOUNTY",color:"#facc15"},i=Math.min(100,Math.round(n.progress/Math.max(1,n.target)*100)),v=n.progress>=n.target&&!n.claimed;return`
          <div class="bounty-card${n.claimed?" is-claimed":v?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${_.color}; border-color:${_.color}66;">${_.name}</span>
              <strong class="bounty-title">${o(n.title)}</strong>
              <span class="bounty-reward-pill">+${n.rewardGold}g • +${n.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${o(n.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${i}%; background:${n.claimed||v?"#4ade80":_.color};"></div>
                </div>
                <span class="bounty-prog-text">${n.progress} / ${n.target}</span>
              </div>
              <button
                type="button"
                class="${v?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${o(n.id)}"
                ${v?"":"disabled"}
              >
                ${n.claimed?"Claimed ✓":v?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${k}
      ${m}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${r}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${o($.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${H("node_fire","px-icon-xs")} Streak: ${$.streak}d</span>
      </div>
      <div class="bounty-list">${L}</div>
      <div class="bounty-bonus-chest${l&&!$.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${H("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${wt.gold}g • +${wt.xp} XP • ${wt.starlightStones}× Starlight Stone • ${wt.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${l&&!$.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${l&&!$.bonusClaimed?"":"disabled"}
        >
          ${$.bonusClaimed?"Bonus Claimed ✓":l?"Claim Bonus Chest!":`${r}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(n=>{n.addEventListener("click",()=>s.onSetQuestsTab(n.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{p&&(d.selectedWorldMapZoneId=p.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(n=>{n.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:n.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&ps[s.selectedQuestId]){const l=ps[s.selectedQuestId],r=zt(t,l.id),c=r.status,m=Ot(t,l),L=c==="completed"?"Completed":c==="in_progress"?"In Progress":"Not Started";let n="";if(c==="not_started")n=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${o(l.startHint)}</p>
          <p class="quest-journal-sub">${o(l.shortSummary)}</p>
        </div>`;else{const P=l.stages.map((R,re)=>{if(c==="completed"||re<r.stage)return`<li class="quest-log-done"><s>${o(R.journalEntry)}</s></li>`;if(re===r.stage){const Y=Nt(t,l,re),W=Y?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(Y.current/Math.max(1,Y.target)*100)}%"></div>
                   </div>
                   <span>${Y.current} / ${Y.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${o(R.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${o(R.journalEntry)}</div>
                ${W}
              </li>`}return""}).join(""),J=c==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${o(l.completionSummary)}</p>
             </div>`:"";n=`<ul class="quest-journal-list">${P}</ul>${J}`}const _=m.checks.length>0?m.checks.map(P=>`<span class="quest-req-chip${P.met?" met":" unmet"}">${P.met?"✓":"✗"} ${o(P.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',i=(l.rewards.items??[]).map(P=>{const J=se[P.templateId];if(!J)return"";const R=P.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${be(J.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${R>1?`${R}× `:""}${o(J.name)}
          </span>`}).join(""),v=(l.rewards.unlocks??[]).map(P=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} ${o(us(P))}</div>`).join(""),y=t.pinnedQuestId===l.id,B=c==="in_progress"||c==="not_started"&&l.storyLine==="main"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${y?" is-pinned":""}" data-pin-quest="${l.id}">${y?`${H("pin","px-icon-xs")} Pinned ✓`:`${H("pin","px-icon-xs")} Track on HUD`}</button>`:"",G=l.storyLine==="main"?`<span class="quest-story-tag">MAIN · ${o(l.chapterLabel??"STORY")}</span>`:l.isGrindHunt?'<span class="quest-hunt-tag">HUNT BOUNTY</span>':"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${B}
          <span class="quest-qp-pill">${l.questPoints} QP • ${Es[l.difficulty]??l.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${c}">
        <div class="quest-detail-title-row">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${G}
            <h3 class="quest-title-${c}">${o(l.name)}</h3>
          </div>
          <span class="quest-status-badge status-${c}">${L}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${o(l.startNpcName)}</strong></span>
          <span>•</span>
          <span>${o(l.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${_}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${n}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${l.rewards.summaryLines.map(P=>`<li>${o(P)}</li>`).join("")}
        </ul>
        ${i?`<div class="quest-reward-items-row">${i}</div>`:""}
        ${v?`<div class="quest-unlocks-col">${v}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",P=>{const R=P.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:R})});return}const E=s.questSearch.trim().toLowerCase(),w=bt.filter(l=>l.storyLine==="main"),j=w.filter(l=>bs(t,l.id)==="completed").length,D=bt.length-w.length,Q=bt.filter(l=>{const r=bs(t,l.id);if(s.questFilter==="main"){if(l.storyLine!=="main")return!1}else if(s.questFilter==="side"){if(l.storyLine==="main")return!1}else if(s.questFilter!=="all"&&r!==s.questFilter)return!1;return E?l.name.toLowerCase().includes(E)||l.startNpcName.toLowerCase().includes(E)||l.startLocationHint.toLowerCase().includes(E)||l.shortSummary.toLowerCase().includes(E)||l.rewards.summaryLines.some(c=>c.toLowerCase().includes(E)):!0}),q=bt.length-f.completedCount-f.inProgressCount,S=[{id:"all",label:`All (${bt.length})`},{id:"main",label:`Main Story (${j}/${w.length})`,dotClass:"dot-gold"},{id:"side",label:`Side & Hunts (${D})`,dotClass:"dot-hunt"},{id:"in_progress",label:`Active (${f.inProgressCount})`,dotClass:"dot-yellow"},{id:"not_started",label:`Open (${q})`,dotClass:"dot-red"},{id:"completed",label:`Done (${f.completedCount})`,dotClass:"dot-green"}],h=ka(t);let z="";if(h){const l=zt(t,h.id),r=l.status==="in_progress"?h.stages[l.stage]:null,c=r?Nt(t,h,l.stage):null,m=Ot(t,h),L=t.pinnedQuestId===h.id;let n="";l.status==="in_progress"&&r?n=`➤ ${r.objectiveLabel}${c?` (${c.current}/${c.target})`:""}`:m.met?n=`Speak to ${h.startNpcName} • ${h.startLocationHint}`:n=`Unlock at ${m.checks.filter(i=>!i.met).map(i=>i.label).join(", ")} • Starts at ${h.startNpcName}`,z=`
      <div class="quest-msq-banner${l.status==="in_progress"?" is-active":""}">
        <div class="quest-msq-head">
          <span class="quest-story-tag">MAIN STORY · ${o(h.chapterLabel??"CAMPAIGN")}</span>
          <span class="quest-msq-prog">${j}/${w.length} Chapters</span>
        </div>
        <div class="quest-msq-title">${o(h.name)}</div>
        <div class="quest-msq-step">${o(n)}</div>
        <div class="quest-msq-actions">
          <button type="button" class="btn-primary btn-xs" data-quest-id="${h.id}">Open Journal</button>
          <button type="button" class="btn-secondary btn-xs btn-quest-pin${L?" is-pinned":""}" data-pin-quest="${h.id}">
            ${L?`${H("pin","px-icon-xs")} Tracked ✓`:`${H("pin","px-icon-xs")} Track`}
          </button>
        </div>
      </div>`}const F=Q.length>0?Q.map(l=>{const r=zt(t,l.id),c=r.status,m=Ot(t,l),L=c==="in_progress"?l.stages[r.stage]:null,n=L?Nt(t,l,r.stage):null,_=c==="in_progress"||c==="not_started"&&l.storyLine==="main",i=_&&t.pinnedQuestId===l.id;let v="";if(c==="in_progress"&&L){const B=n?` (${n.current}/${n.target})`:"";v=`➤ ${o(L.objectiveLabel)}${o(B)}`}else if(c==="completed"){const B=(l.rewards.unlocks??[]).map(G=>us(G)).join(", ");v=B?`✓ Unlocked: ${o(B)}`:`✓ ${o(l.shortSummary)}`}else if(m.met)v=`Speak to ${o(l.startNpcName)} • ${o(l.startLocationHint)}`;else{const B=m.checks.filter(G=>!G.met).map(G=>G.label).join(", ");v=`${H("lock","px-icon-xs")} Requires ${o(B)}`}const y=_?`<button type="button" class="quest-row-pin-btn${i?" is-pinned":""}" data-pin-quest="${l.id}" title="${i?"Unpin from HUD":"Track on HUD"}">${H("pin","px-icon-xs")}</button>`:"",A=l.storyLine==="main"?`<span class="quest-story-tag">MAIN · ${o(l.chapterLabel??"MSQ")}</span>`:l.isGrindHunt?'<span class="quest-hunt-tag">HUNT</span>':"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${c}${l.storyLine==="main"?" is-main-story":""}" data-quest-id="${l.id}">
                  <span class="quest-status-dot status-${c}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${c}">${o(l.name)}</span>
                      <span class="quest-row-badges">
                        ${A}
                        <span class="quest-diff-tag">${Es[l.difficulty]??l.difficulty}</span>
                        <span class="quest-qp-tag">${l.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${v}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${y}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${k}
    ${z}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${f.earned} / ${f.total}</span></strong>
          <div class="quest-overview-sub">Completed ${f.completedCount} of ${f.totalCount} Quests (${u}%) • Red = Open • Yellow = Active • Green = Done</div>
        </div>
      </div>
      <div class="skill-xp-track">
        <div class="skill-xp-fill" style="width:${u}%; background: linear-gradient(90deg, #facc15, #4ade80);"></div>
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
        ${S.map(l=>`
          <button type="button" class="quest-filter-pill${s.questFilter===l.id?" active":""}" data-quest-filter="${l.id}">
            ${l.dotClass?`<span class="qf-dot ${l.dotClass}"></span>`:""}${o(l.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${F}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(l=>{l.addEventListener("click",()=>s.onSetQuestsTab(l.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(l=>{l.addEventListener("click",()=>s.onSelectQuest(l.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(l=>{l.addEventListener("click",r=>{r.stopPropagation(),s.send({type:"pin_quest",questId:l.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(l=>{l.addEventListener("click",()=>s.onSetQuestFilter(l.dataset.questFilter))});const U=e.querySelector("#quest-search-input");U?.addEventListener("input",()=>{s.onSetQuestSearch(U.value)})}function mo(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const a=s.getNpcSpriteUrl(t.npc.sprite),p=t.choices.map(b=>`
        <button
          type="button"
          class="${b.tone==="turnin"?"btn-dialogue-choice tone-turnin":b.tone==="quest"?"btn-dialogue-choice tone-quest":b.tone==="primary"?"btn-dialogue-choice tone-primary":"btn-dialogue-choice tone-secondary"}"
          data-dlg-action="${b.action}"
          data-dlg-quest="${b.questId??""}"
          ${b.disabled?"disabled":""}
        >
          <span class="dlg-choice-label">${o(b.label)}</span>
          ${b.hint?`<span class="dlg-choice-hint">${o(b.hint)}</span>`:""}
        </button>`).join("");e.innerHTML=`
    <div class="npc-dialogue-card">
      <div class="npc-dialogue-header">
        <div class="npc-portrait-frame">
          ${a?`<img src="${a}" alt="${o(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:H(Zs(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${o(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${o(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${o(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${p}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(b=>{b.addEventListener("click",()=>{const f=b.dataset.dlgAction,u=b.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,f,u)})})}function ho(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const a=(t.items??[]).map(f=>{const $=se[f.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${Le(f.templateId,$,{compact:!0,quantity:f.quantity>1?f.quantity:void 0})}
          <span>${f.quantity>1?`${f.quantity}× `:""}${o(f.name)}</span>
        </div>`}).join(""),p=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&p.push(`+${t.gold} Gold`),t.xp&&p.push(`+${t.xp} Combat XP`);for(const f of t.skillXp??[]){const u=f.skill.charAt(0).toUpperCase()+f.skill.slice(1);p.push(`+${f.xp} ${u} XP`)}const b=t.unlockLabels.map(f=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} Unlocked: ${o(f)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${o(t.questName)}!</h3>
      <p class="qc-summary">${o(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${p.map(f=>`<span class="qc-stat-pill">${o(f)}</span>`).join("")}
      </div>

      ${a?`<div class="qc-items-grid">${a}</div>`:""}
      ${b?`<div class="quest-unlocks-col">${b}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function Qs(e,s){const{player:t}=s,a=Hs(t),p=zs(t),b=Math.max(0,Math.floor(t.unspentAp??0)),f=t.inventory.find(w=>w.templateId==="ap_reset_scroll"),u=Lt.map(w=>{const j=Ct[w],D=p[w];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${j.color}66; color:${j.color}">${j.label}</span>
          <div class="ap-stat-info">
            <strong>${j.fullName}</strong>
            <span>${j.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${j.color}">${D}</strong>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${w}:1" ${b<1?"disabled":""}>+1</button>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${w}:5" ${b<5?"disabled":""}>+5</button>
        </div>
      </div>
    `}).join(""),$=Os(t),M=$.nextGearTier??$.currentGearTier,k=["monsters","pq_dungeon","boss_raid","crafting"].map(w=>{const j=qa[w];return`
        <div class="gear-source-chip" style="border-color:${j.color}44;">
          <strong style="color:${j.color};">${o(j.shortLabel)}</strong>
          <span>${o(M.sources[w])}</span>
        </div>`}).join(""),E=d.gearLadderExpanded?`<div class="gear-ladder-all">
        ${Na.map(w=>{const j=w.tier===$.currentGearTier.tier,D=$.nextGearTier?.tier===w.tier;return`
            <div class="gear-ladder-row${j?" is-current":D?" is-next":""}">
              <div class="gear-ladder-row-left">
                <span class="gear-ladder-lv" style="color:${w.accentColor}; border-color:${w.accentColor}66;">Lv.${w.reqLevel}</span>
                <div style="min-width:0;">
                  <div class="gear-ladder-row-title">${o(w.name)}${j?" (Current)":D?" (Next)":""}</div>
                  <div class="gear-ladder-row-sub">Era ${w.era} · ${o(w.regionName)} · ${o(w.materialTheme)}</div>
                </div>
              </div>
              <span class="gear-ladder-status ${w.status==="playable"?"is-live":"is-planned"}">${w.status==="playable"?"Live":"Era "+w.era}</span>
            </div>`}).join("")}
      </div>`:"";e.innerHTML=`
    <div class="talents-body">
      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Available Stat Points: <strong style="color:var(--gold-bright)">${b}</strong></div>
          <div class="talents-prog-line">Combat Lv.${$.combatLevel}/${$.maxCombatLevel} • <span style="color:${$.era.color}; font-weight:700;">Era ${$.era.era} (${o($.era.name)})</span> • Total Skill Lv.${$.totalLevel}/${$.maxTotalLevel}</div>
        </div>
        <div class="talents-banner-actions">
          <button type="button" class="btn-primary btn-xs" id="btn-auto-ap" ${b<=0?"disabled":""}>Auto-Assign (${b})</button>
          ${f?`<button type="button" class="btn-secondary btn-xs" id="btn-use-ap-reset">Use Stat Reset (×${f.quantity})</button>`:""}
        </div>
      </div>

      <div class="ap-stats-grid">${u}</div>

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

      <div class="gear-ladder-card">
        <div class="gear-ladder-head">
          <div>
            <div class="gear-ladder-title">Gear Tiers (Every 10 Levels • Lv.1 → 200)</div>
            <div class="gear-ladder-sub">Best gear at every 10 levels comes from Monsters, PQs, Bosses/Raids &amp; Crafting</div>
          </div>
          <button type="button" class="btn-secondary btn-xs" id="btn-toggle-gear-ladder">
            ${d.gearLadderExpanded?"Hide All 20 Tiers ▲":"Browse All 20 Tiers ▼"}
          </button>
        </div>

        <div class="gear-ladder-summary">
          <div class="gear-ladder-box">
            <span class="gear-ladder-box-kicker">Current Band · Lv.${$.currentGearTier.reqLevel}</span>
            <span class="gear-ladder-box-name" style="color:${$.currentGearTier.accentColor};">${o($.currentGearTier.name)}</span>
            <span class="gear-ladder-box-meta">Era ${$.currentGearTier.era} · ${o($.currentGearTier.materialTheme)}</span>
          </div>
          ${$.nextGearTier?`<div class="gear-ladder-box is-next">
                   <span class="gear-ladder-box-kicker">Next Gear Milestone · Lv.${$.nextGearTier.reqLevel}</span>
                   <span class="gear-ladder-box-name" style="color:${$.nextGearTier.accentColor};">${o($.nextGearTier.name)}</span>
                   <span class="gear-ladder-box-meta">Era ${$.nextGearTier.era} · ${o($.nextGearTier.regionName)}</span>
                 </div>`:`<div class="gear-ladder-box is-next">
                   <span class="gear-ladder-box-kicker">Mythic Cap Reached!</span>
                   <span class="gear-ladder-box-name" style="color:#f472b6;">Lv.200 Eternium Pinnacle</span>
                   <span class="gear-ladder-box-meta">Max Combat Tier across all 10 Eras</span>
                 </div>`}
        </div>

        <div class="gear-source-caption">Best-in-Slot Sources for Lv.${M.reqLevel} · ${o(M.name)}</div>
        <div class="gear-source-grid">${k}</div>
        ${E}
      </div>
    </div>
  `,e.querySelectorAll("[data-alloc-ap]").forEach(w=>{w.addEventListener("click",()=>{const[j,D]=(w.dataset.allocAp??"").split(":");j&&s.send({type:"allocate_ap",stat:j,amount:Number(D)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{f&&s.send({type:"use_item",itemId:f.id})}),e.querySelector("#btn-toggle-gear-ladder")?.addEventListener("click",()=>{d.gearLadderExpanded=!d.gearLadderExpanded,Qs(e,s)})}function yo(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function $o(e,s){const{player:t,activeJobInstructor:a}=s,p=yo(a,t.classId),b=p===t.classId,f=pt[p],u=pt[t.classId],$=Tt[t.classId],M=Tt[p],k=kt(t),E=t.subClass?Be[t.subClass]:null,w=b&&k<1&&t.level>=$e,j=b&&k>=1&&t.level>=me&&!t.subClass,D=b&&k>=1,Q=b&&D&&t.level>=me,q=a?.sprite??M.npcId,S=s.getNpcSpriteUrl(q),h=a?.name??M.name,z=a?.dialogue??`Train hard to unlock your Level ${$e} 1st Job and Level ${me} 2nd Job specialization!`,F=`
    <div class="job-instructor-hero" style="border-color:${f.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${f.accentColor}88;">
        ${S?`<img src="${S}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${f.accentColor}">${o(h)}</div>
        <div class="job-instructor-quote">${o(z)}</div>
      </div>
    </div>
  `,U=b?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${o(f.name)}</strong> job paths. To advance your <strong>${o(u.name)}</strong>, visit <strong>${o($.shortName)}</strong> inside Valenhold's ${o($.hall)}.
       </div>`,l=Sa(p),r=se[f.starterWeaponId],c=se[f.beginnerWeaponId],m=Rs(p).filter(B=>B.unlockLevel<=$e),L=ts(p).find(B=>B.jobTier===1),n=p==="knight"?`${r?.name??"Iron Runeblade"} + Oak Buckler`:r?.name??"Class Weapon",_=L?(()=>{const B=at(L.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${B.bg2}, ${B.bg} 82%); border-color:${B.rim}; color:${B.fg};">${B.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${B.rim}">${o(L.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${L.range}t)</span></strong>
              <span>${o(L.description)}</span>
            </div>
          </div>`})():"",i=m.map(B=>{const G=Oe(B.id);return`
        <div class="subclass-spell-row">
          ${G?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${G.bg2}, ${G.bg} 82%); border-color:${G.rim}; color:${G.fg};">${G.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${B.color}">${o(B.name)} <span style="color:var(--ink-muted); font-weight:500;">(${B.mpCost} MP • ${(B.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${o(B.description)}</span>
          </div>
        </div>`}).join(""),v=`
    <div class="first-job-card${D?" is-chosen":w?" is-ready":""}" style="border-color:${D?f.accentColor:w?"#fde047":`${f.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${f.accentColor}88;">
          <img src="${be(f.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${f.accentColor}; margin:0;">1st Job — ${o(f.name)} (Lv.${$e})</h4>
          <span class="subclass-title">${o(f.title)} • Upgrades from Beginner (${o(c?.name??"Training Gear")})</span>
        </div>
        ${D?'<span class="skill-node-state state-active">COMPLETED ✓</span>':w?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${o(f.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${o(f.name)} weapons &amp; shields</strong> (grants <strong>${o(n)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${o(L?.name??`${f.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${o(f.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${$e})</div>
        ${_}${i}
      </div>
      <div class="subclass-footer">
        ${b?D?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${o(f.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${w?"":"disabled"}>${w?`Advance to 1st Job: ${o(f.name)} (+2 Pts)`:`Unlocks at Lv.${$e} (${t.level}/${$e})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${o(f.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,y=l.map(B=>{const G=b&&t.subClass===B.id,P=!Q||!!t.subClass,J=_a(B.id),R=ts(p,B.id).find(W=>W.jobTier===2),re=R?(()=>{const W=at(R.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${W.bg2}, ${W.bg} 82%); border-color:${W.rim}; color:${W.fg};">${W.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${W.rim}">${o(R.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${R.range}t)</span></strong>
                  <span>${o(R.description)}</span>
                </div>
              </div>`})():"",Y=J.length>0||re?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${re}
              ${J.map(W=>{const ae=Oe(W.id);return`
                    <div class="subclass-spell-row">
                      ${ae?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${ae.bg2}, ${ae.bg} 82%); border-color:${ae.rim}; color:${ae.fg};">${ae.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${W.color}">${o(W.name)} <span style="color:var(--ink-muted); font-weight:500;">(${W.mpCost} MP • ${(W.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${o(W.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${G?" is-chosen":""}" style="border-color:${G?B.color:`${B.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${B.color}; color:${B.color}">${o(B.badge)}</span>
            <div>
              <h4 style="color:${B.color}; margin:0;">${o(B.name)}</h4>
              <span class="subclass-title">${o(B.title)}</span>
            </div>
            ${G?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${o(B.description)}</p>
          <ul class="subclass-perks">
            ${B.perks.map(W=>`<li>${o(W)}</li>`).join("")}
          </ul>
          ${Y}
          <div class="subclass-footer">
            ${b?G?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${B.id}">Switch to ${o(B.name)} (${t.inventory.some(W=>W.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${B.id}" ${P?"disabled":""}>${D?Q?`Advance to ${o(B.name)} (+2 Pts)`:`Unlocks at Lv.${me}`:`Requires 1st Job (Lv.${$e}) &amp; Lv.${me}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${o(f.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),A=b?`
      <div class="job-roadmap-strip">
        <div class="job-step${k===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${k===1?" is-current":k>=2?" is-done":w?" is-ready":""}">
          <span class="job-step-lvl">Lv.${$e}</span>
          <strong>1st Job: ${o(f.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${k>=2?" is-current":j?" is-ready":""}">
          <span class="job-step-lvl">Lv.${me}</span>
          <strong>2nd Job: ${E?o(E.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${E?E.color:k===0?"#d6cbb5":f.accentColor}">${o(wa(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${E?`You have mastered the 2nd Job path of the ${E.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:w?`You reached Level ${$e}! Advance to ${f.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:k===0?`Train as a Beginner until Level ${$e} to advance into your 1st Job (${f.name}), then specialize at Level ${me}!`:Q?`Choose your Level ${me} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${me} to specialize your ${f.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${F}
      ${U}
      ${A}
      ${v}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${me})</h3>
      <div class="subclass-grid">${y}</div>
    </div>
  `,b&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(B=>{B.addEventListener("click",()=>{const G=B.dataset.chooseSubclass;G&&s.send({type:"choose_subclass",subClass:G})})}),e.querySelectorAll("[data-respec-subclass]").forEach(B=>{B.addEventListener("click",()=>{const G=B.dataset.respecSubclass;G&&s.send({type:"respec_subclass",subClass:G})})}))}function ct(e,s){const{player:t,bankFilter:a,bankVaultTab:p}=s,b=t.bank??[],f=t.sharedBank??[],u=p==="shared",$=u?f:b,M=u?jt:gs(t);if(u)ye.clear();else{const c=new Set(b.map(m=>m.id));for(const m of Array.from(ye))c.has(m)||ye.delete(m)}const k=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${u?"":" active"}" data-bank-vault-tab="personal">
        ${H("npc_banker","px-icon-xs")} Personal (${b.length}/${gs(t)})
      </button>
      <button type="button" class="talents-tab-btn${u?" active":""}" data-bank-vault-tab="shared">
        ${H("crate","px-icon-xs")} Shared Account (${f.length}/${jt})
      </button>
    </div>`,E=d.bankSearchQuery.trim().toLowerCase(),w=c=>{if(E&&!(c.name.toLowerCase().includes(E)||c.description.toLowerCase().includes(E)||c.rarity.toLowerCase().includes(E)))return!1;if(a==="all")return!0;const m=se[c.templateId];return a==="scroll"?!!(m?.scrollSpec||c.templateId.includes("reset_scroll")):a==="equipment"?c.kind==="equipment"||c.kind==="tool":a==="consumable"?c.kind==="consumable":c.kind==="material"&&!m?.scrollSpec},j=$.filter(w),Q=[{id:"all",label:`All (${$.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(c=>`<button type="button" class="talents-tab-btn${a===c.id?" active":""}" data-bank-filter="${c.id}">${c.label}</button>`).join(""),q=(c,m)=>{const L=ce[c.rarity],n=c.kind==="equipment"?Fe(c):{},_=c.kind==="equipment"?Ce(n):o(c.description),i=c.upgradeLevel>0?` +${c.upgradeLevel}`:"",v=c.quantity>1?` ×${c.quantity}`:"",y=c.kind==="equipment"&&c.slot?ot(t,n,c.slot,!0):"",A=Math.max(1,Math.min(c.quantity,xe.get(`vault:${c.id}`)??c.quantity));xe.set(`vault:${c.id}`,A);const B=u?dt(c,A):0,G=!u||t.gold>=B,P=`
      <div class="equip-tooltip-head">
        ${Le(c.templateId,c.rarity,{upgradeLevel:c.upgradeLevel,quantity:c.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${L.color}">${c.locked?`${H("lock","px-icon-xs")} `:""}${o(c.name)}${i}${v}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Pe(c,t)}
            <span class="item-rarity-pill" style="color:${L.color}">${L.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${_}</div>
      ${y}
      ${lt(c,!0)}
      ${Fs(c.quantity,A)}
      ${u?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${G?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${B}g</strong>${G?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${c.id}" ${G?"":"disabled"}>
                 Withdraw${c.quantity>1?` ×${A}`:""} to Bag (-${B}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${c.id}">
                 Withdraw${c.quantity>1?` ×${A}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Re({owner:"bank",key:`bank-vault:${c.id}`,anchorEl:m,html:P,borderColor:L.color,preferredSide:"vertical",ariaLabel:c.name,highlightAnchor:u,bindEvents:J=>{let R=A;const re=Y=>{if(R=Math.max(1,Math.min(c.quantity,Y)),xe.set(`vault:${c.id}`,R),J.querySelectorAll("[data-split-qty]").forEach(W=>{W.classList.toggle("active",Number(W.dataset.splitQty)===R)}),u){const W=dt(c,R),ae=t.gold>=W,le=J.querySelector("[data-tt-fee-line]");le&&(le.style.color=ae?"#fde68a":"#fca5a5",le.innerHTML=`${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${W}g</strong>${ae?"":` (Have ${t.gold}g)`}`);const de=J.querySelector("[data-tt-shared-withdraw]");de&&(de.disabled=!ae,de.textContent=`Withdraw${c.quantity>1?` ×${R}`:""} to Bag (-${W}g)`)}else{const W=J.querySelector("[data-tt-withdraw]");W&&(W.textContent=`Withdraw${c.quantity>1?` ×${R}`:""}`)}};J.querySelectorAll("[data-split-qty]").forEach(Y=>{Y.addEventListener("click",()=>{re(Number(Y.dataset.splitQty))})}),J.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ye.delete(c.id),x("bank"),ct(e,s)}),J.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{ye.delete(c.id),xe.delete(`vault:${c.id}`),x("bank"),s.send({type:"bank_withdraw",itemId:c.id,quantity:R})}),J.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{xe.delete(`vault:${c.id}`),x("bank"),s.send({type:"shared_bank_withdraw",itemId:c.id,quantity:R})})}})},S=j.length===0?E?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${o(d.bankSearchQuery)}".</p>`:u?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${j.map(c=>{const m=ce[c.rarity],L=it(c),n=!u&&ye.has(c.id),_=u?` • Withdraw Fee ${dt(c,c.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${n?" is-bank-picked":""}${c.locked?" is-item-locked":""}"
                data-bank-vault-tile="${c.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${m.color}"
                style="border-color:${n?"#4ade80":m.color};"
                title="${o(c.name)} • ${o(L.label)}${_}${c.locked?" (Locked)":""}"
                aria-label="${o(c.name)} (${o(L.label)})"
              >
                <img src="${be(c.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${n?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${c.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                ${c.upgradeLevel>0?`<span class="compact-tile-upg">+${c.upgradeLevel}</span>`:""}
                ${c.quantity>1?`<span class="compact-tile-qty">×${c.quantity}</span>`:Ke(c,t.classId,"is-br")}
              </button>`}).join("")}</div>`,h=ye.size,z=La,F=t.inventory.reduce((c,m)=>m.kind==="material"&&!m.locked?c+m.quantity:c,0),U=Ns(t.resourcePouches),l=F+U;e.innerHTML=`
    ${k}
    ${u?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${H("coin","px-icon-xs")} Account Shared Vault (${f.length}/${jt})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${z.common}g · Uncommon ${z.uncommon}g · Rare ${z.rare}g · Epic ${z.epic}g · Mythic ${z.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${H("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${$.length}/${M}</strong>${M>fs?` <span style="color:#86efac;">(+${M-fs} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${H("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="${l>0?"btn-primary bank-btn-emerald":"btn-secondary"} btn-xs" id="btn-bank-deposit-resources" ${l===0?"disabled":""} title="Deposit all raw resources from Skill Pouches &amp; Backpack into Bank Vault">Deposit Raw${l>0?` (${l})`:""}</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${o(d.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${d.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${Q}</div>
    ${S}
    ${u?`<div class="bank-batch-bar">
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
  `,Ue(e,"bank");const r=e.querySelector("#bank-search-input");if(r?.addEventListener("input",()=>{const c=r.selectionStart??r.value.length;d.bankSearchQuery=r.value,x("bank"),ct(e,s);const m=e.querySelector("#bank-search-input");m&&(m.focus(),m.setSelectionRange(c,c))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{d.bankSearchQuery="",x("bank"),ct(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(c=>{c.addEventListener("click",()=>{const m=c.dataset.bankVaultTab==="shared"?"shared":"personal";m!==p&&(Za(),s.onSetBankVaultTab(m))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(c=>{c.addEventListener("click",()=>{const m=c.dataset.bankVaultTile,L=$.find(i=>i.id===m);if(!L)return;if(u){d.activeEquipTooltipOwner==="bank"&&d.activeEquipTooltipKey===`bank-vault:${m}`?x("bank"):q(L,c);return}ye.has(m)?ye.delete(m):ye.add(m);const n=e.closest(".rpg-window-scroll"),_=n?.scrollTop??0;if(ct(e,s),n&&(n.scrollTop=_),ye.size===1){const[i]=Array.from(ye),v=$.find(A=>A.id===i),y=e.querySelector(`[data-bank-vault-tile="${i}"]`);v&&y&&q(v,y)}else x("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{ye.clear(),x("bank"),ct(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const c=Array.from(ye);c.length!==0&&(ye.clear(),x("bank"),c.length===1?s.send({type:"bank_withdraw",itemId:c[0]}):s.send({type:"bank_withdraw_batch",itemIds:c}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(c=>{c.addEventListener("click",()=>{x("bank");const m=c.dataset.bankFilter;m&&s.onSetBankFilter(m)})}),d.activeEquipTooltipOwner==="bank"&&d.activeEquipTooltipKey?.startsWith("bank-vault:")){const c=d.activeEquipTooltipKey.slice(11),m=$.find(n=>n.id===c),L=m?e.querySelector(`[data-bank-vault-tile="${c}"]`):null;m&&L&&(u||ye.size===1)?q(m,L):x("bank")}}export{Pe as A,it as B,Ke as C,to as D,no as E,Ue as F,ro as G,Re as H,Xa as I,Et as J,lt as K,ss as L,ws as R,g as S,ls as _,uo as a,wo as b,Za as c,x as d,_o as e,To as f,Ka as g,Oe as h,Eo as i,qo as j,at as k,Mo as l,d as m,Ja as n,o,Bo as p,Lo as q,xo as r,qs as s,Co as t,eo as u,Le as v,Ds as w,Ae as x,Ce as y,ot as z};
