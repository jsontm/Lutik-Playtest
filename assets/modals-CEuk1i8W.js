const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-ChodbKmL.js","./sprites-CSVwTHQL.js","./shared-eH2S14AO.js","./skillingPanel-Cr93WR7a.js","./atlasPanel-Djazt_WF.js"])))=>i.map(i=>d[i]);
import{t as de,u as I,e as Us,f as Vs,C as Gs,r as Js,d as Ws}from"./sprites-CSVwTHQL.js";import{I as ae,R as re,f as Bs,J as Ts,d as Ks,K as Wt,s as Kt,L as Ys,N as es,O as Xs,C as pt,U as Zs,V as ea,y as $t,X as me,Y as $e,_ as ta,$ as xs,a0 as De,a1 as Oe,a2 as sa,a3 as Is,a4 as Tt,a5 as ss,a6 as as,a7 as xe,a8 as aa,a9 as As,aa as oa,ab as la,ac as ia,ad as na,ae as ra,af as Yt,ag as ca,ah as os,ai as xt,aj as It,ak as ut,al as ls,am as da,an as pa,ao as At,ap as ua,aq as ba,ar as Pt,as as is,at as ga,au as fa,av as va,aw as _t,Q as ns,e as rs,ax as cs,ay as ds,az as ps,aA as Rt,aB as ma,aC as ha,aD as ya,aE as $a,l as Ps,aF as Rs,aG as qt,aH as Lt,aI as Ht,aJ as us,aK as dt,aL as Hs,aM as ka,aN as bs,aO as zt,aP as gs,aQ as Sa,aR as it,aS as bt,aT as fs,aU as _a,aV as wa,aW as jt,aX as qa,aY as La,aZ as Ca,a_ as Ma,a$ as Nt,b0 as Ea,b1 as Ot,b2 as Dt,b3 as Ft,b4 as vs,b5 as Ba,A as Ue,b6 as Ta,b7 as ms,b8 as hs,b9 as xa,ba as Ia,bb as Aa,bc as Pa,bd as Ra,be as Ha}from"./shared-eH2S14AO.js";const za="modulepreload",ja=function(e,s){return new URL(e,s).href},ys={},ts=function(s,t,o){let r=Promise.resolve();if(t&&t.length>0){let f=function($){return Promise.all($.map(L=>Promise.resolve(L).then(B=>({status:"fulfilled",value:B}),B=>({status:"rejected",reason:B}))))};const u=document.getElementsByTagName("link"),k=document.querySelector("meta[property=csp-nonce]"),C=k?.nonce||k?.getAttribute("nonce");r=f(t.map($=>{if($=ja($,o),$ in ys)return;ys[$]=!0;const L=$.endsWith(".css"),B=L?'[rel="stylesheet"]':"";if(!!o)for(let U=u.length-1;U>=0;U--){const Q=u[U];if(Q.href===$&&(!L||Q.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${$}"]${B}`))return;const F=document.createElement("link");if(F.rel=L?"stylesheet":za,L||(F.as="script"),F.crossOrigin="",F.href=$,C&&F.setAttribute("nonce",C),document.head.appendChild(F),L)return new Promise((U,Q)=>{F.addEventListener("load",U),F.addEventListener("error",()=>Q(new Error(`Unable to preload CSS for ${$}`)))})}))}function c(f){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=f,window.dispatchEvent(u),!u.defaultPrevented)throw f}return r.then(f=>{for(const u of f||[])u.status==="rejected"&&c(u.reason);return s().catch(c)})},g={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},zs={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:g.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:g.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:g.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:g.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:g.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:g.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:g.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:g.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:g.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:g.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:g.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:g.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:g.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:g.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:g.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:g.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:g.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:g.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:g.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.leaf}};function vo(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${de(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:g.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:g.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:g.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:g.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:g.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:g.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:g.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:g.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const o=zs[e.id];if(o)return{svgHtml:o.iconSvg,color:o.rim,bg:o.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:g.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:g.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:g.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:g.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:g.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:g.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:g.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:g.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:g.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:g.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:g.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:g.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:g.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:g.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:g.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:g.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:g.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:g.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:g.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:g.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:g.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const r=g[t];return r?{svgHtml:r,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:g.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function $s(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function mo(e,s){return[...e].sort((t,o)=>{const r=$s(t)-$s(o);return r!==0?r:t.id.localeCompare(o.id)})}function Na(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=ae[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function Oa(){const e=[];for(const s of Object.values(ae)){if(s.kind!=="consumable")continue;const t=ze(`item:${s.id}`);t&&e.push(t)}return e}function ho(e){return e==="knight"?g.sword:e==="wizard"?g.fireball:g.bow}function ze(e){if(!e)return null;if(e.startsWith("item:")){const o=e.slice(5),r=ae[o];if(!r||r.kind!=="consumable")return null;const c=Na(o),f=de(o),u=r.name.split(" "),k=o==="health_potion"?"HP Pot":o==="mana_potion"?"MP Pot":u[u.length-1].slice(0,7),C=r.defaultRarity?re[r.defaultRarity].color:c.rim;return{id:e,name:r.name,short:k,bg:c.bg,bg2:c.bg2,rim:o==="health_potion"||o==="mana_potion"?c.rim:C,fg:c.fg,iconSvg:`<img src="${f}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:o}}const s=Bs[e];if(!s)return null;const t=zs[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:g.bolt}}function Da(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function Qt(e,s){let t=0;for(const o of e.inventory)o.templateId===s&&(t+=o.quantity);return t}const M={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Fa={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:g.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:g.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:M.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:g.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:g.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:g.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:M.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:M.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:g.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:M.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:M.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:g.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:M.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:M.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:M.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:g.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:M.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:M.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:M.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:M.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:g.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:M.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:g.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:M.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:M.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:M.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:M.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:g.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:M.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:M.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:M.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:g.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:M.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:M.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:M.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:g.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:M.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:g.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:M.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:M.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:M.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:g.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:g.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:M.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:M.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:g.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:g.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:M.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:M.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:M.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:M.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:g.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:M.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:g.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:M.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:g.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:M.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:M.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:M.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:g.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:g.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:M.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:M.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:M.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:M.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:M.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:M.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:M.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:g.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:g.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:g.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:M.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:M.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:g.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:M.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:g.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:M.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:g.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:M.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:M.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:M.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:g.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:M.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:g.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:g.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:M.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:g.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:M.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:g.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:M.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:g.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:g.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:g.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:M.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:g.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:g.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:g.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:M.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:g.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:g.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:M.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:g.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.quicksilver_draw}};function tt(e){const s=Ts[e],t={fist:g.fist,stick:g.stick,wand:g.wand,slingshot:g.slingshot,sword:g.sword,fireball:g.fireball,bow:g.bow,cleave:g.cleave,meteor:g.meteor,frost:g.frost,arrow:g.arrow,volley:g.volley},r={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...r,iconSvg:t[s?.icon??"sword"]??g.sword}}function ks(e,s="#f2c15a"){const t=Fa[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:g.arcane_brilliance}}function Qa(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function yo(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function $o(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function ko(e){return e.replace(/👑/g,I("crown","px-icon-xs")).replace(/🔥/g,I("flame","px-icon-xs")).replace(/🚩/g,I("flag","px-icon-xs")).replace(/🏆/g,I("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,I("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,I("sword_cross","px-icon-xs")).replace(/🪙|💰/g,I("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,I("hammer","px-icon-xs")).replace(/🍀/g,I("clover","px-icon-xs")).replace(/🧭/g,I("compass","px-icon-xs")).replace(/🍃/g,I("leaf","px-icon-xs")).replace(/📜/g,I("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,I("biome_skull","px-icon-xs")).replace(/✨/g,I("sparkle","px-icon-xs")).replace(/⭐|🌟/g,I("star","px-icon-xs")).replace(/🐾|🐶/g,I("paw","px-icon-xs")).replace(/🔔/g,I("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,I("node_pickaxe","px-icon-xs")).replace(/🐟/g,I("node_fish","px-icon-xs")).replace(/🌿/g,I("node_herb","px-icon-xs")).replace(/🪵|🌲/g,I("node_axe","px-icon-xs")).replace(/💎|🔮/g,I("node_rune","px-icon-xs")).replace(/📦/g,I("crate","px-icon-xs")).replace(/🏦/g,I("npc_banker","px-icon-xs"))}const fe=new Set,ye=new Set;function Ua(){fe.clear(),ye.clear(),x("bank"),x("inventory")}const Va={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},Ga={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},Ja=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function i(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ee(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const Pe={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},js={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},Xt=["helm","armor","gloves","boots"],Ss=["weapon","offhand","cape","amulet","ring"];function st(e,s,t,o=!1){if(!t||!s)return"";const r=e.equipment[t],c=Xs(s,r);if(!r){const L=c.map(B=>`<span class="cmp-chip cmp-up">${i(B.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${o?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${Pe[t]}:</span>
        ${L||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const f=`${r.name}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}`,u=c.filter(L=>L.delta>0).length,k=c.filter(L=>L.delta<0).length,C=u>0&&k===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':k>0&&u===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':u>0&&k>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",$=c.length>0?c.map(L=>`<span class="cmp-chip ${L.delta>0?"cmp-up":"cmp-down"}">${i(L.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${o?" is-compact":""}">
      ${C}
      <span class="compare-label">vs ${i(f)}:</span>
      ${$}
    </div>`}let Te=0,mt=null;function Ye(){mt!==null&&(window.clearTimeout(mt),mt=null)}function ht(e,s=!1){const t=Ys(e),o=es(e),r=o.count>0&&Date.now()<Te,c=s?t.count>0?`Sell Junk (${t.totalGold}g)`:"No Junk":t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",f=r?`Confirm Sell All? (${o.totalGold}g)`:s?o.count>0?`Sell All (${o.totalGold}g)`:"Sell All":o.count>0?`Sell All (${o.count} • ${o.totalGold}g)`:"Sell All";return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class (your class gear first, then off-class gear grouped by class) and compact stacks">⇅ Sort</button>
      <button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${c}</button>
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${o.count>0?" has-items":""}${r?" is-confirming":""}" ${o.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${f}</button>
    </div>`}function yt(e){const s=es(e);if(!(s.count>0&&Date.now()<Te)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const r=[];s.toolCount>0&&r.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&r.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&r.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const c=s.notableNames.length>0?` (${s.notableNames.map(f=>i(f)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${I("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${r.join(" &amp; ")}${c}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${I("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function Ct(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Te=0,Ye(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Te=0,Ye(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Te=0,Ye(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Te=0,Ye(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Te=0,Ye(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const o=Date.now();if(o<Te)Te=0,Ye(),s.send({type:"sell_all_bag"});else{const r=es(s.player),f=r.toolCount>0||r.rareOrHigherCount>0||r.upgradedCount>0?9e3:4500;Te=o+f,Ye(),mt=window.setTimeout(()=>{mt=null,e.isConnected&&t()},f+60),t()}})}function ot(e){let s;return typeof e=="string"?s=ae[e]?.classRestriction:"templateId"in e?s=e.classRestriction??ae[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function Re(e,s,t={}){const o=typeof s=="string"?s:s?.classId,r=typeof s=="object"&&s?s:void 0,c=ot(e),f=!!(o&&c.classId&&c.classId!==o),u=f&&o?`${c.label} only (your hero is ${pt[o]?.name??o})`:c.title,k=t.mini?c.short:c.label,C=`<span class="item-class-pill ${c.cssMod}${f?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${c.classId??"all"}" title="${i(u)}">${i(k)}</span>`,$=typeof e=="string"?ae[e]:"templateId"in e?ae[e.templateId]:ae[e.id],L=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,B=typeof e=="string"?$?.kind:e.kind??$?.kind,G=typeof e=="string"?$?.slot:e.slot??$?.slot;if(!G||B!=="equipment"&&B!=="tool")return C;const F=typeof e=="string"?$?.requiredJobTier:e.requiredJobTier??$?.requiredJobTier,U=Zs({templateId:L,kind:B,slot:G,classRestriction:c.classId??void 0,requiredJobTier:F}),Q=Math.max(1,typeof e=="string"?$?.minLevel??1:e.minLevel??$?.minLevel??1);if(B==="tool"){const q=$?.toolKind,n=q?ea[q]:null,l=Math.max(1,$?.reqSkillLevel??1),v=n?n[0].toUpperCase()+n.slice(1):"Skill",E=r&&n?r.skills[n]?.level??1:null,P=E!==null&&E<l,T=P?" is-req-unmet":E!==null?" is-req-met":"";if(t.mini)return`${C}<span class="item-req-pill is-lvl is-mini${T}" title="${i(`${v} Lv.${l} required`)}">Lv.${l}</span>`;const J='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',N=`<span class="item-req-pill is-lvl${T}" title="${i(P?`Requires ${v} Lv.${l} (you are Lv.${E})`:`Requires ${v} Lv.${l}`)}">${i(`${v} Lv.${l}`)}</span>`;return`${C}${J}${N}`}const m=r?$t(r):null,A=m!==null&&m<U,H=r!==void 0&&r.level<Q,p=A?" is-req-unmet":"",S=H?" is-req-unmet":r?" is-req-met":"";if(t.mini){const q=U>0?`<span class="item-req-pill is-job is-job-${U} is-mini${p}" title="${U===1?"1st Job required":"2nd Job required"}">${U===1?"1st":"2nd"}</span>`:"",n=`<span class="item-req-pill is-lvl is-mini${S}" title="Character Level ${Q} required">Lv.${Q}</span>`;return`${C}${q}${n}`}const y=U===2?"2nd Job":U===1?"1st Job":"Beginner+",b=U===2?`Requires 2nd Job (Lv.${me}+)`:U===1?`Requires 1st Job (${c.classId?c.label:"Class"}, Lv.${$e}+)`:"Usable by Beginner (Lv.1+) and higher jobs",a=H?`Requires Character Level ${Q} (you are Level ${r?.level??1})`:`Requires Character Level ${Q}`,h=`<span class="item-req-pill is-job is-job-${U}${p}" title="${i(b)}">${y}</span>`,_=`<span class="item-req-pill is-lvl${S}" title="${i(a)}">Lv.${Q}</span>`;return`${C}${h}${_}`}function Wa(){document.getElementById("equip-error-popup")?.remove()}function _s(e,s){Wa();const t=s.filter(C=>C.trim().length>0);if(t.length===0)return;const o=document.createElement("div");o.id="equip-error-popup",o.className="equip-error-overlay",o.setAttribute("role","alertdialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","Cannot Equip Item");const r=e?re[e.rarity].color:"#fca5a5",c=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",f=e?`
      <div class="equip-error-item-row">
        ${Ce(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${r}">${i(e.name)}${c}</strong>
          <span>Equip requirements not met</span>
        </div>
      </div>`:"";o.innerHTML=`
    <div class="equip-error-dialog">
      <div class="equip-error-head">
        <span class="equip-error-badge" aria-hidden="true">!</span>
        <strong>Cannot Equip</strong>
        <button type="button" class="equip-tooltip-close" data-close-equip-err="1" aria-label="Close">✕</button>
      </div>
      ${f}
      <ul class="equip-error-reasons">
        ${t.map(C=>`<li>${i(C)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const u=()=>{window.removeEventListener("keydown",k),o.remove()},k=C=>{(C.key==="Escape"||C.key==="Enter")&&(C.preventDefault(),u())};o.addEventListener("click",C=>{C.target===o&&u()}),o.querySelectorAll("[data-close-equip-err]").forEach(C=>{C.addEventListener("click",u)}),window.addEventListener("keydown",k),document.body.appendChild(o)}function Je(e,s,t=""){const o=ot(e);if(!o.classId)return"";const r=!!(s&&o.classId!==s);return`<span class="item-tile-cls-pip ${o.cssMod}${r?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${o.short}</span>`}function Ce(e,s,t={}){const o=re[s].color,r=de(e),c=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",f=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",u=Je(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${o}88; box-shadow: inset 0 0 12px ${o}24;">
      <img src="${r}" alt="" class="item-sprite-img" draggable="false" />
      ${u}
      ${c}
      ${f}
    </div>`}function wt(e,s){const t=e.getContext("2d");if(!t)return;const o=e.width,r=e.height;t.clearRect(0,0,o,r);const c=s.equipment.weapon?.upgradeLevel??0,f=c>=8?"rgba(255, 213, 79, 0.34)":c>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",u=t.createRadialGradient(o*.5,r*.48,8,o*.5,r*.48,o*.46);u.addColorStop(0,f),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(0,0,o,r),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(o*.5,r*.87,o*.31,r*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(o*.5,r*.86,o*.29,r*.075,0,0,Math.PI*2),t.stroke();const k=Us(s.equipment),C=Vs(s.classId,Ve.pose,k,s.cosmetics),$=Math.round(o*.78),L=Math.round($*(Gs/Js)),B=$+L*2,G=Math.round((o-$)/2),F=Math.round(r*.86-$+4);t.save(),t.imageSmoothingEnabled=!1,Ve.flip&&(t.translate(o,0),t.scale(-1,1)),t.drawImage(C,G-L,F-L,B,B),t.restore()}const Ve={pose:"idle",flip:!1};function Ka(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function ws(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const d={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,confirmDeleteBarIdx:null,inspectedForgeScrollId:null,inspectedTreeNodeId:null,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:sa[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function Mt(e){if(e.kind!=="equipment")return"";const s=ae[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?xs(s):5,o=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${o>0?` • +${o} Scrolled`:""}</span>`}function at(e,s=!1){if(!e.legendaryAspect)return"";const t=ta[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${i(t.description)}"><strong>★ ${i(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${i(t.name)}</strong>
      <span>${i(t.description)}</span>
    </div>`:""}function qs(e,s){const t=e.equipment[s];if(!t){const u=de(js[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${u}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${Pe[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${Pe[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const o=re[t.rarity],r=De(t),c=t.setId??ae[t.templateId]?.setId,f=c?`<span class="set-tag-pill" style="color:${Oe[c].color}">${i(Oe[c].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${o.color}66">
      ${Ce(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${o.color}">${i(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${Pe[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?i(t.description):Ee(r)}</div>
        ${at(t,!0)}
        <div class="item-meta-pills">${Re(t,e)}${Mt(t)}${f}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let Ae=null,Ls=!1;function So(){return!!(Ae&&Ae.isConnected)}function x(e){if(e&&d.activeEquipTooltipOwner&&d.activeEquipTooltipOwner!==e)return;const s=e??d.activeEquipTooltipOwner;Ae&&(Ae.remove(),Ae=null),(!e||e==="character")&&(d.inspectedEquipSlot=null,d.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(d.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(d.inspectedBagItemId=null,d.inspectedQuestPouchId=null),(!e||e==="spells")&&(d.inspectedSpellEntryId=null),(!e||e==="skills")&&(d.inspectedSkillKey=null,d.inspectedCollectionEntryId=null),(!e||e==="forge")&&(d.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(d.inspectedShopOfferId=null),(!e||e==="codex")&&(d.selectedBestiaryId=null),(!e||e==="world_map")&&(d.selectedWorldMapZoneId=null,d.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(d.selectedSellItemId=null,d.inspectedMarketListingId=null),(!e||e==="talents")&&(d.inspectedTreeNodeId=null),d.activeEquipTooltipOwner=null,d.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(o=>{o.classList.remove("is-selected");const r=o.dataset.baseBorderColor;r?o.style.borderColor=r:(o.classList.contains("equip-icon-btn")||o.classList.contains("compact-slot-tile"))&&o.style.removeProperty("border-color")})}function Ya(){Ls||(Ls=!0,document.addEventListener("pointerdown",e=>{if(!Ae)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||x()}),window.addEventListener("resize",()=>x()))}function Xa(e,s,t){const o=s.getBoundingClientRect(),r=window.innerWidth,c=window.innerHeight,f=8,u=8,k=s.closest(".rpg-window");let C=f;k&&k.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(p=>{const S=p.getBoundingClientRect();S.width>0&&S.height>0&&S.bottom>C&&S.bottom<c*.68&&(C=Math.max(C,S.bottom+4))});const $=Math.max(160,c-f*2);e.style.maxHeight=`${$}px`,e.classList.toggle("is-scrollable",e.scrollHeight>$+2);const L=e.offsetWidth,B=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const G=o.right+u+L<=r-f,F=o.left-u-L>=f,U=k?.getBoundingClientRect()??null;let Q=t;if(t==="right"){const H=U?o.right+u<U.right-8:!1,p=U?o.left-u-L<=U.left+8:!1,S=C>f+20&&o.top-4<C;F&&S&&H&&p?Q="left":Q=G?"right":F?"left":"vertical"}else t==="left"&&(Q=F?"left":G?"right":"vertical");let m=f,A=f;if(Q==="right"||Q==="left"){m=Q==="right"?o.right+u:o.left-u-L,m=Math.max(f,Math.min(r-L-f,m));const p=(U?m<U.right-4&&m+L>U.left+4:!1)&&c-B-f>=C?C:f;A=Math.max(p,Math.min(c-B-f,o.top-4));const S=Math.max(14,Math.min(B-14,o.top+o.height/2-A));e.classList.add(Q==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(S)}px`)}else{const H=o.bottom+u+B<=c-f,p=o.top-u-B>=C,S=H||!p;A=S?o.bottom+u:o.top-u-B;const y=c-B-f>=C?C:f;A=Math.max(y,Math.min(c-B-f,A)),m=Math.max(f,Math.min(r-L-f,o.left+o.width/2-L/2));const b=Math.max(14,Math.min(L-14,o.left+o.width/2-m));e.classList.add(S?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(b)}px`)}e.style.left=`${Math.round(m)}px`,e.style.top=`${Math.round(A)}px`}function He(e){Ya();const s=new Set([e.owner]);d.activeEquipTooltipOwner&&s.add(d.activeEquipTooltipOwner),s.forEach(u=>{document.querySelectorAll(`[data-tt-owner="${u}"].is-selected`).forEach(k=>{k.classList.remove("is-selected"),k.dataset.baseBorderColor&&(k.style.borderColor=k.dataset.baseBorderColor)})}),Ae&&(Ae.remove(),Ae=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,o=document.createElement("div");o.id="equip-stat-tooltip",o.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,o.setAttribute("role","dialog"),o.setAttribute("aria-label",e.ariaLabel??"Details"),o.dataset.tooltipOwner=e.owner,o.style.borderColor=e.borderColor,o.innerHTML=e.html;const r=e.anchorEl.closest(".rpg-window"),c=Array.from(document.querySelectorAll(".rpg-window")).reduce((u,k)=>Math.max(u,parseInt(k.style.zIndex||"50",10)||50),50),f=r&&parseInt(r.style.zIndex||"50",10)||50;o.style.zIndex=String(Math.max(c,f)+25),o.style.visibility="hidden",o.style.left="8px",o.style.top="8px",t.appendChild(o),Xa(o,e.anchorEl,e.preferredSide??"right"),o.style.visibility="visible",e.bindEvents?.(o),Ae=o,d.activeEquipTooltipOwner=e.owner,d.activeEquipTooltipKey=e.key}function Za(e,s,t,o,r,c){He({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:o,preferredSide:r,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:c})}function Fe(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{d.activeEquipTooltipOwner===s&&x(s)},{passive:!0}))}function eo(e,s,t,o,r,c,f=!1){const{player:u}=s,k=($,L)=>{const B=ae[$.templateId];if(!B)return;d.inspectedShopOfferId=$.templateId;const G=B.defaultRarity??($.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common"),F=re[G],U=f&&u.inventory.some(S=>S.templateId===$.templateId),Q=Wt($.templateId),m=!!(Q&&!Kt(u,Q)),A=Q?Is[Q]:null,H=B.kind==="equipment"&&B.slot&&B.baseStats?st(u,B.baseStats,B.slot,!0):"",p=`
      <div class="equip-tooltip-head">
        ${Ce($.templateId,G,{compact:!0,viewerClassId:u.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${F.color}">${i(B.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Re(B,u)}
            <span class="gold-pill">${$.price}g</span>
            ${U?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${i(B.description)}</div>
      ${H}
      ${m&&A?`<div class="quest-lock-note">${I("lock","px-icon-xs")} Complete <strong>${i(A.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${$.templateId}" ${m||u.gold<$.price?"disabled":""}>
          ${m?`${I("lock","px-icon-xs")} Quest Locked`:`Buy (${$.price}g)`}
        </button>
      </div>`;He({owner:t,key:`shop:${$.templateId}`,anchorEl:L,html:p,borderColor:F.color,preferredSide:"right",ariaLabel:B.name,bindEvents:S=>{S.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x(t)}),S.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:$.templateId})})}})},C=o.map($=>{const L=ae[$.templateId];if(!L)return"";const B=L.defaultRarity??($.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common"),G=re[B],F=Wt($.templateId),U=!!(F&&!Kt(u,F)),Q=f&&u.inventory.some(H=>H.templateId===$.templateId),m=d.activeEquipTooltipOwner===t&&d.inspectedShopOfferId===$.templateId,A=ot(L);return`
        <button
          type="button"
          class="compact-shop-tile${m?" is-selected":""}${U?" is-dimmed":""}"
          data-inspect-shop="${$.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${G.color}"
          style="border-color:${m?"#ffe07d":G.color};"
          title="${i(L.name)} • ${i(A.label)} (${$.price}g)"
        >
          <img src="${de($.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${U?`<span class="compact-tile-warn">${I("lock","px-icon-xs")}</span>`:Q?'<span class="compact-tile-key">✓</span>':""}
          ${Je(L,u.classId,"is-tr")}
          <span class="compact-shop-price">${$.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${r}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${C}</div>
  `,Fe(e,t),Ct(e,s,c),e.querySelectorAll("[data-inspect-shop]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.inspectShop,B=o.find(G=>G.templateId===L);B&&(d.activeEquipTooltipOwner===t&&d.activeEquipTooltipKey===`shop:${L}`?x(t):k(B,$))})}),d.activeEquipTooltipOwner===t&&d.inspectedShopOfferId){const $=o.find(B=>B.templateId===d.inspectedShopOfferId),L=$?e.querySelector(`[data-inspect-shop="${d.inspectedShopOfferId}"]`):null;$&&L?k($,L):x(t)}}function _o(e){Ks[e]&&(d.selectedWorldMapZoneId=e,d.pendingFocusWorldMapTooltip=!0)}const Ie=new Map;function to(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(o=>o.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Ns(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${to(e).map(o=>`<button type="button" class="bank-split-chip${s===o.qty?" active":""}" data-split-qty="${o.qty}">${o.label}</button>`).join("")}
    </div>`}function so(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const Cs={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let gt="stock",Xe=null,nt=null,Ms=null,je=null,Ne=null,Ge=null,Ut=null,Vt=null,Gt=null;const Zt=new WeakMap;function Ze(){return je?Promise.resolve(je):(Ut||(Ut=ts(()=>import("./socialPanel-ChodbKmL.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(je=e,e))),Ut)}function et(){return Ne?Promise.resolve(Ne):(Vt||(Vt=ts(()=>import("./skillingPanel-Cr93WR7a.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(Ne=e,e))),Vt)}function rt(){return Ge?Promise.resolve(Ge):(Gt||(Gt=ts(()=>import("./atlasPanel-Djazt_WF.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(Ge=e,e))),Gt)}function wo(){const e=()=>{rt(),et(),Ze()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function he(e,s,t,o,r,c){if(Zt.set(e,{modal:s,ctx:t}),o){c(o,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${i(ao(s))}…</div>`),r().then(f=>{delete e.dataset.lazyLoading;const u=Zt.get(e);!e.isConnected||!u||u.modal!==s||c(f,e,u.ctx)})}function ao(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack & Quick Slots";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function qo(e,s,t){switch(Zt.set(e,{modal:s,ctx:t}),s){case"character":lo(e,t);break;case"inventory":Le(e,t);break;case"bank":ct(e,t);break;case"market":he(e,s,t,Ge,rt,(o,r,c)=>o.renderMarket(r,c));break;case"talents":po(e,t);break;case"jobs":bo(e,t);break;case"quests":no(e,t);break;case"dialogue":ro(e,t);break;case"quest_complete":co(e,t);break;case"forge":Os(e,t);break;case"spells":Bt(e,t);break;case"skills":he(e,s,t,Ne,et,(o,r,c)=>o.renderSkills(r,c));break;case"slayer":he(e,s,t,Ge,rt,(o,r,c)=>o.renderSlayer(r,c));break;case"world_map":he(e,s,t,Ge,rt,(o,r,c)=>o.renderWorldMap(r,c));break;case"pets":he(e,s,t,Ge,rt,(o,r,c)=>o.renderPets(r,c));break;case"cooking":he(e,s,t,Ne,et,(o,r,c)=>o.renderCooking(r,c));break;case"smithing":he(e,s,t,Ne,et,(o,r,c)=>o.renderSmithing(r,c));break;case"herblore":he(e,s,t,Ne,et,(o,r,c)=>o.renderHerblore(r,c));break;case"runecrafting":he(e,s,t,Ne,et,(o,r,c)=>o.renderRunecrafting(r,c));break;case"skilling_vendor":he(e,s,t,Ne,et,(o,r,c)=>o.renderSkillingVendor(r,c));break;case"party":he(e,s,t,je,Ze,(o,r,c)=>o.renderPartyAndPq(r,c));break;case"guild":he(e,s,t,je,Ze,(o,r,c)=>o.renderGuild(r,c));break;case"friends":he(e,s,t,je,Ze,(o,r,c)=>o.renderFriends(r,c));break;case"inspect":he(e,s,t,je,Ze,(o,r,c)=>o.renderInspect(r,c));break;case"trade":he(e,s,t,je,Ze,(o,r,c)=>o.renderTrade(r,c));break;case"codex":he(e,s,t,Ge,rt,(o,r,c)=>o.renderCodex(r,c));break;case"chat":he(e,s,t,je,Ze,(o,r,c)=>o.renderChat(r,c));break;case"merchant":vt(e,t);break;case"settings":Ds(e,t);break}}function Es(e,s,t){const o=e.equipment[s];if(!o){const f=de(js[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${Pe[s]} (Empty)"
        aria-label="${Pe[s]} Empty"
      >
        <img src="${f}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${Va[s]}</span>
      </button>`}const r=re[o.rarity],c=ot(o);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${r.color}"
      style="border-color: ${t?"#ffe07d":r.color};"
      title="${i(o.name)}${o.upgradeLevel>0?` +${o.upgradeLevel}`:""} • ${i(c.label)}"
      aria-label="${i(o.name)} (${i(c.label)})"
    >
      <img src="${de(o.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${Je(o,e.classId)}
      ${o.upgradeLevel>0?`<span class="compact-tile-upg">+${o.upgradeLevel}</span>`:""}
    </button>`}function oo(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${Pe[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${Pe[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const o=re[t.rarity],r=De(t),c=t.setId??ae[t.templateId]?.setId,f=c?`<span class="set-tag-pill" style="color:${Oe[c].color}">${i(Oe[c].name)}</span>`:"";return{borderColor:o.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${o.color}99;">
          <img src="${de(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${Je(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${o.color}">${i(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${o.color}">${o.label}</span>
            ${Re(t,e)}
            <span class="equip-slot-tag">${Pe[s]}</span>
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?i(t.description):Ee(r)}</div>
      ${at(t,!0)}
      <div class="item-meta-pills">${Mt(t)}${f}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Jt(e,s,t,o){const{html:r,borderColor:c}=oo(s.player,t),f=Xt.includes(t)?"right":"left";Za("character",o,r,c,f,u=>{u.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{x("character")}),u.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("inventory")}),u.querySelector("[data-unequip]")?.addEventListener("click",()=>{x("character"),s.send({type:"unequip_slot",slot:t})})}),Fe(e,"character")}function lo(e,s){const{player:t,compactPhone:o,characterSubTab:r}=s,c=Ps(t),f=pt[t.classId],u=t.subClass?xe[t.subClass]:null,k=Rs(t),C=_a(t).length,$=wa(t),L=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${r==="gear"?" active":""}" data-char-subtab="gear">${I("sword_cross","px-icon-xs")} Gear &amp; Stats</button>
      <button type="button" class="talents-tab-btn${r==="style"?" active":""}" data-char-subtab="style">${I("sparkle","px-icon-xs")} Style &amp; Titles (${C}/${jt.length})</button>
    </div>
  `;if(r==="style"){d.activeEquipTooltipOwner==="character"&&x("character");const p=t.cosmetics?.hairStyle??"classic",S=t.cosmetics?.hairColor??"",y=t.cosmetics?.cloakTint??null,b=t.cosmetics?.titleId??null,a=qa.map(l=>`<button type="button" class="style-chip-btn${p===l.id?" active":""}" data-cosmetic-hair-style="${l.id}">${i(l.label)}</button>`).join(""),h=La.map(l=>`<button type="button" class="style-swatch-btn${S===l.hex?" active":""}" data-cosmetic-hair-color="${l.hex??""}" style="background:${l.hex??"#666"};" title="Hair: ${i(l.label)}" aria-label="${i(l.label)}"></button>`).join(""),_=Ca.map(l=>`<button type="button" class="style-swatch-btn${(y??"")===(l.hex??"")?" active":""}${l.hex?"":" is-reset"}" data-cosmetic-cloak="${l.hex??""}" style="${l.hex?`background:${l.hex};`:""}" title="Cloak Dye: ${i(l.label)}" aria-label="${i(l.label)}">${l.hex?"":"↺"}</button>`).join(""),q=[`<button type="button" class="title-badge-btn${b?"":" active"}" data-cosmetic-title="">No Title</button>`,...jt.map(l=>{const v=l.isUnlocked(t),E=b===l.id;return`
          <button
            type="button"
            class="title-badge-btn${E?" active":""}${v?"":" is-locked"}"
            data-cosmetic-title="${l.id}"
            ${v?"":"disabled"}
            style="${v?`border-color:${l.badgeColor}66;`:""}"
            title="${i(v?`${l.label} — Tap to display above your hero`:`Locked: ${l.unlockHint}`)}"
          >
            <span style="color:${v?l.badgeColor:"var(--ink-muted)"}; font-weight:700;">${v?`«${i(l.label)}»`:`${I("lock","px-icon-xs")} ${i(l.label)}`}</span>
            <small>${v?E?"Equipped ✓":"Equip":i(l.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${L}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${i(t.name)}</strong>
          <div class="item-stats-line">${$?`<span style="color:${$.badgeColor}; font-weight:700;">«${i($.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${a}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${h}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${_}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${C}/${jt.length})</h3>
        <div class="titles-grid">${q}</div>
      </div>
    `;const n=e.querySelector("#paper-doll-canvas");n&&wt(n,t),e.querySelectorAll("[data-char-subtab]").forEach(l=>{l.addEventListener("click",()=>{s.onSetCharacterSubTab(l.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(l=>{l.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:l.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(l=>{l.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:l.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:v||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:v||null})})});return}!o&&d.activeEquipTooltipOwner==="character"&&x("character");const B=o?Xt.map(p=>Es(t,p,d.inspectedEquipSlot===p)).join(""):Xt.map(p=>qs(t,p)).join(""),G=o?Ss.map(p=>Es(t,p,d.inspectedEquipSlot===p)).join(""):Ss.map(p=>qs(t,p)).join(""),F=c.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${c.activeSets.map(p=>{const y=Oe[p.id].tiers.map(b=>`<span class="set-tier-chip ${p.equippedCount>=b.pieces?"active":"inactive"}">(${b.pieces}pc) ${i(b.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${p.color}">${i(p.name)} (${p.equippedCount}/${p.totalPieces})</strong>
                    <div class="set-tier-chips">${y}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",U=qt.map(p=>`<div class="stat-box"><span>${Lt[p].label}</span><strong>${k[p]}</strong></div>`).join(""),Q=["Bossing","Farming","Skilling"],m=(p,S)=>{const y=t.loadouts?.[p]??null,b=y?.name??Q[p]??`Set ${p+1}`;d.inspectedLoadoutSlot=p;const a=y?.equipmentNames?Object.entries(y.equipmentNames).filter(([,n])=>!!n):[],h=a.length>0?a.map(([n,l])=>`<div class="loadout-tt-row"><span>${i(Pe[n]??n)}</span><strong>${i(l)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',_=y?.actionBars?.length??0,q=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${p+1}: ${i(b)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${h}</div>
      ${_>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${_} action bar${_===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${i(b)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${y?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${y?"Save &amp; Rename":"Save Current"}</button>
        ${y?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;He({owner:"character",key:`loadout:${p}`,anchorEl:S,html:q,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${p+1}`,bindEvents:n=>{n.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("character")}),n.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{x("character"),s.send({type:"apply_loadout",slot:p})});const l=n.querySelector("#btn-loadout-tt-save");l?.addEventListener("click",()=>{const E=n.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(y&&l.dataset.confirmed!=="1"){l.dataset.confirmed="1",l.textContent="Confirm Overwrite?",l.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:p,name:E||void 0})});const v=n.querySelector("#btn-loadout-tt-delete");v?.addEventListener("click",()=>{if(v.dataset.confirmed!=="1"){v.dataset.confirmed="1",v.textContent="Confirm Delete?";return}x("character"),s.send({type:"delete_loadout",slot:p})})}})},A=Array.from({length:Ma},(p,S)=>{const y=t.loadouts?.[S]??null,b=y?.name??Q[S]??`Set ${S+1}`,a=y?Object.keys(y.equipmentIds??{}).length:0,h=d.activeEquipTooltipOwner==="character"&&d.inspectedLoadoutSlot===S;return`
      <div class="loadout-slot-card${y?" is-saved":""}${h?" is-selected":""}">
        <button
          type="button"
          class="loadout-slot-preview-btn"
          data-inspect-loadout="${S}"
          data-tt-anchor="1"
          data-tt-owner="character"
          title="Tap to preview gear, rename, or delete loadout #${S+1}"
        >
          <div class="loadout-slot-head">
            <span class="loadout-slot-num">${S+1}</span>
            <strong class="loadout-slot-name">${i(b)}</strong>
          </div>
          <div class="loadout-slot-count">${y?`${a} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${S}" ${y?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${S}" data-has-preset="${y?"1":"0"}" title="${y?"Overwrite saved gear & action bars in slot "+(S+1):"Save current worn gear & action bars into slot "+(S+1)}">Save</button>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${L}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${o?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${B}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${i(t.guildTag)}]</span> `:""}${i(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level} ${u?`<span style="color:${u.color}; font-weight:700;">${i(u.name)}</span>`:$t(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${i(f.name)} path)</span>`:i(f.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${ws(Ve.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${G}</div>
        </div>
      </div>
      <div class="char-landscape-right">
        ${F}
        <div>
          <div class="stats-summary">
            <div class="stat-box"><span>${t.classId==="wizard"?"MAGIC":"ATTACK"}</span><strong>${t.classId==="wizard"?c.magicPower:c.attackPower}</strong></div>
            <div class="stat-box"><span>DEFENSE</span><strong>${c.defense}</strong></div>
            <div class="stat-box"><span>CRIT</span><strong>${c.critChance}%</strong></div>
            <div class="stat-box"><span>${t.classId==="knight"?"MELEE LV":t.classId==="wizard"?"MAGIC LV":"DIST LV"}</span><strong>Lv.${c.primarySkillLevel}</strong></div>
          </div>
        </div>
        <div class="char-core-strip">
          <div class="stats-summary">${U}</div>
          ${(t.unspentAp??0)>0?`<button type="button" class="btn-secondary btn-xs char-ap-cta" data-goto-talents="1">Spend ${t.unspentAp} Stat Pts →</button>`:""}
        </div>
        <div class="loadout-presets-card">
          <div class="loadout-presets-head">
            <strong>Gear Loadout Presets</strong>
            <span>Tap preset to preview, rename, or delete</span>
          </div>
          <div class="loadout-presets-grid">${A}</div>
        </div>
      </div>
    </div>
  `;const H=e.querySelector("#paper-doll-canvas");if(H&&wt(H,t),e.querySelectorAll("[data-char-subtab]").forEach(p=>{p.addEventListener("click",()=>{s.onSetCharacterSubTab(p.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",p=>{const S=Ka(t.classId),y=S.indexOf(Ve.pose);Ve.pose=S[(y+1)%S.length],p.currentTarget.textContent=`Pose: ${ws(Ve.pose)}`,H&&wt(H,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Ve.flip=!Ve.flip,H&&wt(H,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(p=>{p.addEventListener("click",S=>{S.stopPropagation();const y=p.dataset.inspectSlot;if(d.inspectedEquipSlot===y&&d.activeEquipTooltipOwner==="character"){x("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(b=>{const a=b===p;b.classList.toggle("is-selected",a),a?b.style.borderColor="#ffe07d":b.dataset.baseBorderColor?b.style.borderColor=b.dataset.baseBorderColor:b.style.removeProperty("border-color")}),d.inspectedEquipSlot=y,Jt(e,s,y,p)})}),o&&d.inspectedEquipSlot&&d.activeEquipTooltipOwner==="character"){const p=e.querySelector(`[data-inspect-slot="${d.inspectedEquipSlot}"]`);if(p){const S=p.getBoundingClientRect();S.width>0&&S.height>0?Jt(e,s,d.inspectedEquipSlot,p):requestAnimationFrame(()=>{d.inspectedEquipSlot&&p.isConnected&&Jt(e,s,d.inspectedEquipSlot,p)})}else x("character")}e.querySelectorAll("[data-unequip]").forEach(p=>{p.addEventListener("click",()=>s.send({type:"unequip_slot",slot:p.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(p=>{p.addEventListener("click",()=>{const S=Number(p.dataset.inspectLoadout);Number.isFinite(S)&&(d.activeEquipTooltipOwner==="character"&&d.activeEquipTooltipKey===`loadout:${S}`?x("character"):m(S,p))})}),e.querySelectorAll("[data-save-loadout]").forEach(p=>{p.addEventListener("click",()=>{const S=Number(p.dataset.saveLoadout);if(Number.isFinite(S)){if(p.dataset.hasPreset==="1"&&p.dataset.confirmed!=="1"){p.dataset.confirmed="1",p.textContent="Overwrite?",p.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:S})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(p=>{p.addEventListener("click",()=>{const S=Number(p.dataset.applyLoadout);Number.isFinite(S)&&(x("character"),s.send({type:"apply_loadout",slot:S}))})})}function Le(e,s){const{player:t,compactPhone:o,isBankOpen:r}=s,[c,f]=zt(t),u=ae[c],k=ae[f],C=gs(t,c),$=gs(t,f),L=t.questItems??[],B=d.bagSearchQuery.trim().toLowerCase(),G=d.bagSubTab,F=Sa(t.toolBelt).length,U=Hs(t.resourcePouches),Q=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${G==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${G==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Backpack</span>
        <span class="bag-inv-tab-pill">${t.inventory.length}/${it}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${G==="skilling"?"true":"false"}"
        class="bag-inv-tab-btn${G==="skilling"?" active":""}"
        data-bag-subtab="skilling"
      >
        <span>${I("node_anvil","px-icon-xs")} Tools &amp; Pouches</span>
        <span class="bag-inv-tab-pill">${F}/7${U>0?` · ${U}`:""}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${G==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${G==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${I("scroll","px-icon-xs")} Quest</span>
        ${L.length>0?`<span class="bag-inv-tab-pill">${L.length}</span>`:""}
      </button>
    </div>
  `,m=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(p=>{p.addEventListener("click",()=>{const S=p.dataset.bagSubtab;!S||S===d.bagSubTab||(d.bagSubTab=S,x("inventory"),Le(e,s))})})};if(G==="skilling"){const p=xa.map(y=>{const b=Ia[y],a=t.toolBelt?.[y],h=a?re[a.rarity]:null,_=a?ae[a.templateId]?.toolTier??1:0;return`
        <div class="panel-card" style="padding:6px 7px; display:flex; align-items:center; gap:7px; border-color:${a?`${h.color}66`:"rgba(255,255,255,0.12)"}; background:${a?"rgba(26,20,16,0.88)":"rgba(18,14,12,0.52)"};">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:${a?h.color:"#475569"}; opacity:${a?1:.42}; flex-shrink:0;">
            <img src="${de(a?a.templateId:b.placeholderIcon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div style="min-width:0; flex:1;">
            <div style="font-size:0.7rem; font-weight:700; color:${a?h.color:"var(--ink-muted)"}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${a?`${i(a.name)} <span style="color:#fde68a; font-size:0.62rem;">T${_}</span>`:i(b.shortLabel)}
            </div>
            <div style="font-size:0.62rem; color:var(--ink-muted);">${a?`${b.skillName} • Auto-drawn ✓`:`Empty ${b.shortLabel} slot`}</div>
          </div>
          ${a?`<button type="button" class="btn-secondary btn-xs" data-belt-remove="${y}" title="Move back to Backpack">To Bag</button>`:""}
        </div>`}).join(""),S=Aa.map(y=>{const b=Pa[y],a=t.skills?.[b.skillKey]?.level??1,{capacity:h,nextTierLevel:_,nextCapacity:q}=Ra(a),n=Ha(t.resourcePouches,y),l=Math.min(100,Math.round(n/Math.max(1,h)*100)),v=Object.entries(t.resourcePouches?.[y]??{}).filter(([,P])=>P>0),E=v.length>0?v.map(([P,T])=>{const J=ae[P],N=J?re[J.defaultRarity??"common"].color:"#e2e8f0";return`
                  <span class="cook-ing-chip ok" style="border-color:${N}66; color:${N};">
                    <img src="${de(P)}" alt="" class="cook-ing-icon" draggable="false" />
                    ${i(J?.name??P)} ×${T}
                  </span>`}).join(""):`<span style="font-size:0.66rem; color:var(--ink-muted);">Empty — auto-fills when ${b.skillLabel.toLowerCase()}!</span>`;return`
        <div class="panel-card" style="padding:7px 9px; border-color:${b.color}55; display:flex; flex-direction:column; gap:5px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
            <strong style="color:${b.color}; font-size:0.78rem;">${i(b.name)} <span style="color:#f8fafc;">(${n}/${h})</span></strong>
            <span style="font-size:0.64rem; color:var(--ink-muted);">${b.skillLabel} Lv.${a}${_?` · Lv.${_} → ${q} cap`:" · MAX cap"}</span>
          </div>
          <div class="skill-xp-track" style="height:5px;">
            <div class="skill-xp-fill" style="width:${l}%; background:${b.color};"></div>
          </div>
          <div class="cook-ing-row" style="margin:0;">${E}</div>
          <div style="display:flex; gap:5px; flex-wrap:wrap; margin-top:2px;">
            ${r?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-pouch-bank="${y}" ${n===0?"disabled":""}>Deposit to Bank (${n})</button>`:""}
            <button type="button" class="btn-secondary btn-xs" data-pouch-empty="${y}" ${n===0?"disabled":""}>Empty to Bag</button>
          </div>
        </div>`}).join("");e.innerHTML=`
      ${Q}
      <div style="display:flex; flex-direction:column; gap:8px;">
        <div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:5px;">
            <h3 class="section-heading" style="margin:0;">Tool Belt (${F}/7)</h3>
            <span style="font-size:0.64rem; color:var(--ink-muted);">Tap any tool in Backpack → Belt</span>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(156px, 1fr)); gap:5px;">${p}</div>
        </div>
        <div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:5px;">
            <h3 class="section-heading" style="margin:0;">Skill Resource Pouches</h3>
            ${r?'<button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-skilling-deposit-raw">Deposit All Raw</button>':'<span style="font-size:0.64rem; color:var(--ink-muted);">Feeds Cooking &amp; Smithing automatically</span>'}
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">${S}</div>
        </div>
      </div>
    `,m(),e.querySelectorAll("[data-belt-remove]").forEach(y=>{y.addEventListener("click",()=>{const b=y.dataset.beltRemove;b&&s.send({type:"tool_belt_remove",slot:b})})}),e.querySelectorAll("[data-pouch-empty]").forEach(y=>{y.addEventListener("click",()=>{const b=y.dataset.pouchEmpty;b&&s.send({type:"pouch_empty_to_bag",pouch:b})})}),e.querySelectorAll("[data-pouch-bank]").forEach(y=>{y.addEventListener("click",()=>{const b=y.dataset.pouchBank;b&&s.send({type:"pouch_deposit_bank",pouch:b})})}),e.querySelector("#btn-skilling-deposit-raw")?.addEventListener("click",()=>{s.send({type:"bank_deposit_resources"})});return}if(G==="quest"){const p=L.filter(a=>B?a.name.toLowerCase().includes(B)||a.description.toLowerCase().includes(B):!0),S=(a,h)=>{const _=a.quantity>1?` ×${a.quantity}`:"",q=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${de(a.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${i(a.name)}${_}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${i(a.description)}</div>
      `;d.inspectedBagItemId=null,d.inspectedQuestPouchId=a.id,He({owner:"inventory",key:`qp:${a.id}`,anchorEl:h,html:q,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:a.name,bindEvents:n=>{n.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")})}})},y=L.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:p.length===0?`<div class="quest-inv-empty">No quest items match "${i(d.bagSearchQuery)}".</div>`:o||r?`<div class="compact-icon-grid">${p.map(a=>{const h=d.inspectedQuestPouchId===a.id&&d.activeEquipTooltipOwner==="inventory";return`
                    <button
                      type="button"
                      class="compact-icon-tile${h?" is-selected":""}"
                      data-inspect-qp="${a.id}"
                      data-tt-anchor="1"
                      data-tt-owner="inventory"
                      data-base-border-color="#d6a84c"
                      style="border-color:${h?"#ffe07d":"#d6a84c"};"
                      title="${i(a.name)} • Quest Item (Cannot be banked)"
                      aria-label="${i(a.name)} (Quest Item)"
                    >
                      <img src="${de(a.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      ${a.quantity>1?`<span class="compact-tile-qty">×${a.quantity}</span>`:""}
                    </button>`}).join("")}</div>`:`<div class="quest-inv-list">${p.map(a=>`
                    <div class="quest-inv-card" title="${i(a.description)}">
                      <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                        <img src="${de(a.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      </div>
                      <div class="quest-inv-card-body">
                        <div class="quest-inv-card-head">
                          <strong>${i(a.name)}${a.quantity>1?` ×${a.quantity}`:""}</strong>
                          <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                        </div>
                        <div class="quest-inv-card-desc">${i(a.description)}</div>
                      </div>
                    </div>`).join("")}</div>`;e.innerHTML=`
      ${Q}
      ${r?`<div class="quest-inv-nonbank-banner" role="status">
               ${I("lock","px-icon-xs")}
               <span>Quest items stay in your dedicated Quest Inventory and cannot be banked.</span>
             </div>`:`<div class="quest-inv-header">
               <h3 class="section-heading" style="margin:0;">Quest Items</h3>
               <span class="quest-inv-note">Separate from Backpack • Cannot be banked, sold, or traded</span>
             </div>`}
      <div class="bag-search-bar" style="margin-bottom:8px;">
        <input
          id="bag-search-input"
          class="bag-search-input"
          type="text"
          placeholder="Search quest items..."
          value="${i(d.bagSearchQuery)}"
          aria-label="Search Quest Items"
        />
        ${d.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${y}
    `,m(),Fe(e,"inventory");const b=e.querySelector("#bag-search-input");if(b?.addEventListener("input",()=>{const a=b.selectionStart??b.value.length;d.bagSearchQuery=b.value,x("inventory"),Le(e,s);const h=e.querySelector("#bag-search-input");h&&(h.focus(),h.setSelectionRange(a,a))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{d.bagSearchQuery="",x("inventory"),Le(e,s)}),e.querySelectorAll("[data-inspect-qp]").forEach(a=>{a.addEventListener("click",()=>{const h=a.dataset.inspectQp;if(d.activeEquipTooltipOwner==="inventory"&&d.activeEquipTooltipKey===`qp:${h}`){x("inventory");return}const _=L.find(q=>q.id===h);_&&S(_,a)})}),d.activeEquipTooltipOwner==="inventory"&&d.inspectedQuestPouchId){const a=L.find(_=>_.id===d.inspectedQuestPouchId),h=a?e.querySelector(`[data-inspect-qp="${a.id}"]`):null;a&&h?S(a,h):x("inventory")}return}const A=(p,S)=>{if(p.kind==="quest")return!1;if(S&&d.bagRarityFilter!=="all"){const y=ms.indexOf(d.bagRarityFilter);if(ms.indexOf(p.rarity)<y)return!1}return B?p.name.toLowerCase().includes(B)||p.description.toLowerCase().includes(B)||p.rarity.toLowerCase().includes(B):!0};if(r){const p=s.bankVaultTab==="shared",S=new Set(t.inventory.filter(n=>!n.locked&&n.kind!=="quest").map(n=>n.id));for(const n of Array.from(fe))S.has(n)||fe.delete(n);const y=(n,l)=>{const v=re[n.rarity],E=n.kind==="equipment"?De(n):{},P=n.kind==="equipment"?Ee(E):i(n.description),T=n.quantity>1?` ×${n.quantity}`:"",J=n.upgradeLevel>0?` +${n.upgradeLevel}`:"",N=n.kind==="equipment"&&n.slot?st(t,E,n.slot,!0):"",W=Math.max(1,Math.min(n.quantity,Ie.get(`bag:${n.id}`)??n.quantity));Ie.set(`bag:${n.id}`,W);const z=p?dt(n,W):0,ce=!p||t.gold>=z,ie=`
        <div class="equip-tooltip-head">
          ${Ce(n.templateId,n.rarity,{upgradeLevel:n.upgradeLevel,quantity:n.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${v.color}">${n.locked?`${I("lock","px-icon-xs")} `:""}${i(n.name)}${J}${T}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Re(n,t)}
              <span class="item-rarity-pill" style="color:${v.color}">${v.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${P}</div>
        ${N}
        ${at(n,!0)}
        ${n.locked?"":Ns(n.quantity,W)}
        ${p&&!n.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${ce?"#fde68a":"#fca5a5"}; margin-top:4px;">${I("coin","px-icon-xs")} Account Transfer Fee: <strong>${z}g</strong>${ce?"":` (Have ${t.gold}g)`}</div>`:""}
        ${n.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${n.id}">${I("unlock","px-icon-xs")} Unlock</button>
               </div>`:p?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${n.id}" ${ce?"":"disabled"}>
                     Send${n.quantity>1?` ×${W}`:""} to Shared Vault (-${z}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${n.id}">Deposit${n.quantity>1?` ×${W}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${n.id}" title="Lock item so Deposit All keeps it safe">${I("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;He({owner:"inventory",key:`bank-bag:${n.id}`,anchorEl:l,html:ie,borderColor:v.color,preferredSide:"vertical",ariaLabel:n.name,highlightAnchor:!!(n.locked||p),bindEvents:V=>{let ee=W;const be=le=>{if(ee=Math.max(1,Math.min(n.quantity,le)),Ie.set(`bag:${n.id}`,ee),V.querySelectorAll("[data-split-qty]").forEach(pe=>{pe.classList.toggle("active",Number(pe.dataset.splitQty)===ee)}),p){const pe=dt(n,ee),qe=t.gold>=pe,ne=V.querySelector("[data-tt-fee-line]");ne&&(ne.style.color=qe?"#fde68a":"#fca5a5",ne.innerHTML=`${I("coin","px-icon-xs")} Account Transfer Fee: <strong>${pe}g</strong>${qe?"":` (Have ${t.gold}g)`}`);const Se=V.querySelector("[data-tt-shared-deposit]");Se&&(Se.disabled=!qe,Se.textContent=`Send${n.quantity>1?` ×${ee}`:""} to Shared Vault (-${pe}g)`)}else{const pe=V.querySelector("[data-tt-deposit]");pe&&(pe.textContent=`Deposit${n.quantity>1?` ×${ee}`:""}`)}};V.querySelectorAll("[data-split-qty]").forEach(le=>{le.addEventListener("click",()=>{be(Number(le.dataset.splitQty))})}),V.querySelector("[data-close-tt]")?.addEventListener("click",()=>{fe.delete(n.id),x("inventory"),Le(e,s)}),V.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{fe.delete(n.id),Ie.delete(`bag:${n.id}`),x("inventory"),s.send({type:"bank_deposit",itemId:n.id,quantity:ee})}),V.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{fe.delete(n.id),Ie.delete(`bag:${n.id}`),x("inventory"),s.send({type:"shared_bank_deposit",itemId:n.id,quantity:ee})}),V.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{fe.delete(n.id),x("inventory"),s.send({type:"toggle_lock_item",itemId:n.id})})}})},b=t.inventory.filter(n=>A(n,!1)),a=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':b.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${i(d.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${b.map(n=>{const l=re[n.rarity],v=ot(n),E=!p&&fe.has(n.id),P=p?` • Transfer Fee ${dt(n,n.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${E?" is-bank-picked":""}${n.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${n.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${l.color}"
                    style="border-color:${E?"#4ade80":l.color};"
                    title="${i(n.name)} • ${i(v.label)}${P}${n.locked?" (Locked)":""}"
                    aria-label="${i(n.name)} (${i(v.label)})"
                  >
                    <img src="${de(n.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${E?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${n.locked?`<span class="compact-tile-lock" aria-hidden="true">${I("lock","px-icon-xs")}</span>`:""}
                    ${n.upgradeLevel>0?`<span class="compact-tile-upg">+${n.upgradeLevel}</span>`:""}
                    ${n.quantity>1?`<span class="compact-tile-qty">×${n.quantity}</span>`:Je(n,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,h=fe.size,_=S.size;e.innerHTML=`
      ${Q}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${p?"Shared Vault Transfer":"Banking Mode"}</span>
        <span class="bank-mode-meta">${t.inventory.length}/${it} • ${p?`${I("coin","px-icon-xs")} ${t.gold}g (Fee per item)`:`${I("lock","px-icon-xs")} Locked kept safe`}</span>
      </div>
      <div class="bag-search-bar">
        <input
          id="bag-search-input"
          class="bag-search-input"
          type="text"
          placeholder="Search backpack..."
          value="${i(d.bagSearchQuery)}"
          aria-label="Search Backpack"
        />
        ${d.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${a}
      ${p?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${h>0?`<strong>${h}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${h>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${h===0?"disabled":""}>
                   ${h>0?`Deposit (${h})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${_===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${_})
                 </button>
               </div>
             </div>`}
    `,m(),Fe(e,"inventory");const q=e.querySelector("#bag-search-input");if(q?.addEventListener("input",()=>{const n=q.selectionStart??q.value.length;d.bagSearchQuery=q.value,x("inventory"),Le(e,s);const l=e.querySelector("#bag-search-input");l&&(l.focus(),l.setSelectionRange(n,n))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{d.bagSearchQuery="",x("inventory"),Le(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.bankBagTile,v=t.inventory.find(T=>T.id===l);if(!v)return;if(p||v.locked){d.activeEquipTooltipOwner==="inventory"&&d.activeEquipTooltipKey===`bank-bag:${l}`?x("inventory"):y(v,n);return}fe.has(l)?fe.delete(l):fe.add(l);const E=e.closest(".rpg-window-scroll"),P=E?.scrollTop??0;if(Le(e,s),E&&(E.scrollTop=P),fe.size===1){const[T]=Array.from(fe),J=t.inventory.find(W=>W.id===T),N=e.querySelector(`[data-bank-bag-tile="${T}"]`);J&&N&&y(J,N)}else x("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{fe.clear(),x("inventory"),Le(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const n=Array.from(fe);n.length!==0&&(fe.clear(),x("inventory"),n.length===1?s.send({type:"bank_deposit",itemId:n[0]}):s.send({type:"bank_deposit_batch",itemIds:n}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{fe.clear(),x("inventory"),s.send({type:"bank_deposit_all"})}),d.activeEquipTooltipOwner==="inventory"&&d.activeEquipTooltipKey?.startsWith("bank-bag:")){const n=d.activeEquipTooltipKey.slice(9),l=t.inventory.find(E=>E.id===n),v=l?e.querySelector(`[data-bank-bag-tile="${n}"]`):null;l&&v&&(p||l.locked||fe.size===1)?y(l,v):x("inventory")}return}if(o){const p=(a,h)=>{const _=re[a.rarity],q=a.kind==="equipment"?De(a):{},n=a.kind==="equipment"?Ee(q):i(a.description),l=a.quantity>1?` ×${a.quantity}`:"",v=a.upgradeLevel>0?` +${a.upgradeLevel}`:"",E=a.kind==="tool"?"Tool • Weapon":_.label,P=ae[a.templateId],T=a.kind==="consumable"&&!!(P?.healHp||P?.healMp||P?.foodBuff),J=T&&c===a.templateId,N=T&&f===a.templateId,W=a.reqStats??P?.reqStats,z=bt(t,a),ce=z.ok&&a.kind==="equipment"&&W?`<div class="item-req-line met">Req: ${qt.filter(ne=>(W[ne]??0)>0).map(ne=>`${W[ne]} ${Lt[ne].label}`).join(" • ")} ✓</div>`:"",ie=z.ok?ce:z.reasons.map(ne=>`<div class="item-req-line unmet">! ${i(ne)}</div>`).join(""),V=a.setId??P?.setId,ee=V?`<span class="set-tag-pill" style="color:${Oe[V].color}">${i(Oe[V].name)} Set</span>`:"",be=Mt(a),le=a.kind==="equipment"&&a.slot?st(t,q,a.slot,!0):"",pe=z.isEquippable,qe=`
        <div class="equip-tooltip-head">
          ${Ce(a.templateId,a.rarity,{upgradeLevel:a.upgradeLevel,quantity:a.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${_.color}">${a.locked?`${I("lock","px-icon-xs")} `:""}${i(a.name)}${v}${l}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Re(a,t)}
              <span class="item-rarity-pill" style="color:${_.color}">${E}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${n}</div>
        ${le}
        ${at(a,!1)}
        ${ie}
        ${be||ee?`<div class="item-meta-pills">${be}${ee}</div>`:""}
        <div class="equip-tooltip-actions">
          ${fs(a.templateId)?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-stow-tool="${a.id}">To Tool Belt</button>`:""}
          ${pe?`<button type="button" class="btn-primary btn-xs${z.ok?"":" is-equip-blocked"}" data-equip="${a.id}">Equip</button>`:""}
          ${a.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${a.id}">Use</button>`:""}
          ${T?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${J?" is-bound":""}" data-bind-quick="0:${a.templateId}">${J?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${T?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${N?" is-bound":""}" data-bind-quick="1:${a.templateId}">${N?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${a.locked?" is-locked":""}" data-toggle-lock="${a.id}" title="${a.locked?"Unlock item":"Lock item to prevent selling or trading"}">${a.locked?`${I("lock","px-icon-xs")} Locked`:`${I("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${a.id}" ${a.locked?'disabled title="Unlock item first"':""}>Sell (${a.sellValue+a.upgradeLevel*15}g)</button>
        </div>
      `;d.inspectedQuestPouchId=null,d.inspectedBagItemId=a.id,He({owner:"inventory",key:`bag:${a.id}`,anchorEl:h,html:qe,borderColor:_.color,preferredSide:"left",ariaLabel:a.name,bindEvents:ne=>{ne.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")}),ne.querySelector("[data-stow-tool]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"tool_belt_stow",itemId:a.id})}),ne.querySelector("[data-equip]")?.addEventListener("click",()=>{const Se=bt(t,a);if(!Se.ok){_s(a,Se.reasons);return}x("inventory"),s.send({type:"equip_item",itemId:a.id})}),ne.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:a.id})}),ne.querySelectorAll("[data-bind-quick]").forEach(Se=>{Se.addEventListener("click",()=>{const[We,lt]=Se.dataset.bindQuick.split(":"),ge=Number(We),_e=[...zt(t)];(ge===0||ge===1)&&(_e[ge]=lt,s.send({type:"set_quick_consumables",slots:_e}))})}),ne.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:a.id})}),ne.querySelector("[data-sell]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"sell_item",itemId:a.id})})}})},S=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${i(d.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${d.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(a=>{const h=a==="all"?"All":`${re[a].label}+`;return`<button type="button" class="bag-rarity-pill${d.bagRarityFilter===a?" active":""}" data-bag-rarity-filter="${a}">${h}</button>`}).join("")}
        </div>
      </div>
    `,y=t.inventory.filter(a=>A(a,!0)),b=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':y.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No backpack items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${y.map(a=>{const h=re[a.rarity],_=ae[a.templateId],q=ot(a),n=a.kind==="consumable"&&!!(_?.healHp||_?.healMp||_?.foodBuff),l=n&&c===a.templateId?"Q":n&&f===a.templateId?"E":"",v=bt(t,a),E=v.isEquippable&&!v.ok,P=d.inspectedBagItemId===a.id&&d.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${P?" is-selected":""}${a.locked?" is-item-locked":""}"
                    data-inspect-bag="${a.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${h.color}"
                    style="border-color:${P?"#ffe07d":h.color};"
                    title="${i(a.name)} • ${i(q.label)}${a.locked?" (Locked)":""}"
                    aria-label="${i(a.name)} (${i(q.label)})"
                  >
                    <img src="${de(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${l?`<span class="compact-tile-key">${l}</span>`:E?'<span class="compact-tile-warn">!</span>':""}
                    ${a.locked?`<span class="compact-tile-lock" aria-hidden="true">${I("lock","px-icon-xs")}</span>`:""}
                    ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
                    ${a.quantity>1?`<span class="compact-tile-qty">×${a.quantity}</span>`:Je(a,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${Q}
      <div class="compact-quick-bar">
        <div class="compact-quick-pill" title="${i(u?.name??c)}">
          <span class="quick-slot-key">Q</span>
          <img src="${de(c)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${C}</strong>
        </div>
        <div class="compact-quick-pill" title="${i(k?.name??f)}">
          <span class="quick-slot-key">E</span>
          <img src="${de(f)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${$}</strong>
        </div>
        <span class="gold-pill" style="margin-left:auto;">${t.gold}g</span>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length}/${it})${t.inventory.length>=it?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${ht(t,!0)}
        </div>
        ${S}
        ${yt(t)}
        ${b}
      </div>
    `,Fe(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(a=>{a.addEventListener("click",()=>{const h=a.dataset.inspectBag;if(d.activeEquipTooltipOwner==="inventory"&&d.activeEquipTooltipKey===`bag:${h}`){x("inventory");return}const _=t.inventory.find(q=>q.id===h);_&&p(_,a)})}),d.activeEquipTooltipOwner==="inventory"&&d.inspectedBagItemId){const a=t.inventory.find(_=>_.id===d.inspectedBagItemId),h=a?e.querySelector(`[data-inspect-bag="${a.id}"]`):null;a&&h?p(a,h):x("inventory")}}else{const p=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${i(d.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${d.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(b=>{const a=b==="all"?"All":`${re[b].label}+`;return`<button type="button" class="bag-rarity-pill${d.bagRarityFilter===b?" active":""}" data-bag-rarity-filter="${b}">${a}</button>`}).join("")}
        </div>
      </div>
    `,S=t.inventory.filter(b=>A(b,!0)),y=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':S.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':S.map(b=>{const a=re[b.rarity],h=b.kind==="equipment"?De(b):{},_=b.kind==="equipment"?Ee(h):i(b.description),q=b.quantity>1?` ×${b.quantity}`:"",n=b.upgradeLevel>0?` +${b.upgradeLevel}`:"",l=b.kind==="tool"?"Tool • Weapon":a.label,v=ae[b.templateId],E=b.kind==="consumable"&&!!(v?.healHp||v?.healMp||v?.foodBuff),P=E&&c===b.templateId,T=E&&f===b.templateId,J=b.reqStats??v?.reqStats,N=bt(t,b),W=N.ok&&b.kind==="equipment"&&J?`<div class="item-req-line met">Req: ${qt.filter(le=>(J[le]??0)>0).map(le=>`${J[le]} ${Lt[le].label}`).join(" • ")} ✓</div>`:"",z=N.ok?W:N.reasons.map(le=>`<div class="item-req-line unmet">! ${i(le)}</div>`).join(""),ce=b.setId??v?.setId,ie=ce?`<span class="set-tag-pill" style="color:${Oe[ce].color}">${i(Oe[ce].name)} Set</span>`:"",V=Mt(b),ee=b.kind==="equipment"&&b.slot?st(t,h,b.slot,!1):"",be=N.isEquippable;return`
                  <div class="item-card item-card-with-sprite${b.locked?" item-card-locked":""}" style="border-color: ${a.color}44">
                    ${Ce(b.templateId,b.rarity,{upgradeLevel:b.upgradeLevel,quantity:b.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${a.color}">${b.locked?`${I("lock","px-icon-xs")} `:""}${i(b.name)}${n}${q}</span>
                        <span class="item-card-pills">
                          ${Re(b,t)}
                          <span class="item-rarity-pill" style="color: ${a.color}">${l}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${_}</div>
                      ${ee}
                      ${at(b)}
                      ${z}
                      ${V||ie?`<div class="item-meta-pills">${V}${ie}</div>`:""}
                      <div class="item-actions">
                        ${fs(b.templateId)?`<button type="button" class="btn-primary bank-btn-emerald" data-stow-tool="${b.id}">To Tool Belt</button>`:""}
                        ${be?`<button type="button" class="btn-secondary${N.ok?"":" is-equip-blocked"}" data-equip="${b.id}">Equip</button>`:""}
                        ${b.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${b.id}">Use</button>`:""}
                        ${E?`<button type="button" class="btn-secondary btn-bind-slot${P?" is-bound":""}" data-bind-quick="0:${b.templateId}">${P?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${E?`<button type="button" class="btn-secondary btn-bind-slot${T?" is-bound":""}" data-bind-quick="1:${b.templateId}">${T?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${b.locked?" is-locked":""}" data-toggle-lock="${b.id}" title="${b.locked?"Unlock item":"Lock item to protect from selling & trading"}">${b.locked?`${I("lock","px-icon-xs")} Locked`:`${I("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${b.id}" ${b.locked?'disabled title="Unlock item first"':""}>Sell (${b.sellValue+b.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${Q}
      <div class="quick-slots-card">
        <div class="quick-slots-head">
          <span class="section-heading" style="margin:0;">Quick Consumable Slots (HUD Q / E)</span>
          <span class="quick-slots-hint">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
        </div>
        <div class="quick-slots-grid">
          <div class="quick-slot-chip">
            <span class="quick-slot-key">Q</span>
            <img src="${de(c)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${i(u?.name??c)}</strong>
              <span>Owned: ×${C}</span>
            </div>
          </div>
          <div class="quick-slot-chip">
            <span class="quick-slot-key">E</span>
            <img src="${de(f)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${i(k?.name??f)}</strong>
              <span>Owned: ×${$}</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length} / ${it})${t.inventory.length>=it?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${ht(t,!1)}
        </div>
        ${p}
        ${yt(t)}
        <div style="display:flex; flex-direction:column; gap:7px;">${y}</div>
      </div>
    `}m();const H=e.querySelector("#bag-search-input");H?.addEventListener("input",()=>{const p=H.selectionStart??H.value.length;d.bagSearchQuery=H.value,x("inventory"),Le(e,s);const S=e.querySelector("#bag-search-input");S&&(S.focus(),S.setSelectionRange(p,p))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{d.bagSearchQuery="",x("inventory"),Le(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(p=>{p.addEventListener("click",()=>{const S=p.dataset.bagRarityFilter;S&&(d.bagRarityFilter=S,x("inventory"),Le(e,s))})}),Ct(e,s,()=>Le(e,s)),e.querySelectorAll("[data-stow-tool]").forEach(p=>{p.addEventListener("click",()=>s.send({type:"tool_belt_stow",itemId:p.dataset.stowTool}))}),e.querySelectorAll("[data-toggle-lock]").forEach(p=>{p.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:p.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(p=>{p.addEventListener("click",()=>{const S=p.dataset.equip,y=t.inventory.find(b=>b.id===S);if(y){const b=bt(t,y);if(!b.ok){_s(y,b.reasons);return}}s.send({type:"equip_item",itemId:S})})}),e.querySelectorAll("[data-use]").forEach(p=>{p.addEventListener("click",()=>s.send({type:"use_item",itemId:p.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(p=>{p.addEventListener("click",()=>{const[S,y]=p.dataset.bindQuick.split(":"),b=Number(S),a=[...zt(t)];(b===0||b===1)&&(a[b]=y,s.send({type:"set_quick_consumables",slots:a}))})}),e.querySelectorAll("[data-sell]").forEach(p=>{p.addEventListener("click",()=>s.send({type:"sell_item",itemId:p.dataset.sell}))})}function Os(e,s){const{player:t,compactPhone:o}=s,r=[];for(const m of Object.values(t.equipment))m&&r.push({item:m,equipped:!0});for(const m of t.inventory)m.kind==="equipment"&&r.push({item:m,equipped:!1});const c=t.inventory.find(m=>m.templateId==="starlight_stone")?.quantity??0,f=t.inventory.find(m=>m.templateId==="safe_charm")?.quantity??0,u=r.find(m=>m.item.id===s.selectedForgeItemId)?.item??r[0]?.item??null,k=u?da(u.upgradeLevel):null,C=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${i(s.lastUpgradeResult.message)}</div>`:"",$=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${i(s.lastScrollResult.message)}</div>`:"";let L='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',B="";if(u){const m=re[u.rarity],A=De(u),H=k?De({...u,upgradeLevel:u.upgradeLevel+1}):A,p=ae[u.templateId],S=typeof u.scrollSlotsRemaining=="number"?u.scrollSlotsRemaining:p?xs(p):5,y=u.scrollSuccesses??0,b=k!==null&&t.gold>=k.goldCost&&c>=k.stoneCost;L=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${Ce(u.templateId,u.rarity,{upgradeLevel:u.upgradeLevel,compact:o,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${m.color}; font-size:${o?"0.84rem":"0.95rem"};">
                ${i(u.name)} +${u.upgradeLevel} ${k?`→ +${k.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${Re(u,t)}
                <span class="item-rarity-pill" style="color:${m.color}">${m.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${Ee(A)}</div>
            ${k?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${k.targetLevel}):</strong> ${Ee(H)}</div>`:""}
            ${u.slot&&t.equipment[u.slot]?.id!==u.id?st(t,A,u.slot,o):""}
            ${at(u,o)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${S}${y>0?` • Passed ×${y}`:""}</span>
              ${u.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${u.imbuedRune.color}; color:${u.imbuedRune.color};">◆ ${i(u.imbuedRune.name)} (${Ee(u.imbuedRune.stats)})</span>`:""}
            </div>
          </div>
        </div>
        ${k?`
          <div class="forge-odds-row">
            <div class="stat-box"><span>SUCCESS</span><strong>${Math.round(k.successRate*100)}%</strong></div>
            <div class="stat-box"><span>GOLD</span><strong>${k.goldCost}g</strong></div>
            <div class="stat-box"><span>STONES</span><strong>${k.stoneCost} / ${c}</strong></div>
          </div>
          ${k.downgradeOnFail?`<label class="forge-checkbox">
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${f<1?"disabled":""} />
                  Use Warding Charm (${f} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${b?"":"disabled"}>
            Temper to +${k.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${pa}) Achieved!</div>`}
        ${(()=>{const h=u.slot?t.equipment[u.slot]?.id===u.id:!1,_=u.rarity==="rare"||u.rarity==="epic"||u.rarity==="mythic",q=_&&t.gold>=At&&c>=1,n=h?null:ua(u),l=!!(n&&!u.locked),v=Xe===u.id,E=t.skills?.runecrafting?.level??1,P=Object.values(ba).map(J=>{const N=t.inventory.find(z=>z.templateId===J.templateId)?.quantity??0,W=N>0&&E>=J.reqRunecraftingLevel&&t.gold>=Pt;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${J.templateId}" ${W?"":"disabled"} title="${i(J.summary)} • Requires Runecrafting Lv.${J.reqRunecraftingLevel} & ${Pt}g">
                ◆ ${i(J.name)} (×${N})
              </button>`}).join(""),T=n?`+${n.stones} Stone${n.stones===1?"":"s"}, +${n.essence} Essence, +${n.gold}g`:h?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${q?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${At}g (+35 Smithing XP)">
                  ${I("hammer","px-icon-xs")} Reforge (${At}g + 1 Stone)
                </button>
                <button type="button" class="${v?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${l?"":"disabled"} title="${i(T)}${u.locked?" (Unlock item first)":""}">
                  ${I("sparkle","px-icon-xs")} ${u.locked?"Locked (Salvage)":v&&n?`Confirm Salvage (${n.stones}S / ${n.essence}E / ${n.gold}g)`:n?`Salvage (+${n.stones} Stone, +${n.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${P}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${_?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${i(T)}. Rune Imbues cost ${Pt}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const a=(h,_)=>{const q=ae[h],n=q?.scrollSpec;if(!q||!n)return;const l=t.inventory.find(J=>J.templateId===h)?.quantity??0,v=!n.targetSlots||(u.slot?n.targetSlots.includes(u.slot):!1),E=v&&S>0&&l>0,P=re[q.defaultRarity??"common"];d.inspectedForgeScrollId=h;const T=`
        <div class="equip-tooltip-head">
          ${Ce(q.id,q.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${P.color}">${i(q.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(n.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${l}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${Ee(n.stats)}${n.destroyOnFailChance?` • ${I("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${v?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${n.targetSlots?.join("/")}</div>`}
        ${S<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${q.id}" ${E?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;He({owner:"forge",key:`forge-scroll:${h}`,anchorEl:_,html:T,borderColor:P.color,preferredSide:"right",ariaLabel:q.name,bindEvents:J=>{J.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("forge")}),J.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const N=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:u.id,scrollTemplateId:h,useSafeCharm:!!(N?.checked??s.useSafeCharm)})})}})};if(o){const h=is.map(_=>{const q=ae[_],n=q?.scrollSpec;if(!q||!n)return"";const l=t.inventory.find(T=>T.templateId===_)?.quantity??0,v=!n.targetSlots||(u.slot?n.targetSlots.includes(u.slot):!1),E=re[q.defaultRarity??"common"],P=d.activeEquipTooltipOwner==="forge"&&d.inspectedForgeScrollId===_;return`
          <button
            type="button"
            class="compact-icon-tile${P?" is-selected":""}${!v||l===0?" is-dimmed":""}"
            data-inspect-scroll="${_}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${E.color}"
            style="border-color:${P?"#ffe07d":E.color};"
            title="${i(q.name)}"
          >
            <img src="${de(q.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(n.successRate*100)}%</span>
            <span class="compact-tile-qty">×${l}</span>
          </button>`}).join("");B=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${S} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${f>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${f})
                </label>`:""}
          <div class="compact-icon-grid">${h}</div>
        </div>`}else{const h=is.map(_=>{const q=ae[_],n=q?.scrollSpec;if(!q||!n)return"";const l=t.inventory.find(T=>T.templateId===_)?.quantity??0,v=!n.targetSlots||(u.slot?n.targetSlots.includes(u.slot):!1),E=v&&S>0&&l>0,P=re[q.defaultRarity??"common"];return`
          <div class="scroll-apply-card${v?"":" scroll-incompatible"}" style="border-color:${P.color}44;">
            ${Ce(q.id,q.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${P.color}; font-size:0.77rem;">${i(q.name)}</strong>
                <span class="item-rarity-pill">${Math.round(n.successRate*100)}% • ×${l}</span>
              </div>
              <div class="item-stats-line">${Ee(n.stats)}${n.destroyOnFailChance?` • ${I("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${v?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${n.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${_}" ${E?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");B=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${S} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${f>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${f} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${h}</div>
        </div>`}e.__openForgeScrollTooltip=a}const G=`
    <div>
      <h3 class="section-heading">${o?`Pick Gear (${r.length})`:`Select Equipment (${r.length})`}</h3>
      <div class="compact-icon-grid">
        ${r.map(({item:m,equipped:A})=>{const H=re[m.rarity],p=u?.id===m.id;return`
              <button
                type="button"
                class="compact-icon-tile${p?" is-selected":""}"
                data-pick-forge="${m.id}"
                style="border-color:${p?"#ffe07d":H.color};"
                title="${i(m.name)}${m.upgradeLevel>0?` +${m.upgradeLevel}`:""}${A?" (Equipped)":" (Bag)"}"
              >
                <img src="${de(m.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${A?'<span class="compact-tile-key">EQ</span>':""}
                ${m.upgradeLevel>0?`<span class="compact-tile-upg">+${m.upgradeLevel}</span>`:""}
                ${Je(m,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${c}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${f}</strong></span>
    </div>
    ${C}
    ${$}
    ${G}
    ${L}
    ${B}
  `,Fe(e,"forge");const F=e.querySelector("#forge-charm-toggle"),U=e.querySelector("#scroll-charm-toggle");F?.addEventListener("change",()=>s.onToggleSafeCharm(F.checked)),U?.addEventListener("change",()=>s.onToggleSafeCharm(U.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{u&&s.send({type:"upgrade_item",itemId:u.id,useSafeCharm:!!(F?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{u&&(Xe=null,s.send({type:"forge_reforge_item",itemId:u.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(u){if(Xe!==u.id){Xe=u.id,Os(e,s);return}Xe=null,s.send({type:"forge_salvage_item",itemId:u.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(m=>{m.addEventListener("click",()=>{if(!u)return;Xe=null;const A=m.dataset.forgeImbue;A&&s.send({type:"forge_imbue_rune",itemId:u.id,runeTemplateId:A})})});const Q=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(m=>{m.addEventListener("click",()=>{const A=m.dataset.inspectScroll;d.activeEquipTooltipOwner==="forge"&&d.activeEquipTooltipKey===`forge-scroll:${A}`?x("forge"):Q?.(A,m)})}),e.querySelectorAll("[data-apply-scroll]").forEach(m=>{m.addEventListener("click",()=>{if(!u)return;const A=m.dataset.applyScroll;A&&s.send({type:"apply_scroll",itemId:u.id,scrollTemplateId:A,useSafeCharm:!!(U?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(m=>{m.addEventListener("click",()=>{Xe=null,x("forge"),s.onSelectForgeItem(m.dataset.pickForge)})}),o&&d.activeEquipTooltipOwner==="forge"&&d.inspectedForgeScrollId&&Q){const m=e.querySelector(`[data-inspect-scroll="${d.inspectedForgeScrollId}"]`);m?Q(d.inspectedForgeScrollId,m):x("forge")}}const Et={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},ft='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Bt(e,s){const{player:t,compactPhone:o,abilitiesTab:r}=s,c=pt[t.classId],f=Et[t.classId],u=$t(t),k=t.subClass?xe[t.subClass]:null,C=Math.max(0,Math.floor(t.unspentSp??0)),$=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${r==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Action Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${r==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Skill Tree${C>0?` <span class="tab-badge">${C}</span>`:""}
      </button>
    </div>
  `;if(r==="tree"){io(e,s,$);return}d.activeEquipTooltipOwner==="spells"&&d.activeEquipTooltipKey?.startsWith("tree-node:")&&x("spells");const L=aa(),B=As(t.classId),G=oa(t.classId,t.subClass),F=[...L,...B,...G],U=la(t),Q=ia(t),m=na(t),A=ra(t),H=Q?Q.id:U.id,p=A?ze(A.id)??tt(m.id):tt(m.id),S=A?A.name:m.name,y=Yt(t.classId,t.subClass),b=Da(t),a=Math.max(0,Math.min(b.length-1,t.activeActionBar??0)),h=Math.max(0,Math.min(b.length-1,s.selectedActionBarIdx)),_=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),q=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:ca(t.classId,t.level,t.subClass,u),n=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,l=n!==null,v=!l&&!!d.selectingMainAttackSlot,E=l?q[n]:b[h]?.[_]??"",P=w=>{const K=w.jobTier??(w.classId==="beginner"?0:w.requiredSubClass?2:1);return K===1&&u<1?`1st Job (${c.name}) • Lv.${w.unlockLevel}`:K===2&&!t.subClass?`2nd Job • Lv.${me}`:w.requiredSubClass&&w.requiredSubClass!==t.subClass?`${xe[w.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${w.unlockLevel}`},T=w=>w.jobTier===1&&u<1?`1st Job (${c.name}) • Lv.${w.unlockLevel}`:w.jobTier===2&&!t.subClass?`2nd Job • Lv.${me}`:w.requiredSubClass&&w.requiredSubClass!==t.subClass?`${xe[w.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${w.unlockLevel}`,J=w=>w===0?"Starter":w===1?"1st Job":"2nd Job",N=w=>ut(w)?'<span class="spell-role-tag tag-move">Dodge / Move</span>':w.isSpammable?'<span class="spell-role-tag tag-spam">Main OK</span>':w.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':w.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':w.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",W=w=>w.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${xe[w.requiredSubClass].color}88; color:${xe[w.requiredSubClass].color}">${i(xe[w.requiredSubClass].name)}</span>`:"",z=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:y.filter(w=>w.jobTier===0),spells:L},{key:"job1",title:`1st Job — ${c.name}`,subtitle:`Lv.${$e}–29`,accent:c.accentColor,statusHtml:u>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=$e?`<span class="ab-job-pill is-ready-instructor" title="Visit ${i(f.name)} inside Valenhold's ${i(f.hall)} to advance!">Visit ${i(f.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${$e} Required</span>`,basicAttacks:y.filter(w=>w.jobTier===1),spells:B},{key:"job2",title:`2nd Job — ${k?k.name:"Specialization"}`,subtitle:`Lv.${me}+`,accent:k?k.color:"#facc15",statusHtml:k?'<span class="ab-job-pill is-unlocked">Mastered</span>':u>=1&&t.level>=me?`<span class="ab-job-pill is-ready-instructor" title="Visit ${i(f.name)} inside Valenhold's ${i(f.hall)} to choose your 2nd Job!">Visit ${i(f.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${me} Required</span>`,basicAttacks:y.filter(w=>w.jobTier===2),spells:G}],ce=b.map((w,K)=>{const R=!l&&K===h,O=K===a,oe=(s.actionBarNames?.[K]??"").trim(),j=oe?`${K+1}·${oe}`:`Bar ${K+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${R?" is-selected":""}"
          data-select-bar-tab="${K}"
          title="${O?"Currently active in combat":`Edit Bar ${K+1}`}"
        >
          ${O?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${i(j)}</span>
        </button>`}).join(""),ie=b[h]??["","",""],V=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${v?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to change your main spammable attack"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${p.bg2}, ${p.bg} 82%); border-color:${p.rim}; color:${p.fg};">${p.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${i(p.short)}</strong>
      </span>
    </button>
  `,ee=[0,1,2].map(w=>{const K=ie[w]??"",R=ze(K),O=!v&&!l&&w===_,oe=R?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${R.bg2}, ${R.bg} 82%); border-color:${R.rim}; color:${R.fg};">${R.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${g.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${O?" selected":""}"
          data-select-slot="${h}:${w}"
        >
          ${oe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Slot ${w+1}</span>
            <strong class="ab-dock-slot-name">${R?i(R.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),be=[0,1].map(w=>{const K=q[w]??"",R=ze(K),O=n===w,oe=R?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${R.bg2}, ${R.bg} 82%); border-color:${R.rim}; color:${R.fg};">${R.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${g.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${O?" selected":""}"
          data-select-move-slot="${w}"
          title="Always ready next to Main Attack across all bars"
        >
          ${oe}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">Move ${w+1}</span>
            <strong class="ab-dock-slot-name">${R?i(R.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),le=(s.actionBarNames?.[h]??"").trim(),pe=d.confirmDeleteBarIdx===h,qe=`
    <div class="ab-bars-dock">
      <div class="ab-dock-bar-tabs">
        ${ce}
        ${b.length<os?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Create another action bar">+ Add Bar</button>':""}
        <span class="ab-dock-tab-actions">
          ${!l&&h!==a?`<button type="button" class="ab-dock-action-activate" data-activate-bar="${h}">Set Active</button>`:""}
          ${!l&&b.length>1?`<button type="button" class="ab-dock-action-del${pe?" is-confirm":""}" data-remove-bar="${h}" title="Delete Bar ${h+1}">${pe?"Confirm Del?":"Del Bar"}</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row" aria-label="Main Attack and Combat Bar Slots">
        ${V}
        ${ee}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Dodge and Movement Slots">
        <span class="ab-dock-move-label" title="Always stays active next to Main Attack when you switch bars">DODGE</span>
        ${be}
      </div>
    </div>
  `,ne=l?"is-move":v?"is-main":"is-slot",Se=l?`Move ${n+1}`:v?"MAIN":`Bar ${h+1} · Slot ${_+1}`,We=l?"Tap a Dodge skill":v?"Tap a Main Attack":"Tap ability below",lt=l&&E?`<button type="button" class="ab-sticky-clear-btn" data-clear-move-slot="${n}">Clear Move ${n+1}</button>`:!v&&!l&&E?`<button type="button" class="ab-sticky-clear-btn" data-bind-entry="">Clear Slot ${_+1}</button>`:"",ge=`
    <div class="ab-target-sticky">
      <span class="ab-target-pill ${ne}">${i(Se)}</span>
      <span class="ab-target-text">${i(We)}</span>
      <span class="ab-target-actions">
        ${lt}
        <button type="button" class="ab-sticky-top-btn" id="btn-scroll-bars-top" title="Scroll back up to Action Bars">↑ Bars</button>
      </span>
    </div>
  `,_e=Oa();if(o){const w=(O,oe)=>{const j=O.startsWith("basic:")?Ts[O.slice(6)]??null:null,D=j?null:F.find(te=>te.id===O)??null,X=!j&&!D?_e.find(te=>te.id===O)??null:null;if(!j&&!D&&!X)return;d.inspectedSpellEntryId=O;let Y="",ue="#e5b864",ve="Ability Details";if(j){const te=xt(t,j),Z=tt(j.id),se=H===j.id,we=j.range<=2.2?"Melee":`Ranged (${j.range})`;ue=se?"#4ade80":Z.rim,ve=j.name,Y=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Z.bg2}, ${Z.bg} 82%); border-color:${Z.rim}; color:${Z.fg};">${Z.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?Z.rim:"var(--ink-muted)"}">${i(j.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">${we} • ${Math.round(j.powerMultiplier*100)}% dmg</span>
                ${W(j)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${i(j.description)}</div>
          <div class="equip-tooltip-actions">
            ${se?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':te?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${j.id}">Set as Main Attack</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${i(T(j))}</span>`}
          </div>`}else if(D){const te=It(t,D),Z=ze(D.id),se=Ta(t,D),we=se.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${i(se.shortBadge)}</span>`:`<span class="spell-role-tag ${se.ok?"tag-weapon":"tag-weapon-missing"}">${se.ok?i(se.shortBadge):`Needs ${i(se.shortBadge)}`}</span>`,ke=!v&&!l&&E===D.id,Be=ls(D),kt=ut(D),Qe=H===D.id,Ke=n!==null?n:q[0]&&!q[1]?1:0,St=q[Ke]===D.id;ue=Qe?"#4ade80":St?"#5eead4":Z.rim,ve=D.name;const Fs=D.cooldownMs<1e3?`${(D.cooldownMs/1e3).toFixed(2)}s`:`${(D.cooldownMs/1e3).toFixed(1)}s`,Qs=D.mpCost>0?`${D.mpCost} MP`:"No MP";Y=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Z.bg2}, ${Z.bg} 82%); border-color:${Z.rim}; color:${Z.fg};">${Z.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?Z.rim:"var(--ink-muted)"}">${i(D.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${Qs} • ${Fs} CD</span>
                ${we}${W(D)}${N(D)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${i(D.description)}${!se.ok&&se.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${i(se.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${te?`${kt?`<button type="button" class="${l?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${Ke}:${D.id}">
                           ${St?`In Move ${Ke+1} ✓`:`Put in Move ${Ke+1}`}
                         </button>`:l?'<span class="item-rarity-pill" style="color:#99f6e4;">Dodge / Move skills only for Move 1 &amp; 2</span>':""}${Be?Qe?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="${v?"btn-primary":"btn-secondary"} btn-xs" data-tt-set-basic="${D.id}">${v?"Set as Main Attack":"Set as Main"}</button>`:""}${l?"":`<button type="button" class="${Be&&v?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${D.id}">
                           ${ke?`In Slot ${_+1} ✓`:`Put in Slot ${_+1}`}
                         </button>`}`:`<span class="item-rarity-pill" style="color:#fca5a5;">${i(P(D))}</span>`}
          </div>`}else if(X){const te=X.itemId?Qt(t,X.itemId):0,Z=X.itemId?ae[X.itemId]:void 0,se=!l&&E===X.id;ue=X.rim,ve=X.name,Y=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${X.rim}">${i(X.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${te}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${i(Z?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${X.id}">
              ${se?`In Slot ${_+1} ✓`:`Put in Slot ${_+1}`}
            </button>
          </div>`}He({owner:"spells",key:`spell:${O}`,anchorEl:oe,html:Y,borderColor:ue,preferredSide:"right",ariaLabel:ve,bindEvents:te=>{te.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),te.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const Z=te.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;Z&&(d.confirmDeleteBarIdx=null,s.send({type:"set_basic_attack",attackId:Z}),x("spells"))}),te.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const Z=te.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[se,we]=Z.split(":"),ke=Number(se)===1?1:0;if(we){d.confirmDeleteBarIdx=null;const Be=[q[0],q[1]];Be[ke]=we,s.send({type:"set_movement_slots",movementSlots:Be}),x("spells")}}),te.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const Z=b.map(se=>[...se]);if(Z[h][_]=O,s.send({type:"set_action_bars",actionBars:Z,activeActionBar:a}),x("spells"),O){const se=Z[h].findIndex((we,ke)=>!we&&ke!==_);se!==-1&&s.onSelectActionSlot(h,se)}})}})},K=z.map(O=>{const oe=O.basicAttacks.map(D=>{const X=xt(t,D),Y=tt(D.id),ue=H===D.id,ve=`basic:${D.id}`,te=d.activeEquipTooltipOwner==="spells"&&d.inspectedSpellEntryId===ve,Z=D.range<=2.2?"Melee":"Ranged";return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${te?" is-selected":""}${ue?" is-bound":""}${!X||l?" is-dimmed":""}"
                data-inspect-spell="${ve}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${i(D.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">${ue?"MAIN ✓":"MAIN"}</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${Y.bg2}, ${Y.bg} 82%); border-color:${Y.rim}; color:${Y.fg};">${Y.iconSvg}</span>
                <span class="compact-orb-label">${i(Y.short)}</span>
                <span class="compact-orb-sub">${ue?"Active":X?Z:`Lv.${D.unlockLevel}`}</span>
              </button>`}).join(""),j=O.spells.map(D=>{const X=It(t,D),Y=ze(D.id),ue=H===D.id,ve=q.indexOf(D.id),te=ie.indexOf(D.id),Z=ue||ve!==-1||te!==-1,se=d.activeEquipTooltipOwner==="spells"&&d.inspectedSpellEntryId===D.id,we=!X||l&&!ut(D),ke=ue?'<span class="compact-orb-main-tag">MAIN</span>':ve!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">MOVE ${ve+1}</span>`:te!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${te+1}</span>`:ut(D)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">DODGE</span>':D.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">MAIN OK</span>':"",Be=X?ue?"Main":ve!==-1?`Move ${ve+1}`:D.mpCost>0?`${D.mpCost} MP`:"Free":`Lv.${D.unlockLevel}`;return`
              <button
                type="button"
                class="compact-orb-tile${se?" is-selected":""}${Z?" is-bound":""}${we?" is-dimmed":""}"
                data-inspect-spell="${D.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${i(D.name)}"
              >
                ${ke}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${Y.bg2}, ${Y.bg} 82%); border-color:${Y.rim}; color:${Y.fg};">${Y.iconSvg}</span>
                <span class="compact-orb-label">${i(Y.short)}</span>
                <span class="compact-orb-sub">${Be}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${O.key}">
            <div class="ab-job-section-head" style="border-left-color:${O.accent};">
              <div>
                <strong style="color:${O.accent}">${i(O.title)}</strong>
                <span class="ab-job-section-sub">${i(O.subtitle)}</span>
              </div>
              ${O.statusHtml}
            </div>
            <div class="compact-orb-grid">${oe}${j}</div>
          </div>`}).join(""),R=_e.map(O=>{const oe=O.itemId?Qt(t,O.itemId):0,j=ie.indexOf(O.id);return`
          <button
            type="button"
            class="compact-orb-tile${d.activeEquipTooltipOwner==="spells"&&d.inspectedSpellEntryId===O.id?" is-selected":""}${j!==-1?" is-bound":""}${oe===0||l?" is-dimmed":""}"
            data-inspect-spell="${O.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${i(O.name)}"
          >
            ${j!==-1?`<span class="compact-orb-main-tag" style="background:#166534;color:#dcfce7;">SLOT ${j+1}</span>`:""}
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${O.bg2}, ${O.bg} 82%); border-color:${O.rim}; color:${O.fg};">${O.iconSvg}</span>
            <span class="compact-orb-label">${i(O.short)}</span>
            <span class="compact-orb-sub">×${oe}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${$}
      ${qe}
      ${ge}
      ${K}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${R}</div>
      </div>
    `,Fe(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(O=>{O.addEventListener("click",()=>{const oe=O.dataset.inspectSpell;d.activeEquipTooltipOwner==="spells"&&d.activeEquipTooltipKey===`spell:${oe}`?x("spells"):w(oe,O)})}),d.activeEquipTooltipOwner==="spells"&&d.inspectedSpellEntryId){const O=e.querySelector(`[data-inspect-spell="${d.inspectedSpellEntryId}"]`);O?w(d.inspectedSpellEntryId,O):x("spells")}}else{const w=z.map(R=>{const O=R.basicAttacks.map(j=>{const D=xt(t,j),X=tt(j.id),Y=H===j.id,ue=D?Y?"Active Main Button ✓":`Set Main • Range ${j.range}t`:T(j);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${Y?" bound-here":""}${!D||l?" locked":""}"
                data-set-basic-attack="${j.id}"
                ${D&&!Y&&!l?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${D?X.rim:"var(--ink-muted)"}">${i(j.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${W(j)}</strong>
                    <span class="item-rarity-pill">${i(ue)}</span>
                  </span>
                  <span class="ab-palette-desc">${i(j.description)}</span>
                </span>
              </button>
            `}).join(""),oe=R.spells.map(j=>{const D=It(t,j),X=ze(j.id),Y=!v&&!l&&E===j.id,ue=H===j.id,ve=ls(j),te=ut(j),Z=q.indexOf(j.id),se=n??0,we=l&&q[n]===j.id,ke=!Y&&b.some(St=>St.includes(j.id)),Be=j.cooldownMs<1e3?`${(j.cooldownMs/1e3).toFixed(2)}s`:`${(j.cooldownMs/1e3).toFixed(1)}s`,kt=D?ue?"On Main Button ✓":Z!==-1?`On Move ${Z+1} ✓`:Y?"Bound Here":ke?"Bound":`${j.mpCost} MP • ${Be}`:P(j),Qe=l&&te?`data-bind-move-entry="${n}:${j.id}"`:v&&ve?`data-set-basic-attack="${j.id}"`:`data-bind-entry="${j.id}"`,Ke=!D||l&&!te;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${Y||we||v&&ue?" bound-here":""}${Ke?" locked":""}"
                  ${Qe}
                  ${Ke?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${D?X.rim:"var(--ink-muted)"}">${i(j.name)} ${W(j)}${N(j)}</strong>
                      <span class="item-rarity-pill">${i(kt)}</span>
                    </span>
                    <span class="ab-palette-desc">${i(j.description)}</span>
                  </span>
                </button>
                ${D&&te?`<button type="button" class="ab-set-main-mini${q[se]===j.id?" is-active":""}" data-bind-move-entry="${se}:${j.id}" ${q[se]===j.id?"disabled":""}>${q[se]===j.id?`M${se+1} ✓`:`Set M${se+1}`}</button>`:D&&ve?`<button type="button" class="ab-set-main-mini${ue?" is-active":""}" data-set-basic-attack="${j.id}" ${ue?"disabled":""}>${ue?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${R.key}">
            <div class="ab-job-section-head" style="border-left-color:${R.accent};">
              <div>
                <strong style="color:${R.accent}">${i(R.title)}</strong>
                <span class="ab-job-section-sub">${i(R.subtitle)}</span>
              </div>
              ${R.statusHtml}
            </div>
            <div class="ab-palette-list">${O}${oe}</div>
          </div>`}).join(""),K=_e.map(R=>{const O=R.itemId?Qt(t,R.itemId):0,oe=R.itemId?ae[R.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!v&&!l&&E===R.id?" bound-here":""}${l?" locked":""}"
            data-bind-entry="${R.id}"
            ${l?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${R.bg2}, ${R.bg} 82%); border-color:${R.rim}; color:${R.fg};">${R.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${R.rim}">${i(R.name)}</strong>
                <span class="item-rarity-pill">×${O}</span>
              </span>
              <span class="ab-palette-desc">${i(oe?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${$}
      ${qe}
      ${ge}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${l?`Put in Move ${n+1} (Dodge / Move Skills Only)`:v?`Set Main Attack Button (Active: ${i(S)} • ${J(U.jobTier)})`:`Put in Bar ${h+1} · Slot ${_+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${h}"
              maxlength="12"
              placeholder="Name Bar ${h+1}..."
              value="${i(le)}"
              aria-label="Label for Action Bar ${h+1}"
            />
          </div>
        </div>
        ${w}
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
    `}e.querySelectorAll("[data-abilities-tab]").forEach(w=>{w.addEventListener("click",()=>{d.confirmDeleteBarIdx=null,x("spells");const K=w.dataset.abilitiesTab;K&&s.onSetAbilitiesTab(K)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(w=>{w.addEventListener("click",()=>{const K=Number(w.dataset.selectBarTab);d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,s.onSelectActionSlot(K,_)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{d.selectingMainAttackSlot=!0,d.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null),x("spells"),Bt(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(w=>{w.addEventListener("click",()=>{d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null;const[K,R]=w.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(K,R)})}),e.querySelectorAll("[data-select-move-slot]").forEach(w=>{w.addEventListener("click",()=>{d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,x("spells");const K=Number(w.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(K)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(w=>{w.addEventListener("click",()=>{d.confirmDeleteBarIdx=null;const K=Number(w.dataset.clearMoveSlot)===1?1:0,R=[q[0],q[1]];R[K]="",s.send({type:"set_movement_slots",movementSlots:R})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(w=>{w.addEventListener("click",()=>{d.confirmDeleteBarIdx=null;const K=w.dataset.bindMoveEntry??"",[R,O]=K.split(":"),oe=Number(R)===1?1:0;if(O){const j=[q[0],q[1]];j[oe]=O,s.send({type:"set_movement_slots",movementSlots:j})}})}),e.querySelectorAll("[data-activate-bar]").forEach(w=>{w.addEventListener("click",()=>{const K=Number(w.dataset.activateBar);d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,s.onSelectActionSlot(K,0),s.send({type:"set_active_action_bar",index:K})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(b.length>=os)return;d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null;const w=[...b.map(R=>[...R]),["","",""]],K=w.length-1;s.onSelectActionSlot(K,0),s.send({type:"set_action_bars",actionBars:w,activeActionBar:a})}),e.querySelector("#btn-scroll-bars-top")?.addEventListener("click",()=>{(e.closest(".rpg-window-scroll")??e).scrollTo({top:0,behavior:"smooth"})}),e.querySelectorAll("[data-remove-bar]").forEach(w=>{w.addEventListener("click",()=>{if(b.length<=1)return;const K=Number(w.dataset.removeBar);if(d.confirmDeleteBarIdx!==K){d.confirmDeleteBarIdx=K,Bt(e,s);return}d.confirmDeleteBarIdx=null;const R=b.map(oe=>[...oe]).filter((oe,j)=>j!==K),O=Math.min(a,R.length-1);s.onSelectActionSlot(Math.min(h,R.length-1),_),s.send({type:"set_action_bars",actionBars:R,activeActionBar:O})})}),e.querySelectorAll("[data-bind-entry]").forEach(w=>{w.addEventListener("click",()=>{d.selectingMainAttackSlot=!1,d.confirmDeleteBarIdx=null,s.onSelectMovementSlot?.(null);const K=w.dataset.bindEntry??"",R=b.map(O=>[...O]);if(R[h][_]=K,s.send({type:"set_action_bars",actionBars:R,activeActionBar:a}),K){const O=R[h].findIndex((oe,j)=>!oe&&j!==_);O!==-1&&s.onSelectActionSlot(h,O)}})});const Me=new Map;e.querySelectorAll("[data-bar-name]").forEach(w=>{const K=()=>{const R=Number(w.dataset.barName);Number.isFinite(R)&&s.onRenameActionBar(R,w.value.trim().slice(0,12))};w.addEventListener("input",()=>{const R=Number(w.dataset.barName);if(!Number.isFinite(R))return;const O=Me.get(R);O&&window.clearTimeout(O),Me.set(R,window.setTimeout(()=>{Me.delete(R),K()},350))}),w.addEventListener("change",()=>{const R=Number(w.dataset.barName),O=Me.get(R);O&&(window.clearTimeout(O),Me.delete(R)),K()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(w=>{w.addEventListener("click",()=>{const K=w.dataset.setBasicAttack;K&&s.send({type:"set_basic_attack",attackId:K})})})}function io(e,s,t){const{player:o}=s,r=pt[o.classId],c=Et[o.classId],f=Math.max(0,Math.floor(o.unspentSp??0)),u=$t(o),k=o.subClass?xe[o.subClass]:null,C=o.inventory.find(N=>N.templateId==="sp_reset_scroll");Ms!==o.id&&(Ms=o.id,nt=null);const $=u<1,L=u<2||!k,B=L?$?0:1:2,G=nt??B,F=G>B?B:G;nt!==null&&nt>B&&(nt=B),d.activeEquipTooltipOwner==="spells"&&d.activeEquipTooltipKey&&!d.activeEquipTooltipKey.startsWith("tree-node:")&&x("spells");const U=Nt(o.classId,0),Q=Nt(o.classId,1),m=Nt(o.classId,2,o.subClass),A=[...U,...Q,...m],H=F===0?U:F===1?Q:m,p=Ea(o.classId,o.subClass),S=Ot(o,0),y=Dt(o.classId,0),b=Ot(o,1),a=Dt(o.classId,1),h=Ot(o,2),_=k?Dt(o.classId,2,k.id):14,q=$?{blocked:!1}:Ft(o,1),n=L?{blocked:!1}:Ft(o,2),l=Ft(o,F),v=(N,W)=>{const z=p.find(w=>w.id===N);if(!z)return;const ce=A.find(w=>w.id===z.branchId),ie=ce?.accent??"#f2c15a",V=ks(z.id,ie),ee=Ue(o,z.id),be=hs(o,z.id),le=ee>=z.maxRank,pe=z.exclusiveGroup?p.find(w=>w.id!==z.id&&w.exclusiveGroup===z.exclusiveGroup):void 0,qe=!!(pe&&ee===0&&Ue(o,pe.id)>0),ne=vs(o,z.branchId),Se=z.kind==="mutator"?"MUTATOR RUNE":z.kind==="passive"?"PASSIVE":"MASTERY",We=Array.from({length:z.maxRank},(w,K)=>`<span class="rank-pip${K<ee?" filled":""}"></span>`).join(""),ge=z.kind==="mastery"||z.reqBranchPoints===0?Bs[z.spellId??ce?.spellId??""]??null:null,_e=ge?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${ge.mpCost>0?`${ge.mpCost} MP`:"0 MP"} • ${(ge.cooldownMs/1e3).toFixed(1)}s CD${ge.range>0?` • ${ge.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${i(ge.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";d.inspectedTreeNodeId=N;const Me=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${z.kind}" style="--node-bg:${V.bg}; --node-bg2:${V.bg2}; --node-rim:${V.rim}; --node-fg:${V.fg};">
          ${V.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${ie}">${i(z.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${z.kind==="mutator"?"#f4b860":z.kind==="passive"?"#7dd3fc":"#fde68a"};">${Se}</span>
            <span class="item-rarity-pill">Rank ${ee}/${z.maxRank}</span>
            ${ce?`<span class="item-rarity-pill">${i(ce.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${We}</div>
        <span class="tree-tt-req${ne>=z.reqBranchPoints?" is-met":""}">${z.reqBranchPoints>0?`1 pt/rank • Req ${z.reqBranchPoints} pt${z.reqBranchPoints===1?"":"s"} (${ne}/${z.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${_e}
      <div class="equip-tooltip-stats">${i(z.description)}</div>
      ${pe?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${i(pe.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${le?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':qe?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':be.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${z.id}">${z.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${f} left)`}</button>`:`<span class="tree-tt-lock-reason">${i(be.reason??"Requirements not met")}</span>`}
      </div>`;He({owner:"spells",key:`tree-node:${N}`,anchorEl:W,html:Me,borderColor:le?"#4ade80":ie,preferredSide:"right",ariaLabel:z.name,bindEvents:w=>{w.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),w.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:z.id})})}})},E=H.map(N=>{const W=vs(o,N.id),z=Ba(N.id),ce=p.filter(Y=>Y.branchId===N.id),ie=ce.find(Y=>Y.kind==="mastery"),V=ce.filter(Y=>Y.kind==="mutator"),ee=V[0],be=V[1],le=ce.find(Y=>Y.kind==="passive"),pe=N.jobTier>u,qe=!!(N.requiredSubClass&&N.requiredSubClass!==o.subClass),ne=(N.unlockLevel??1)>o.level,Se=pe||qe||ne||l.blocked,We=pe?`<span class="branch-pts-pill is-locked">${N.jobTier===1?"1st Job":"2nd Job"}</span>`:qe&&N.requiredSubClass?`<span class="branch-pts-pill is-locked">${i(xe[N.requiredSubClass].badge)}</span>`:ne?`<span class="branch-pts-pill is-locked">Lv.${N.unlockLevel}</span>`:`<span class="branch-pts-pill${W>=z?" is-maxed":""}">${W}/${z}</span>`,lt=ie?Ue(o,ie.id):0,ge=ee?Ue(o,ee.id):0,_e=be?Ue(o,be.id):0,Me=le?Ue(o,le.id):0,w=lt>0?"is-active":"is-locked",K=ge>0?"is-active":_e>0?"is-rival":W>=1?"is-ready":"is-locked",R=_e>0?"is-active":ge>0?"is-rival":W>=1?"is-ready":"is-locked",O=ge>0&&Me>0?"is-active":ge>0&&W>=2?"is-ready":_e>0?"is-rival":"is-locked",oe=_e>0&&Me>0?"is-active":_e>0&&W>=2?"is-ready":ge>0?"is-rival":"is-locked",j=W>=2&&ge===0&&_e===0?Me>0?"is-active":"is-ready":"is-hidden",D=Me>0?"is-active":W>=2?"is-ready":"is-locked",X=(Y,ue,ve)=>{const te=Ue(o,Y.id),Z=hs(o,Y.id),se=te>=Y.maxRank,we=!!Y.exclusiveGroup&&te===0&&p.some(Qe=>Qe.id!==Y.id&&Qe.exclusiveGroup===Y.exclusiveGroup&&Ue(o,Qe.id)>0),ke=ks(Y.id,N.accent),Be=d.activeEquipTooltipOwner==="spells"&&d.inspectedTreeNodeId===Y.id;return`
          <button
            type="button"
            class="tree-node-btn ${se?"is-maxed":we?"is-rival-locked":te>0?Z.ok?"is-invested is-available":"is-invested":Z.ok?"is-available":"is-locked"}${Be?" is-selected":""}"
            data-tree-node="${Y.id}"
            data-node-kind="${Y.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${ue}%; top:${ve}%; --node-bg:${ke.bg}; --node-bg2:${ke.bg2}; --node-rim:${ke.rim}; --node-fg:${ke.fg}; --branch-accent:${N.accent};"
            title="${i(Y.name)} (${te}/${Y.maxRank})"
            aria-label="${i(Y.name)} (${te}/${Y.maxRank})"
            ${l.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${Y.kind}">
              ${ke.iconSvg}
              ${Z.ok&&!se?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${we?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${te}/${Y.maxRank}</span>
            </span>
            <span class="tree-node-label">${i(ke.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${Se?" is-branch-locked":""}" style="--branch-accent:${N.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${N.accent}">${i(N.name)}</strong>
            ${We}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${w}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${K}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${R}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${j}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${O}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${oe}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${D}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${ie?X(ie,50,16.5):""}
            ${ee?X(ee,25,49):""}
            ${be?X(be,75,49):""}
            ${le?X(le,50,81):""}
          </div>
        </div>`}).join(""),P=H.length<=2||H.length===4?" is-cols-2":"",T=F===0?"Starter Trees (Lv.1–9) • 20 pts max":F===1?`${r.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${k?k.name:"2nd Job"} Trees (Lv.30+) • ${_} pts max`,J=l.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${ft}</div>
          <div class="ability-tree-gate-title">${i(l.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${i(l.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${l.requiredTier??0}">
            Go to ${i(l.requiredTierLabel??"Beginner")} Abilities (${l.remaining} left)
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${f}</strong></div>
          <div class="talents-banner-sub">${i(T)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${C?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${C.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${F===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${S}/${y}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${F===1?" active":""}${$?" is-tier-locked":q.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${$?`disabled aria-disabled="true" title="Unlock 1st Job (${i(r.name)}) at Lv.${$e} via ${i(c.shortName)} in ${i(c.hall)}"`:q.blocked?`title="${i(q.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${$?`${ft}Lv.${$e}`:q.blocked?`${ft}${b}/${a}`:`${b}/${a}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${F===2?" active":""}${L?" is-tier-locked":n.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${L?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${me} via ${i(c.shortName)} in ${i(c.hall)}"`:n.blocked?`title="${i(n.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${L?`${ft}Lv.${me}`:n.blocked?`${ft}${h}/${_}`:`${h}/${_}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${l.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${P}"${l.blocked?' aria-hidden="true"':""}>${E}</div>
        ${J}
      </div>
    </div>
  `,Fe(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(N=>{N.addEventListener("click",()=>{x("spells");const W=N.dataset.abilitiesTab;W&&s.onSetAbilitiesTab(W)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(N=>{N.addEventListener("click",()=>{if(N.disabled)return;const W=N.dataset.treeTier??N.dataset.gotoTreeTier,z=Number(W);z>B||(x("spells"),(z===0||z===1||z===2)&&(nt=z,Bt(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{C&&(x("spells"),s.send({type:"use_item",itemId:C.id}))}),l.blocked){x("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(N=>{N.addEventListener("click",()=>{const W=N.dataset.treeNode;W&&(d.activeEquipTooltipOwner==="spells"&&d.activeEquipTooltipKey===`tree-node:${W}`?x("spells"):v(W,N))})}),d.activeEquipTooltipOwner==="spells"&&d.inspectedTreeNodeId){const N=e.querySelector(`[data-tree-node="${d.inspectedTreeNodeId}"]`);N?v(d.inspectedTreeNodeId,N):x("spells")}}function vt(e,s){const{player:t,compactPhone:o}=s,r=t.buybackItems??[],c=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${gt==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${gt==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${r.length})</button>
    </div>`,f=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(k=>{k.addEventListener("click",()=>{const C=k.dataset.merchantTab==="buyback"?"buyback":"stock";C!==gt&&(gt=C,x("merchant"),vt(e,s))})})};if(gt==="buyback"){const k=r.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:r.map(C=>{const $=C.item,L=re[$.rarity],B=t.gold>=C.soldPrice,G=$.kind==="equipment"?De($):{},F=$.kind==="equipment"?Ee(G):i($.description),U=$.upgradeLevel>0?` +${$.upgradeLevel}`:"",Q=$.quantity>1?` ×${$.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${L.color}66;">
                  ${Ce($.templateId,$.rarity,{upgradeLevel:$.upgradeLevel,quantity:$.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${L.color};">${i($.name)}${U}${Q}</span>
                      <span class="item-card-pills">
                        ${Re($,t)}
                        <span class="gold-pill">${C.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${F}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${$.id}" ${B?"":"disabled"}>
                        Buy Back (${C.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${c}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${ht(t,o)}
      </div>
      ${yt(t)}
      <div class="shop-grid">${k}</div>
    `,f(),Ct(e,s,()=>vt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(C=>{C.addEventListener("click",()=>{const $=C.dataset.buybackId;$&&s.send({type:"buyback_item",itemId:$})})});return}if(o){eo(e,s,"merchant",as,`${c}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${ht(t,!0)}
      </div>${yt(t)}`,()=>vt(e,s),!1),f();return}const u=as.map(k=>{const C=ae[k.templateId],$=k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common",L=Wt(k.templateId),B=!!(L&&!Kt(t,L)),G=L?Is[L]:null,F=C.kind==="equipment"&&C.slot&&C.baseStats?st(t,C.baseStats,C.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${B?" shop-item-locked":""}">
        ${Ce(k.templateId,$,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${i(C.name)}</span>
            <span class="item-card-pills">
              ${Re(C,t)}
              <span class="gold-pill">${k.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${i(C.description)}</div>
          ${F}
          ${B&&G?`<div class="quest-lock-note">${I("lock","px-icon-xs")} Quest Required: <strong>${i(G.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${k.templateId}" ${B||t.gold<k.price?"disabled":""}>
              ${B?`${I("lock","px-icon-xs")} Quest Locked`:`Buy (${k.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${c}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${ht(t,!1)}
    </div>
    ${yt(t)}
    <div class="shop-grid">${u}</div>
  `,f(),Ct(e,s,()=>vt(e,s)),e.querySelectorAll("[data-buy]").forEach(k=>{k.addEventListener("click",()=>s.send({type:"buy_item",templateId:k.dataset.buy}))})}function Ds(e,s){const t=Math.round(s.minimapScale*100),o=Math.round(s.musicVolume*100),r=Math.round(s.sfxVolume*100),f=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-l.scale)<.03?" active":""}" data-minimap-preset="${l.scale}" ${s.showMinimap?"":"disabled"}>${l.label}</button>`).join(""),k=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-l.vol)<.04?" active":""}" data-music-preset="${l.vol}" ${s.musicEnabled?"":"disabled"}>${l.label}</button>`).join(""),$=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-l.vol)<.04?" active":""}" data-sfx-preset="${l.vol}" ${s.soundEnabled?"":"disabled"}>${l.label}</button>`).join("");e.innerHTML=`
    <div class="settings-summary-card">
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Zone Background Music</strong>
          <span class="settings-toggle-desc">Whimsical area-themed music that crossfades as you travel between towns, lakes, forests, mines, ruins, and dungeons.</span>
          <span class="music-now-playing-pill">♪ Now Playing: <strong>${i(s.currentTrackTitle)}</strong> — ${i(s.currentTrackVibe)}</span>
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
          ${["common","uncommon","rare","epic"].map(l=>{const v=s.player.lootSettings?.minLootRarity??"common",E=l==="common"?"All":`${re[l].label}+`;return`<button type="button" class="settings-preset-btn${v===l?" active":""}" data-loot-filter="${l}">${E}</button>`}).join("")}
        </div>
      </div>
      <div class="settings-toggle-row">
        <div class="settings-toggle-info">
          <strong>Camera Zoom</strong>
          <span class="settings-toggle-desc">Adjust battlefield camera scale (100%, 125%, 82%).</span>
        </div>
        <button id="modal-btn-zoom" type="button" class="btn-secondary">${i(s.zoomLabel)}</button>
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
          ${Tt.filter(l=>ss(s.player,l.id)).length} / ${Tt.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${Tt.map(l=>{const v=ss(s.player,l.id),E=(s.player.damageSkin??"classic")===l.id;return`
            <button
              type="button"
              class="damage-skin-tile${E?" is-active":""}${v?"":" is-locked"}"
              data-damage-skin="${l.id}"
              ${v?"":"disabled"}
              title="${i(v?l.tagline:`Locked: ${l.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${l.hitColor}; font-family:${l.fontFamily}; text-shadow: 0 1px 0 ${l.critOutline}, 1px 0 0 ${l.critOutline}, -1px 0 0 ${l.critOutline}, 0 -1px 0 ${l.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${l.critColor}; font-family:${l.fontFamily}; text-shadow: 0 2px 0 ${l.critOutline}, 1px 0 0 ${l.critOutline}, -1px 0 0 ${l.critOutline}, 0 -1px 0 ${l.critOutline};">${i(l.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${i(l.name)}</strong>
                <span>${v?E?"Equipped ✓":"Tap to Equip":`${I("lock","px-icon-xs")} ${i(l.unlockLabel)}`}</span>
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
        ${Ja.map(l=>{const v=d.capturingKeybindAction===l.id,E=s.keybinds[l.id]??Ga[l.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${i(l.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${v?" is-capturing":""}"
                data-rebind-action="${l.id}"
                aria-label="Rebind ${i(l.label)}"
              >${v?"Press key...":i(so(E))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const L=e.querySelector("#modal-minimap-size-row"),B=e.querySelector("#modal-minimap-size-value"),G=e.querySelector("#modal-minimap-size-slider"),F=Array.from(e.querySelectorAll("[data-minimap-preset]")),U=(l,v)=>{const E=Math.round(l*100);B&&(B.textContent=`${E}%`),G&&(G.value=String(E),G.disabled=!v),L&&L.classList.toggle("settings-row-disabled",!v),F.forEach(P=>{const T=Number(P.dataset.minimapPreset);P.classList.toggle("active",Math.abs(l-T)<.03),P.disabled=!v})},Q=e.querySelector("#modal-music-vol-row"),m=e.querySelector("#modal-music-vol-value"),A=e.querySelector("#modal-music-vol-slider"),H=Array.from(e.querySelectorAll("[data-music-preset]")),p=(l,v)=>{const E=Math.round(l*100);m&&(m.textContent=`${E}%`),A&&(A.value=String(E),A.disabled=!v),Q&&Q.classList.toggle("settings-row-disabled",!v),H.forEach(P=>{const T=Number(P.dataset.musicPreset);P.classList.toggle("active",Math.abs(l-T)<.04),P.disabled=!v})},S=e.querySelector("#modal-sfx-vol-row"),y=e.querySelector("#modal-sfx-vol-value"),b=e.querySelector("#modal-sfx-vol-slider"),a=Array.from(e.querySelectorAll("[data-sfx-preset]")),h=(l,v)=>{const E=Math.round(l*100);y&&(y.textContent=`${E}%`),b&&(b.value=String(E),b.disabled=!v),S&&S.classList.toggle("settings-row-disabled",!v),a.forEach(P=>{const T=Number(P.dataset.sfxPreset);P.classList.toggle("active",Math.abs(l-T)<.04),P.disabled=!v})};e.querySelector("#modal-toggle-music")?.addEventListener("change",l=>{const v=l.currentTarget.checked;s.onToggleMusic(v);const E=A?Number(A.value)/100:s.musicVolume;p(E,v)}),A?.addEventListener("input",()=>{const l=Number(A.value)/100;s.onChangeMusicVolume(l),p(l,!0)}),H.forEach(l=>{l.addEventListener("click",()=>{const v=Number(l.dataset.musicPreset);s.onChangeMusicVolume(v),p(v,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",l=>{const v=l.currentTarget.checked;s.onToggleMinimap(v);const E=G?Number(G.value)/100:s.minimapScale;U(E,v)}),G?.addEventListener("input",()=>{const l=Number(G.value)/100;s.onChangeMinimapScale(l),U(l,!0)}),F.forEach(l=>{l.addEventListener("click",()=>{const v=Number(l.dataset.minimapPreset);s.onChangeMinimapScale(v),U(v,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",l=>{const v=l.currentTarget.checked;s.onToggleSound(v);const E=b?Number(b.value)/100:s.sfxVolume;h(E,v)}),b?.addEventListener("input",()=>{const l=Number(b.value)/100;s.onChangeSfxVolume(l),h(l,!0)}),a.forEach(l=>{l.addEventListener("click",()=>{const v=Number(l.dataset.sfxPreset);s.onChangeSfxVolume(v),h(v,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",l=>{s.onToggleWeather(l.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",l=>{s.onToggleDayNightCycle(l.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",l=>{s.send({type:"set_loot_settings",autoGoldPickup:l.currentTarget.checked})});const _=Array.from(e.querySelectorAll("[data-loot-filter]"));_.forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.lootFilter;v&&(_.forEach(E=>E.classList.toggle("active",E===l)),s.send({type:"set_loot_settings",minLootRarity:v}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.hudLayout;v&&s.onChangeHudLayout(v)})});const q=Array.from(e.querySelectorAll("[data-ui-font-scale]"));q.forEach(l=>{l.addEventListener("click",()=>{const v=Number(l.dataset.uiFontScale),E=v===1.3?1.3:v===1.15?1.15:1;q.forEach(P=>P.classList.toggle("active",P===l)),s.onChangeUiFontScale(E)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",l=>{s.onToggleReducedShake(l.currentTarget.checked)});const n=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));n.forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.dmgTextScale;v&&(n.forEach(E=>E.classList.toggle("active",E===l)),s.onChangeDamageTextScale(v))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",l=>{s.onToggleColorblindMode(l.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",l=>{s.onToggleLeftHandedHud(l.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",l=>{s.onToggleCombatMeter(l.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",l=>{s.onToggleTapGroundToWalk(l.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.damageSkin;v&&s.send({type:"set_damage_skin",skinId:v})})}),e.querySelectorAll("[data-rebind-action]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.rebindAction;v&&(d.capturingKeybindAction=d.capturingKeybindAction===v?null:v,Ds(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{d.capturingKeybindAction=null,s.onResetKeybinds()})}function no(e,s){const{player:t,questsTab:o,miniEvent:r,serverNow:c}=s,f=ga(t),u=f.totalCount>0?Math.round(f.completedCount/f.totalCount*100):0,k=fa(t.dailyBounties,c),C=va(k),$=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${o==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${f.completedCount}/${f.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${o==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${C>0?` <span class="tab-badge tab-badge-gold">${C}</span>`:""}
      </button>
    </div>`;if(o==="bounties"){const m=k.tasks.every(y=>y.progress>=y.target),A=k.tasks.filter(y=>y.progress>=y.target).length,H={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let p="";if(r){const y=r.state==="active"?Math.max(0,Math.ceil((r.endsAt-c)/1e3)):Math.max(0,Math.ceil((r.nextStartsAt-c)/1e3)),b=Math.floor(y/60),a=String(y%60).padStart(2,"0");p=`
        <div class="mini-event-card${r.state==="active"?" is-live":""}" style="--event-accent:${r.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${r.accentColor};">
              ${I(Qa(r.skill),"px-icon-sm")} ${i(r.name)}
            </strong>
            <span class="mini-event-timer">${r.state==="active"?`LIVE • ${b}:${a}`:`Next in ${b}:${a}`}</span>
          </div>
          <div class="mini-event-desc">${i(r.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${I("pin","px-icon-xs")} ${i(r.zoneName)} • +${r.bonusXpPct}% ${i(r.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const S=k.tasks.map(y=>{const b=H[y.category]??{name:"BOUNTY",color:"#facc15"},a=Math.min(100,Math.round(y.progress/Math.max(1,y.target)*100)),h=y.progress>=y.target&&!y.claimed;return`
          <div class="bounty-card${y.claimed?" is-claimed":h?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${b.color}; border-color:${b.color}66;">${b.name}</span>
              <strong class="bounty-title">${i(y.title)}</strong>
              <span class="bounty-reward-pill">+${y.rewardGold}g • +${y.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${i(y.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${a}%; background:${y.claimed||h?"#4ade80":b.color};"></div>
                </div>
                <span class="bounty-prog-text">${y.progress} / ${y.target}</span>
              </div>
              <button
                type="button"
                class="${h?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${i(y.id)}"
                ${h?"":"disabled"}
              >
                ${y.claimed?"Claimed ✓":h?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${$}
      ${p}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${A}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${i(k.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${I("node_fire","px-icon-xs")} Streak: ${k.streak}d</span>
      </div>
      <div class="bounty-list">${S}</div>
      <div class="bounty-bonus-chest${m&&!k.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${I("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${_t.gold}g • +${_t.xp} XP • ${_t.starlightStones}× Starlight Stone • ${_t.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${m&&!k.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${m&&!k.bonusClaimed?"":"disabled"}
        >
          ${k.bonusClaimed?"Bonus Claimed ✓":m?"Claim Bonus Chest!":`${A}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(y=>{y.addEventListener("click",()=>s.onSetQuestsTab(y.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{r&&(d.selectedWorldMapZoneId=r.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(y=>{y.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:y.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&ns[s.selectedQuestId]){const m=ns[s.selectedQuestId],A=rs(t,m.id),H=A.status,p=cs(t,m),S=H==="completed"?"Completed":H==="in_progress"?"In Progress":"Not Started";let y="";if(H==="not_started")y=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${i(m.startHint)}</p>
          <p class="quest-journal-sub">${i(m.shortSummary)}</p>
        </div>`;else{const n=m.stages.map((v,E)=>{if(H==="completed"||E<A.stage)return`<li class="quest-log-done"><s>${i(v.journalEntry)}</s></li>`;if(E===A.stage){const P=ds(t,m,E),T=P?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(P.current/Math.max(1,P.target)*100)}%"></div>
                   </div>
                   <span>${P.current} / ${P.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${i(v.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${i(v.journalEntry)}</div>
                ${T}
              </li>`}return""}).join(""),l=H==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${i(m.completionSummary)}</p>
             </div>`:"";y=`<ul class="quest-journal-list">${n}</ul>${l}`}const b=p.checks.length>0?p.checks.map(n=>`<span class="quest-req-chip${n.met?" met":" unmet"}">${n.met?"✓":"✗"} ${i(n.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',a=(m.rewards.items??[]).map(n=>{const l=ae[n.templateId];if(!l)return"";const v=n.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${de(l.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${v>1?`${v}× `:""}${i(l.name)}
          </span>`}).join(""),h=(m.rewards.unlocks??[]).map(n=>`<div class="quest-unlock-pill">${I("unlock","px-icon-xs")} ${i(ps(n))}</div>`).join(""),_=t.pinnedQuestId===m.id,q=H==="in_progress"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${_?" is-pinned":""}" data-pin-quest="${m.id}">${_?`${I("pin","px-icon-xs")} Pinned ✓`:`${I("pin","px-icon-xs")} Pin to HUD`}</button>`:"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${q}
          <span class="quest-qp-pill">${m.questPoints} QP • ${Cs[m.difficulty]??m.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${H}">
        <div class="quest-detail-title-row">
          <h3 class="quest-title-${H}">${i(m.name)}</h3>
          <span class="quest-status-badge status-${H}">${S}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${i(m.startNpcName)}</strong></span>
          <span>•</span>
          <span>${i(m.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${b}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${y}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${m.rewards.summaryLines.map(n=>`<li>${i(n)}</li>`).join("")}
        </ul>
        ${a?`<div class="quest-reward-items-row">${a}</div>`:""}
        ${h?`<div class="quest-unlocks-col">${h}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",n=>{const v=n.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:v})});return}const L=s.questSearch.trim().toLowerCase(),B=Rt.filter(m=>{const A=ma(t,m.id);return s.questFilter!=="all"&&A!==s.questFilter?!1:L?m.name.toLowerCase().includes(L)||m.startNpcName.toLowerCase().includes(L)||m.startLocationHint.toLowerCase().includes(L)||m.shortSummary.toLowerCase().includes(L)||m.rewards.summaryLines.some(H=>H.toLowerCase().includes(L)):!0}),G=Rt.length-f.completedCount-f.inProgressCount,F=[{id:"all",label:`All (${Rt.length})`},{id:"not_started",label:`Unstarted (${G})`,dotClass:"dot-red"},{id:"in_progress",label:`In Progress (${f.inProgressCount})`,dotClass:"dot-yellow"},{id:"completed",label:`Completed (${f.completedCount})`,dotClass:"dot-green"}],U=B.length>0?B.map(m=>{const A=rs(t,m.id),H=A.status,p=cs(t,m),S=H==="in_progress"?m.stages[A.stage]:null,y=S?ds(t,m,A.stage):null,b=H==="in_progress"&&t.pinnedQuestId===m.id;let a="";if(H==="in_progress"&&S){const _=y?` (${y.current}/${y.target})`:"";a=`➤ ${i(S.objectiveLabel)}${i(_)}`}else if(H==="completed"){const _=(m.rewards.unlocks??[]).map(q=>ps(q)).join(", ");a=_?`✓ Unlocked: ${i(_)}`:`✓ ${i(m.shortSummary)}`}else if(p.met)a=`Speak to ${i(m.startNpcName)} • ${i(m.startLocationHint)}`;else{const _=p.checks.filter(q=>!q.met).map(q=>q.label).join(", ");a=`${I("lock","px-icon-xs")} Requires ${i(_)}`}const h=H==="in_progress"?`<button type="button" class="quest-row-pin-btn${b?" is-pinned":""}" data-pin-quest="${m.id}" title="${b?"Unpin from HUD":"Pin to HUD"}">${I("pin","px-icon-xs")}</button>`:"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${H}" data-quest-id="${m.id}">
                  <span class="quest-status-dot status-${H}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${H}">${i(m.name)}</span>
                      <span class="quest-row-badges">
                        <span class="quest-diff-tag">${Cs[m.difficulty]??m.difficulty}</span>
                        <span class="quest-qp-tag">${m.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${a}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${h}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${$}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${f.earned} / ${f.total}</span></strong>
          <div class="quest-overview-sub">Completed ${f.completedCount} of ${f.totalCount} Quests (${u}%) • Red = Unstarted • Yellow = In Progress • Green = Complete</div>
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
        value="${i(s.questSearch)}"
        autocomplete="off"
      />
      <div class="quest-filter-row">
        ${F.map(m=>`
          <button type="button" class="quest-filter-pill${s.questFilter===m.id?" active":""}" data-quest-filter="${m.id}">
            ${m.dotClass?`<span class="qf-dot ${m.dotClass}"></span>`:""}${i(m.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${U}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(m=>{m.addEventListener("click",()=>s.onSetQuestsTab(m.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(m=>{m.addEventListener("click",()=>s.onSelectQuest(m.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(m=>{m.addEventListener("click",A=>{A.stopPropagation(),s.send({type:"pin_quest",questId:m.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(m=>{m.addEventListener("click",()=>s.onSetQuestFilter(m.dataset.questFilter))});const Q=e.querySelector("#quest-search-input");Q?.addEventListener("input",()=>{s.onSetQuestSearch(Q.value)})}function ro(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const o=s.getNpcSpriteUrl(t.npc.sprite),r=t.choices.map(c=>`
        <button
          type="button"
          class="${c.tone==="turnin"?"btn-dialogue-choice tone-turnin":c.tone==="quest"?"btn-dialogue-choice tone-quest":c.tone==="primary"?"btn-dialogue-choice tone-primary":"btn-dialogue-choice tone-secondary"}"
          data-dlg-action="${c.action}"
          data-dlg-quest="${c.questId??""}"
          ${c.disabled?"disabled":""}
        >
          <span class="dlg-choice-label">${i(c.label)}</span>
          ${c.hint?`<span class="dlg-choice-hint">${i(c.hint)}</span>`:""}
        </button>`).join("");e.innerHTML=`
    <div class="npc-dialogue-card">
      <div class="npc-dialogue-header">
        <div class="npc-portrait-frame">
          ${o?`<img src="${o}" alt="${i(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:I(Ws(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${i(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${i(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${i(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${r}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(c=>{c.addEventListener("click",()=>{const f=c.dataset.dlgAction,u=c.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,f,u)})})}function co(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const o=(t.items??[]).map(f=>{const k=ae[f.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${Ce(f.templateId,k,{compact:!0,quantity:f.quantity>1?f.quantity:void 0})}
          <span>${f.quantity>1?`${f.quantity}× `:""}${i(f.name)}</span>
        </div>`}).join(""),r=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&r.push(`+${t.gold} Gold`),t.xp&&r.push(`+${t.xp} Combat XP`);for(const f of t.skillXp??[]){const u=f.skill.charAt(0).toUpperCase()+f.skill.slice(1);r.push(`+${f.xp} ${u} XP`)}const c=t.unlockLabels.map(f=>`<div class="quest-unlock-pill">${I("unlock","px-icon-xs")} Unlocked: ${i(f)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${i(t.questName)}!</h3>
      <p class="qc-summary">${i(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${r.map(f=>`<span class="qc-stat-pill">${i(f)}</span>`).join("")}
      </div>

      ${o?`<div class="qc-items-grid">${o}</div>`:""}
      ${c?`<div class="quest-unlocks-col">${c}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function po(e,s){const{player:t}=s,o=Ps(t),r=Rs(t),c=Math.max(0,Math.floor(t.unspentAp??0)),f=t.inventory.find(k=>k.templateId==="ap_reset_scroll"),u=qt.map(k=>{const C=Lt[k],$=r[k];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${C.color}66; color:${C.color}">${C.label}</span>
          <div class="ap-stat-info">
            <strong>${C.fullName}</strong>
            <span>${C.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${C.color}">${$}</strong>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${k}:1" ${c<1?"disabled":""}>+1</button>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${k}:5" ${c<5?"disabled":""}>+5</button>
        </div>
      </div>
    `}).join("");e.innerHTML=`
    <div class="talents-body">
      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Available Stat Points: <strong style="color:var(--gold-bright)">${c}</strong></div>
          <div class="talents-banner-sub">+5 Stat Points every level-up • High-tier gear (Lv.5+) checks core stats</div>
        </div>
        <div class="talents-banner-actions">
          <button type="button" class="btn-primary btn-xs" id="btn-auto-ap" ${c<=0?"disabled":""}>Auto-Assign (${c})</button>
          ${f?`<button type="button" class="btn-secondary btn-xs" id="btn-use-ap-reset">Use Stat Reset (×${f.quantity})</button>`:""}
        </div>
      </div>

      <div class="ap-stats-grid">${u}</div>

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
        </div>
      </div>
    </div>
  `,e.querySelectorAll("[data-alloc-ap]").forEach(k=>{k.addEventListener("click",()=>{const[C,$]=(k.dataset.allocAp??"").split(":");C&&s.send({type:"allocate_ap",stat:C,amount:Number($)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{f&&s.send({type:"use_item",itemId:f.id})})}function uo(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function bo(e,s){const{player:t,activeJobInstructor:o}=s,r=uo(o,t.classId),c=r===t.classId,f=pt[r],u=pt[t.classId],k=Et[t.classId],C=Et[r],$=$t(t),L=t.subClass?xe[t.subClass]:null,B=c&&$<1&&t.level>=$e,G=c&&$>=1&&t.level>=me&&!t.subClass,F=c&&$>=1,U=c&&F&&t.level>=me,Q=o?.sprite??C.npcId,m=s.getNpcSpriteUrl(Q),A=o?.name??C.name,H=o?.dialogue??`Train hard to unlock your Level ${$e} 1st Job and Level ${me} 2nd Job specialization!`,p=`
    <div class="job-instructor-hero" style="border-color:${f.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${f.accentColor}88;">
        ${m?`<img src="${m}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${f.accentColor}">${i(A)}</div>
        <div class="job-instructor-quote">${i(H)}</div>
      </div>
    </div>
  `,S=c?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${i(f.name)}</strong> job paths. To advance your <strong>${i(u.name)}</strong>, visit <strong>${i(k.shortName)}</strong> inside Valenhold's ${i(k.hall)}.
       </div>`,y=ha(r),b=ae[f.starterWeaponId],a=ae[f.beginnerWeaponId],h=As(r).filter(T=>T.unlockLevel<=$e),_=Yt(r).find(T=>T.jobTier===1),q=r==="knight"?`${b?.name??"Iron Runeblade"} + Oak Buckler`:b?.name??"Class Weapon",n=_?(()=>{const T=tt(_.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${T.bg2}, ${T.bg} 82%); border-color:${T.rim}; color:${T.fg};">${T.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${T.rim}">${i(_.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${_.range}t)</span></strong>
              <span>${i(_.description)}</span>
            </div>
          </div>`})():"",l=h.map(T=>{const J=ze(T.id);return`
        <div class="subclass-spell-row">
          ${J?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${J.bg2}, ${J.bg} 82%); border-color:${J.rim}; color:${J.fg};">${J.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${T.color}">${i(T.name)} <span style="color:var(--ink-muted); font-weight:500;">(${T.mpCost} MP • ${(T.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${i(T.description)}</span>
          </div>
        </div>`}).join(""),v=`
    <div class="first-job-card${F?" is-chosen":B?" is-ready":""}" style="border-color:${F?f.accentColor:B?"#fde047":`${f.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${f.accentColor}88;">
          <img src="${de(f.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${f.accentColor}; margin:0;">1st Job — ${i(f.name)} (Lv.${$e})</h4>
          <span class="subclass-title">${i(f.title)} • Upgrades from Beginner (${i(a?.name??"Training Gear")})</span>
        </div>
        ${F?'<span class="skill-node-state state-active">COMPLETED ✓</span>':B?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${i(f.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${i(f.name)} weapons &amp; shields</strong> (grants <strong>${i(q)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${i(_?.name??`${f.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${i(f.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${$e})</div>
        ${n}${l}
      </div>
      <div class="subclass-footer">
        ${c?F?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${i(f.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${B?"":"disabled"}>${B?`Advance to 1st Job: ${i(f.name)} (+2 Pts)`:`Unlocks at Lv.${$e} (${t.level}/${$e})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${i(f.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,E=y.map(T=>{const J=c&&t.subClass===T.id,N=!U||!!t.subClass,W=ya(T.id),z=Yt(r,T.id).find(V=>V.jobTier===2),ce=z?(()=>{const V=tt(z.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${V.bg2}, ${V.bg} 82%); border-color:${V.rim}; color:${V.fg};">${V.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${V.rim}">${i(z.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${z.range}t)</span></strong>
                  <span>${i(z.description)}</span>
                </div>
              </div>`})():"",ie=W.length>0||ce?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${ce}
              ${W.map(V=>{const ee=ze(V.id);return`
                    <div class="subclass-spell-row">
                      ${ee?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${V.color}">${i(V.name)} <span style="color:var(--ink-muted); font-weight:500;">(${V.mpCost} MP • ${(V.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${i(V.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${J?" is-chosen":""}" style="border-color:${J?T.color:`${T.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${T.color}; color:${T.color}">${i(T.badge)}</span>
            <div>
              <h4 style="color:${T.color}; margin:0;">${i(T.name)}</h4>
              <span class="subclass-title">${i(T.title)}</span>
            </div>
            ${J?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${i(T.description)}</p>
          <ul class="subclass-perks">
            ${T.perks.map(V=>`<li>${i(V)}</li>`).join("")}
          </ul>
          ${ie}
          <div class="subclass-footer">
            ${c?J?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${T.id}">Switch to ${i(T.name)} (${t.inventory.some(V=>V.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${T.id}" ${N?"disabled":""}>${F?U?`Advance to ${i(T.name)} (+2 Pts)`:`Unlocks at Lv.${me}`:`Requires 1st Job (Lv.${$e}) &amp; Lv.${me}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${i(f.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),P=c?`
      <div class="job-roadmap-strip">
        <div class="job-step${$===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${$===1?" is-current":$>=2?" is-done":B?" is-ready":""}">
          <span class="job-step-lvl">Lv.${$e}</span>
          <strong>1st Job: ${i(f.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${$>=2?" is-current":G?" is-ready":""}">
          <span class="job-step-lvl">Lv.${me}</span>
          <strong>2nd Job: ${L?i(L.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${L?L.color:$===0?"#d6cbb5":f.accentColor}">${i($a(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${L?`You have mastered the 2nd Job path of the ${L.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:B?`You reached Level ${$e}! Advance to ${f.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:$===0?`Train as a Beginner until Level ${$e} to advance into your 1st Job (${f.name}), then specialize at Level ${me}!`:U?`Choose your Level ${me} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${me} to specialize your ${f.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${p}
      ${S}
      ${P}
      ${v}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${me})</h3>
      <div class="subclass-grid">${E}</div>
    </div>
  `,c&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(T=>{T.addEventListener("click",()=>{const J=T.dataset.chooseSubclass;J&&s.send({type:"choose_subclass",subClass:J})})}),e.querySelectorAll("[data-respec-subclass]").forEach(T=>{T.addEventListener("click",()=>{const J=T.dataset.respecSubclass;J&&s.send({type:"respec_subclass",subClass:J})})}))}function ct(e,s){const{player:t,bankFilter:o,bankVaultTab:r}=s,c=t.bank??[],f=t.sharedBank??[],u=r==="shared",k=u?f:c,C=u?Ht:us(t);if(u)ye.clear();else{const a=new Set(c.map(h=>h.id));for(const h of Array.from(ye))a.has(h)||ye.delete(h)}const $=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${u?"":" active"}" data-bank-vault-tab="personal">
        ${I("npc_banker","px-icon-xs")} Personal (${c.length}/${us(t)})
      </button>
      <button type="button" class="talents-tab-btn${u?" active":""}" data-bank-vault-tab="shared">
        ${I("crate","px-icon-xs")} Shared Account (${f.length}/${Ht})
      </button>
    </div>`,L=d.bankSearchQuery.trim().toLowerCase(),B=a=>{if(L&&!(a.name.toLowerCase().includes(L)||a.description.toLowerCase().includes(L)||a.rarity.toLowerCase().includes(L)))return!1;if(o==="all")return!0;const h=ae[a.templateId];return o==="scroll"?!!(h?.scrollSpec||a.templateId.includes("reset_scroll")):o==="equipment"?a.kind==="equipment"||a.kind==="tool":o==="consumable"?a.kind==="consumable":a.kind==="material"&&!h?.scrollSpec},G=k.filter(B),U=[{id:"all",label:`All (${k.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(a=>`<button type="button" class="talents-tab-btn${o===a.id?" active":""}" data-bank-filter="${a.id}">${a.label}</button>`).join(""),Q=(a,h)=>{const _=re[a.rarity],q=a.kind==="equipment"?De(a):{},n=a.kind==="equipment"?Ee(q):i(a.description),l=a.upgradeLevel>0?` +${a.upgradeLevel}`:"",v=a.quantity>1?` ×${a.quantity}`:"",E=a.kind==="equipment"&&a.slot?st(t,q,a.slot,!0):"",P=Math.max(1,Math.min(a.quantity,Ie.get(`vault:${a.id}`)??a.quantity));Ie.set(`vault:${a.id}`,P);const T=u?dt(a,P):0,J=!u||t.gold>=T,N=`
      <div class="equip-tooltip-head">
        ${Ce(a.templateId,a.rarity,{upgradeLevel:a.upgradeLevel,quantity:a.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${_.color}">${a.locked?`${I("lock","px-icon-xs")} `:""}${i(a.name)}${l}${v}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Re(a,t)}
            <span class="item-rarity-pill" style="color:${_.color}">${_.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${n}</div>
      ${E}
      ${at(a,!0)}
      ${Ns(a.quantity,P)}
      ${u?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${J?"#fde68a":"#fca5a5"}; margin-top:4px;">${I("coin","px-icon-xs")} Royal Transfer Fee: <strong>${T}g</strong>${J?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${a.id}" ${J?"":"disabled"}>
                 Withdraw${a.quantity>1?` ×${P}`:""} to Bag (-${T}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${a.id}">
                 Withdraw${a.quantity>1?` ×${P}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;He({owner:"bank",key:`bank-vault:${a.id}`,anchorEl:h,html:N,borderColor:_.color,preferredSide:"vertical",ariaLabel:a.name,highlightAnchor:u,bindEvents:W=>{let z=P;const ce=ie=>{if(z=Math.max(1,Math.min(a.quantity,ie)),Ie.set(`vault:${a.id}`,z),W.querySelectorAll("[data-split-qty]").forEach(V=>{V.classList.toggle("active",Number(V.dataset.splitQty)===z)}),u){const V=dt(a,z),ee=t.gold>=V,be=W.querySelector("[data-tt-fee-line]");be&&(be.style.color=ee?"#fde68a":"#fca5a5",be.innerHTML=`${I("coin","px-icon-xs")} Royal Transfer Fee: <strong>${V}g</strong>${ee?"":` (Have ${t.gold}g)`}`);const le=W.querySelector("[data-tt-shared-withdraw]");le&&(le.disabled=!ee,le.textContent=`Withdraw${a.quantity>1?` ×${z}`:""} to Bag (-${V}g)`)}else{const V=W.querySelector("[data-tt-withdraw]");V&&(V.textContent=`Withdraw${a.quantity>1?` ×${z}`:""}`)}};W.querySelectorAll("[data-split-qty]").forEach(ie=>{ie.addEventListener("click",()=>{ce(Number(ie.dataset.splitQty))})}),W.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ye.delete(a.id),x("bank"),ct(e,s)}),W.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{ye.delete(a.id),Ie.delete(`vault:${a.id}`),x("bank"),s.send({type:"bank_withdraw",itemId:a.id,quantity:z})}),W.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{Ie.delete(`vault:${a.id}`),x("bank"),s.send({type:"shared_bank_withdraw",itemId:a.id,quantity:z})})}})},m=G.length===0?L?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${i(d.bankSearchQuery)}".</p>`:u?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${G.map(a=>{const h=re[a.rarity],_=ot(a),q=!u&&ye.has(a.id),n=u?` • Withdraw Fee ${dt(a,a.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${q?" is-bank-picked":""}${a.locked?" is-item-locked":""}"
                data-bank-vault-tile="${a.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${h.color}"
                style="border-color:${q?"#4ade80":h.color};"
                title="${i(a.name)} • ${i(_.label)}${n}${a.locked?" (Locked)":""}"
                aria-label="${i(a.name)} (${i(_.label)})"
              >
                <img src="${de(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${q?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${a.locked?`<span class="compact-tile-lock" aria-hidden="true">${I("lock","px-icon-xs")}</span>`:""}
                ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
                ${a.quantity>1?`<span class="compact-tile-qty">×${a.quantity}</span>`:Je(a,t.classId,"is-br")}
              </button>`}).join("")}</div>`,A=ye.size,H=ka,p=t.inventory.reduce((a,h)=>h.kind==="material"&&!h.locked?a+h.quantity:a,0),S=Hs(t.resourcePouches),y=p+S;e.innerHTML=`
    ${$}
    ${u?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${I("coin","px-icon-xs")} Account Shared Vault (${f.length}/${Ht})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${H.common}g · Uncommon ${H.uncommon}g · Rare ${H.rare}g · Epic ${H.epic}g · Mythic ${H.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${I("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${k.length}/${C}</strong>${C>bs?` <span style="color:#86efac;">(+${C-bs} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${I("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="${y>0?"btn-primary bank-btn-emerald":"btn-secondary"} btn-xs" id="btn-bank-deposit-resources" ${y===0?"disabled":""} title="Deposit all raw resources from Skill Pouches &amp; Backpack into Bank Vault">Deposit Raw${y>0?` (${y})`:""}</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${i(d.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${d.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${U}</div>
    ${m}
    ${u?`<div class="bank-batch-bar">
             <span class="bank-batch-status">Tap any item to withdraw (-Transfer Fee) • Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
           </div>`:`<div class="bank-batch-bar">
             <span class="bank-batch-status">${A>0?`<strong>${A}</strong> selected`:"Tap 1 or multiple items"}</span>
             <div class="bank-batch-actions">
               ${A>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-vault-clear">Clear</button>':""}
               <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bank-withdraw-selected" ${A===0?"disabled":""}>
                 ${A>0?`Withdraw (${A})`:"Withdraw Selected"}
               </button>
             </div>
           </div>`}
  `,Fe(e,"bank");const b=e.querySelector("#bank-search-input");if(b?.addEventListener("input",()=>{const a=b.selectionStart??b.value.length;d.bankSearchQuery=b.value,x("bank"),ct(e,s);const h=e.querySelector("#bank-search-input");h&&(h.focus(),h.setSelectionRange(a,a))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{d.bankSearchQuery="",x("bank"),ct(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(a=>{a.addEventListener("click",()=>{const h=a.dataset.bankVaultTab==="shared"?"shared":"personal";h!==r&&(Ua(),s.onSetBankVaultTab(h))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(a=>{a.addEventListener("click",()=>{const h=a.dataset.bankVaultTile,_=k.find(l=>l.id===h);if(!_)return;if(u){d.activeEquipTooltipOwner==="bank"&&d.activeEquipTooltipKey===`bank-vault:${h}`?x("bank"):Q(_,a);return}ye.has(h)?ye.delete(h):ye.add(h);const q=e.closest(".rpg-window-scroll"),n=q?.scrollTop??0;if(ct(e,s),q&&(q.scrollTop=n),ye.size===1){const[l]=Array.from(ye),v=k.find(P=>P.id===l),E=e.querySelector(`[data-bank-vault-tile="${l}"]`);v&&E&&Q(v,E)}else x("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{ye.clear(),x("bank"),ct(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const a=Array.from(ye);a.length!==0&&(ye.clear(),x("bank"),a.length===1?s.send({type:"bank_withdraw",itemId:a[0]}):s.send({type:"bank_withdraw_batch",itemIds:a}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(a=>{a.addEventListener("click",()=>{x("bank");const h=a.dataset.bankFilter;h&&s.onSetBankFilter(h)})}),d.activeEquipTooltipOwner==="bank"&&d.activeEquipTooltipKey?.startsWith("bank-vault:")){const a=d.activeEquipTooltipKey.slice(11),h=k.find(q=>q.id===a),_=h?e.querySelector(`[data-bank-vault-tile="${a}"]`):null;h&&_&&(u||ye.size===1)?Q(h,_):x("bank")}}export{Re as A,ot as B,Je as C,Ga as D,Za as E,Fe as F,eo as G,He as H,Qa as I,Mt as J,at as K,Xt as L,Ss as R,g as S,ts as _,ao as a,mo as b,Ua as c,x as d,vo as e,_o as f,Da as g,ze as h,So as i,ho as j,tt as k,ko as l,d as m,Na as n,i as o,wo as p,yo as q,qo as r,_s as s,$o as t,Va as u,Ce as v,js as w,Pe as x,Ee as y,st as z};
