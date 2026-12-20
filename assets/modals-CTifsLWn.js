const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-ZaIx7pfe.js","./sprites-C3KRSRBD.js","./shared-RNXRblAS.js","./skillingPanel-Dd8bUcqM.js","./atlasPanel-CIUveWg9.js"])))=>i.map(i=>d[i]);
import{t as be,u as H,e as Gs,f as Js,C as Ws,r as Ks,d as Ys}from"./sprites-C3KRSRBD.js";import{I as se,R as ce,h as xs,K as Is,d as Xs,L as Zt,t as es,N as Zs,O as os,U as ea,C as pt,V as ta,X as sa,z as kt,Y as me,_ as $e,$ as aa,a0 as As,a1 as Fe,a2 as De,a3 as oa,a4 as Ps,a5 as It,a6 as is,a7 as ns,a8 as Te,a9 as la,aa as Rs,ab as ia,ac as na,ad as ra,ae as ca,af as da,ag as ts,ah as pa,ai as rs,aj as At,ak as Pt,al as ut,am as cs,an as ua,ao as ba,ap as Rt,aq as ga,ar as fa,as as Ht,at as ds,au as va,av as ma,aw as ha,ax as wt,Q as ps,e as zt,ay as Ot,az as jt,aA as us,aB as bt,aC as bs,aD as ya,aE as $a,aF as ka,aG as Sa,m as Hs,aH as zs,aI as Lt,aJ as Ct,aK as Nt,aL as gs,aM as dt,aN as Os,aO as _a,aP as fs,aQ as Dt,aR as vs,aS as gt,aT as ms,aU as wa,aV as qa,aW as La,aX as Ft,aY as Ca,aZ as Ma,a_ as Ea,a$ as Ba,b0 as Ta,b1 as xa,b2 as Ut,b3 as Ia,b4 as Vt,b5 as Qt,b6 as Gt,b7 as hs,b8 as Aa,B as Ge,b9 as Pa,ba as ys,bb as $s,bc as Ra,bd as Ha,be as za,bf as Oa}from"./shared-RNXRblAS.js";const ja="modulepreload",Na=function(e,s){return new URL(e,s).href},ks={},ls=function(s,t,a){let d=Promise.resolve();if(t&&t.length>0){let v=function($){return Promise.all($.map(B=>Promise.resolve(B).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};const b=document.getElementsByTagName("link"),S=document.querySelector("meta[property=csp-nonce]"),q=S?.nonce||S?.getAttribute("nonce");d=v(t.map($=>{if($=Na($,a),$ in ks)return;ks[$]=!0;const B=$.endsWith(".css"),T=B?'[rel="stylesheet"]':"";if(!!a)for(let U=b.length-1;U>=0;U--){const w=b[U];if(w.href===$&&(!B||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${$}"]${T}`))return;const Q=document.createElement("link");if(Q.rel=B?"stylesheet":ja,B||(Q.as="script"),Q.crossOrigin="",Q.href=$,q&&Q.setAttribute("nonce",q),document.head.appendChild(Q),B)return new Promise((U,w)=>{Q.addEventListener("load",U),Q.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${$}`)))})}))}function g(v){const b=new Event("vite:preloadError",{cancelable:!0});if(b.payload=v,window.dispatchEvent(b),!b.defaultPrevented)throw v}return d.then(v=>{for(const b of v||[])b.status==="rejected"&&g(b.reason);return s().catch(g)})},f={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},js={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:f.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:f.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:f.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:f.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:f.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:f.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:f.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:f.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:f.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:f.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:f.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:f.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:f.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:f.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:f.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:f.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:f.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:f.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:f.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.leaf}};function ho(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${be(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:f.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:f.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:f.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:f.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:f.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:f.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:f.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:f.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const a=js[e.id];if(a)return{svgHtml:a.iconSvg,color:a.rim,bg:a.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:f.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:f.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:f.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:f.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:f.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:f.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:f.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:f.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:f.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:f.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:f.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:f.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:f.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:f.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:f.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:f.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:f.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:f.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:f.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:f.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:f.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const d=f[t];return d?{svgHtml:d,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:f.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function Ss(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function yo(e,s){return[...e].sort((t,a)=>{const d=Ss(t)-Ss(a);return d!==0?d:t.id.localeCompare(a.id)})}function Da(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=se[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function Fa(){const e=[];for(const s of Object.values(se)){if(s.kind!=="consumable")continue;const t=Oe(`item:${s.id}`);t&&e.push(t)}return e}function $o(e){return e==="knight"?f.sword:e==="wizard"?f.fireball:f.bow}function Oe(e){if(!e)return null;if(e.startsWith("item:")){const a=e.slice(5),d=se[a];if(!d||d.kind!=="consumable")return null;const g=Da(a),v=be(a),b=d.name.split(" "),S=a==="health_potion"?"HP Pot":a==="mana_potion"?"MP Pot":b[b.length-1].slice(0,7),q=d.defaultRarity?ce[d.defaultRarity].color:g.rim;return{id:e,name:d.name,short:S,bg:g.bg,bg2:g.bg2,rim:a==="health_potion"||a==="mana_potion"?g.rim:q,fg:g.fg,iconSvg:`<img src="${v}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:a}}const s=xs[e];if(!s)return null;const t=js[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:f.bolt}}function Ua(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function Jt(e,s){let t=0;for(const a of e.inventory)a.templateId===s&&(t+=a.quantity);return t}const E={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Va={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:f.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:f.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:f.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:f.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:f.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:E.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:f.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:E.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:f.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:E.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:E.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:f.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:E.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:E.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:E.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:f.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:f.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:f.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:E.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:E.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:E.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:f.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:E.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:E.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:f.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:E.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:E.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:E.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:f.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:f.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:E.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:f.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:f.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:E.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:f.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:f.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:E.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:f.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:E.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:E.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:E.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:E.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:E.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:E.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:f.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:f.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:E.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:f.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:f.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:E.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:f.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:E.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:f.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:E.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:f.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:f.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:E.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:f.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:f.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:f.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:f.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:f.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:f.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.quicksilver_draw}};function at(e){const s=Is[e],t={fist:f.fist,stick:f.stick,wand:f.wand,slingshot:f.slingshot,sword:f.sword,fireball:f.fireball,bow:f.bow,cleave:f.cleave,meteor:f.meteor,frost:f.frost,arrow:f.arrow,volley:f.volley},d={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...d,iconSvg:t[s?.icon??"sword"]??f.sword}}function _s(e,s="#f2c15a"){const t=Va[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:f.arcane_brilliance}}function Qa(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function ko(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function So(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function _o(e){return e.replace(/👑/g,H("crown","px-icon-xs")).replace(/🔥/g,H("flame","px-icon-xs")).replace(/🚩/g,H("flag","px-icon-xs")).replace(/🏆/g,H("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,H("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,H("sword_cross","px-icon-xs")).replace(/🪙|💰/g,H("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,H("hammer","px-icon-xs")).replace(/🍀/g,H("clover","px-icon-xs")).replace(/🧭/g,H("compass","px-icon-xs")).replace(/🍃/g,H("leaf","px-icon-xs")).replace(/📜/g,H("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,H("biome_skull","px-icon-xs")).replace(/✨/g,H("sparkle","px-icon-xs")).replace(/⭐|🌟/g,H("star","px-icon-xs")).replace(/🐾|🐶/g,H("paw","px-icon-xs")).replace(/🔔/g,H("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,H("node_pickaxe","px-icon-xs")).replace(/🐟/g,H("node_fish","px-icon-xs")).replace(/🌿/g,H("node_herb","px-icon-xs")).replace(/🪵|🌲/g,H("node_axe","px-icon-xs")).replace(/💎|🔮/g,H("node_rune","px-icon-xs")).replace(/📦/g,H("crate","px-icon-xs")).replace(/🏦/g,H("npc_banker","px-icon-xs"))}const fe=new Set,ye=new Set;function Ga(){fe.clear(),ye.clear(),I("bank"),I("inventory")}const Ja={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},Wa={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},Ka=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function o(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ce(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const Ae={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},Ns={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},ss=["helm","armor","gloves","boots"],ws=["weapon","offhand","cape","amulet","ring"];function ot(e,s,t,a=!1){if(!t||!s)return"";const d=e.equipment[t],g=ea(s,d);if(!d){const B=g.map(T=>`<span class="cmp-chip cmp-up">${o(T.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${a?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${Ae[t]}:</span>
        ${B||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const v=`${d.name}${d.upgradeLevel>0?` +${d.upgradeLevel}`:""}`,b=g.filter(B=>B.delta>0).length,S=g.filter(B=>B.delta<0).length,q=b>0&&S===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':S>0&&b===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':b>0&&S>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",$=g.length>0?g.map(B=>`<span class="cmp-chip ${B.delta>0?"cmp-up":"cmp-down"}">${o(B.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${a?" is-compact":""}">
      ${q}
      <span class="compare-label">vs ${o(v)}:</span>
      ${$}
    </div>`}let Be=0,ht=null;function Ze(){ht!==null&&(window.clearTimeout(ht),ht=null)}function yt(e,s=!1){const t=Zs(e),a=os(e),d=a.count>0&&Date.now()<Be,g=s?`Junk (${t.totalGold}g)`:t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",v=d?`Confirm? (${a.totalGold}g)`:s?"Sell All":a.count>0?`Sell All (${a.count} • ${a.totalGold}g)`:"Sell All",b=!s||t.count>0;return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class and compact stacks">⇅ Sort</button>
      ${b?`<button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${g}</button>`:""}
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${a.count>0?" has-items":""}${d?" is-confirming":""}" ${a.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${v}</button>
    </div>`}function $t(e){const s=os(e);if(!(s.count>0&&Date.now()<Be)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const d=[];s.toolCount>0&&d.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&d.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&d.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const g=s.notableNames.length>0?` (${s.notableNames.map(v=>o(v)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${H("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${d.join(" &amp; ")}${g}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${H("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function Mt(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Be=0,Ze(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Be=0,Ze(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Be=0,Ze(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Be=0,Ze(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Be=0,Ze(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const a=Date.now();if(a<Be)Be=0,Ze(),s.send({type:"sell_all_bag"});else{const d=os(s.player),v=d.toolCount>0||d.rareOrHigherCount>0||d.upgradedCount>0?9e3:4500;Be=a+v,Ze(),ht=window.setTimeout(()=>{ht=null,e.isConnected&&t()},v+60),t()}})}function it(e){let s;return typeof e=="string"?s=se[e]?.classRestriction:"templateId"in e?s=e.classRestriction??se[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function Pe(e,s,t={}){const a=typeof s=="string"?s:s?.classId,d=typeof s=="object"&&s?s:void 0,g=it(e),v=!!(a&&g.classId&&g.classId!==a),b=v&&a?`${g.label} only (your hero is ${pt[a]?.name??a})`:g.title,S=t.mini?g.short:g.label,q=`<span class="item-class-pill ${g.cssMod}${v?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${g.classId??"all"}" title="${o(b)}">${o(S)}</span>`,$=typeof e=="string"?se[e]:"templateId"in e?se[e.templateId]:se[e.id],B=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,T=typeof e=="string"?$?.kind:e.kind??$?.kind,W=typeof e=="string"?$?.slot:e.slot??$?.slot;if(!W||T!=="equipment"&&T!=="tool")return q;const Q=typeof e=="string"?$?.requiredJobTier:e.requiredJobTier??$?.requiredJobTier,U=ta({templateId:B,kind:T,slot:W,classRestriction:g.classId??void 0,requiredJobTier:Q}),w=Math.max(1,typeof e=="string"?$?.minLevel??1:e.minLevel??$?.minLevel??1);if(T==="tool"){const i=$?.toolKind,_=i?sa[i]:null,l=Math.max(1,$?.reqSkillLevel??1),p=_?_[0].toUpperCase()+_.slice(1):"Skill",L=d&&_?d.skills[_]?.level??1:null,D=L!==null&&L<l,x=D?" is-req-unmet":L!==null?" is-req-met":"";if(t.mini)return`${q}<span class="item-req-pill is-lvl is-mini${x}" title="${o(`${p} Lv.${l} required`)}">Lv.${l}</span>`;const V='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',P=`<span class="item-req-pill is-lvl${x}" title="${o(D?`Requires ${p} Lv.${l} (you are Lv.${L})`:`Requires ${p} Lv.${l}`)}">${o(`${p} Lv.${l}`)}</span>`;return`${q}${V}${P}`}const k=d?kt(d):null,m=k!==null&&k<U,z=d!==void 0&&d.level<w,N=m?" is-req-unmet":"",h=z?" is-req-unmet":d?" is-req-met":"";if(t.mini){const i=U>0?`<span class="item-req-pill is-job is-job-${U} is-mini${N}" title="${U===1?"1st Job required":"2nd Job required"}">${U===1?"1st":"2nd"}</span>`:"",_=`<span class="item-req-pill is-lvl is-mini${h}" title="Character Level ${w} required">Lv.${w}</span>`;return`${q}${i}${_}`}const n=U===2?"2nd Job":U===1?"1st Job":"Beginner+",c=U===2?`Requires 2nd Job (Lv.${me}+)`:U===1?`Requires 1st Job (${g.classId?g.label:"Class"}, Lv.${$e}+)`:"Usable by Beginner (Lv.1+) and higher jobs",r=z?`Requires Character Level ${w} (you are Level ${d?.level??1})`:`Requires Character Level ${w}`,y=`<span class="item-req-pill is-job is-job-${U}${N}" title="${o(c)}">${n}</span>`,M=`<span class="item-req-pill is-lvl${h}" title="${o(r)}">Lv.${w}</span>`;return`${q}${y}${M}`}function Ya(){document.getElementById("equip-error-popup")?.remove()}function qs(e,s){Ya();const t=s.filter(q=>q.trim().length>0);if(t.length===0)return;const a=document.createElement("div");a.id="equip-error-popup",a.className="equip-error-overlay",a.setAttribute("role","alertdialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Cannot Equip Item");const d=e?ce[e.rarity].color:"#fca5a5",g=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",v=e?`
      <div class="equip-error-item-row">
        ${Le(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${d}">${o(e.name)}${g}</strong>
          <span>Equip requirements not met</span>
        </div>
      </div>`:"";a.innerHTML=`
    <div class="equip-error-dialog">
      <div class="equip-error-head">
        <span class="equip-error-badge" aria-hidden="true">!</span>
        <strong>Cannot Equip</strong>
        <button type="button" class="equip-tooltip-close" data-close-equip-err="1" aria-label="Close">✕</button>
      </div>
      ${v}
      <ul class="equip-error-reasons">
        ${t.map(q=>`<li>${o(q)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const b=()=>{window.removeEventListener("keydown",S),a.remove()},S=q=>{(q.key==="Escape"||q.key==="Enter")&&(q.preventDefault(),b())};a.addEventListener("click",q=>{q.target===a&&b()}),a.querySelectorAll("[data-close-equip-err]").forEach(q=>{q.addEventListener("click",b)}),window.addEventListener("keydown",S),document.body.appendChild(a)}function Ke(e,s,t=""){const a=it(e);if(!a.classId)return"";const d=!!(s&&a.classId!==s);return`<span class="item-tile-cls-pip ${a.cssMod}${d?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${a.short}</span>`}function Le(e,s,t={}){const a=ce[s].color,d=be(e),g=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",v=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",b=Ke(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${a}88; box-shadow: inset 0 0 12px ${a}24;">
      <img src="${d}" alt="" class="item-sprite-img" draggable="false" />
      ${b}
      ${g}
      ${v}
    </div>`}function qt(e,s){const t=e.getContext("2d");if(!t)return;const a=e.width,d=e.height;t.clearRect(0,0,a,d);const g=s.equipment.weapon?.upgradeLevel??0,v=g>=8?"rgba(255, 213, 79, 0.34)":g>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",b=t.createRadialGradient(a*.5,d*.48,8,a*.5,d*.48,a*.46);b.addColorStop(0,v),b.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=b,t.fillRect(0,0,a,d),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(a*.5,d*.87,a*.31,d*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(a*.5,d*.86,a*.29,d*.075,0,0,Math.PI*2),t.stroke();const S=Gs(s.equipment),q=Js(s.classId,Je.pose,S,s.cosmetics),$=Math.round(a*.78),B=Math.round($*(Ws/Ks)),T=$+B*2,W=Math.round((a-$)/2),Q=Math.round(d*.86-$+4);t.save(),t.imageSmoothingEnabled=!1,Je.flip&&(t.translate(a,0),t.scale(-1,1)),t.drawImage(q,W-B,Q-B,T,T),t.restore()}const Je={pose:"idle",flip:!1};function Xa(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function Ls(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const u={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,confirmDeleteBarIdx:null,inspectedForgeScrollId:null,inspectedTreeNodeId:null,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchOpen:!1,bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:oa[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function Et(e){if(e.kind!=="equipment")return"";const s=se[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?As(s):5,a=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${a>0?` • +${a} Scrolled`:""}</span>`}function lt(e,s=!1){if(!e.legendaryAspect)return"";const t=aa[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${o(t.description)}"><strong>★ ${o(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${o(t.name)}</strong>
      <span>${o(t.description)}</span>
    </div>`:""}function Cs(e,s){const t=e.equipment[s];if(!t){const b=be(Ns[s]);return`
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
      </div>`}const a=ce[t.rarity],d=Fe(t),g=t.setId??se[t.templateId]?.setId,v=g?`<span class="set-tag-pill" style="color:${De[g].color}">${o(De[g].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${a.color}66">
      ${Le(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${a.color}">${o(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${Ae[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?o(t.description):Ce(d)}</div>
        ${lt(t,!0)}
        <div class="item-meta-pills">${Pe(t,e)}${Et(t)}${v}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let Ie=null,Ms=!1;function wo(){return!!(Ie&&Ie.isConnected)}function I(e){if(e&&u.activeEquipTooltipOwner&&u.activeEquipTooltipOwner!==e)return;const s=e??u.activeEquipTooltipOwner;Ie&&(Ie.remove(),Ie=null),(!e||e==="character")&&(u.inspectedEquipSlot=null,u.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(u.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(u.inspectedBagItemId=null,u.inspectedQuestPouchId=null),(!e||e==="spells")&&(u.inspectedSpellEntryId=null),(!e||e==="skills")&&(u.inspectedSkillKey=null,u.inspectedCollectionEntryId=null),(!e||e==="forge")&&(u.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(u.inspectedShopOfferId=null),(!e||e==="codex")&&(u.selectedBestiaryId=null),(!e||e==="world_map")&&(u.selectedWorldMapZoneId=null,u.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(u.selectedSellItemId=null,u.inspectedMarketListingId=null),(!e||e==="talents")&&(u.inspectedTreeNodeId=null),u.activeEquipTooltipOwner=null,u.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(a=>{a.classList.remove("is-selected");const d=a.dataset.baseBorderColor;d?a.style.borderColor=d:(a.classList.contains("equip-icon-btn")||a.classList.contains("compact-slot-tile"))&&a.style.removeProperty("border-color")})}function Za(){Ms||(Ms=!0,document.addEventListener("pointerdown",e=>{if(!Ie)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||I()}),window.addEventListener("resize",()=>I()))}function eo(e,s,t){const a=s.getBoundingClientRect(),d=window.innerWidth,g=window.innerHeight,v=8,b=8,S=s.closest(".rpg-window");let q=v;S&&S.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(N=>{const h=N.getBoundingClientRect();h.width>0&&h.height>0&&h.bottom>q&&h.bottom<g*.68&&(q=Math.max(q,h.bottom+4))});const $=Math.max(160,g-v*2);e.style.maxHeight=`${$}px`,e.classList.toggle("is-scrollable",e.scrollHeight>$+2);const B=e.offsetWidth,T=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const W=a.right+b+B<=d-v,Q=a.left-b-B>=v,U=S?.getBoundingClientRect()??null;let w=t;if(t==="right"){const z=U?a.right+b<U.right-8:!1,N=U?a.left-b-B<=U.left+8:!1,h=q>v+20&&a.top-4<q;Q&&h&&z&&N?w="left":w=W?"right":Q?"left":"vertical"}else t==="left"&&(w=Q?"left":W?"right":"vertical");let k=v,m=v;if(w==="right"||w==="left"){k=w==="right"?a.right+b:a.left-b-B,k=Math.max(v,Math.min(d-B-v,k));const N=(U?k<U.right-4&&k+B>U.left+4:!1)&&g-T-v>=q?q:v;m=Math.max(N,Math.min(g-T-v,a.top-4));const h=Math.max(14,Math.min(T-14,a.top+a.height/2-m));e.classList.add(w==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(h)}px`)}else{const z=a.bottom+b+T<=g-v,N=a.top-b-T>=q,h=z||!N;m=h?a.bottom+b:a.top-b-T;const n=g-T-v>=q?q:v;m=Math.max(n,Math.min(g-T-v,m)),k=Math.max(v,Math.min(d-B-v,a.left+a.width/2-B/2));const c=Math.max(14,Math.min(B-14,a.left+a.width/2-k));e.classList.add(h?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(c)}px`)}e.style.left=`${Math.round(k)}px`,e.style.top=`${Math.round(m)}px`}function Re(e){Za();const s=new Set([e.owner]);u.activeEquipTooltipOwner&&s.add(u.activeEquipTooltipOwner),s.forEach(b=>{document.querySelectorAll(`[data-tt-owner="${b}"].is-selected`).forEach(S=>{S.classList.remove("is-selected"),S.dataset.baseBorderColor&&(S.style.borderColor=S.dataset.baseBorderColor)})}),Ie&&(Ie.remove(),Ie=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,a=document.createElement("div");a.id="equip-stat-tooltip",a.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.ariaLabel??"Details"),a.dataset.tooltipOwner=e.owner,a.style.borderColor=e.borderColor,a.innerHTML=e.html;const d=e.anchorEl.closest(".rpg-window"),g=Array.from(document.querySelectorAll(".rpg-window")).reduce((b,S)=>Math.max(b,parseInt(S.style.zIndex||"50",10)||50),50),v=d&&parseInt(d.style.zIndex||"50",10)||50;a.style.zIndex=String(Math.max(g,v)+25),a.style.visibility="hidden",a.style.left="8px",a.style.top="8px",t.appendChild(a),eo(a,e.anchorEl,e.preferredSide??"right"),a.style.visibility="visible",e.bindEvents?.(a),Ie=a,u.activeEquipTooltipOwner=e.owner,u.activeEquipTooltipKey=e.key}function to(e,s,t,a,d,g){Re({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:a,preferredSide:d,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:g})}function Ue(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{u.activeEquipTooltipOwner===s&&I(s)},{passive:!0}))}function so(e,s,t,a,d,g,v=!1){const{player:b}=s,S=($,B)=>{const T=se[$.templateId];if(!T)return;u.inspectedShopOfferId=$.templateId;const W=T.defaultRarity??($.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common"),Q=ce[W],U=v&&b.inventory.some(h=>h.templateId===$.templateId),w=Zt($.templateId),k=!!(w&&!es(b,w)),m=w?Ps[w]:null,z=T.kind==="equipment"&&T.slot&&T.baseStats?ot(b,T.baseStats,T.slot,!0):"",N=`
      <div class="equip-tooltip-head">
        ${Le($.templateId,W,{compact:!0,viewerClassId:b.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${Q.color}">${o(T.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Pe(T,b)}
            <span class="gold-pill">${$.price}g</span>
            ${U?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${o(T.description)}</div>
      ${z}
      ${k&&m?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Complete <strong>${o(m.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${$.templateId}" ${k||b.gold<$.price?"disabled":""}>
          ${k?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${$.price}g)`}
        </button>
      </div>`;Re({owner:t,key:`shop:${$.templateId}`,anchorEl:B,html:N,borderColor:Q.color,preferredSide:"right",ariaLabel:T.name,bindEvents:h=>{h.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I(t)}),h.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:$.templateId})})}})},q=a.map($=>{const B=se[$.templateId];if(!B)return"";const T=B.defaultRarity??($.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common"),W=ce[T],Q=Zt($.templateId),U=!!(Q&&!es(b,Q)),w=v&&b.inventory.some(z=>z.templateId===$.templateId),k=u.activeEquipTooltipOwner===t&&u.inspectedShopOfferId===$.templateId,m=it(B);return`
        <button
          type="button"
          class="compact-shop-tile${k?" is-selected":""}${U?" is-dimmed":""}"
          data-inspect-shop="${$.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${W.color}"
          style="border-color:${k?"#ffe07d":W.color};"
          title="${o(B.name)} • ${o(m.label)} (${$.price}g)"
        >
          <img src="${be($.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${U?`<span class="compact-tile-warn">${H("lock","px-icon-xs")}</span>`:w?'<span class="compact-tile-key">✓</span>':""}
          ${Ke(B,b.classId,"is-tr")}
          <span class="compact-shop-price">${$.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${d}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${q}</div>
  `,Ue(e,t),Mt(e,s,g),e.querySelectorAll("[data-inspect-shop]").forEach($=>{$.addEventListener("click",()=>{const B=$.dataset.inspectShop,T=a.find(W=>W.templateId===B);T&&(u.activeEquipTooltipOwner===t&&u.activeEquipTooltipKey===`shop:${B}`?I(t):S(T,$))})}),u.activeEquipTooltipOwner===t&&u.inspectedShopOfferId){const $=a.find(T=>T.templateId===u.inspectedShopOfferId),B=$?e.querySelector(`[data-inspect-shop="${u.inspectedShopOfferId}"]`):null;$&&B?S($,B):I(t)}}function qo(e){Xs[e]&&(u.selectedWorldMapZoneId=e,u.pendingFocusWorldMapTooltip=!0)}const xe=new Map;function ao(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(a=>a.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Ds(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${ao(e).map(a=>`<button type="button" class="bank-split-chip${s===a.qty?" active":""}" data-split-qty="${a.qty}">${a.label}</button>`).join("")}
    </div>`}function oo(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const Es={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let ft="stock",et=null,nt=null,Bs=null,je=null,Ne=null,We=null,Wt=null,Kt=null,Yt=null;const as=new WeakMap;function tt(){return je?Promise.resolve(je):(Wt||(Wt=ls(()=>import("./socialPanel-ZaIx7pfe.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(je=e,e))),Wt)}function st(){return Ne?Promise.resolve(Ne):(Kt||(Kt=ls(()=>import("./skillingPanel-Dd8bUcqM.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(Ne=e,e))),Kt)}function rt(){return We?Promise.resolve(We):(Yt||(Yt=ls(()=>import("./atlasPanel-CIUveWg9.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(We=e,e))),Yt)}function Lo(){const e=()=>{rt(),st(),tt()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function he(e,s,t,a,d,g){if(as.set(e,{modal:s,ctx:t}),a){g(a,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${o(lo(s))}…</div>`),d().then(v=>{delete e.dataset.lazyLoading;const b=as.get(e);!e.isConnected||!b||b.modal!==s||g(v,e,b.ctx)})}function lo(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function Co(e,s,t){switch(as.set(e,{modal:s,ctx:t}),s){case"character":no(e,t);break;case"inventory":qe(e,t);break;case"bank":ct(e,t);break;case"market":he(e,s,t,We,rt,(a,d,g)=>a.renderMarket(d,g));break;case"talents":bo(e,t);break;case"jobs":fo(e,t);break;case"quests":co(e,t);break;case"dialogue":po(e,t);break;case"quest_complete":uo(e,t);break;case"forge":Fs(e,t);break;case"spells":Tt(e,t);break;case"skills":he(e,s,t,Ne,st,(a,d,g)=>a.renderSkills(d,g));break;case"slayer":he(e,s,t,We,rt,(a,d,g)=>a.renderSlayer(d,g));break;case"world_map":he(e,s,t,We,rt,(a,d,g)=>a.renderWorldMap(d,g));break;case"pets":he(e,s,t,We,rt,(a,d,g)=>a.renderPets(d,g));break;case"cooking":he(e,s,t,Ne,st,(a,d,g)=>a.renderCooking(d,g));break;case"smithing":he(e,s,t,Ne,st,(a,d,g)=>a.renderSmithing(d,g));break;case"herblore":he(e,s,t,Ne,st,(a,d,g)=>a.renderHerblore(d,g));break;case"runecrafting":he(e,s,t,Ne,st,(a,d,g)=>a.renderRunecrafting(d,g));break;case"skilling_vendor":he(e,s,t,Ne,st,(a,d,g)=>a.renderSkillingVendor(d,g));break;case"party":he(e,s,t,je,tt,(a,d,g)=>a.renderPartyAndPq(d,g));break;case"guild":he(e,s,t,je,tt,(a,d,g)=>a.renderGuild(d,g));break;case"friends":he(e,s,t,je,tt,(a,d,g)=>a.renderFriends(d,g));break;case"inspect":he(e,s,t,je,tt,(a,d,g)=>a.renderInspect(d,g));break;case"trade":he(e,s,t,je,tt,(a,d,g)=>a.renderTrade(d,g));break;case"codex":he(e,s,t,We,rt,(a,d,g)=>a.renderCodex(d,g));break;case"chat":he(e,s,t,je,tt,(a,d,g)=>a.renderChat(d,g));break;case"merchant":mt(e,t);break;case"settings":Us(e,t);break}}function Ts(e,s,t){const a=e.equipment[s];if(!a){const v=be(Ns[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${Ae[s]} (Empty)"
        aria-label="${Ae[s]} Empty"
      >
        <img src="${v}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${Ja[s]}</span>
      </button>`}const d=ce[a.rarity],g=it(a);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${d.color}"
      style="border-color: ${t?"#ffe07d":d.color};"
      title="${o(a.name)}${a.upgradeLevel>0?` +${a.upgradeLevel}`:""} • ${o(g.label)}"
      aria-label="${o(a.name)} (${o(g.label)})"
    >
      <img src="${be(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${Ke(a,e.classId)}
      ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
    </button>`}function io(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${Ae[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${Ae[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const a=ce[t.rarity],d=Fe(t),g=t.setId??se[t.templateId]?.setId,v=g?`<span class="set-tag-pill" style="color:${De[g].color}">${o(De[g].name)}</span>`:"";return{borderColor:a.color,html:`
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
      <div class="equip-tip-stats">${t.kind==="tool"?o(t.description):Ce(d)}</div>
      ${lt(t,!0)}
      <div class="item-meta-pills">${Et(t)}${v}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Xt(e,s,t,a){const{html:d,borderColor:g}=io(s.player,t),v=ss.includes(t)?"right":"left";to("character",a,d,g,v,b=>{b.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{I("character")}),b.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{I("character"),s.onOpenModal?.("inventory")}),b.querySelector("[data-unequip]")?.addEventListener("click",()=>{I("character"),s.send({type:"unequip_slot",slot:t})})}),Ue(e,"character")}function no(e,s){const{player:t,compactPhone:a,characterSubTab:d}=s,g=Hs(t),v=pt[t.classId],b=t.subClass?Te[t.subClass]:null,S=zs(t),q=wa(t).length,$=qa(t),B=La(t.toolBelt).length,T=`
    <div class="talents-tabs char-tabs-3" role="tablist">
      <button type="button" role="tab" aria-selected="${d==="gear"?"true":"false"}" class="talents-tab-btn${d==="gear"?" active":""}" data-char-subtab="gear">${H("sword_cross","px-icon-xs")} Gear</button>
      <button type="button" role="tab" aria-selected="${d==="belt"?"true":"false"}" class="talents-tab-btn${d==="belt"?" active":""}" data-char-subtab="belt">${H("node_anvil","px-icon-xs")} Belt (${B}/7)</button>
      <button type="button" role="tab" aria-selected="${d==="style"?"true":"false"}" class="talents-tab-btn${d==="style"?" active":""}" data-char-subtab="style">${H("sparkle","px-icon-xs")} Style (${q}/${Ft.length})</button>
    </div>
  `;if(d==="belt"){u.activeEquipTooltipOwner==="character"&&I("character");const h=Ca.map(n=>{const c=Ma[n],r=t.toolBelt?.[n],y=r?ce[r.rarity]:null,M=r?se[r.templateId]?.toolTier??1:0;return`
        <div class="belt-slot-card" style="border-color:${r?`${y.color}66`:"rgba(255,255,255,0.1)"}; background:${r?"rgba(28,22,16,0.9)":"rgba(18,14,12,0.52)"};">
          <div class="belt-slot-top">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${r?y.color:"#475569"}; opacity:${r?1:.42}; flex-shrink:0;">
              <img src="${be(r?r.templateId:c.placeholderIcon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="belt-slot-meta">
              <div class="belt-slot-name" style="color:${r?y.color:"var(--ink-muted)"};" title="${o(r?r.name:c.shortLabel)}">
                ${o(r?r.name:c.shortLabel)}
              </div>
              <div class="belt-slot-sub">
                ${r?`${c.skillName} · Tier ${M}`:`Empty ${c.shortLabel} slot`}
              </div>
            </div>
          </div>
          ${r?`<div class="belt-slot-foot">
                   <span style="font-size:0.6rem; color:#86efac; font-weight:700;">Auto-drawn ✓</span>
                   <button type="button" class="btn-secondary btn-xs" data-belt-remove="${n}" title="Move back to Backpack">To Bag</button>
                 </div>`:""}
        </div>`}).join("");e.innerHTML=`
      ${T}
      <div style="font-size:0.68rem; color:var(--ink-muted); margin-bottom:6px; line-height:1.3;">
        Equipped gathering tools auto-draw while skilling — your combat weapon stays equipped. Tap any tool in <strong>Bag</strong> → <strong>To Tool Belt</strong>.
      </div>
      <div class="belt-slot-grid">${h}</div>
    `,e.querySelectorAll("[data-char-subtab]").forEach(n=>{n.addEventListener("click",()=>{s.onSetCharacterSubTab(n.dataset.charSubtab)})}),e.querySelectorAll("[data-belt-remove]").forEach(n=>{n.addEventListener("click",()=>{const c=n.dataset.beltRemove;c&&s.send({type:"tool_belt_remove",slot:c})})});return}if(d==="style"){u.activeEquipTooltipOwner==="character"&&I("character");const h=t.cosmetics?.hairStyle??"classic",n=t.cosmetics?.hairColor??"",c=t.cosmetics?.cloakTint??null,r=t.cosmetics?.titleId??null,y=Ea.map(p=>`<button type="button" class="style-chip-btn${h===p.id?" active":""}" data-cosmetic-hair-style="${p.id}">${o(p.label)}</button>`).join(""),M=Ba.map(p=>`<button type="button" class="style-swatch-btn${n===p.hex?" active":""}" data-cosmetic-hair-color="${p.hex??""}" style="background:${p.hex??"#666"};" title="Hair: ${o(p.label)}" aria-label="${o(p.label)}"></button>`).join(""),i=Ta.map(p=>`<button type="button" class="style-swatch-btn${(c??"")===(p.hex??"")?" active":""}${p.hex?"":" is-reset"}" data-cosmetic-cloak="${p.hex??""}" style="${p.hex?`background:${p.hex};`:""}" title="Cloak Dye: ${o(p.label)}" aria-label="${o(p.label)}">${p.hex?"":"↺"}</button>`).join(""),_=[`<button type="button" class="title-badge-btn${r?"":" active"}" data-cosmetic-title="">No Title</button>`,...Ft.map(p=>{const L=p.isUnlocked(t),D=r===p.id;return`
          <button
            type="button"
            class="title-badge-btn${D?" active":""}${L?"":" is-locked"}"
            data-cosmetic-title="${p.id}"
            ${L?"":"disabled"}
            style="${L?`border-color:${p.badgeColor}66;`:""}"
            title="${o(L?`${p.label} — Tap to display above your hero`:`Locked: ${p.unlockHint}`)}"
          >
            <span style="color:${L?p.badgeColor:"var(--ink-muted)"}; font-weight:700;">${L?`«${o(p.label)}»`:`${H("lock","px-icon-xs")} ${o(p.label)}`}</span>
            <small>${L?D?"Equipped ✓":"Equip":o(p.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${T}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${o(t.name)}</strong>
          <div class="item-stats-line">${$?`<span style="color:${$.badgeColor}; font-weight:700;">«${o($.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${y}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${M}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${i}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${q}/${Ft.length})</h3>
        <div class="titles-grid">${_}</div>
      </div>
    `;const l=e.querySelector("#paper-doll-canvas");l&&qt(l,t),e.querySelectorAll("[data-char-subtab]").forEach(p=>{p.addEventListener("click",()=>{s.onSetCharacterSubTab(p.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(p=>{p.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:p.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(p=>{p.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:p.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(p=>{p.addEventListener("click",()=>{const L=p.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:L||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(p=>{p.addEventListener("click",()=>{const L=p.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:L||null})})});return}!a&&u.activeEquipTooltipOwner==="character"&&I("character");const W=a?ss.map(h=>Ts(t,h,u.inspectedEquipSlot===h)).join(""):ss.map(h=>Cs(t,h)).join(""),Q=a?ws.map(h=>Ts(t,h,u.inspectedEquipSlot===h)).join(""):ws.map(h=>Cs(t,h)).join(""),U=g.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${g.activeSets.map(h=>{const c=De[h.id].tiers.map(r=>`<span class="set-tier-chip ${h.equippedCount>=r.pieces?"active":"inactive"}">(${r.pieces}pc) ${o(r.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${h.color}">${o(h.name)} (${h.equippedCount}/${h.totalPieces})</strong>
                    <div class="set-tier-chips">${c}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",w=Lt.map(h=>`<div class="stat-box"><span>${Ct[h].label}</span><strong>${S[h]}</strong></div>`).join(""),k=["Bossing","Farming","Skilling"],m=(h,n)=>{const c=t.loadouts?.[h]??null,r=c?.name??k[h]??`Set ${h+1}`;u.inspectedLoadoutSlot=h;const y=c?.equipmentNames?Object.entries(c.equipmentNames).filter(([,l])=>!!l):[],M=y.length>0?y.map(([l,p])=>`<div class="loadout-tt-row"><span>${o(Ae[l]??l)}</span><strong>${o(p)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',i=c?.actionBars?.length??0,_=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${h+1}: ${o(r)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${M}</div>
      ${i>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${i} action bar${i===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${o(r)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${c?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${c?"Save &amp; Rename":"Save Current"}</button>
        ${c?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;Re({owner:"character",key:`loadout:${h}`,anchorEl:n,html:_,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${h+1}`,bindEvents:l=>{l.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("character")}),l.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{I("character"),s.send({type:"apply_loadout",slot:h})});const p=l.querySelector("#btn-loadout-tt-save");p?.addEventListener("click",()=>{const D=l.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(c&&p.dataset.confirmed!=="1"){p.dataset.confirmed="1",p.textContent="Confirm Overwrite?",p.classList.add("btn-danger");return}I("character"),s.send({type:"save_loadout",slot:h,name:D||void 0})});const L=l.querySelector("#btn-loadout-tt-delete");L?.addEventListener("click",()=>{if(L.dataset.confirmed!=="1"){L.dataset.confirmed="1",L.textContent="Confirm Delete?";return}I("character"),s.send({type:"delete_loadout",slot:h})})}})},z=Array.from({length:xa},(h,n)=>{const c=t.loadouts?.[n]??null,r=c?.name??k[n]??`Set ${n+1}`,y=c?Object.keys(c.equipmentIds??{}).length:0,M=u.activeEquipTooltipOwner==="character"&&u.inspectedLoadoutSlot===n;return`
      <div class="loadout-slot-card${c?" is-saved":""}${M?" is-selected":""}">
        <button
          type="button"
          class="loadout-slot-preview-btn"
          data-inspect-loadout="${n}"
          data-tt-anchor="1"
          data-tt-owner="character"
          title="Tap to preview gear, rename, or delete loadout #${n+1}"
        >
          <div class="loadout-slot-head">
            <span class="loadout-slot-num">${n+1}</span>
            <strong class="loadout-slot-name">${o(r)}</strong>
          </div>
          <div class="loadout-slot-count">${c?`${y} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${n}" ${c?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${n}" data-has-preset="${c?"1":"0"}" title="${c?"Overwrite saved gear & action bars in slot "+(n+1):"Save current worn gear & action bars into slot "+(n+1)}">Save</button>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${T}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${a?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${W}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${o(t.guildTag)}]</span> `:""}${o(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level} ${b?`<span style="color:${b.color}; font-weight:700;">${o(b.name)}</span>`:kt(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${o(v.name)} path)</span>`:o(v.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${Ls(Je.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${Q}</div>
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
          <div class="loadout-presets-grid">${z}</div>
        </div>
      </div>
    </div>
  `;const N=e.querySelector("#paper-doll-canvas");if(N&&qt(N,t),e.querySelectorAll("[data-char-subtab]").forEach(h=>{h.addEventListener("click",()=>{s.onSetCharacterSubTab(h.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",h=>{const n=Xa(t.classId),c=n.indexOf(Je.pose);Je.pose=n[(c+1)%n.length],h.currentTarget.textContent=`Pose: ${Ls(Je.pose)}`,N&&qt(N,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Je.flip=!Je.flip,N&&qt(N,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(h=>{h.addEventListener("click",n=>{n.stopPropagation();const c=h.dataset.inspectSlot;if(u.inspectedEquipSlot===c&&u.activeEquipTooltipOwner==="character"){I("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(r=>{const y=r===h;r.classList.toggle("is-selected",y),y?r.style.borderColor="#ffe07d":r.dataset.baseBorderColor?r.style.borderColor=r.dataset.baseBorderColor:r.style.removeProperty("border-color")}),u.inspectedEquipSlot=c,Xt(e,s,c,h)})}),a&&u.inspectedEquipSlot&&u.activeEquipTooltipOwner==="character"){const h=e.querySelector(`[data-inspect-slot="${u.inspectedEquipSlot}"]`);if(h){const n=h.getBoundingClientRect();n.width>0&&n.height>0?Xt(e,s,u.inspectedEquipSlot,h):requestAnimationFrame(()=>{u.inspectedEquipSlot&&h.isConnected&&Xt(e,s,u.inspectedEquipSlot,h)})}else I("character")}e.querySelectorAll("[data-unequip]").forEach(h=>{h.addEventListener("click",()=>s.send({type:"unequip_slot",slot:h.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{I("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(h=>{h.addEventListener("click",()=>{const n=Number(h.dataset.inspectLoadout);Number.isFinite(n)&&(u.activeEquipTooltipOwner==="character"&&u.activeEquipTooltipKey===`loadout:${n}`?I("character"):m(n,h))})}),e.querySelectorAll("[data-save-loadout]").forEach(h=>{h.addEventListener("click",()=>{const n=Number(h.dataset.saveLoadout);if(Number.isFinite(n)){if(h.dataset.hasPreset==="1"&&h.dataset.confirmed!=="1"){h.dataset.confirmed="1",h.textContent="Overwrite?",h.classList.add("btn-danger");return}I("character"),s.send({type:"save_loadout",slot:n})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(h=>{h.addEventListener("click",()=>{const n=Number(h.dataset.applyLoadout);Number.isFinite(n)&&(I("character"),s.send({type:"apply_loadout",slot:n}))})})}function qe(e,s){const{player:t,compactPhone:a,isBankOpen:d}=s,[g,v]=Dt(t),b=t.questItems??[],S=u.bagSearchQuery.trim().toLowerCase(),q=u.bagSubTab,$=Os(t.resourcePouches),B=t.inventory.length>=vs,T=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${q==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${q==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Bag</span>
        <span class="bag-inv-tab-pill" style="${B?"color:#fca5a5; border-color:rgba(248,113,113,0.6);":""}">${t.inventory.length}/${vs}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${q==="pouches"?"true":"false"}"
        class="bag-inv-tab-btn${q==="pouches"?" active":""}"
        data-bag-subtab="pouches"
      >
        <span>Pouches</span>
        <span class="bag-inv-tab-pill">${$}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${q==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${q==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${H("scroll","px-icon-xs")} Quest</span>
        ${b.length>0?`<span class="bag-inv-tab-pill">${b.length}</span>`:""}
      </button>
    </div>
  `,W=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.bagSubtab;!k||k===u.bagSubTab||(u.bagSubTab=k,I("inventory"),qe(e,s))})})};if(q==="pouches"){const w=Ra.map(k=>{const m=Ha[k],z=t.skills?.[m.skillKey]?.level??1,{capacity:N,nextTierLevel:h,nextCapacity:n}=za(z),c=Oa(t.resourcePouches,k),r=Math.min(100,Math.round(c/Math.max(1,N)*100)),y=Object.entries(t.resourcePouches?.[k]??{}).filter(([,i])=>i>0),M=y.length>0?y.map(([i,_])=>{const l=se[i],p=l?ce[l.defaultRarity??"common"].color:"#e2e8f0";return`
                  <span class="cook-ing-chip ok" style="border-color:${p}66; color:${p};">
                    <img src="${be(i)}" alt="" class="cook-ing-icon" draggable="false" />
                    ${o(l?.name??i)} ×${_}
                  </span>`}).join(""):`<span style="font-size:0.66rem; color:var(--ink-muted);">Empty — auto-fills when ${m.skillLabel.toLowerCase()}!</span>`;return`
        <div class="panel-card" style="padding:7px 9px; border-color:${m.color}55; display:flex; flex-direction:column; gap:5px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
            <strong style="color:${m.color}; font-size:0.78rem;">${o(m.name)} <span style="color:#f8fafc;">(${c}/${N})</span></strong>
            <span style="font-size:0.64rem; color:var(--ink-muted);">${m.skillLabel} Lv.${z}${h?` · Lv.${h} → ${n} cap`:" · MAX cap"}</span>
          </div>
          <div class="skill-xp-track" style="height:5px;">
            <div class="skill-xp-fill" style="width:${r}%; background:${m.color};"></div>
          </div>
          <div class="cook-ing-row" style="margin:0;">${M}</div>
          <div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:2px;">
            ${d?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-bank="${k}" ${c===0?"disabled":""}>Deposit to Bank (${c})</button>`:""}
            <button type="button" class="btn-secondary btn-xs" data-pouch-empty="${k}" ${c===0?"disabled":""}>Empty to Bag</button>
          </div>
        </div>`}).join("");e.innerHTML=`
      ${T}
      <div style="display:flex; flex-direction:column; gap:6px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
          <span style="font-size:0.66rem; color:var(--ink-muted);">Auto-fills on gather • Feeds Cooking &amp; Smithing • Tools live in <strong>Character → Belt</strong></span>
          ${d?'<button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-skilling-deposit-raw">Deposit All Raw</button>':""}
        </div>
        ${w}
      </div>
    `,W(),e.querySelectorAll("[data-pouch-empty]").forEach(k=>{k.addEventListener("click",()=>{const m=k.dataset.pouchEmpty;m&&s.send({type:"pouch_empty_to_bag",pouch:m})})}),e.querySelectorAll("[data-pouch-bank]").forEach(k=>{k.addEventListener("click",()=>{const m=k.dataset.pouchBank;m&&s.send({type:"pouch_deposit_bank",pouch:m})})}),e.querySelector("#btn-skilling-deposit-raw")?.addEventListener("click",()=>{s.send({type:"bank_deposit_resources"})});return}if(q==="quest"){const w=(m,z)=>{const N=m.quantity>1?` ×${m.quantity}`:"",h=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${be(m.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${o(m.name)}${N}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${o(m.description)}</div>
      `;u.inspectedBagItemId=null,u.inspectedQuestPouchId=m.id,Re({owner:"inventory",key:`qp:${m.id}`,anchorEl:z,html:h,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:m.name,bindEvents:n=>{n.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{I("inventory")})}})},k=b.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:a||d?`<div class="compact-icon-grid">${b.map(m=>{const z=u.inspectedQuestPouchId===m.id&&u.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${z?" is-selected":""}"
                    data-inspect-qp="${m.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="#d6a84c"
                    style="border-color:${z?"#ffe07d":"#d6a84c"};"
                    title="${o(m.name)} • Quest Item (Cannot be banked)"
                    aria-label="${o(m.name)} (Quest Item)"
                  >
                    <img src="${be(m.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    ${m.quantity>1?`<span class="compact-tile-qty">×${m.quantity}</span>`:""}
                  </button>`}).join("")}</div>`:`<div class="quest-inv-list">${b.map(m=>`
                  <div class="quest-inv-card" title="${o(m.description)}">
                    <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                      <img src="${be(m.icon)}" alt="" class="item-sprite-img" draggable="false" />
                    </div>
                    <div class="quest-inv-card-body">
                      <div class="quest-inv-card-head">
                        <strong>${o(m.name)}${m.quantity>1?` ×${m.quantity}`:""}</strong>
                        <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                      </div>
                      <div class="quest-inv-card-desc">${o(m.description)}</div>
                    </div>
                  </div>`).join("")}</div>`;if(e.innerHTML=`
      ${T}
      ${d?`<div class="quest-inv-nonbank-banner" role="status">
               ${H("lock","px-icon-xs")}
               <span>Quest items stay in your Quest tab and cannot be banked.</span>
             </div>`:`<div class="quest-inv-header">
               <h3 class="section-heading" style="margin:0;">Quest Items</h3>
               <span class="quest-inv-note">Separate from Bag • Cannot be banked, sold, or traded</span>
             </div>`}
      ${k}
    `,W(),Ue(e,"inventory"),e.querySelectorAll("[data-inspect-qp]").forEach(m=>{m.addEventListener("click",()=>{const z=m.dataset.inspectQp;if(u.activeEquipTooltipOwner==="inventory"&&u.activeEquipTooltipKey===`qp:${z}`){I("inventory");return}const N=b.find(h=>h.id===z);N&&w(N,m)})}),u.activeEquipTooltipOwner==="inventory"&&u.inspectedQuestPouchId){const m=b.find(N=>N.id===u.inspectedQuestPouchId),z=m?e.querySelector(`[data-inspect-qp="${m.id}"]`):null;m&&z?w(m,z):I("inventory")}return}const Q=(w,k)=>{if(w.kind==="quest")return!1;if(k&&u.bagRarityFilter!=="all"){const m=ys.indexOf(u.bagRarityFilter);if(ys.indexOf(w.rarity)<m)return!1}return S?w.name.toLowerCase().includes(S)||w.description.toLowerCase().includes(S)||w.rarity.toLowerCase().includes(S):!0};if(d){const w=s.bankVaultTab==="shared",k=new Set(t.inventory.filter(i=>!i.locked&&i.kind!=="quest").map(i=>i.id));for(const i of Array.from(fe))k.has(i)||fe.delete(i);const m=(i,_)=>{const l=ce[i.rarity],p=i.kind==="equipment"?Fe(i):{},L=i.kind==="equipment"?Ce(p):o(i.description),D=i.quantity>1?` ×${i.quantity}`:"",x=i.upgradeLevel>0?` +${i.upgradeLevel}`:"",V=i.kind==="equipment"&&i.slot?ot(t,p,i.slot,!0):"",P=Math.max(1,Math.min(i.quantity,xe.get(`bag:${i.id}`)??i.quantity));xe.set(`bag:${i.id}`,P);const G=w?dt(i,P):0,R=!w||t.gold>=G,re=`
        <div class="equip-tooltip-head">
          ${Le(i.templateId,i.rarity,{upgradeLevel:i.upgradeLevel,quantity:i.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${l.color}">${i.locked?`${H("lock","px-icon-xs")} `:""}${o(i.name)}${x}${D}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Pe(i,t)}
              <span class="item-rarity-pill" style="color:${l.color}">${l.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${L}</div>
        ${V}
        ${lt(i,!0)}
        ${i.locked?"":Ds(i.quantity,P)}
        ${w&&!i.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${R?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${G}g</strong>${R?"":` (Have ${t.gold}g)`}</div>`:""}
        ${i.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${i.id}">${H("unlock","px-icon-xs")} Unlock</button>
               </div>`:w?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${i.id}" ${R?"":"disabled"}>
                     Send${i.quantity>1?` ×${P}`:""} to Shared Vault (-${G}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${i.id}">Deposit${i.quantity>1?` ×${P}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${i.id}" title="Lock item so Deposit All keeps it safe">${H("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;Re({owner:"inventory",key:`bank-bag:${i.id}`,anchorEl:_,html:re,borderColor:l.color,preferredSide:"vertical",ariaLabel:i.name,highlightAnchor:!!(i.locked||w),bindEvents:Y=>{let J=P;const ae=le=>{if(J=Math.max(1,Math.min(i.quantity,le)),xe.set(`bag:${i.id}`,J),Y.querySelectorAll("[data-split-qty]").forEach(de=>{de.classList.toggle("active",Number(de.dataset.splitQty)===J)}),w){const de=dt(i,J),Se=t.gold>=de,pe=Y.querySelector("[data-tt-fee-line]");pe&&(pe.style.color=Se?"#fde68a":"#fca5a5",pe.innerHTML=`${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${de}g</strong>${Se?"":` (Have ${t.gold}g)`}`);const ve=Y.querySelector("[data-tt-shared-deposit]");ve&&(ve.disabled=!Se,ve.textContent=`Send${i.quantity>1?` ×${J}`:""} to Shared Vault (-${de}g)`)}else{const de=Y.querySelector("[data-tt-deposit]");de&&(de.textContent=`Deposit${i.quantity>1?` ×${J}`:""}`)}};Y.querySelectorAll("[data-split-qty]").forEach(le=>{le.addEventListener("click",()=>{ae(Number(le.dataset.splitQty))})}),Y.querySelector("[data-close-tt]")?.addEventListener("click",()=>{fe.delete(i.id),I("inventory"),qe(e,s)}),Y.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{fe.delete(i.id),xe.delete(`bag:${i.id}`),I("inventory"),s.send({type:"bank_deposit",itemId:i.id,quantity:J})}),Y.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{fe.delete(i.id),xe.delete(`bag:${i.id}`),I("inventory"),s.send({type:"shared_bank_deposit",itemId:i.id,quantity:J})}),Y.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{fe.delete(i.id),I("inventory"),s.send({type:"toggle_lock_item",itemId:i.id})})}})},z=t.inventory.filter(i=>Q(i,!1)),N=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':z.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${o(u.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${z.map(i=>{const _=ce[i.rarity],l=it(i),p=!w&&fe.has(i.id),L=w?` • Transfer Fee ${dt(i,i.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${p?" is-bank-picked":""}${i.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${i.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${_.color}"
                    style="border-color:${p?"#4ade80":_.color};"
                    title="${o(i.name)} • ${o(l.label)}${L}${i.locked?" (Locked)":""}"
                    aria-label="${o(i.name)} (${o(l.label)})"
                  >
                    <img src="${be(i.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${p?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${i.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${i.upgradeLevel>0?`<span class="compact-tile-upg">+${i.upgradeLevel}</span>`:""}
                    ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:Ke(i,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,h=fe.size,n=k.size,c=!!S,r=u.bagSearchOpen||c,y='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>';e.innerHTML=`
      ${T}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${w?"Shared Vault":"Banking"}</span>
        <span class="bank-mode-meta">${w?`${H("coin","px-icon-xs")} ${t.gold}g`:`${H("lock","px-icon-xs")} Locked safe`}</span>
        <button type="button" id="btn-bag-search-toggle" class="bag-search-toggle-btn${r?" is-active":""}" title="${r?"Hide search":"Search bag"}" aria-label="Search Backpack" aria-expanded="${r?"true":"false"}">
          ${y}${c?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
        </button>
      </div>
      ${r?`<div class="bag-search-bar">
               <input
                 id="bag-search-input"
                 class="bag-search-input"
                 type="text"
                 placeholder="Search bag..."
                 value="${o(u.bagSearchQuery)}"
                 aria-label="Search Backpack"
               />
               ${u.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
             </div>`:""}
      ${N}
      ${w?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${h>0?`<strong>${h}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${h>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${h===0?"disabled":""}>
                   ${h>0?`Deposit (${h})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${n===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${n})
                 </button>
               </div>
             </div>`}
    `,W(),Ue(e,"inventory"),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{r?(u.bagSearchOpen=!1,u.bagSearchQuery=""):u.bagSearchOpen=!0,I("inventory"),qe(e,s),u.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const M=e.querySelector("#bag-search-input");if(M?.addEventListener("input",()=>{const i=M.selectionStart??M.value.length;u.bagSearchQuery=M.value,I("inventory"),qe(e,s);const _=e.querySelector("#bag-search-input");_&&(_.focus(),_.setSelectionRange(i,i))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{u.bagSearchQuery="",I("inventory"),qe(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(i=>{i.addEventListener("click",()=>{const _=i.dataset.bankBagTile,l=t.inventory.find(D=>D.id===_);if(!l)return;if(w||l.locked){u.activeEquipTooltipOwner==="inventory"&&u.activeEquipTooltipKey===`bank-bag:${_}`?I("inventory"):m(l,i);return}fe.has(_)?fe.delete(_):fe.add(_);const p=e.closest(".rpg-window-scroll"),L=p?.scrollTop??0;if(qe(e,s),p&&(p.scrollTop=L),fe.size===1){const[D]=Array.from(fe),x=t.inventory.find(P=>P.id===D),V=e.querySelector(`[data-bank-bag-tile="${D}"]`);x&&V&&m(x,V)}else I("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{fe.clear(),I("inventory"),qe(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const i=Array.from(fe);i.length!==0&&(fe.clear(),I("inventory"),i.length===1?s.send({type:"bank_deposit",itemId:i[0]}):s.send({type:"bank_deposit_batch",itemIds:i}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{fe.clear(),I("inventory"),s.send({type:"bank_deposit_all"})}),u.activeEquipTooltipOwner==="inventory"&&u.activeEquipTooltipKey?.startsWith("bank-bag:")){const i=u.activeEquipTooltipKey.slice(9),_=t.inventory.find(p=>p.id===i),l=_?e.querySelector(`[data-bank-bag-tile="${i}"]`):null;_&&l&&(w||_.locked||fe.size===1)?m(_,l):I("inventory")}return}if(a){const w=(c,r)=>{const y=ce[c.rarity],M=c.kind==="equipment"?Fe(c):{},i=c.kind==="equipment"?Ce(M):o(c.description),_=c.quantity>1?` ×${c.quantity}`:"",l=c.upgradeLevel>0?` +${c.upgradeLevel}`:"",p=c.kind==="tool"?"Tool • Weapon":y.label,L=se[c.templateId],D=c.kind==="consumable"&&!!(L?.healHp||L?.healMp||L?.foodBuff),x=D&&g===c.templateId,V=D&&v===c.templateId,P=c.reqStats??L?.reqStats,G=gt(t,c),R=G.ok&&c.kind==="equipment"&&P?`<div class="item-req-line met">Req: ${Lt.filter(pe=>(P[pe]??0)>0).map(pe=>`${P[pe]} ${Ct[pe].label}`).join(" • ")} ✓</div>`:"",re=G.ok?R:G.reasons.map(pe=>`<div class="item-req-line unmet">! ${o(pe)}</div>`).join(""),Y=c.setId??L?.setId,J=Y?`<span class="set-tag-pill" style="color:${De[Y].color}">${o(De[Y].name)} Set</span>`:"",ae=Et(c),le=c.kind==="equipment"&&c.slot?ot(t,M,c.slot,!0):"",de=G.isEquippable,Se=`
        <div class="equip-tooltip-head">
          ${Le(c.templateId,c.rarity,{upgradeLevel:c.upgradeLevel,quantity:c.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${y.color}">${c.locked?`${H("lock","px-icon-xs")} `:""}${o(c.name)}${l}${_}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Pe(c,t)}
              <span class="item-rarity-pill" style="color:${y.color}">${p}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${i}</div>
        ${le}
        ${lt(c,!1)}
        ${re}
        ${ae||J?`<div class="item-meta-pills">${ae}${J}</div>`:""}
        <div class="equip-tooltip-actions">
          ${ms(c.templateId)?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-stow-tool="${c.id}">To Tool Belt</button>`:""}
          ${de?`<button type="button" class="btn-primary btn-xs${G.ok?"":" is-equip-blocked"}" data-equip="${c.id}">Equip</button>`:""}
          ${c.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${c.id}">Use</button>`:""}
          ${D?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${x?" is-bound":""}" data-bind-quick="0:${c.templateId}">${x?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${D?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${V?" is-bound":""}" data-bind-quick="1:${c.templateId}">${V?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${c.locked?" is-locked":""}" data-toggle-lock="${c.id}" title="${c.locked?"Unlock item":"Lock item to prevent selling or trading"}">${c.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${c.id}" ${c.locked?'disabled title="Unlock item first"':""}>Sell (${c.sellValue+c.upgradeLevel*15}g)</button>
        </div>
      `;u.inspectedQuestPouchId=null,u.inspectedBagItemId=c.id,Re({owner:"inventory",key:`bag:${c.id}`,anchorEl:r,html:Se,borderColor:y.color,preferredSide:"left",ariaLabel:c.name,bindEvents:pe=>{pe.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{I("inventory")}),pe.querySelector("[data-stow-tool]")?.addEventListener("click",()=>{I("inventory"),s.send({type:"tool_belt_stow",itemId:c.id})}),pe.querySelector("[data-equip]")?.addEventListener("click",()=>{const ve=gt(t,c);if(!ve.ok){qs(c,ve.reasons);return}I("inventory"),s.send({type:"equip_item",itemId:c.id})}),pe.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:c.id})}),pe.querySelectorAll("[data-bind-quick]").forEach(ve=>{ve.addEventListener("click",()=>{const[Ve,Ye]=ve.dataset.bindQuick.split(":"),Qe=Number(Ve),ge=[...Dt(t)];(Qe===0||Qe===1)&&(ge[Qe]=Ye,s.send({type:"set_quick_consumables",slots:ge}))})}),pe.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:c.id})}),pe.querySelector("[data-sell]")?.addEventListener("click",()=>{I("inventory"),s.send({type:"sell_item",itemId:c.id})})}})},k=!!(S||u.bagRarityFilter!=="all"),m=u.bagSearchOpen||k,z='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',N=m?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${o(u.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${u.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(c=>{const r=c==="all"?"All":`${ce[c].label}+`;return`<button type="button" class="bag-rarity-pill${u.bagRarityFilter===c?" active":""}" data-bag-rarity-filter="${c}">${r}</button>`}).join("")}
        </div>
      </div>
    `:"",h=t.inventory.filter(c=>Q(c,!0)),n=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':h.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${h.map(c=>{const r=ce[c.rarity],y=se[c.templateId],M=it(c),i=c.kind==="consumable"&&!!(y?.healHp||y?.healMp||y?.foodBuff),_=i&&g===c.templateId?"Q":i&&v===c.templateId?"E":"",l=gt(t,c),p=l.isEquippable&&!l.ok,L=u.inspectedBagItemId===c.id&&u.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${L?" is-selected":""}${c.locked?" is-item-locked":""}"
                    data-inspect-bag="${c.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${r.color}"
                    style="border-color:${L?"#ffe07d":r.color};"
                    title="${o(c.name)} • ${o(M.label)}${c.locked?" (Locked)":""}"
                    aria-label="${o(c.name)} (${o(M.label)})"
                  >
                    <img src="${be(c.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${_?`<span class="compact-tile-key">${_}</span>`:p?'<span class="compact-tile-warn">!</span>':""}
                    ${c.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${c.upgradeLevel>0?`<span class="compact-tile-upg">+${c.upgradeLevel}</span>`:""}
                    ${c.quantity>1?`<span class="compact-tile-qty">×${c.quantity}</span>`:Ke(c,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${T}
      <div class="bag-toolbar-row">
        ${yt(t,!0)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${m?" is-active":""}"
            title="${m?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${m?"true":"false"}"
          >
            ${z}${k?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${N}
      ${$t(t)}
      ${n}
    `,Ue(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(c=>{c.addEventListener("click",()=>{const r=c.dataset.inspectBag;if(u.activeEquipTooltipOwner==="inventory"&&u.activeEquipTooltipKey===`bag:${r}`){I("inventory");return}const y=t.inventory.find(M=>M.id===r);y&&w(y,c)})}),u.activeEquipTooltipOwner==="inventory"&&u.inspectedBagItemId){const c=t.inventory.find(y=>y.id===u.inspectedBagItemId),r=c?e.querySelector(`[data-inspect-bag="${c.id}"]`):null;c&&r?w(c,r):I("inventory")}}else{const w=!!(S||u.bagRarityFilter!=="all"),k=u.bagSearchOpen||w,m='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',z=k?`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search bag..."
            value="${o(u.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${u.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(n=>{const c=n==="all"?"All":`${ce[n].label}+`;return`<button type="button" class="bag-rarity-pill${u.bagRarityFilter===n?" active":""}" data-bag-rarity-filter="${n}">${c}</button>`}).join("")}
        </div>
      </div>
    `:"",N=t.inventory.filter(n=>Q(n,!0)),h=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':N.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':N.map(n=>{const c=ce[n.rarity],r=n.kind==="equipment"?Fe(n):{},y=n.kind==="equipment"?Ce(r):o(n.description),M=n.quantity>1?` ×${n.quantity}`:"",i=n.upgradeLevel>0?` +${n.upgradeLevel}`:"",_=n.kind==="tool"?"Tool • Belt":c.label,l=se[n.templateId],p=n.kind==="consumable"&&!!(l?.healHp||l?.healMp||l?.foodBuff),L=p&&g===n.templateId,D=p&&v===n.templateId,x=n.reqStats??l?.reqStats,V=gt(t,n),P=V.ok&&n.kind==="equipment"&&x?`<div class="item-req-line met">Req: ${Lt.filter(le=>(x[le]??0)>0).map(le=>`${x[le]} ${Ct[le].label}`).join(" • ")} ✓</div>`:"",G=V.ok?P:V.reasons.map(le=>`<div class="item-req-line unmet">! ${o(le)}</div>`).join(""),R=n.setId??l?.setId,re=R?`<span class="set-tag-pill" style="color:${De[R].color}">${o(De[R].name)} Set</span>`:"",Y=Et(n),J=n.kind==="equipment"&&n.slot?ot(t,r,n.slot,!1):"",ae=V.isEquippable;return`
                  <div class="item-card item-card-with-sprite${n.locked?" item-card-locked":""}" style="border-color: ${c.color}44">
                    ${Le(n.templateId,n.rarity,{upgradeLevel:n.upgradeLevel,quantity:n.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${c.color}">${n.locked?`${H("lock","px-icon-xs")} `:""}${o(n.name)}${i}${M}</span>
                        <span class="item-card-pills">
                          ${Pe(n,t)}
                          <span class="item-rarity-pill" style="color: ${c.color}">${_}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${y}</div>
                      ${J}
                      ${lt(n)}
                      ${G}
                      ${Y||re?`<div class="item-meta-pills">${Y}${re}</div>`:""}
                      <div class="item-actions">
                        ${ms(n.templateId)?`<button type="button" class="btn-primary bank-btn-emerald" data-stow-tool="${n.id}">To Tool Belt</button>`:""}
                        ${ae?`<button type="button" class="btn-secondary${V.ok?"":" is-equip-blocked"}" data-equip="${n.id}">Equip</button>`:""}
                        ${n.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${n.id}">Use</button>`:""}
                        ${p?`<button type="button" class="btn-secondary btn-bind-slot${L?" is-bound":""}" data-bind-quick="0:${n.templateId}">${L?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${p?`<button type="button" class="btn-secondary btn-bind-slot${D?" is-bound":""}" data-bind-quick="1:${n.templateId}">${D?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${n.locked?" is-locked":""}" data-toggle-lock="${n.id}" title="${n.locked?"Unlock item":"Lock item to protect from selling & trading"}">${n.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${n.id}" ${n.locked?'disabled title="Unlock item first"':""}>Sell (${n.sellValue+n.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${T}
      <div class="bag-toolbar-row">
        ${yt(t,!1)}
        <div class="bag-toolbar-right">
          <span class="gold-pill">${t.gold}g</span>
          <button
            type="button"
            id="btn-bag-search-toggle"
            class="bag-search-toggle-btn${k?" is-active":""}"
            title="${k?"Hide search & filter":"Search or filter bag"}"
            aria-label="Search Backpack"
            aria-expanded="${k?"true":"false"}"
          >
            ${m}${w?'<span class="bag-search-toggle-dot" aria-hidden="true"></span>':""}
          </button>
        </div>
      </div>
      ${z}
      ${$t(t)}
      <div style="display:flex; flex-direction:column; gap:7px;">${h}</div>
    `}W(),e.querySelector("#btn-bag-search-toggle")?.addEventListener("click",()=>{u.bagSearchOpen||!!(u.bagSearchQuery.trim()||u.bagRarityFilter!=="all")?(u.bagSearchOpen=!1,u.bagSearchQuery="",u.bagRarityFilter="all"):u.bagSearchOpen=!0,I("inventory"),qe(e,s),u.bagSearchOpen&&e.querySelector("#bag-search-input")?.focus()});const U=e.querySelector("#bag-search-input");U?.addEventListener("input",()=>{const w=U.selectionStart??U.value.length;u.bagSearchQuery=U.value,I("inventory"),qe(e,s);const k=e.querySelector("#bag-search-input");k&&(k.focus(),k.setSelectionRange(w,w))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{u.bagSearchQuery="",I("inventory"),qe(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.bagRarityFilter;k&&(u.bagRarityFilter=k,I("inventory"),qe(e,s))})}),Mt(e,s,()=>qe(e,s)),e.querySelectorAll("[data-stow-tool]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"tool_belt_stow",itemId:w.dataset.stowTool}))}),e.querySelectorAll("[data-toggle-lock]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:w.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(w=>{w.addEventListener("click",()=>{const k=w.dataset.equip,m=t.inventory.find(z=>z.id===k);if(m){const z=gt(t,m);if(!z.ok){qs(m,z.reasons);return}}s.send({type:"equip_item",itemId:k})})}),e.querySelectorAll("[data-use]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"use_item",itemId:w.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(w=>{w.addEventListener("click",()=>{const[k,m]=w.dataset.bindQuick.split(":"),z=Number(k),N=[...Dt(t)];(z===0||z===1)&&(N[z]=m,s.send({type:"set_quick_consumables",slots:N}))})}),e.querySelectorAll("[data-sell]").forEach(w=>{w.addEventListener("click",()=>s.send({type:"sell_item",itemId:w.dataset.sell}))})}function Fs(e,s){const{player:t,compactPhone:a}=s,d=[];for(const k of Object.values(t.equipment))k&&d.push({item:k,equipped:!0});for(const k of t.inventory)k.kind==="equipment"&&d.push({item:k,equipped:!1});const g=t.inventory.find(k=>k.templateId==="starlight_stone")?.quantity??0,v=t.inventory.find(k=>k.templateId==="safe_charm")?.quantity??0,b=d.find(k=>k.item.id===s.selectedForgeItemId)?.item??d[0]?.item??null,S=b?ua(b.upgradeLevel):null,q=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${o(s.lastUpgradeResult.message)}</div>`:"",$=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${o(s.lastScrollResult.message)}</div>`:"";let B='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',T="";if(b){const k=ce[b.rarity],m=Fe(b),z=S?Fe({...b,upgradeLevel:b.upgradeLevel+1}):m,N=se[b.templateId],h=typeof b.scrollSlotsRemaining=="number"?b.scrollSlotsRemaining:N?As(N):5,n=b.scrollSuccesses??0,c=S!==null&&t.gold>=S.goldCost&&g>=S.stoneCost;B=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${Le(b.templateId,b.rarity,{upgradeLevel:b.upgradeLevel,compact:a,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${k.color}; font-size:${a?"0.84rem":"0.95rem"};">
                ${o(b.name)} +${b.upgradeLevel} ${S?`→ +${S.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${Pe(b,t)}
                <span class="item-rarity-pill" style="color:${k.color}">${k.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${Ce(m)}</div>
            ${S?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${S.targetLevel}):</strong> ${Ce(z)}</div>`:""}
            ${b.slot&&t.equipment[b.slot]?.id!==b.id?ot(t,m,b.slot,a):""}
            ${lt(b,a)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${h}${n>0?` • Passed ×${n}`:""}</span>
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
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${v<1?"disabled":""} />
                  Use Warding Charm (${v} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${c?"":"disabled"}>
            Temper to +${S.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${ba}) Achieved!</div>`}
        ${(()=>{const y=b.slot?t.equipment[b.slot]?.id===b.id:!1,M=b.rarity==="rare"||b.rarity==="epic"||b.rarity==="mythic",i=M&&t.gold>=Rt&&g>=1,_=y?null:ga(b),l=!!(_&&!b.locked),p=et===b.id,L=t.skills?.runecrafting?.level??1,D=Object.values(fa).map(V=>{const P=t.inventory.find(R=>R.templateId===V.templateId)?.quantity??0,G=P>0&&L>=V.reqRunecraftingLevel&&t.gold>=Ht;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${V.templateId}" ${G?"":"disabled"} title="${o(V.summary)} • Requires Runecrafting Lv.${V.reqRunecraftingLevel} & ${Ht}g">
                ◆ ${o(V.name)} (×${P})
              </button>`}).join(""),x=_?`+${_.stones} Stone${_.stones===1?"":"s"}, +${_.essence} Essence, +${_.gold}g`:y?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${i?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${Rt}g (+35 Smithing XP)">
                  ${H("hammer","px-icon-xs")} Reforge (${Rt}g + 1 Stone)
                </button>
                <button type="button" class="${p?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${l?"":"disabled"} title="${o(x)}${b.locked?" (Unlock item first)":""}">
                  ${H("sparkle","px-icon-xs")} ${b.locked?"Locked (Salvage)":p&&_?`Confirm Salvage (${_.stones}S / ${_.essence}E / ${_.gold}g)`:_?`Salvage (+${_.stones} Stone, +${_.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${D}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${M?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${o(x)}. Rune Imbues cost ${Ht}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const r=(y,M)=>{const i=se[y],_=i?.scrollSpec;if(!i||!_)return;const l=t.inventory.find(V=>V.templateId===y)?.quantity??0,p=!_.targetSlots||(b.slot?_.targetSlots.includes(b.slot):!1),L=p&&h>0&&l>0,D=ce[i.defaultRarity??"common"];u.inspectedForgeScrollId=y;const x=`
        <div class="equip-tooltip-head">
          ${Le(i.id,i.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${D.color}">${o(i.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(_.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${l}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${Ce(_.stats)}${_.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${p?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${_.targetSlots?.join("/")}</div>`}
        ${h<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${i.id}" ${L?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Re({owner:"forge",key:`forge-scroll:${y}`,anchorEl:M,html:x,borderColor:D.color,preferredSide:"right",ariaLabel:i.name,bindEvents:V=>{V.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("forge")}),V.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const P=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:b.id,scrollTemplateId:y,useSafeCharm:!!(P?.checked??s.useSafeCharm)})})}})};if(a){const y=ds.map(M=>{const i=se[M],_=i?.scrollSpec;if(!i||!_)return"";const l=t.inventory.find(x=>x.templateId===M)?.quantity??0,p=!_.targetSlots||(b.slot?_.targetSlots.includes(b.slot):!1),L=ce[i.defaultRarity??"common"],D=u.activeEquipTooltipOwner==="forge"&&u.inspectedForgeScrollId===M;return`
          <button
            type="button"
            class="compact-icon-tile${D?" is-selected":""}${!p||l===0?" is-dimmed":""}"
            data-inspect-scroll="${M}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${L.color}"
            style="border-color:${D?"#ffe07d":L.color};"
            title="${o(i.name)}"
          >
            <img src="${be(i.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(_.successRate*100)}%</span>
            <span class="compact-tile-qty">×${l}</span>
          </button>`}).join("");T=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${h} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${v>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${v})
                </label>`:""}
          <div class="compact-icon-grid">${y}</div>
        </div>`}else{const y=ds.map(M=>{const i=se[M],_=i?.scrollSpec;if(!i||!_)return"";const l=t.inventory.find(x=>x.templateId===M)?.quantity??0,p=!_.targetSlots||(b.slot?_.targetSlots.includes(b.slot):!1),L=p&&h>0&&l>0,D=ce[i.defaultRarity??"common"];return`
          <div class="scroll-apply-card${p?"":" scroll-incompatible"}" style="border-color:${D.color}44;">
            ${Le(i.id,i.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${D.color}; font-size:0.77rem;">${o(i.name)}</strong>
                <span class="item-rarity-pill">${Math.round(_.successRate*100)}% • ×${l}</span>
              </div>
              <div class="item-stats-line">${Ce(_.stats)}${_.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${p?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${_.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${M}" ${L?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");T=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${h} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${v>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${v} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${y}</div>
        </div>`}e.__openForgeScrollTooltip=r}const W=`
    <div>
      <h3 class="section-heading">${a?`Pick Gear (${d.length})`:`Select Equipment (${d.length})`}</h3>
      <div class="compact-icon-grid">
        ${d.map(({item:k,equipped:m})=>{const z=ce[k.rarity],N=b?.id===k.id;return`
              <button
                type="button"
                class="compact-icon-tile${N?" is-selected":""}"
                data-pick-forge="${k.id}"
                style="border-color:${N?"#ffe07d":z.color};"
                title="${o(k.name)}${k.upgradeLevel>0?` +${k.upgradeLevel}`:""}${m?" (Equipped)":" (Bag)"}"
              >
                <img src="${be(k.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${m?'<span class="compact-tile-key">EQ</span>':""}
                ${k.upgradeLevel>0?`<span class="compact-tile-upg">+${k.upgradeLevel}</span>`:""}
                ${Ke(k,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${g}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${v}</strong></span>
    </div>
    ${q}
    ${$}
    ${W}
    ${B}
    ${T}
  `,Ue(e,"forge");const Q=e.querySelector("#forge-charm-toggle"),U=e.querySelector("#scroll-charm-toggle");Q?.addEventListener("change",()=>s.onToggleSafeCharm(Q.checked)),U?.addEventListener("change",()=>s.onToggleSafeCharm(U.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{b&&s.send({type:"upgrade_item",itemId:b.id,useSafeCharm:!!(Q?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{b&&(et=null,s.send({type:"forge_reforge_item",itemId:b.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(b){if(et!==b.id){et=b.id,Fs(e,s);return}et=null,s.send({type:"forge_salvage_item",itemId:b.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(k=>{k.addEventListener("click",()=>{if(!b)return;et=null;const m=k.dataset.forgeImbue;m&&s.send({type:"forge_imbue_rune",itemId:b.id,runeTemplateId:m})})});const w=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(k=>{k.addEventListener("click",()=>{const m=k.dataset.inspectScroll;u.activeEquipTooltipOwner==="forge"&&u.activeEquipTooltipKey===`forge-scroll:${m}`?I("forge"):w?.(m,k)})}),e.querySelectorAll("[data-apply-scroll]").forEach(k=>{k.addEventListener("click",()=>{if(!b)return;const m=k.dataset.applyScroll;m&&s.send({type:"apply_scroll",itemId:b.id,scrollTemplateId:m,useSafeCharm:!!(U?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(k=>{k.addEventListener("click",()=>{et=null,I("forge"),s.onSelectForgeItem(k.dataset.pickForge)})}),a&&u.activeEquipTooltipOwner==="forge"&&u.inspectedForgeScrollId&&w){const k=e.querySelector(`[data-inspect-scroll="${u.inspectedForgeScrollId}"]`);k?w(u.inspectedForgeScrollId,k):I("forge")}}const Bt={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},vt='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Tt(e,s){const{player:t,compactPhone:a,abilitiesTab:d}=s,g=pt[t.classId],v=Bt[t.classId],b=kt(t),S=t.subClass?Te[t.subClass]:null,q=Math.max(0,Math.floor(t.unspentSp??0)),$=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${d==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Action Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${d==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Skill Tree${q>0?` <span class="tab-badge">${q}</span>`:""}
      </button>
    </div>
  `;if(d==="tree"){ro(e,s,$);return}u.activeEquipTooltipOwner==="spells"&&u.activeEquipTooltipKey?.startsWith("tree-node:")&&I("spells");const B=la(),T=Rs(t.classId),W=ia(t.classId,t.subClass),Q=[...B,...T,...W],U=na(t),w=ra(t),k=ca(t),m=da(t),z=w?w.id:U.id,N=m?Oe(m.id)??at(k.id):at(k.id),h=m?m.name:k.name,n=ts(t.classId,t.subClass),c=Ua(t),r=Math.max(0,Math.min(c.length-1,t.activeActionBar??0)),y=Math.max(0,Math.min(c.length-1,s.selectedActionBarIdx)),M=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),i=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:pa(t.classId,t.level,t.subClass,b),_=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,l=_!==null,p=!l&&!!u.selectingMainAttackSlot,L=l?i[_]:c[y]?.[M]??"",D=C=>{const K=C.jobTier??(C.classId==="beginner"?0:C.requiredSubClass?2:1);return K===1&&b<1?`1st Job (${g.name}) • Lv.${C.unlockLevel}`:K===2&&!t.subClass?`2nd Job • Lv.${me}`:C.requiredSubClass&&C.requiredSubClass!==t.subClass?`${Te[C.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${C.unlockLevel}`},x=C=>C.jobTier===1&&b<1?`1st Job (${g.name}) • Lv.${C.unlockLevel}`:C.jobTier===2&&!t.subClass?`2nd Job • Lv.${me}`:C.requiredSubClass&&C.requiredSubClass!==t.subClass?`${Te[C.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${C.unlockLevel}`,V=C=>C===0?"Starter":C===1?"1st Job":"2nd Job",P=C=>ut(C)?'<span class="spell-role-tag tag-move">Dodge / Move</span>':C.isSpammable?'<span class="spell-role-tag tag-spam">Main OK</span>':C.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':C.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':C.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",G=C=>C.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${Te[C.requiredSubClass].color}88; color:${Te[C.requiredSubClass].color}">${o(Te[C.requiredSubClass].name)}</span>`:"",R=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:n.filter(C=>C.jobTier===0),spells:B},{key:"job1",title:`1st Job — ${g.name}`,subtitle:`Lv.${$e}–29`,accent:g.accentColor,statusHtml:b>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=$e?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(v.name)} inside Valenhold's ${o(v.hall)} to advance!">Visit ${o(v.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${$e} Required</span>`,basicAttacks:n.filter(C=>C.jobTier===1),spells:T},{key:"job2",title:`2nd Job — ${S?S.name:"Specialization"}`,subtitle:`Lv.${me}+`,accent:S?S.color:"#facc15",statusHtml:S?'<span class="ab-job-pill is-unlocked">Mastered</span>':b>=1&&t.level>=me?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(v.name)} inside Valenhold's ${o(v.hall)} to choose your 2nd Job!">Visit ${o(v.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${me} Required</span>`,basicAttacks:n.filter(C=>C.jobTier===2),spells:W}],re=c.map((C,K)=>{const O=!l&&K===y,F=K===r,oe=(s.actionBarNames?.[K]??"").trim(),j=oe?`${K+1}·${oe}`:`Bar ${K+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${O?" is-selected":""}"
          data-select-bar-tab="${K}"
          title="${F?"Currently active in combat":`Edit Bar ${K+1}`}"
        >
          ${F?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${o(j)}</span>
        </button>`}).join(""),Y=c[y]??["","",""],J=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${p?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to change your main spammable attack"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${N.bg2}, ${N.bg} 82%); border-color:${N.rim}; color:${N.fg};">${N.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${o(N.short)}</strong>
      </span>
    </button>
  `,ae=["←","↖","↑"],le=[0,1,2].map(C=>{const K=Y[C]??"",O=Oe(K),F=!p&&!l&&C===M,oe=O?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${O.bg2}, ${O.bg} 82%); border-color:${O.rim}; color:${O.fg};">${O.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${f.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${F?" selected":""}"
          data-select-slot="${y}:${C}"
        >
          ${oe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Slot ${C+1} ${ae[C]}</span>
            <strong class="ab-dock-slot-name">${O?o(O.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),de=["↓","↑"],Se=[0,1].map(C=>{const K=i[C]??"",O=Oe(K),F=_===C,oe=O?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${O.bg2}, ${O.bg} 82%); border-color:${O.rim}; color:${O.fg};">${O.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${f.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${F?" selected":""}"
          data-select-move-slot="${C}"
          title="Always ready next to Main Attack across all bars"
        >
          ${oe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Move ${C+1} ${de[C]}</span>
            <strong class="ab-dock-slot-name">${O?o(O.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),pe=(s.actionBarNames?.[y]??"").trim(),ve=u.confirmDeleteBarIdx===y,Ve=`
    <div class="ab-bars-dock">
      <div class="ab-dock-bar-tabs">
        ${re}
        ${c.length<rs?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Create another action bar">+ Add Bar</button>':""}
        <span class="ab-dock-tab-actions">
          ${!l&&y!==r?`<button type="button" class="ab-dock-action-activate" data-activate-bar="${y}">Set Active</button>`:""}
          ${!l&&c.length>1?`<button type="button" class="ab-dock-action-del${ve?" is-confirm":""}" data-remove-bar="${y}" title="Delete Bar ${y+1}">${ve?"Confirm Del?":"Del Bar"}</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row" aria-label="Main Attack and Combat Bar Slots">
        ${J}
        ${le}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Dodge and Movement Slots">
        <span class="ab-dock-move-label" title="Always stays active next to Main Attack when you switch bars">DODGE</span>
        ${Se}
      </div>
    </div>
  `,Ye=l?"is-move":p?"is-main":"is-slot",Qe=l?`Move ${_+1}`:p?"MAIN":`Bar ${y+1} · Slot ${M+1}`,ge=l?"Tap a Dodge skill":p?"Tap a Main Attack":"Tap ability below",Me=l&&L?`<button type="button" class="ab-sticky-clear-btn" data-clear-move-slot="${_}">Clear Move ${_+1}</button>`:!p&&!l&&L?`<button type="button" class="ab-sticky-clear-btn" data-bind-entry="">Clear Slot ${M+1}</button>`:"",He=`
    <div class="ab-target-sticky">
      <span class="ab-target-pill ${Ye}">${o(Qe)}</span>
      <span class="ab-target-text">${o(ge)}</span>
      <span class="ab-target-actions">
        ${Me}
        <button type="button" class="ab-sticky-top-btn" id="btn-scroll-bars-top" title="Scroll back up to Action Bars">↑ Bars</button>
      </span>
    </div>
  `,ke=Fa();if(a){const C=(F,oe)=>{const j=F.startsWith("basic:")?Is[F.slice(6)]??null:null,A=j?null:Q.find(te=>te.id===F)??null,X=!j&&!A?ke.find(te=>te.id===F)??null:null;if(!j&&!A&&!X)return;u.inspectedSpellEntryId=F;let ie="",ne="#e5b864",ue="Ability Details";if(j){const te=At(t,j),ee=at(j.id),Z=z===j.id,_e=j.range<=2.2?"Melee":`Ranged (${j.range})`;ne=Z?"#4ade80":ee.rim,ue=j.name,ie=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?ee.rim:"var(--ink-muted)"}">${o(j.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">${_e} • ${Math.round(j.powerMultiplier*100)}% dmg</span>
                ${G(j)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(j.description)}</div>
          <div class="equip-tooltip-actions">
            ${Z?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':te?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${j.id}">Set as Main Attack</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(x(j))}</span>`}
          </div>`}else if(A){const te=Pt(t,A),ee=Oe(A.id),Z=Pa(t,A),_e=Z.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${o(Z.shortBadge)}</span>`:`<span class="spell-role-tag ${Z.ok?"tag-weapon":"tag-weapon-missing"}">${Z.ok?o(Z.shortBadge):`Needs ${o(Z.shortBadge)}`}</span>`,Ee=!p&&!l&&L===A.id,we=cs(A),xt=ut(A),St=z===A.id,Xe=_!==null?_:i[0]&&!i[1]?1:0,_t=i[Xe]===A.id;ne=St?"#4ade80":_t?"#5eead4":ee.rim,ue=A.name;const Vs=A.cooldownMs<1e3?`${(A.cooldownMs/1e3).toFixed(2)}s`:`${(A.cooldownMs/1e3).toFixed(1)}s`,Qs=A.mpCost>0?`${A.mpCost} MP`:"No MP";ie=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?ee.rim:"var(--ink-muted)"}">${o(A.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${Qs} • ${Vs} CD</span>
                ${_e}${G(A)}${P(A)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(A.description)}${!Z.ok&&Z.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${o(Z.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${te?`${xt?`<button type="button" class="${l?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${Xe}:${A.id}">
                           ${_t?`In Move ${Xe+1} ✓`:`Put in Move ${Xe+1}`}
                         </button>`:l?'<span class="item-rarity-pill" style="color:#99f6e4;">Dodge / Move skills only for Move 1 &amp; 2</span>':""}${we?St?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="${p?"btn-primary":"btn-secondary"} btn-xs" data-tt-set-basic="${A.id}">${p?"Set as Main Attack":"Set as Main"}</button>`:""}${l?"":`<button type="button" class="${we&&p?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${A.id}">
                           ${Ee?`In Slot ${M+1} ✓`:`Put in Slot ${M+1}`}
                         </button>`}`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(D(A))}</span>`}
          </div>`}else if(X){const te=X.itemId?Jt(t,X.itemId):0,ee=X.itemId?se[X.itemId]:void 0,Z=!l&&L===X.id;ne=X.rim,ue=X.name,ie=`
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
              ${Z?`In Slot ${M+1} ✓`:`Put in Slot ${M+1}`}
            </button>
          </div>`}Re({owner:"spells",key:`spell:${F}`,anchorEl:oe,html:ie,borderColor:ne,preferredSide:"right",ariaLabel:ue,bindEvents:te=>{te.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("spells")}),te.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const ee=te.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;ee&&(u.confirmDeleteBarIdx=null,s.send({type:"set_basic_attack",attackId:ee}),I("spells"))}),te.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const ee=te.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[Z,_e]=ee.split(":"),Ee=Number(Z)===1?1:0;if(_e){u.confirmDeleteBarIdx=null;const we=[i[0],i[1]];we[Ee]=_e,s.send({type:"set_movement_slots",movementSlots:we}),I("spells")}}),te.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{u.selectingMainAttackSlot=!1,u.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const ee=c.map(Z=>[...Z]);if(ee[y][M]=F,s.send({type:"set_action_bars",actionBars:ee,activeActionBar:r}),I("spells"),F){const Z=ee[y].findIndex((_e,Ee)=>!_e&&Ee!==M);Z!==-1&&s.onSelectActionSlot(y,Z)}})}})},K=R.map(F=>{const oe=F.basicAttacks.map(A=>{const X=At(t,A),ie=at(A.id),ne=z===A.id,ue=`basic:${A.id}`,te=u.activeEquipTooltipOwner==="spells"&&u.inspectedSpellEntryId===ue,ee=A.range<=2.2?"Melee":"Ranged";return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${te?" is-selected":""}${ne?" is-bound":""}${!X||l?" is-dimmed":""}"
                data-inspect-spell="${ue}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${o(A.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">${ne?"MAIN ✓":"MAIN"}</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${ie.bg2}, ${ie.bg} 82%); border-color:${ie.rim}; color:${ie.fg};">${ie.iconSvg}</span>
                <span class="compact-orb-label">${o(ie.short)}</span>
                <span class="compact-orb-sub">${ne?"Active":X?ee:`Lv.${A.unlockLevel}`}</span>
              </button>`}).join(""),j=F.spells.map(A=>{const X=Pt(t,A),ie=Oe(A.id),ne=z===A.id,ue=i.indexOf(A.id),te=Y.indexOf(A.id),ee=ne||ue!==-1||te!==-1,Z=u.activeEquipTooltipOwner==="spells"&&u.inspectedSpellEntryId===A.id,_e=!X||l&&!ut(A),Ee=ne?'<span class="compact-orb-main-tag">MAIN</span>':ue!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">MOVE ${ue+1}</span>`:te!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${te+1}</span>`:ut(A)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">DODGE</span>':A.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">MAIN OK</span>':"",we=X?ne?"Main":ue!==-1?`Move ${ue+1}`:A.mpCost>0?`${A.mpCost} MP`:"Free":`Lv.${A.unlockLevel}`;return`
              <button
                type="button"
                class="compact-orb-tile${Z?" is-selected":""}${ee?" is-bound":""}${_e?" is-dimmed":""}"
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
            <div class="compact-orb-grid">${oe}${j}</div>
          </div>`}).join(""),O=ke.map(F=>{const oe=F.itemId?Jt(t,F.itemId):0,j=Y.indexOf(F.id);return`
          <button
            type="button"
            class="compact-orb-tile${u.activeEquipTooltipOwner==="spells"&&u.inspectedSpellEntryId===F.id?" is-selected":""}${j!==-1?" is-bound":""}${oe===0||l?" is-dimmed":""}"
            data-inspect-spell="${F.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${o(F.name)}"
          >
            ${j!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${j+1}</span>`:""}
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${F.bg2}, ${F.bg} 82%); border-color:${F.rim}; color:${F.fg};">${F.iconSvg}</span>
            <span class="compact-orb-label">${o(F.short)}</span>
            <span class="compact-orb-sub">×${oe}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${$}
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
    `,Ue(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(F=>{F.addEventListener("click",()=>{const oe=F.dataset.inspectSpell;u.activeEquipTooltipOwner==="spells"&&u.activeEquipTooltipKey===`spell:${oe}`?I("spells"):C(oe,F)})}),u.activeEquipTooltipOwner==="spells"&&u.inspectedSpellEntryId){const F=e.querySelector(`[data-inspect-spell="${u.inspectedSpellEntryId}"]`);F?C(u.inspectedSpellEntryId,F):I("spells")}}else{const C=R.map(O=>{const F=O.basicAttacks.map(j=>{const A=At(t,j),X=at(j.id),ie=z===j.id,ne=A?ie?"Active Main Button ✓":`Set Main • Range ${j.range}t`:x(j);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${ie?" bound-here":""}${!A||l?" locked":""}"
                data-set-basic-attack="${j.id}"
                ${A&&!ie&&!l?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${A?X.rim:"var(--ink-muted)"}">${o(j.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${G(j)}</strong>
                    <span class="item-rarity-pill">${o(ne)}</span>
                  </span>
                  <span class="ab-palette-desc">${o(j.description)}</span>
                </span>
              </button>
            `}).join(""),oe=O.spells.map(j=>{const A=Pt(t,j),X=Oe(j.id),ie=!p&&!l&&L===j.id,ne=z===j.id,ue=cs(j),te=ut(j),ee=i.indexOf(j.id),Z=_??0,_e=l&&i[_]===j.id,Ee=!ie&&c.some(_t=>_t.includes(j.id)),we=j.cooldownMs<1e3?`${(j.cooldownMs/1e3).toFixed(2)}s`:`${(j.cooldownMs/1e3).toFixed(1)}s`,xt=A?ne?"On Main Button ✓":ee!==-1?`On Move ${ee+1} ✓`:ie?"Bound Here":Ee?"Bound":`${j.mpCost} MP • ${we}`:D(j),St=l&&te?`data-bind-move-entry="${_}:${j.id}"`:p&&ue?`data-set-basic-attack="${j.id}"`:`data-bind-entry="${j.id}"`,Xe=!A||l&&!te;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${ie||_e||p&&ne?" bound-here":""}${Xe?" locked":""}"
                  ${St}
                  ${Xe?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${A?X.rim:"var(--ink-muted)"}">${o(j.name)} ${G(j)}${P(j)}</strong>
                      <span class="item-rarity-pill">${o(xt)}</span>
                    </span>
                    <span class="ab-palette-desc">${o(j.description)}</span>
                  </span>
                </button>
                ${A&&te?`<button type="button" class="ab-set-main-mini${i[Z]===j.id?" is-active":""}" data-bind-move-entry="${Z}:${j.id}" ${i[Z]===j.id?"disabled":""}>${i[Z]===j.id?`M${Z+1} ✓`:`Set M${Z+1}`}</button>`:A&&ue?`<button type="button" class="ab-set-main-mini${ne?" is-active":""}" data-set-basic-attack="${j.id}" ${ne?"disabled":""}>${ne?"Main ✓":"Set Main"}</button>`:""}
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
            <div class="ab-palette-list">${F}${oe}</div>
          </div>`}).join(""),K=ke.map(O=>{const F=O.itemId?Jt(t,O.itemId):0,oe=O.itemId?se[O.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!p&&!l&&L===O.id?" bound-here":""}${l?" locked":""}"
            data-bind-entry="${O.id}"
            ${l?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${O.bg2}, ${O.bg} 82%); border-color:${O.rim}; color:${O.fg};">${O.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${O.rim}">${o(O.name)}</strong>
                <span class="item-rarity-pill">×${F}</span>
              </span>
              <span class="ab-palette-desc">${o(oe?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${$}
      ${Ve}
      ${He}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${l?`Put in Move ${_+1} (Dodge / Move Skills Only)`:p?`Set Main Attack Button (Active: ${o(h)} • ${V(U.jobTier)})`:`Put in Bar ${y+1} · Slot ${M+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${y}"
              maxlength="12"
              placeholder="Name Bar ${y+1}..."
              value="${o(pe)}"
              aria-label="Label for Action Bar ${y+1}"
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
    `}e.querySelectorAll("[data-abilities-tab]").forEach(C=>{C.addEventListener("click",()=>{u.confirmDeleteBarIdx=null,I("spells");const K=C.dataset.abilitiesTab;K&&s.onSetAbilitiesTab(K)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(C=>{C.addEventListener("click",()=>{const K=Number(C.dataset.selectBarTab);u.selectingMainAttackSlot=!1,u.confirmDeleteBarIdx=null,s.onSelectActionSlot(K,M)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{u.selectingMainAttackSlot=!0,u.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null),I("spells"),Tt(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(C=>{C.addEventListener("click",()=>{u.selectingMainAttackSlot=!1,u.confirmDeleteBarIdx=null;const[K,O]=C.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(K,O)})}),e.querySelectorAll("[data-select-move-slot]").forEach(C=>{C.addEventListener("click",()=>{u.selectingMainAttackSlot=!1,u.confirmDeleteBarIdx=null,I("spells");const K=Number(C.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(K)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(C=>{C.addEventListener("click",()=>{u.confirmDeleteBarIdx=null;const K=Number(C.dataset.clearMoveSlot)===1?1:0,O=[i[0],i[1]];O[K]="",s.send({type:"set_movement_slots",movementSlots:O})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(C=>{C.addEventListener("click",()=>{u.confirmDeleteBarIdx=null;const K=C.dataset.bindMoveEntry??"",[O,F]=K.split(":"),oe=Number(O)===1?1:0;if(F){const j=[i[0],i[1]];j[oe]=F,s.send({type:"set_movement_slots",movementSlots:j})}})}),e.querySelectorAll("[data-activate-bar]").forEach(C=>{C.addEventListener("click",()=>{const K=Number(C.dataset.activateBar);u.selectingMainAttackSlot=!1,u.confirmDeleteBarIdx=null,s.onSelectActionSlot(K,0),s.send({type:"set_active_action_bar",index:K})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(c.length>=rs)return;u.selectingMainAttackSlot=!1,u.confirmDeleteBarIdx=null;const C=[...c.map(O=>[...O]),["","",""]],K=C.length-1;s.onSelectActionSlot(K,0),s.send({type:"set_action_bars",actionBars:C,activeActionBar:r})}),e.querySelector("#btn-scroll-bars-top")?.addEventListener("click",()=>{(e.closest(".rpg-window-scroll")??e).scrollTo({top:0,behavior:"smooth"})}),e.querySelectorAll("[data-remove-bar]").forEach(C=>{C.addEventListener("click",()=>{if(c.length<=1)return;const K=Number(C.dataset.removeBar);if(u.confirmDeleteBarIdx!==K){u.confirmDeleteBarIdx=K,Tt(e,s);return}u.confirmDeleteBarIdx=null;const O=c.map(oe=>[...oe]).filter((oe,j)=>j!==K),F=Math.min(r,O.length-1);s.onSelectActionSlot(Math.min(y,O.length-1),M),s.send({type:"set_action_bars",actionBars:O,activeActionBar:F})})}),e.querySelectorAll("[data-bind-entry]").forEach(C=>{C.addEventListener("click",()=>{u.selectingMainAttackSlot=!1,u.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const K=C.dataset.bindEntry??"",O=c.map(F=>[...F]);if(O[y][M]=K,s.send({type:"set_action_bars",actionBars:O,activeActionBar:r}),K){const F=O[y].findIndex((oe,j)=>!oe&&j!==M);F!==-1&&s.onSelectActionSlot(y,F)}})});const ze=new Map;e.querySelectorAll("[data-bar-name]").forEach(C=>{const K=()=>{const O=Number(C.dataset.barName);Number.isFinite(O)&&s.onRenameActionBar(O,C.value.trim().slice(0,12))};C.addEventListener("input",()=>{const O=Number(C.dataset.barName);if(!Number.isFinite(O))return;const F=ze.get(O);F&&window.clearTimeout(F),ze.set(O,window.setTimeout(()=>{ze.delete(O),K()},350))}),C.addEventListener("change",()=>{const O=Number(C.dataset.barName),F=ze.get(O);F&&(window.clearTimeout(F),ze.delete(O)),K()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(C=>{C.addEventListener("click",()=>{const K=C.dataset.setBasicAttack;K&&s.send({type:"set_basic_attack",attackId:K})})})}function ro(e,s,t){const{player:a}=s,d=pt[a.classId],g=Bt[a.classId],v=Math.max(0,Math.floor(a.unspentSp??0)),b=kt(a),S=a.subClass?Te[a.subClass]:null,q=a.inventory.find(P=>P.templateId==="sp_reset_scroll");Bs!==a.id&&(Bs=a.id,nt=null);const $=b<1,B=b<2||!S,T=B?$?0:1:2,W=nt??T,Q=W>T?T:W;nt!==null&&nt>T&&(nt=T),u.activeEquipTooltipOwner==="spells"&&u.activeEquipTooltipKey&&!u.activeEquipTooltipKey.startsWith("tree-node:")&&I("spells");const U=Ut(a.classId,0),w=Ut(a.classId,1),k=Ut(a.classId,2,a.subClass),m=[...U,...w,...k],z=Q===0?U:Q===1?w:k,N=Ia(a.classId,a.subClass),h=Vt(a,0),n=Qt(a.classId,0),c=Vt(a,1),r=Qt(a.classId,1),y=Vt(a,2),M=S?Qt(a.classId,2,S.id):14,i=$?{blocked:!1}:Gt(a,1),_=B?{blocked:!1}:Gt(a,2),l=Gt(a,Q),p=(P,G)=>{const R=N.find(ke=>ke.id===P);if(!R)return;const re=m.find(ke=>ke.id===R.branchId),Y=re?.accent??"#f2c15a",J=_s(R.id,Y),ae=Ge(a,R.id),le=$s(a,R.id),de=ae>=R.maxRank,Se=R.exclusiveGroup?N.find(ke=>ke.id!==R.id&&ke.exclusiveGroup===R.exclusiveGroup):void 0,pe=!!(Se&&ae===0&&Ge(a,Se.id)>0),ve=hs(a,R.branchId),Ve=R.kind==="mutator"?"MUTATOR RUNE":R.kind==="passive"?"PASSIVE":"MASTERY",Ye=Array.from({length:R.maxRank},(ke,ze)=>`<span class="rank-pip${ze<ae?" filled":""}"></span>`).join(""),ge=R.kind==="mastery"||R.reqBranchPoints===0?xs[R.spellId??re?.spellId??""]??null:null,Me=ge?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${ge.mpCost>0?`${ge.mpCost} MP`:"0 MP"} • ${(ge.cooldownMs/1e3).toFixed(1)}s CD${ge.range>0?` • ${ge.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${o(ge.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";u.inspectedTreeNodeId=P;const He=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${R.kind}" style="--node-bg:${J.bg}; --node-bg2:${J.bg2}; --node-rim:${J.rim}; --node-fg:${J.fg};">
          ${J.iconSvg}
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
        ${de?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':pe?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':le.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${R.id}">${R.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${v} left)`}</button>`:`<span class="tree-tt-lock-reason">${o(le.reason??"Requirements not met")}</span>`}
      </div>`;Re({owner:"spells",key:`tree-node:${P}`,anchorEl:G,html:He,borderColor:de?"#4ade80":Y,preferredSide:"right",ariaLabel:R.name,bindEvents:ke=>{ke.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("spells")}),ke.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:R.id})})}})},L=z.map(P=>{const G=hs(a,P.id),R=Aa(P.id),re=N.filter(A=>A.branchId===P.id),Y=re.find(A=>A.kind==="mastery"),J=re.filter(A=>A.kind==="mutator"),ae=J[0],le=J[1],de=re.find(A=>A.kind==="passive"),Se=P.jobTier>b,pe=!!(P.requiredSubClass&&P.requiredSubClass!==a.subClass),ve=(P.unlockLevel??1)>a.level,Ve=Se||pe||ve||l.blocked,Ye=Se?`<span class="branch-pts-pill is-locked">${P.jobTier===1?"1st Job":"2nd Job"}</span>`:pe&&P.requiredSubClass?`<span class="branch-pts-pill is-locked">${o(Te[P.requiredSubClass].badge)}</span>`:ve?`<span class="branch-pts-pill is-locked">Lv.${P.unlockLevel}</span>`:`<span class="branch-pts-pill${G>=R?" is-maxed":""}">${G}/${R}</span>`,Qe=Y?Ge(a,Y.id):0,ge=ae?Ge(a,ae.id):0,Me=le?Ge(a,le.id):0,He=de?Ge(a,de.id):0,ke=Qe>0?"is-active":"is-locked",ze=ge>0?"is-active":Me>0?"is-rival":G>=1?"is-ready":"is-locked",C=Me>0?"is-active":ge>0?"is-rival":G>=1?"is-ready":"is-locked",K=ge>0&&He>0?"is-active":ge>0&&G>=2?"is-ready":Me>0?"is-rival":"is-locked",O=Me>0&&He>0?"is-active":Me>0&&G>=2?"is-ready":ge>0?"is-rival":"is-locked",F=G>=2&&ge===0&&Me===0?He>0?"is-active":"is-ready":"is-hidden",oe=He>0?"is-active":G>=2?"is-ready":"is-locked",j=(A,X,ie)=>{const ne=Ge(a,A.id),ue=$s(a,A.id),te=ne>=A.maxRank,ee=!!A.exclusiveGroup&&ne===0&&N.some(we=>we.id!==A.id&&we.exclusiveGroup===A.exclusiveGroup&&Ge(a,we.id)>0),Z=_s(A.id,P.accent),_e=u.activeEquipTooltipOwner==="spells"&&u.inspectedTreeNodeId===A.id;return`
          <button
            type="button"
            class="tree-node-btn ${te?"is-maxed":ee?"is-rival-locked":ne>0?ue.ok?"is-invested is-available":"is-invested":ue.ok?"is-available":"is-locked"}${_e?" is-selected":""}"
            data-tree-node="${A.id}"
            data-node-kind="${A.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${X}%; top:${ie}%; --node-bg:${Z.bg}; --node-bg2:${Z.bg2}; --node-rim:${Z.rim}; --node-fg:${Z.fg}; --branch-accent:${P.accent};"
            title="${o(A.name)} (${ne}/${A.maxRank})"
            aria-label="${o(A.name)} (${ne}/${A.maxRank})"
            ${l.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${A.kind}">
              ${Z.iconSvg}
              ${ue.ok&&!te?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${ee?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${ne}/${A.maxRank}</span>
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
              <path class="tree-edge tree-edge-bypass ${F}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${K}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${O}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${oe}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${Y?j(Y,50,16.5):""}
            ${ae?j(ae,25,49):""}
            ${le?j(le,75,49):""}
            ${de?j(de,50,81):""}
          </div>
        </div>`}).join(""),D=z.length<=2||z.length===4?" is-cols-2":"",x=Q===0?"Starter Trees (Lv.1–9) • 20 pts max":Q===1?`${d.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${S?S.name:"2nd Job"} Trees (Lv.30+) • ${M} pts max`,V=l.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${vt}</div>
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
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${v}</strong></div>
          <div class="talents-banner-sub">${o(x)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${q?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${q.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${Q===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${h}/${n}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${Q===1?" active":""}${$?" is-tier-locked":i.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${$?`disabled aria-disabled="true" title="Unlock 1st Job (${o(d.name)}) at Lv.${$e} via ${o(g.shortName)} in ${o(g.hall)}"`:i.blocked?`title="${o(i.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${$?`${vt}Lv.${$e}`:i.blocked?`${vt}${c}/${r}`:`${c}/${r}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${Q===2?" active":""}${B?" is-tier-locked":_.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${B?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${me} via ${o(g.shortName)} in ${o(g.hall)}"`:_.blocked?`title="${o(_.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${B?`${vt}Lv.${me}`:_.blocked?`${vt}${y}/${M}`:`${y}/${M}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${l.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${D}"${l.blocked?' aria-hidden="true"':""}>${L}</div>
        ${V}
      </div>
    </div>
  `,Ue(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(P=>{P.addEventListener("click",()=>{I("spells");const G=P.dataset.abilitiesTab;G&&s.onSetAbilitiesTab(G)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(P=>{P.addEventListener("click",()=>{if(P.disabled)return;const G=P.dataset.treeTier??P.dataset.gotoTreeTier,R=Number(G);R>T||(I("spells"),(R===0||R===1||R===2)&&(nt=R,Tt(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{q&&(I("spells"),s.send({type:"use_item",itemId:q.id}))}),l.blocked){I("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(P=>{P.addEventListener("click",()=>{const G=P.dataset.treeNode;G&&(u.activeEquipTooltipOwner==="spells"&&u.activeEquipTooltipKey===`tree-node:${G}`?I("spells"):p(G,P))})}),u.activeEquipTooltipOwner==="spells"&&u.inspectedTreeNodeId){const P=e.querySelector(`[data-tree-node="${u.inspectedTreeNodeId}"]`);P?p(u.inspectedTreeNodeId,P):I("spells")}}function mt(e,s){const{player:t,compactPhone:a}=s,d=t.buybackItems??[],g=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${ft==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${ft==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${d.length})</button>
    </div>`,v=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(S=>{S.addEventListener("click",()=>{const q=S.dataset.merchantTab==="buyback"?"buyback":"stock";q!==ft&&(ft=q,I("merchant"),mt(e,s))})})};if(ft==="buyback"){const S=d.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:d.map(q=>{const $=q.item,B=ce[$.rarity],T=t.gold>=q.soldPrice,W=$.kind==="equipment"?Fe($):{},Q=$.kind==="equipment"?Ce(W):o($.description),U=$.upgradeLevel>0?` +${$.upgradeLevel}`:"",w=$.quantity>1?` ×${$.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${B.color}66;">
                  ${Le($.templateId,$.rarity,{upgradeLevel:$.upgradeLevel,quantity:$.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${B.color};">${o($.name)}${U}${w}</span>
                      <span class="item-card-pills">
                        ${Pe($,t)}
                        <span class="gold-pill">${q.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${Q}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${$.id}" ${T?"":"disabled"}>
                        Buy Back (${q.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${g}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${yt(t,a)}
      </div>
      ${$t(t)}
      <div class="shop-grid">${S}</div>
    `,v(),Mt(e,s,()=>mt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(q=>{q.addEventListener("click",()=>{const $=q.dataset.buybackId;$&&s.send({type:"buyback_item",itemId:$})})});return}if(a){so(e,s,"merchant",ns,`${g}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${yt(t,!0)}
      </div>${$t(t)}`,()=>mt(e,s),!1),v();return}const b=ns.map(S=>{const q=se[S.templateId],$=S.templateId==="safe_charm"?"rare":S.templateId==="starlight_stone"?"uncommon":"common",B=Zt(S.templateId),T=!!(B&&!es(t,B)),W=B?Ps[B]:null,Q=q.kind==="equipment"&&q.slot&&q.baseStats?ot(t,q.baseStats,q.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${T?" shop-item-locked":""}">
        ${Le(S.templateId,$,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${o(q.name)}</span>
            <span class="item-card-pills">
              ${Pe(q,t)}
              <span class="gold-pill">${S.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${o(q.description)}</div>
          ${Q}
          ${T&&W?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Quest Required: <strong>${o(W.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${S.templateId}" ${T||t.gold<S.price?"disabled":""}>
              ${T?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${S.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${g}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${yt(t,!1)}
    </div>
    ${$t(t)}
    <div class="shop-grid">${b}</div>
  `,v(),Mt(e,s,()=>mt(e,s)),e.querySelectorAll("[data-buy]").forEach(S=>{S.addEventListener("click",()=>s.send({type:"buy_item",templateId:S.dataset.buy}))})}function Us(e,s){const t=Math.round(s.minimapScale*100),a=Math.round(s.musicVolume*100),d=Math.round(s.sfxVolume*100),v=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-l.scale)<.03?" active":""}" data-minimap-preset="${l.scale}" ${s.showMinimap?"":"disabled"}>${l.label}</button>`).join(""),S=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-l.vol)<.04?" active":""}" data-music-preset="${l.vol}" ${s.musicEnabled?"":"disabled"}>${l.label}</button>`).join(""),$=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-l.vol)<.04?" active":""}" data-sfx-preset="${l.vol}" ${s.soundEnabled?"":"disabled"}>${l.label}</button>`).join("");e.innerHTML=`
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
          ${$}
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
          ${["common","uncommon","rare","epic"].map(l=>{const p=s.player.lootSettings?.minLootRarity??"common",L=l==="common"?"All":`${ce[l].label}+`;return`<button type="button" class="settings-preset-btn${p===l?" active":""}" data-loot-filter="${l}">${L}</button>`}).join("")}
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
          ${It.filter(l=>is(s.player,l.id)).length} / ${It.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${It.map(l=>{const p=is(s.player,l.id),L=(s.player.damageSkin??"classic")===l.id;return`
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
                <span>${p?L?"Equipped ✓":"Tap to Equip":`${H("lock","px-icon-xs")} ${o(l.unlockLabel)}`}</span>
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
        ${Ka.map(l=>{const p=u.capturingKeybindAction===l.id,L=s.keybinds[l.id]??Wa[l.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${o(l.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${p?" is-capturing":""}"
                data-rebind-action="${l.id}"
                aria-label="Rebind ${o(l.label)}"
              >${p?"Press key...":o(oo(L))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const B=e.querySelector("#modal-minimap-size-row"),T=e.querySelector("#modal-minimap-size-value"),W=e.querySelector("#modal-minimap-size-slider"),Q=Array.from(e.querySelectorAll("[data-minimap-preset]")),U=(l,p)=>{const L=Math.round(l*100);T&&(T.textContent=`${L}%`),W&&(W.value=String(L),W.disabled=!p),B&&B.classList.toggle("settings-row-disabled",!p),Q.forEach(D=>{const x=Number(D.dataset.minimapPreset);D.classList.toggle("active",Math.abs(l-x)<.03),D.disabled=!p})},w=e.querySelector("#modal-music-vol-row"),k=e.querySelector("#modal-music-vol-value"),m=e.querySelector("#modal-music-vol-slider"),z=Array.from(e.querySelectorAll("[data-music-preset]")),N=(l,p)=>{const L=Math.round(l*100);k&&(k.textContent=`${L}%`),m&&(m.value=String(L),m.disabled=!p),w&&w.classList.toggle("settings-row-disabled",!p),z.forEach(D=>{const x=Number(D.dataset.musicPreset);D.classList.toggle("active",Math.abs(l-x)<.04),D.disabled=!p})},h=e.querySelector("#modal-sfx-vol-row"),n=e.querySelector("#modal-sfx-vol-value"),c=e.querySelector("#modal-sfx-vol-slider"),r=Array.from(e.querySelectorAll("[data-sfx-preset]")),y=(l,p)=>{const L=Math.round(l*100);n&&(n.textContent=`${L}%`),c&&(c.value=String(L),c.disabled=!p),h&&h.classList.toggle("settings-row-disabled",!p),r.forEach(D=>{const x=Number(D.dataset.sfxPreset);D.classList.toggle("active",Math.abs(l-x)<.04),D.disabled=!p})};e.querySelector("#modal-toggle-music")?.addEventListener("change",l=>{const p=l.currentTarget.checked;s.onToggleMusic(p);const L=m?Number(m.value)/100:s.musicVolume;N(L,p)}),m?.addEventListener("input",()=>{const l=Number(m.value)/100;s.onChangeMusicVolume(l),N(l,!0)}),z.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.musicPreset);s.onChangeMusicVolume(p),N(p,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",l=>{const p=l.currentTarget.checked;s.onToggleMinimap(p);const L=W?Number(W.value)/100:s.minimapScale;U(L,p)}),W?.addEventListener("input",()=>{const l=Number(W.value)/100;s.onChangeMinimapScale(l),U(l,!0)}),Q.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.minimapPreset);s.onChangeMinimapScale(p),U(p,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",l=>{const p=l.currentTarget.checked;s.onToggleSound(p);const L=c?Number(c.value)/100:s.sfxVolume;y(L,p)}),c?.addEventListener("input",()=>{const l=Number(c.value)/100;s.onChangeSfxVolume(l),y(l,!0)}),r.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.sfxPreset);s.onChangeSfxVolume(p),y(p,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",l=>{s.onToggleWeather(l.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",l=>{s.onToggleDayNightCycle(l.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",l=>{s.send({type:"set_loot_settings",autoGoldPickup:l.currentTarget.checked})});const M=Array.from(e.querySelectorAll("[data-loot-filter]"));M.forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.lootFilter;p&&(M.forEach(L=>L.classList.toggle("active",L===l)),s.send({type:"set_loot_settings",minLootRarity:p}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.hudLayout;p&&s.onChangeHudLayout(p)})});const i=Array.from(e.querySelectorAll("[data-ui-font-scale]"));i.forEach(l=>{l.addEventListener("click",()=>{const p=Number(l.dataset.uiFontScale),L=p===1.3?1.3:p===1.15?1.15:1;i.forEach(D=>D.classList.toggle("active",D===l)),s.onChangeUiFontScale(L)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",l=>{s.onToggleReducedShake(l.currentTarget.checked)});const _=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));_.forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.dmgTextScale;p&&(_.forEach(L=>L.classList.toggle("active",L===l)),s.onChangeDamageTextScale(p))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",l=>{s.onToggleColorblindMode(l.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",l=>{s.onToggleLeftHandedHud(l.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",l=>{s.onToggleCombatMeter(l.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",l=>{s.onToggleTapGroundToWalk(l.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.damageSkin;p&&s.send({type:"set_damage_skin",skinId:p})})}),e.querySelectorAll("[data-rebind-action]").forEach(l=>{l.addEventListener("click",()=>{const p=l.dataset.rebindAction;p&&(u.capturingKeybindAction=u.capturingKeybindAction===p?null:p,Us(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{u.capturingKeybindAction=null,s.onResetKeybinds()})}function co(e,s){const{player:t,questsTab:a,miniEvent:d,serverNow:g}=s,v=va(t),b=v.totalCount>0?Math.round(v.completedCount/v.totalCount*100):0,S=ma(t.dailyBounties,g),q=ha(S),$=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${a==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${v.completedCount}/${v.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${a==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${q>0?` <span class="tab-badge tab-badge-gold">${q}</span>`:""}
      </button>
    </div>`;if(a==="bounties"){const n=S.tasks.every(i=>i.progress>=i.target),c=S.tasks.filter(i=>i.progress>=i.target).length,r={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let y="";if(d){const i=d.state==="active"?Math.max(0,Math.ceil((d.endsAt-g)/1e3)):Math.max(0,Math.ceil((d.nextStartsAt-g)/1e3)),_=Math.floor(i/60),l=String(i%60).padStart(2,"0");y=`
        <div class="mini-event-card${d.state==="active"?" is-live":""}" style="--event-accent:${d.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${d.accentColor};">
              ${H(Qa(d.skill),"px-icon-sm")} ${o(d.name)}
            </strong>
            <span class="mini-event-timer">${d.state==="active"?`LIVE • ${_}:${l}`:`Next in ${_}:${l}`}</span>
          </div>
          <div class="mini-event-desc">${o(d.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${H("pin","px-icon-xs")} ${o(d.zoneName)} • +${d.bonusXpPct}% ${o(d.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const M=S.tasks.map(i=>{const _=r[i.category]??{name:"BOUNTY",color:"#facc15"},l=Math.min(100,Math.round(i.progress/Math.max(1,i.target)*100)),p=i.progress>=i.target&&!i.claimed;return`
          <div class="bounty-card${i.claimed?" is-claimed":p?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${_.color}; border-color:${_.color}66;">${_.name}</span>
              <strong class="bounty-title">${o(i.title)}</strong>
              <span class="bounty-reward-pill">+${i.rewardGold}g • +${i.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${o(i.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${l}%; background:${i.claimed||p?"#4ade80":_.color};"></div>
                </div>
                <span class="bounty-prog-text">${i.progress} / ${i.target}</span>
              </div>
              <button
                type="button"
                class="${p?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${o(i.id)}"
                ${p?"":"disabled"}
              >
                ${i.claimed?"Claimed ✓":p?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${$}
      ${y}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${c}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${o(S.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${H("node_fire","px-icon-xs")} Streak: ${S.streak}d</span>
      </div>
      <div class="bounty-list">${M}</div>
      <div class="bounty-bonus-chest${n&&!S.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${H("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${wt.gold}g • +${wt.xp} XP • ${wt.starlightStones}× Starlight Stone • ${wt.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${n&&!S.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${n&&!S.bonusClaimed?"":"disabled"}
        >
          ${S.bonusClaimed?"Bonus Claimed ✓":n?"Claim Bonus Chest!":`${c}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(i=>{i.addEventListener("click",()=>s.onSetQuestsTab(i.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{d&&(u.selectedWorldMapZoneId=d.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(i=>{i.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:i.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&ps[s.selectedQuestId]){const n=ps[s.selectedQuestId],c=zt(t,n.id),r=c.status,y=Ot(t,n),M=r==="completed"?"Completed":r==="in_progress"?"In Progress":"Not Started";let i="";if(r==="not_started")i=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${o(n.startHint)}</p>
          <p class="quest-journal-sub">${o(n.shortSummary)}</p>
        </div>`;else{const P=n.stages.map((R,re)=>{if(r==="completed"||re<c.stage)return`<li class="quest-log-done"><s>${o(R.journalEntry)}</s></li>`;if(re===c.stage){const Y=jt(t,n,re),J=Y?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(Y.current/Math.max(1,Y.target)*100)}%"></div>
                   </div>
                   <span>${Y.current} / ${Y.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${o(R.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${o(R.journalEntry)}</div>
                ${J}
              </li>`}return""}).join(""),G=r==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${o(n.completionSummary)}</p>
             </div>`:"";i=`<ul class="quest-journal-list">${P}</ul>${G}`}const _=y.checks.length>0?y.checks.map(P=>`<span class="quest-req-chip${P.met?" met":" unmet"}">${P.met?"✓":"✗"} ${o(P.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',l=(n.rewards.items??[]).map(P=>{const G=se[P.templateId];if(!G)return"";const R=P.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${be(G.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${R>1?`${R}× `:""}${o(G.name)}
          </span>`}).join(""),p=(n.rewards.unlocks??[]).map(P=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} ${o(us(P))}</div>`).join(""),L=t.pinnedQuestId===n.id,x=r==="in_progress"||r==="not_started"&&n.storyLine==="main"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${L?" is-pinned":""}" data-pin-quest="${n.id}">${L?`${H("pin","px-icon-xs")} Pinned ✓`:`${H("pin","px-icon-xs")} Track on HUD`}</button>`:"",V=n.storyLine==="main"?`<span class="quest-story-tag">MAIN · ${o(n.chapterLabel??"STORY")}</span>`:n.isGrindHunt?'<span class="quest-hunt-tag">HUNT BOUNTY</span>':"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${x}
          <span class="quest-qp-pill">${n.questPoints} QP • ${Es[n.difficulty]??n.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${r}">
        <div class="quest-detail-title-row">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${V}
            <h3 class="quest-title-${r}">${o(n.name)}</h3>
          </div>
          <span class="quest-status-badge status-${r}">${M}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${o(n.startNpcName)}</strong></span>
          <span>•</span>
          <span>${o(n.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${_}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${i}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${n.rewards.summaryLines.map(P=>`<li>${o(P)}</li>`).join("")}
        </ul>
        ${l?`<div class="quest-reward-items-row">${l}</div>`:""}
        ${p?`<div class="quest-unlocks-col">${p}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",P=>{const R=P.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:R})});return}const B=s.questSearch.trim().toLowerCase(),T=bt.filter(n=>n.storyLine==="main"),W=T.filter(n=>bs(t,n.id)==="completed").length,Q=bt.length-T.length,U=bt.filter(n=>{const c=bs(t,n.id);if(s.questFilter==="main"){if(n.storyLine!=="main")return!1}else if(s.questFilter==="side"){if(n.storyLine==="main")return!1}else if(s.questFilter!=="all"&&c!==s.questFilter)return!1;return B?n.name.toLowerCase().includes(B)||n.startNpcName.toLowerCase().includes(B)||n.startLocationHint.toLowerCase().includes(B)||n.shortSummary.toLowerCase().includes(B)||n.rewards.summaryLines.some(r=>r.toLowerCase().includes(B)):!0}),w=bt.length-v.completedCount-v.inProgressCount,k=[{id:"all",label:`All (${bt.length})`},{id:"main",label:`Main Story (${W}/${T.length})`,dotClass:"dot-gold"},{id:"side",label:`Side & Hunts (${Q})`,dotClass:"dot-hunt"},{id:"in_progress",label:`Active (${v.inProgressCount})`,dotClass:"dot-yellow"},{id:"not_started",label:`Open (${w})`,dotClass:"dot-red"},{id:"completed",label:`Done (${v.completedCount})`,dotClass:"dot-green"}],m=ya(t);let z="";if(m){const n=zt(t,m.id),c=n.status==="in_progress"?m.stages[n.stage]:null,r=c?jt(t,m,n.stage):null,y=Ot(t,m),M=t.pinnedQuestId===m.id;let i="";n.status==="in_progress"&&c?i=`➤ ${c.objectiveLabel}${r?` (${r.current}/${r.target})`:""}`:y.met?i=`Speak to ${m.startNpcName} • ${m.startLocationHint}`:i=`Unlock at ${y.checks.filter(l=>!l.met).map(l=>l.label).join(", ")} • Starts at ${m.startNpcName}`,z=`
      <div class="quest-msq-banner${n.status==="in_progress"?" is-active":""}">
        <div class="quest-msq-head">
          <span class="quest-story-tag">MAIN STORY · ${o(m.chapterLabel??"CAMPAIGN")}</span>
          <span class="quest-msq-prog">${W}/${T.length} Chapters</span>
        </div>
        <div class="quest-msq-title">${o(m.name)}</div>
        <div class="quest-msq-step">${o(i)}</div>
        <div class="quest-msq-actions">
          <button type="button" class="btn-primary btn-xs" data-quest-id="${m.id}">Open Journal</button>
          <button type="button" class="btn-secondary btn-xs btn-quest-pin${M?" is-pinned":""}" data-pin-quest="${m.id}">
            ${M?`${H("pin","px-icon-xs")} Tracked ✓`:`${H("pin","px-icon-xs")} Track`}
          </button>
        </div>
      </div>`}const N=U.length>0?U.map(n=>{const c=zt(t,n.id),r=c.status,y=Ot(t,n),M=r==="in_progress"?n.stages[c.stage]:null,i=M?jt(t,n,c.stage):null,_=r==="in_progress"||r==="not_started"&&n.storyLine==="main",l=_&&t.pinnedQuestId===n.id;let p="";if(r==="in_progress"&&M){const x=i?` (${i.current}/${i.target})`:"";p=`➤ ${o(M.objectiveLabel)}${o(x)}`}else if(r==="completed"){const x=(n.rewards.unlocks??[]).map(V=>us(V)).join(", ");p=x?`✓ Unlocked: ${o(x)}`:`✓ ${o(n.shortSummary)}`}else if(y.met)p=`Speak to ${o(n.startNpcName)} • ${o(n.startLocationHint)}`;else{const x=y.checks.filter(V=>!V.met).map(V=>V.label).join(", ");p=`${H("lock","px-icon-xs")} Requires ${o(x)}`}const L=_?`<button type="button" class="quest-row-pin-btn${l?" is-pinned":""}" data-pin-quest="${n.id}" title="${l?"Unpin from HUD":"Track on HUD"}">${H("pin","px-icon-xs")}</button>`:"",D=n.storyLine==="main"?`<span class="quest-story-tag">MAIN · ${o(n.chapterLabel??"MSQ")}</span>`:n.isGrindHunt?'<span class="quest-hunt-tag">HUNT</span>':"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${r}${n.storyLine==="main"?" is-main-story":""}" data-quest-id="${n.id}">
                  <span class="quest-status-dot status-${r}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${r}">${o(n.name)}</span>
                      <span class="quest-row-badges">
                        ${D}
                        <span class="quest-diff-tag">${Es[n.difficulty]??n.difficulty}</span>
                        <span class="quest-qp-tag">${n.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${p}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${L}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${$}
    ${z}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${v.earned} / ${v.total}</span></strong>
          <div class="quest-overview-sub">Completed ${v.completedCount} of ${v.totalCount} Quests (${b}%) • Red = Open • Yellow = Active • Green = Done</div>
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
        ${k.map(n=>`
          <button type="button" class="quest-filter-pill${s.questFilter===n.id?" active":""}" data-quest-filter="${n.id}">
            ${n.dotClass?`<span class="qf-dot ${n.dotClass}"></span>`:""}${o(n.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${N}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(n=>{n.addEventListener("click",()=>s.onSetQuestsTab(n.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(n=>{n.addEventListener("click",()=>s.onSelectQuest(n.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(n=>{n.addEventListener("click",c=>{c.stopPropagation(),s.send({type:"pin_quest",questId:n.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(n=>{n.addEventListener("click",()=>s.onSetQuestFilter(n.dataset.questFilter))});const h=e.querySelector("#quest-search-input");h?.addEventListener("input",()=>{s.onSetQuestSearch(h.value)})}function po(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const a=s.getNpcSpriteUrl(t.npc.sprite),d=t.choices.map(g=>`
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
          ${a?`<img src="${a}" alt="${o(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:H(Ys(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${o(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${o(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${o(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${d}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(g=>{g.addEventListener("click",()=>{const v=g.dataset.dlgAction,b=g.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,v,b)})})}function uo(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const a=(t.items??[]).map(v=>{const S=se[v.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${Le(v.templateId,S,{compact:!0,quantity:v.quantity>1?v.quantity:void 0})}
          <span>${v.quantity>1?`${v.quantity}× `:""}${o(v.name)}</span>
        </div>`}).join(""),d=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&d.push(`+${t.gold} Gold`),t.xp&&d.push(`+${t.xp} Combat XP`);for(const v of t.skillXp??[]){const b=v.skill.charAt(0).toUpperCase()+v.skill.slice(1);d.push(`+${v.xp} ${b} XP`)}const g=t.unlockLabels.map(v=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} Unlocked: ${o(v)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${o(t.questName)}!</h3>
      <p class="qc-summary">${o(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${d.map(v=>`<span class="qc-stat-pill">${o(v)}</span>`).join("")}
      </div>

      ${a?`<div class="qc-items-grid">${a}</div>`:""}
      ${g?`<div class="quest-unlocks-col">${g}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function bo(e,s){const{player:t}=s,a=Hs(t),d=zs(t),g=Math.max(0,Math.floor(t.unspentAp??0)),v=t.inventory.find(S=>S.templateId==="ap_reset_scroll"),b=Lt.map(S=>{const q=Ct[S],$=d[S];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${q.color}66; color:${q.color}">${q.label}</span>
          <div class="ap-stat-info">
            <strong>${q.fullName}</strong>
            <span>${q.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${q.color}">${$}</strong>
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
          ${v?`<button type="button" class="btn-secondary btn-xs" id="btn-use-ap-reset">Use Stat Reset (×${v.quantity})</button>`:""}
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
  `,e.querySelectorAll("[data-alloc-ap]").forEach(S=>{S.addEventListener("click",()=>{const[q,$]=(S.dataset.allocAp??"").split(":");q&&s.send({type:"allocate_ap",stat:q,amount:Number($)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{v&&s.send({type:"use_item",itemId:v.id})})}function go(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function fo(e,s){const{player:t,activeJobInstructor:a}=s,d=go(a,t.classId),g=d===t.classId,v=pt[d],b=pt[t.classId],S=Bt[t.classId],q=Bt[d],$=kt(t),B=t.subClass?Te[t.subClass]:null,T=g&&$<1&&t.level>=$e,W=g&&$>=1&&t.level>=me&&!t.subClass,Q=g&&$>=1,U=g&&Q&&t.level>=me,w=a?.sprite??q.npcId,k=s.getNpcSpriteUrl(w),m=a?.name??q.name,z=a?.dialogue??`Train hard to unlock your Level ${$e} 1st Job and Level ${me} 2nd Job specialization!`,N=`
    <div class="job-instructor-hero" style="border-color:${v.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${v.accentColor}88;">
        ${k?`<img src="${k}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${v.accentColor}">${o(m)}</div>
        <div class="job-instructor-quote">${o(z)}</div>
      </div>
    </div>
  `,h=g?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${o(v.name)}</strong> job paths. To advance your <strong>${o(b.name)}</strong>, visit <strong>${o(S.shortName)}</strong> inside Valenhold's ${o(S.hall)}.
       </div>`,n=$a(d),c=se[v.starterWeaponId],r=se[v.beginnerWeaponId],y=Rs(d).filter(x=>x.unlockLevel<=$e),M=ts(d).find(x=>x.jobTier===1),i=d==="knight"?`${c?.name??"Iron Runeblade"} + Oak Buckler`:c?.name??"Class Weapon",_=M?(()=>{const x=at(M.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${x.bg2}, ${x.bg} 82%); border-color:${x.rim}; color:${x.fg};">${x.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${x.rim}">${o(M.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${M.range}t)</span></strong>
              <span>${o(M.description)}</span>
            </div>
          </div>`})():"",l=y.map(x=>{const V=Oe(x.id);return`
        <div class="subclass-spell-row">
          ${V?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${V.bg2}, ${V.bg} 82%); border-color:${V.rim}; color:${V.fg};">${V.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${x.color}">${o(x.name)} <span style="color:var(--ink-muted); font-weight:500;">(${x.mpCost} MP • ${(x.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${o(x.description)}</span>
          </div>
        </div>`}).join(""),p=`
    <div class="first-job-card${Q?" is-chosen":T?" is-ready":""}" style="border-color:${Q?v.accentColor:T?"#fde047":`${v.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${v.accentColor}88;">
          <img src="${be(v.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${v.accentColor}; margin:0;">1st Job — ${o(v.name)} (Lv.${$e})</h4>
          <span class="subclass-title">${o(v.title)} • Upgrades from Beginner (${o(r?.name??"Training Gear")})</span>
        </div>
        ${Q?'<span class="skill-node-state state-active">COMPLETED ✓</span>':T?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${o(v.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${o(v.name)} weapons &amp; shields</strong> (grants <strong>${o(i)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${o(M?.name??`${v.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${o(v.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${$e})</div>
        ${_}${l}
      </div>
      <div class="subclass-footer">
        ${g?Q?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${o(v.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${T?"":"disabled"}>${T?`Advance to 1st Job: ${o(v.name)} (+2 Pts)`:`Unlocks at Lv.${$e} (${t.level}/${$e})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${o(v.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,L=n.map(x=>{const V=g&&t.subClass===x.id,P=!U||!!t.subClass,G=ka(x.id),R=ts(d,x.id).find(J=>J.jobTier===2),re=R?(()=>{const J=at(R.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${J.bg2}, ${J.bg} 82%); border-color:${J.rim}; color:${J.fg};">${J.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${J.rim}">${o(R.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${R.range}t)</span></strong>
                  <span>${o(R.description)}</span>
                </div>
              </div>`})():"",Y=G.length>0||re?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${re}
              ${G.map(J=>{const ae=Oe(J.id);return`
                    <div class="subclass-spell-row">
                      ${ae?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${ae.bg2}, ${ae.bg} 82%); border-color:${ae.rim}; color:${ae.fg};">${ae.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${J.color}">${o(J.name)} <span style="color:var(--ink-muted); font-weight:500;">(${J.mpCost} MP • ${(J.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${o(J.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${V?" is-chosen":""}" style="border-color:${V?x.color:`${x.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${x.color}; color:${x.color}">${o(x.badge)}</span>
            <div>
              <h4 style="color:${x.color}; margin:0;">${o(x.name)}</h4>
              <span class="subclass-title">${o(x.title)}</span>
            </div>
            ${V?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${o(x.description)}</p>
          <ul class="subclass-perks">
            ${x.perks.map(J=>`<li>${o(J)}</li>`).join("")}
          </ul>
          ${Y}
          <div class="subclass-footer">
            ${g?V?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${x.id}">Switch to ${o(x.name)} (${t.inventory.some(J=>J.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${x.id}" ${P?"disabled":""}>${Q?U?`Advance to ${o(x.name)} (+2 Pts)`:`Unlocks at Lv.${me}`:`Requires 1st Job (Lv.${$e}) &amp; Lv.${me}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${o(v.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),D=g?`
      <div class="job-roadmap-strip">
        <div class="job-step${$===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${$===1?" is-current":$>=2?" is-done":T?" is-ready":""}">
          <span class="job-step-lvl">Lv.${$e}</span>
          <strong>1st Job: ${o(v.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${$>=2?" is-current":W?" is-ready":""}">
          <span class="job-step-lvl">Lv.${me}</span>
          <strong>2nd Job: ${B?o(B.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${B?B.color:$===0?"#d6cbb5":v.accentColor}">${o(Sa(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${B?`You have mastered the 2nd Job path of the ${B.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:T?`You reached Level ${$e}! Advance to ${v.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:$===0?`Train as a Beginner until Level ${$e} to advance into your 1st Job (${v.name}), then specialize at Level ${me}!`:U?`Choose your Level ${me} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${me} to specialize your ${v.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${N}
      ${h}
      ${D}
      ${p}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${me})</h3>
      <div class="subclass-grid">${L}</div>
    </div>
  `,g&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(x=>{x.addEventListener("click",()=>{const V=x.dataset.chooseSubclass;V&&s.send({type:"choose_subclass",subClass:V})})}),e.querySelectorAll("[data-respec-subclass]").forEach(x=>{x.addEventListener("click",()=>{const V=x.dataset.respecSubclass;V&&s.send({type:"respec_subclass",subClass:V})})}))}function ct(e,s){const{player:t,bankFilter:a,bankVaultTab:d}=s,g=t.bank??[],v=t.sharedBank??[],b=d==="shared",S=b?v:g,q=b?Nt:gs(t);if(b)ye.clear();else{const r=new Set(g.map(y=>y.id));for(const y of Array.from(ye))r.has(y)||ye.delete(y)}const $=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${b?"":" active"}" data-bank-vault-tab="personal">
        ${H("npc_banker","px-icon-xs")} Personal (${g.length}/${gs(t)})
      </button>
      <button type="button" class="talents-tab-btn${b?" active":""}" data-bank-vault-tab="shared">
        ${H("crate","px-icon-xs")} Shared Account (${v.length}/${Nt})
      </button>
    </div>`,B=u.bankSearchQuery.trim().toLowerCase(),T=r=>{if(B&&!(r.name.toLowerCase().includes(B)||r.description.toLowerCase().includes(B)||r.rarity.toLowerCase().includes(B)))return!1;if(a==="all")return!0;const y=se[r.templateId];return a==="scroll"?!!(y?.scrollSpec||r.templateId.includes("reset_scroll")):a==="equipment"?r.kind==="equipment"||r.kind==="tool":a==="consumable"?r.kind==="consumable":r.kind==="material"&&!y?.scrollSpec},W=S.filter(T),U=[{id:"all",label:`All (${S.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(r=>`<button type="button" class="talents-tab-btn${a===r.id?" active":""}" data-bank-filter="${r.id}">${r.label}</button>`).join(""),w=(r,y)=>{const M=ce[r.rarity],i=r.kind==="equipment"?Fe(r):{},_=r.kind==="equipment"?Ce(i):o(r.description),l=r.upgradeLevel>0?` +${r.upgradeLevel}`:"",p=r.quantity>1?` ×${r.quantity}`:"",L=r.kind==="equipment"&&r.slot?ot(t,i,r.slot,!0):"",D=Math.max(1,Math.min(r.quantity,xe.get(`vault:${r.id}`)??r.quantity));xe.set(`vault:${r.id}`,D);const x=b?dt(r,D):0,V=!b||t.gold>=x,P=`
      <div class="equip-tooltip-head">
        ${Le(r.templateId,r.rarity,{upgradeLevel:r.upgradeLevel,quantity:r.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${M.color}">${r.locked?`${H("lock","px-icon-xs")} `:""}${o(r.name)}${l}${p}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Pe(r,t)}
            <span class="item-rarity-pill" style="color:${M.color}">${M.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${_}</div>
      ${L}
      ${lt(r,!0)}
      ${Ds(r.quantity,D)}
      ${b?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${V?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${x}g</strong>${V?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${r.id}" ${V?"":"disabled"}>
                 Withdraw${r.quantity>1?` ×${D}`:""} to Bag (-${x}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${r.id}">
                 Withdraw${r.quantity>1?` ×${D}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Re({owner:"bank",key:`bank-vault:${r.id}`,anchorEl:y,html:P,borderColor:M.color,preferredSide:"vertical",ariaLabel:r.name,highlightAnchor:b,bindEvents:G=>{let R=D;const re=Y=>{if(R=Math.max(1,Math.min(r.quantity,Y)),xe.set(`vault:${r.id}`,R),G.querySelectorAll("[data-split-qty]").forEach(J=>{J.classList.toggle("active",Number(J.dataset.splitQty)===R)}),b){const J=dt(r,R),ae=t.gold>=J,le=G.querySelector("[data-tt-fee-line]");le&&(le.style.color=ae?"#fde68a":"#fca5a5",le.innerHTML=`${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${J}g</strong>${ae?"":` (Have ${t.gold}g)`}`);const de=G.querySelector("[data-tt-shared-withdraw]");de&&(de.disabled=!ae,de.textContent=`Withdraw${r.quantity>1?` ×${R}`:""} to Bag (-${J}g)`)}else{const J=G.querySelector("[data-tt-withdraw]");J&&(J.textContent=`Withdraw${r.quantity>1?` ×${R}`:""}`)}};G.querySelectorAll("[data-split-qty]").forEach(Y=>{Y.addEventListener("click",()=>{re(Number(Y.dataset.splitQty))})}),G.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ye.delete(r.id),I("bank"),ct(e,s)}),G.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{ye.delete(r.id),xe.delete(`vault:${r.id}`),I("bank"),s.send({type:"bank_withdraw",itemId:r.id,quantity:R})}),G.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{xe.delete(`vault:${r.id}`),I("bank"),s.send({type:"shared_bank_withdraw",itemId:r.id,quantity:R})})}})},k=W.length===0?B?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${o(u.bankSearchQuery)}".</p>`:b?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${W.map(r=>{const y=ce[r.rarity],M=it(r),i=!b&&ye.has(r.id),_=b?` • Withdraw Fee ${dt(r,r.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${i?" is-bank-picked":""}${r.locked?" is-item-locked":""}"
                data-bank-vault-tile="${r.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${y.color}"
                style="border-color:${i?"#4ade80":y.color};"
                title="${o(r.name)} • ${o(M.label)}${_}${r.locked?" (Locked)":""}"
                aria-label="${o(r.name)} (${o(M.label)})"
              >
                <img src="${be(r.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${i?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${r.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                ${r.upgradeLevel>0?`<span class="compact-tile-upg">+${r.upgradeLevel}</span>`:""}
                ${r.quantity>1?`<span class="compact-tile-qty">×${r.quantity}</span>`:Ke(r,t.classId,"is-br")}
              </button>`}).join("")}</div>`,m=ye.size,z=_a,N=t.inventory.reduce((r,y)=>y.kind==="material"&&!y.locked?r+y.quantity:r,0),h=Os(t.resourcePouches),n=N+h;e.innerHTML=`
    ${$}
    ${b?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${H("coin","px-icon-xs")} Account Shared Vault (${v.length}/${Nt})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${z.common}g · Uncommon ${z.uncommon}g · Rare ${z.rare}g · Epic ${z.epic}g · Mythic ${z.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${H("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${S.length}/${q}</strong>${q>fs?` <span style="color:#86efac;">(+${q-fs} Guild)</span>`:""}</span>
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
        value="${o(u.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${u.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${U}</div>
    ${k}
    ${b?`<div class="bank-batch-bar">
             <span class="bank-batch-status">Tap any item to withdraw (-Transfer Fee) • Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
           </div>`:`<div class="bank-batch-bar">
             <span class="bank-batch-status">${m>0?`<strong>${m}</strong> selected`:"Tap 1 or multiple items"}</span>
             <div class="bank-batch-actions">
               ${m>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-vault-clear">Clear</button>':""}
               <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bank-withdraw-selected" ${m===0?"disabled":""}>
                 ${m>0?`Withdraw (${m})`:"Withdraw Selected"}
               </button>
             </div>
           </div>`}
  `,Ue(e,"bank");const c=e.querySelector("#bank-search-input");if(c?.addEventListener("input",()=>{const r=c.selectionStart??c.value.length;u.bankSearchQuery=c.value,I("bank"),ct(e,s);const y=e.querySelector("#bank-search-input");y&&(y.focus(),y.setSelectionRange(r,r))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{u.bankSearchQuery="",I("bank"),ct(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(r=>{r.addEventListener("click",()=>{const y=r.dataset.bankVaultTab==="shared"?"shared":"personal";y!==d&&(Ga(),s.onSetBankVaultTab(y))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(r=>{r.addEventListener("click",()=>{const y=r.dataset.bankVaultTile,M=S.find(l=>l.id===y);if(!M)return;if(b){u.activeEquipTooltipOwner==="bank"&&u.activeEquipTooltipKey===`bank-vault:${y}`?I("bank"):w(M,r);return}ye.has(y)?ye.delete(y):ye.add(y);const i=e.closest(".rpg-window-scroll"),_=i?.scrollTop??0;if(ct(e,s),i&&(i.scrollTop=_),ye.size===1){const[l]=Array.from(ye),p=S.find(D=>D.id===l),L=e.querySelector(`[data-bank-vault-tile="${l}"]`);p&&L&&w(p,L)}else I("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{ye.clear(),I("bank"),ct(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const r=Array.from(ye);r.length!==0&&(ye.clear(),I("bank"),r.length===1?s.send({type:"bank_withdraw",itemId:r[0]}):s.send({type:"bank_withdraw_batch",itemIds:r}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{I("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{I("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{I("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(r=>{r.addEventListener("click",()=>{I("bank");const y=r.dataset.bankFilter;y&&s.onSetBankFilter(y)})}),u.activeEquipTooltipOwner==="bank"&&u.activeEquipTooltipKey?.startsWith("bank-vault:")){const r=u.activeEquipTooltipKey.slice(11),y=S.find(i=>i.id===r),M=y?e.querySelector(`[data-bank-vault-tile="${r}"]`):null;y&&M&&(b||ye.size===1)?w(y,M):I("bank")}}export{Pe as A,it as B,Ke as C,Wa as D,to as E,Ue as F,so as G,Re as H,Qa as I,Et as J,lt as K,ss as L,ws as R,f as S,ls as _,lo as a,yo as b,Ga as c,I as d,ho as e,qo as f,Ua as g,Oe as h,wo as i,$o as j,at as k,_o as l,u as m,Da as n,o,Lo as p,ko as q,Co as r,qs as s,So as t,Ja as u,Le as v,Ns as w,Ae as x,Ce as y,ot as z};
