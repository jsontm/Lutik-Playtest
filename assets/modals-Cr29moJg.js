const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-CEzSQ5mM.js","./sprites-Cs1EqYvM.js","./shared-LjJv0GSu.js","./skillingPanel-BebkpAwy.js","./atlasPanel-DS8Y3jL1.js"])))=>i.map(i=>d[i]);
import{t as de,u as H,e as zs,f as js,C as Ns,r as Os,d as Fs}from"./sprites-Cs1EqYvM.js";import{I as oe,R as re,f as Ls,J as Cs,d as Ds,K as Vt,s as Ut,L as Qs,N as Kt,O as Vs,C as rt,U as Us,V as Gs,y as mt,X as ge,Y as he,_ as Js,$ as Ms,a0 as Oe,a1 as Ne,a2 as Ws,a3 as Es,a4 as Ct,a5 as Zt,a6 as es,a7 as Be,a8 as Ks,a9 as Bs,aa as Ys,ab as Xs,ac as Zs,ad as ea,ae as ta,af as Gt,ag as sa,ah as ts,ai as Mt,aj as Et,ak as ct,al as ss,am as aa,an as oa,ao as Bt,ap as la,aq as ia,ar as Tt,as,at as na,au as ra,av as ca,aw as ht,Q as os,e as ls,ax as is,ay as ns,az as rs,aA as It,aB as da,aC as pa,aD as ua,aE as ba,l as Ts,aF as Is,aG as $t,aH as kt,aI as xt,aJ as cs,aK as nt,aL as ga,aM as ds,aN as At,aO as ps,aP as at,aQ as dt,aR as fa,aS as va,aT as Pt,aU as ma,aV as ha,aW as ya,aX as $a,aY as Rt,aZ as ka,a_ as Ht,a$ as zt,b0 as jt,b1 as us,b2 as Sa,A as Qe,b3 as _a,b4 as bs,b5 as gs}from"./shared-LjJv0GSu.js";const wa="modulepreload",qa=function(e,s){return new URL(e,s).href},fs={},Yt=function(s,t,a){let r=Promise.resolve();if(t&&t.length>0){let b=function(h){return Promise.all(h.map(w=>Promise.resolve(w).then(B=>({status:"fulfilled",value:B}),B=>({status:"rejected",reason:B}))))};const p=document.getElementsByTagName("link"),S=document.querySelector("meta[property=csp-nonce]"),C=S?.nonce||S?.getAttribute("nonce");r=b(t.map(h=>{if(h=qa(h,a),h in fs)return;fs[h]=!0;const w=h.endsWith(".css"),B=w?'[rel="stylesheet"]':"";if(!!a)for(let D=p.length-1;D>=0;D--){const U=p[D];if(U.href===h&&(!w||U.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${B}`))return;const F=document.createElement("link");if(F.rel=w?"stylesheet":wa,w||(F.as="script"),F.crossOrigin="",F.href=h,C&&F.setAttribute("nonce",C),document.head.appendChild(F),w)return new Promise((D,U)=>{F.addEventListener("load",D),F.addEventListener("error",()=>U(new Error(`Unable to preload CSS for ${h}`)))})}))}function c(b){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=b,window.dispatchEvent(p),!p.defaultPrevented)throw b}return r.then(b=>{for(const p of b||[])p.status==="rejected"&&c(p.reason);return s().catch(c)})},u={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},xs={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:u.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:u.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:u.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:u.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:u.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:u.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:u.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:u.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:u.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:u.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.leaf}};function so(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${de(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:u.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:u.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:u.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:u.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:u.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:u.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:u.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:u.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const a=xs[e.id];if(a)return{svgHtml:a.iconSvg,color:a.rim,bg:a.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:u.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:u.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:u.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:u.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:u.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:u.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:u.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:u.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:u.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:u.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:u.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:u.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:u.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:u.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:u.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:u.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:u.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:u.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:u.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:u.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:u.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const r=u[t];return r?{svgHtml:r,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:u.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function vs(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function ao(e,s){return[...e].sort((t,a)=>{const r=vs(t)-vs(a);return r!==0?r:t.id.localeCompare(a.id)})}function La(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=oe[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function Ca(){const e=[];for(const s of Object.values(oe)){if(s.kind!=="consumable")continue;const t=He(`item:${s.id}`);t&&e.push(t)}return e}function oo(e){return e==="knight"?u.sword:e==="wizard"?u.fireball:u.bow}function He(e){if(!e)return null;if(e.startsWith("item:")){const a=e.slice(5),r=oe[a];if(!r||r.kind!=="consumable")return null;const c=La(a),b=de(a),p=r.name.split(" "),S=a==="health_potion"?"HP Pot":a==="mana_potion"?"MP Pot":p[p.length-1].slice(0,7),C=r.defaultRarity?re[r.defaultRarity].color:c.rim;return{id:e,name:r.name,short:S,bg:c.bg,bg2:c.bg2,rim:a==="health_potion"||a==="mana_potion"?c.rim:C,fg:c.fg,iconSvg:`<img src="${b}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:a}}const s=Ls[e];if(!s)return null;const t=xs[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:u.bolt}}function Ma(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function Nt(e,s){let t=0;for(const a of e.inventory)a.templateId===s&&(t+=a.quantity);return t}const E={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Ea={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:u.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:u.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:u.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:u.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:E.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:u.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:E.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:E.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:E.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:E.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:E.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:E.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:u.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:u.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:E.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:E.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:E.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:E.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:E.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:E.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:E.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:E.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:u.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:E.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:u.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:E.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:u.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:u.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:E.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:E.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:E.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:u.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:E.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:E.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:E.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:E.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:E.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:E.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:u.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:u.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:E.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:E.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:E.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:E.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:E.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:E.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:E.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:u.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:E.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:E.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:u.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:E.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:E.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:u.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:u.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:E.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:u.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:E.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:E.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:E.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:E.quicksilver_draw}};function Ze(e){const s=Cs[e],t={fist:u.fist,stick:u.stick,wand:u.wand,slingshot:u.slingshot,sword:u.sword,fireball:u.fireball,bow:u.bow,cleave:u.cleave,meteor:u.meteor,frost:u.frost,arrow:u.arrow,volley:u.volley},r={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...r,iconSvg:t[s?.icon??"sword"]??u.sword}}function ms(e,s="#f2c15a"){const t=Ea[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:u.arcane_brilliance}}function Ba(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function lo(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function io(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function no(e){return e.replace(/👑/g,H("crown","px-icon-xs")).replace(/🔥/g,H("flame","px-icon-xs")).replace(/🚩/g,H("flag","px-icon-xs")).replace(/🏆/g,H("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,H("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,H("sword_cross","px-icon-xs")).replace(/🪙|💰/g,H("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,H("hammer","px-icon-xs")).replace(/🍀/g,H("clover","px-icon-xs")).replace(/🧭/g,H("compass","px-icon-xs")).replace(/🍃/g,H("leaf","px-icon-xs")).replace(/📜/g,H("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,H("biome_skull","px-icon-xs")).replace(/✨/g,H("sparkle","px-icon-xs")).replace(/⭐|🌟/g,H("star","px-icon-xs")).replace(/🐾|🐶/g,H("paw","px-icon-xs")).replace(/🔔/g,H("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,H("node_pickaxe","px-icon-xs")).replace(/🐟/g,H("node_fish","px-icon-xs")).replace(/🌿/g,H("node_herb","px-icon-xs")).replace(/🪵|🌲/g,H("node_axe","px-icon-xs")).replace(/💎|🔮/g,H("node_rune","px-icon-xs")).replace(/📦/g,H("crate","px-icon-xs")).replace(/🏦/g,H("npc_banker","px-icon-xs"))}const ue=new Set,me=new Set;function Ta(){ue.clear(),me.clear(),x("bank"),x("inventory")}const Ia={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},xa={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},Aa=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function l(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _e(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const xe={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},As={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},Jt=["helm","armor","gloves","boots"],hs=["weapon","offhand","cape","amulet","ring"];function et(e,s,t,a=!1){if(!t||!s)return"";const r=e.equipment[t],c=Vs(s,r);if(!r){const w=c.map(B=>`<span class="cmp-chip cmp-up">${l(B.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${a?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${xe[t]}:</span>
        ${w||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const b=`${r.name}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}`,p=c.filter(w=>w.delta>0).length,S=c.filter(w=>w.delta<0).length,C=p>0&&S===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':S>0&&p===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':p>0&&S>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",h=c.length>0?c.map(w=>`<span class="cmp-chip ${w.delta>0?"cmp-up":"cmp-down"}">${l(w.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${a?" is-compact":""}">
      ${C}
      <span class="compare-label">vs ${l(b)}:</span>
      ${h}
    </div>`}let Ee=0,gt=null;function We(){gt!==null&&(window.clearTimeout(gt),gt=null)}function ft(e,s=!1){const t=Qs(e),a=Kt(e),r=a.count>0&&Date.now()<Ee,c=s?t.count>0?`Sell Junk (${t.totalGold}g)`:"No Junk":t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",b=r?`Confirm Sell All? (${a.totalGold}g)`:s?a.count>0?`Sell All (${a.totalGold}g)`:"Sell All":a.count>0?`Sell All (${a.count} • ${a.totalGold}g)`:"Sell All";return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class (your class gear first, then off-class gear grouped by class) and compact stacks">⇅ Sort</button>
      <button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${c}</button>
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${a.count>0?" has-items":""}${r?" is-confirming":""}" ${a.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${b}</button>
    </div>`}function vt(e){const s=Kt(e);if(!(s.count>0&&Date.now()<Ee)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const r=[];s.toolCount>0&&r.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&r.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&r.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const c=s.notableNames.length>0?` (${s.notableNames.map(b=>l(b)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${H("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${r.join(" &amp; ")}${c}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${H("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function St(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Ee=0,We(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Ee=0,We(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Ee=0,We(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Ee=0,We(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Ee=0,We(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const a=Date.now();if(a<Ee)Ee=0,We(),s.send({type:"sell_all_bag"});else{const r=Kt(s.player),b=r.toolCount>0||r.rareOrHigherCount>0||r.upgradedCount>0?9e3:4500;Ee=a+b,We(),gt=window.setTimeout(()=>{gt=null,e.isConnected&&t()},b+60),t()}})}function st(e){let s;return typeof e=="string"?s=oe[e]?.classRestriction:"templateId"in e?s=e.classRestriction??oe[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function Ae(e,s,t={}){const a=typeof s=="string"?s:s?.classId,r=typeof s=="object"&&s?s:void 0,c=st(e),b=!!(a&&c.classId&&c.classId!==a),p=b&&a?`${c.label} only (your hero is ${rt[a]?.name??a})`:c.title,S=t.mini?c.short:c.label,C=`<span class="item-class-pill ${c.cssMod}${b?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${c.classId??"all"}" title="${l(p)}">${l(S)}</span>`,h=typeof e=="string"?oe[e]:"templateId"in e?oe[e.templateId]:oe[e.id],w=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,B=typeof e=="string"?h?.kind:e.kind??h?.kind,W=typeof e=="string"?h?.slot:e.slot??h?.slot;if(!W||B!=="equipment"&&B!=="tool")return C;const F=typeof e=="string"?h?.requiredJobTier:e.requiredJobTier??h?.requiredJobTier,D=Us({templateId:w,kind:B,slot:W,classRestriction:c.classId??void 0,requiredJobTier:F}),U=Math.max(1,typeof e=="string"?h?.minLevel??1:e.minLevel??h?.minLevel??1);if(B==="tool"){const q=h?.toolKind,y=q?Gs[q]:null,o=Math.max(1,h?.reqSkillLevel??1),v=y?y[0].toUpperCase()+y.slice(1):"Skill",A=r&&y?r.skills[y]?.level??1:null,G=A!==null&&A<o,T=G?" is-req-unmet":A!==null?" is-req-met":"";if(t.mini)return`${C}<span class="item-req-pill is-lvl is-mini${T}" title="${l(`${v} Lv.${o} required`)}">Lv.${o}</span>`;const Q='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',N=`<span class="item-req-pill is-lvl${T}" title="${l(G?`Requires ${v} Lv.${o} (you are Lv.${A})`:`Requires ${v} Lv.${o}`)}">${l(`${v} Lv.${o}`)}</span>`;return`${C}${Q}${N}`}const f=r?mt(r):null,$=f!==null&&f<D,L=r!==void 0&&r.level<U,m=$?" is-req-unmet":"",n=L?" is-req-unmet":r?" is-req-met":"";if(t.mini){const q=D>0?`<span class="item-req-pill is-job is-job-${D} is-mini${m}" title="${D===1?"1st Job required":"2nd Job required"}">${D===1?"1st":"2nd"}</span>`:"",y=`<span class="item-req-pill is-lvl is-mini${n}" title="Character Level ${U} required">Lv.${U}</span>`;return`${C}${q}${y}`}const i=D===2?"2nd Job":D===1?"1st Job":"Beginner+",k=D===2?`Requires 2nd Job (Lv.${ge}+)`:D===1?`Requires 1st Job (${c.classId?c.label:"Class"}, Lv.${he}+)`:"Usable by Beginner (Lv.1+) and higher jobs",P=L?`Requires Character Level ${U} (you are Level ${r?.level??1})`:`Requires Character Level ${U}`,M=`<span class="item-req-pill is-job is-job-${D}${m}" title="${l(k)}">${i}</span>`,d=`<span class="item-req-pill is-lvl${n}" title="${l(P)}">Lv.${U}</span>`;return`${C}${M}${d}`}function Pa(){document.getElementById("equip-error-popup")?.remove()}function ys(e,s){Pa();const t=s.filter(C=>C.trim().length>0);if(t.length===0)return;const a=document.createElement("div");a.id="equip-error-popup",a.className="equip-error-overlay",a.setAttribute("role","alertdialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Cannot Equip Item");const r=e?re[e.rarity].color:"#fca5a5",c=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",b=e?`
      <div class="equip-error-item-row">
        ${Se(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${r}">${l(e.name)}${c}</strong>
          <span>Equip requirements not met</span>
        </div>
      </div>`:"";a.innerHTML=`
    <div class="equip-error-dialog">
      <div class="equip-error-head">
        <span class="equip-error-badge" aria-hidden="true">!</span>
        <strong>Cannot Equip</strong>
        <button type="button" class="equip-tooltip-close" data-close-equip-err="1" aria-label="Close">✕</button>
      </div>
      ${b}
      <ul class="equip-error-reasons">
        ${t.map(C=>`<li>${l(C)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const p=()=>{window.removeEventListener("keydown",S),a.remove()},S=C=>{(C.key==="Escape"||C.key==="Enter")&&(C.preventDefault(),p())};a.addEventListener("click",C=>{C.target===a&&p()}),a.querySelectorAll("[data-close-equip-err]").forEach(C=>{C.addEventListener("click",p)}),window.addEventListener("keydown",S),document.body.appendChild(a)}function Ge(e,s,t=""){const a=st(e);if(!a.classId)return"";const r=!!(s&&a.classId!==s);return`<span class="item-tile-cls-pip ${a.cssMod}${r?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${a.short}</span>`}function Se(e,s,t={}){const a=re[s].color,r=de(e),c=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",b=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",p=Ge(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${a}88; box-shadow: inset 0 0 12px ${a}24;">
      <img src="${r}" alt="" class="item-sprite-img" draggable="false" />
      ${p}
      ${c}
      ${b}
    </div>`}function yt(e,s){const t=e.getContext("2d");if(!t)return;const a=e.width,r=e.height;t.clearRect(0,0,a,r);const c=s.equipment.weapon?.upgradeLevel??0,b=c>=8?"rgba(255, 213, 79, 0.34)":c>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",p=t.createRadialGradient(a*.5,r*.48,8,a*.5,r*.48,a*.46);p.addColorStop(0,b),p.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=p,t.fillRect(0,0,a,r),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(a*.5,r*.87,a*.31,r*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(a*.5,r*.86,a*.29,r*.075,0,0,Math.PI*2),t.stroke();const S=zs(s.equipment),C=js(s.classId,Ve.pose,S,s.cosmetics),h=Math.round(a*.78),w=Math.round(h*(Ns/Os)),B=h+w*2,W=Math.round((a-h)/2),F=Math.round(r*.86-h+4);t.save(),t.imageSmoothingEnabled=!1,Ve.flip&&(t.translate(a,0),t.scale(-1,1)),t.drawImage(C,W-w,F-w,B,B),t.restore()}const Ve={pose:"idle",flip:!1};function Ra(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function $s(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const g={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,inspectedForgeScrollId:null,inspectedTreeNodeId:null,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:Ws[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function _t(e){if(e.kind!=="equipment")return"";const s=oe[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?Ms(s):5,a=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${a>0?` • +${a} Scrolled`:""}</span>`}function tt(e,s=!1){if(!e.legendaryAspect)return"";const t=Js[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${l(t.description)}"><strong>★ ${l(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${l(t.name)}</strong>
      <span>${l(t.description)}</span>
    </div>`:""}function ks(e,s){const t=e.equipment[s];if(!t){const p=de(As[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${p}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${xe[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${xe[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const a=re[t.rarity],r=Oe(t),c=t.setId??oe[t.templateId]?.setId,b=c?`<span class="set-tag-pill" style="color:${Ne[c].color}">${l(Ne[c].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${a.color}66">
      ${Se(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${a.color}">${l(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${xe[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?l(t.description):_e(r)}</div>
        ${tt(t,!0)}
        <div class="item-meta-pills">${Ae(t,e)}${_t(t)}${b}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let Ie=null,Ss=!1;function ro(){return!!(Ie&&Ie.isConnected)}function x(e){if(e&&g.activeEquipTooltipOwner&&g.activeEquipTooltipOwner!==e)return;const s=e??g.activeEquipTooltipOwner;Ie&&(Ie.remove(),Ie=null),(!e||e==="character")&&(g.inspectedEquipSlot=null,g.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(g.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(g.inspectedBagItemId=null,g.inspectedQuestPouchId=null),(!e||e==="spells")&&(g.inspectedSpellEntryId=null),(!e||e==="skills")&&(g.inspectedSkillKey=null,g.inspectedCollectionEntryId=null),(!e||e==="forge")&&(g.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(g.inspectedShopOfferId=null),(!e||e==="codex")&&(g.selectedBestiaryId=null),(!e||e==="world_map")&&(g.selectedWorldMapZoneId=null,g.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(g.selectedSellItemId=null,g.inspectedMarketListingId=null),(!e||e==="talents")&&(g.inspectedTreeNodeId=null),g.activeEquipTooltipOwner=null,g.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(a=>{a.classList.remove("is-selected");const r=a.dataset.baseBorderColor;r?a.style.borderColor=r:(a.classList.contains("equip-icon-btn")||a.classList.contains("compact-slot-tile"))&&a.style.removeProperty("border-color")})}function Ha(){Ss||(Ss=!0,document.addEventListener("pointerdown",e=>{if(!Ie)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||x()}),window.addEventListener("resize",()=>x()))}function za(e,s,t){const a=s.getBoundingClientRect(),r=window.innerWidth,c=window.innerHeight,b=8,p=8,S=s.closest(".rpg-window");let C=b;S&&S.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(m=>{const n=m.getBoundingClientRect();n.width>0&&n.height>0&&n.bottom>C&&n.bottom<c*.68&&(C=Math.max(C,n.bottom+4))});const h=Math.max(160,c-b*2);e.style.maxHeight=`${h}px`,e.classList.toggle("is-scrollable",e.scrollHeight>h+2);const w=e.offsetWidth,B=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const W=a.right+p+w<=r-b,F=a.left-p-w>=b,D=S?.getBoundingClientRect()??null;let U=t;if(t==="right"){const L=D?a.right+p<D.right-8:!1,m=D?a.left-p-w<=D.left+8:!1,n=C>b+20&&a.top-4<C;F&&n&&L&&m?U="left":U=W?"right":F?"left":"vertical"}else t==="left"&&(U=F?"left":W?"right":"vertical");let f=b,$=b;if(U==="right"||U==="left"){f=U==="right"?a.right+p:a.left-p-w,f=Math.max(b,Math.min(r-w-b,f));const m=(D?f<D.right-4&&f+w>D.left+4:!1)&&c-B-b>=C?C:b;$=Math.max(m,Math.min(c-B-b,a.top-4));const n=Math.max(14,Math.min(B-14,a.top+a.height/2-$));e.classList.add(U==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(n)}px`)}else{const L=a.bottom+p+B<=c-b,m=a.top-p-B>=C,n=L||!m;$=n?a.bottom+p:a.top-p-B;const i=c-B-b>=C?C:b;$=Math.max(i,Math.min(c-B-b,$)),f=Math.max(b,Math.min(r-w-b,a.left+a.width/2-w/2));const k=Math.max(14,Math.min(w-14,a.left+a.width/2-f));e.classList.add(n?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(k)}px`)}e.style.left=`${Math.round(f)}px`,e.style.top=`${Math.round($)}px`}function Pe(e){Ha();const s=new Set([e.owner]);g.activeEquipTooltipOwner&&s.add(g.activeEquipTooltipOwner),s.forEach(p=>{document.querySelectorAll(`[data-tt-owner="${p}"].is-selected`).forEach(S=>{S.classList.remove("is-selected"),S.dataset.baseBorderColor&&(S.style.borderColor=S.dataset.baseBorderColor)})}),Ie&&(Ie.remove(),Ie=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,a=document.createElement("div");a.id="equip-stat-tooltip",a.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.ariaLabel??"Details"),a.dataset.tooltipOwner=e.owner,a.style.borderColor=e.borderColor,a.innerHTML=e.html;const r=e.anchorEl.closest(".rpg-window"),c=Array.from(document.querySelectorAll(".rpg-window")).reduce((p,S)=>Math.max(p,parseInt(S.style.zIndex||"50",10)||50),50),b=r&&parseInt(r.style.zIndex||"50",10)||50;a.style.zIndex=String(Math.max(c,b)+25),a.style.visibility="hidden",a.style.left="8px",a.style.top="8px",t.appendChild(a),za(a,e.anchorEl,e.preferredSide??"right"),a.style.visibility="visible",e.bindEvents?.(a),Ie=a,g.activeEquipTooltipOwner=e.owner,g.activeEquipTooltipKey=e.key}function ja(e,s,t,a,r,c){Pe({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:a,preferredSide:r,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:c})}function Fe(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{g.activeEquipTooltipOwner===s&&x(s)},{passive:!0}))}function Na(e,s,t,a,r,c,b=!1){const{player:p}=s,S=(h,w)=>{const B=oe[h.templateId];if(!B)return;g.inspectedShopOfferId=h.templateId;const W=B.defaultRarity??(h.templateId==="safe_charm"?"rare":h.templateId==="starlight_stone"?"uncommon":"common"),F=re[W],D=b&&p.inventory.some(n=>n.templateId===h.templateId),U=Vt(h.templateId),f=!!(U&&!Ut(p,U)),$=U?Es[U]:null,L=B.kind==="equipment"&&B.slot&&B.baseStats?et(p,B.baseStats,B.slot,!0):"",m=`
      <div class="equip-tooltip-head">
        ${Se(h.templateId,W,{compact:!0,viewerClassId:p.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${F.color}">${l(B.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Ae(B,p)}
            <span class="gold-pill">${h.price}g</span>
            ${D?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${l(B.description)}</div>
      ${L}
      ${f&&$?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Complete <strong>${l($.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${h.templateId}" ${f||p.gold<h.price?"disabled":""}>
          ${f?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${h.price}g)`}
        </button>
      </div>`;Pe({owner:t,key:`shop:${h.templateId}`,anchorEl:w,html:m,borderColor:F.color,preferredSide:"right",ariaLabel:B.name,bindEvents:n=>{n.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x(t)}),n.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:h.templateId})})}})},C=a.map(h=>{const w=oe[h.templateId];if(!w)return"";const B=w.defaultRarity??(h.templateId==="safe_charm"?"rare":h.templateId==="starlight_stone"?"uncommon":"common"),W=re[B],F=Vt(h.templateId),D=!!(F&&!Ut(p,F)),U=b&&p.inventory.some(L=>L.templateId===h.templateId),f=g.activeEquipTooltipOwner===t&&g.inspectedShopOfferId===h.templateId,$=st(w);return`
        <button
          type="button"
          class="compact-shop-tile${f?" is-selected":""}${D?" is-dimmed":""}"
          data-inspect-shop="${h.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${W.color}"
          style="border-color:${f?"#ffe07d":W.color};"
          title="${l(w.name)} • ${l($.label)} (${h.price}g)"
        >
          <img src="${de(h.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${D?`<span class="compact-tile-warn">${H("lock","px-icon-xs")}</span>`:U?'<span class="compact-tile-key">✓</span>':""}
          ${Ge(w,p.classId,"is-tr")}
          <span class="compact-shop-price">${h.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${r}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${C}</div>
  `,Fe(e,t),St(e,s,c),e.querySelectorAll("[data-inspect-shop]").forEach(h=>{h.addEventListener("click",()=>{const w=h.dataset.inspectShop,B=a.find(W=>W.templateId===w);B&&(g.activeEquipTooltipOwner===t&&g.activeEquipTooltipKey===`shop:${w}`?x(t):S(B,h))})}),g.activeEquipTooltipOwner===t&&g.inspectedShopOfferId){const h=a.find(B=>B.templateId===g.inspectedShopOfferId),w=h?e.querySelector(`[data-inspect-shop="${g.inspectedShopOfferId}"]`):null;h&&w?S(h,w):x(t)}}function co(e){Ds[e]&&(g.selectedWorldMapZoneId=e,g.pendingFocusWorldMapTooltip=!0)}const Te=new Map;function Oa(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(a=>a.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Ps(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${Oa(e).map(a=>`<button type="button" class="bank-split-chip${s===a.qty?" active":""}" data-split-qty="${a.qty}">${a.label}</button>`).join("")}
    </div>`}function Fa(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const _s={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let pt="stock",Ke=null,ot=null,ws=null,ze=null,je=null,Ue=null,Ot=null,Ft=null,Dt=null;const Wt=new WeakMap;function Ye(){return ze?Promise.resolve(ze):(Ot||(Ot=Yt(()=>import("./socialPanel-CEzSQ5mM.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(ze=e,e))),Ot)}function Xe(){return je?Promise.resolve(je):(Ft||(Ft=Yt(()=>import("./skillingPanel-BebkpAwy.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(je=e,e))),Ft)}function lt(){return Ue?Promise.resolve(Ue):(Dt||(Dt=Yt(()=>import("./atlasPanel-DS8Y3jL1.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(Ue=e,e))),Dt)}function po(){const e=()=>{lt(),Xe(),Ye()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function ve(e,s,t,a,r,c){if(Wt.set(e,{modal:s,ctx:t}),a){c(a,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${l(Da(s))}…</div>`),r().then(b=>{delete e.dataset.lazyLoading;const p=Wt.get(e);!e.isConnected||!p||p.modal!==s||c(b,e,p.ctx)})}function Da(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack & Quick Slots";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function uo(e,s,t){switch(Wt.set(e,{modal:s,ctx:t}),s){case"character":Va(e,t);break;case"inventory":ke(e,t);break;case"bank":it(e,t);break;case"market":ve(e,s,t,Ue,lt,(a,r,c)=>a.renderMarket(r,c));break;case"talents":Ka(e,t);break;case"jobs":Xa(e,t);break;case"quests":Ga(e,t);break;case"dialogue":Ja(e,t);break;case"quest_complete":Wa(e,t);break;case"forge":Rs(e,t);break;case"spells":Xt(e,t);break;case"skills":ve(e,s,t,je,Xe,(a,r,c)=>a.renderSkills(r,c));break;case"slayer":ve(e,s,t,Ue,lt,(a,r,c)=>a.renderSlayer(r,c));break;case"world_map":ve(e,s,t,Ue,lt,(a,r,c)=>a.renderWorldMap(r,c));break;case"pets":ve(e,s,t,Ue,lt,(a,r,c)=>a.renderPets(r,c));break;case"cooking":ve(e,s,t,je,Xe,(a,r,c)=>a.renderCooking(r,c));break;case"smithing":ve(e,s,t,je,Xe,(a,r,c)=>a.renderSmithing(r,c));break;case"herblore":ve(e,s,t,je,Xe,(a,r,c)=>a.renderHerblore(r,c));break;case"runecrafting":ve(e,s,t,je,Xe,(a,r,c)=>a.renderRunecrafting(r,c));break;case"skilling_vendor":ve(e,s,t,je,Xe,(a,r,c)=>a.renderSkillingVendor(r,c));break;case"party":ve(e,s,t,ze,Ye,(a,r,c)=>a.renderPartyAndPq(r,c));break;case"guild":ve(e,s,t,ze,Ye,(a,r,c)=>a.renderGuild(r,c));break;case"friends":ve(e,s,t,ze,Ye,(a,r,c)=>a.renderFriends(r,c));break;case"inspect":ve(e,s,t,ze,Ye,(a,r,c)=>a.renderInspect(r,c));break;case"trade":ve(e,s,t,ze,Ye,(a,r,c)=>a.renderTrade(r,c));break;case"codex":ve(e,s,t,Ue,lt,(a,r,c)=>a.renderCodex(r,c));break;case"chat":ve(e,s,t,ze,Ye,(a,r,c)=>a.renderChat(r,c));break;case"merchant":bt(e,t);break;case"settings":Hs(e,t);break}}function qs(e,s,t){const a=e.equipment[s];if(!a){const b=de(As[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${xe[s]} (Empty)"
        aria-label="${xe[s]} Empty"
      >
        <img src="${b}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${Ia[s]}</span>
      </button>`}const r=re[a.rarity],c=st(a);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${r.color}"
      style="border-color: ${t?"#ffe07d":r.color};"
      title="${l(a.name)}${a.upgradeLevel>0?` +${a.upgradeLevel}`:""} • ${l(c.label)}"
      aria-label="${l(a.name)} (${l(c.label)})"
    >
      <img src="${de(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${Ge(a,e.classId)}
      ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
    </button>`}function Qa(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${xe[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${xe[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const a=re[t.rarity],r=Oe(t),c=t.setId??oe[t.templateId]?.setId,b=c?`<span class="set-tag-pill" style="color:${Ne[c].color}">${l(Ne[c].name)}</span>`:"";return{borderColor:a.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${a.color}99;">
          <img src="${de(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${Ge(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${a.color}">${l(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${a.color}">${a.label}</span>
            ${Ae(t,e)}
            <span class="equip-slot-tag">${xe[s]}</span>
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?l(t.description):_e(r)}</div>
      ${tt(t,!0)}
      <div class="item-meta-pills">${_t(t)}${b}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Qt(e,s,t,a){const{html:r,borderColor:c}=Qa(s.player,t),b=Jt.includes(t)?"right":"left";ja("character",a,r,c,b,p=>{p.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{x("character")}),p.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("inventory")}),p.querySelector("[data-unequip]")?.addEventListener("click",()=>{x("character"),s.send({type:"unequip_slot",slot:t})})}),Fe(e,"character")}function Va(e,s){const{player:t,compactPhone:a,characterSubTab:r}=s,c=Ts(t),b=rt[t.classId],p=t.subClass?Be[t.subClass]:null,S=Is(t),C=fa(t).length,h=va(t),w=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${r==="gear"?" active":""}" data-char-subtab="gear">${H("sword_cross","px-icon-xs")} Gear &amp; Stats</button>
      <button type="button" class="talents-tab-btn${r==="style"?" active":""}" data-char-subtab="style">${H("sparkle","px-icon-xs")} Style &amp; Titles (${C}/${Pt.length})</button>
    </div>
  `;if(r==="style"){g.activeEquipTooltipOwner==="character"&&x("character");const m=t.cosmetics?.hairStyle??"classic",n=t.cosmetics?.hairColor??"",i=t.cosmetics?.cloakTint??null,k=t.cosmetics?.titleId??null,P=ma.map(o=>`<button type="button" class="style-chip-btn${m===o.id?" active":""}" data-cosmetic-hair-style="${o.id}">${l(o.label)}</button>`).join(""),M=ha.map(o=>`<button type="button" class="style-swatch-btn${n===o.hex?" active":""}" data-cosmetic-hair-color="${o.hex??""}" style="background:${o.hex??"#666"};" title="Hair: ${l(o.label)}" aria-label="${l(o.label)}"></button>`).join(""),d=ya.map(o=>`<button type="button" class="style-swatch-btn${(i??"")===(o.hex??"")?" active":""}${o.hex?"":" is-reset"}" data-cosmetic-cloak="${o.hex??""}" style="${o.hex?`background:${o.hex};`:""}" title="Cloak Dye: ${l(o.label)}" aria-label="${l(o.label)}">${o.hex?"":"↺"}</button>`).join(""),q=[`<button type="button" class="title-badge-btn${k?"":" active"}" data-cosmetic-title="">No Title</button>`,...Pt.map(o=>{const v=o.isUnlocked(t),A=k===o.id;return`
          <button
            type="button"
            class="title-badge-btn${A?" active":""}${v?"":" is-locked"}"
            data-cosmetic-title="${o.id}"
            ${v?"":"disabled"}
            style="${v?`border-color:${o.badgeColor}66;`:""}"
            title="${l(v?`${o.label} — Tap to display above your hero`:`Locked: ${o.unlockHint}`)}"
          >
            <span style="color:${v?o.badgeColor:"var(--ink-muted)"}; font-weight:700;">${v?`«${l(o.label)}»`:`${H("lock","px-icon-xs")} ${l(o.label)}`}</span>
            <small>${v?A?"Equipped ✓":"Equip":l(o.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${w}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${l(t.name)}</strong>
          <div class="item-stats-line">${h?`<span style="color:${h.badgeColor}; font-weight:700;">«${l(h.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${P}</div>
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
        <h3 class="section-heading">Earned Titles (${C}/${Pt.length})</h3>
        <div class="titles-grid">${q}</div>
      </div>
    `;const y=e.querySelector("#paper-doll-canvas");y&&yt(y,t),e.querySelectorAll("[data-char-subtab]").forEach(o=>{o.addEventListener("click",()=>{s.onSetCharacterSubTab(o.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(o=>{o.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:o.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(o=>{o.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:o.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(o=>{o.addEventListener("click",()=>{const v=o.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:v||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(o=>{o.addEventListener("click",()=>{const v=o.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:v||null})})});return}!a&&g.activeEquipTooltipOwner==="character"&&x("character");const B=a?Jt.map(m=>qs(t,m,g.inspectedEquipSlot===m)).join(""):Jt.map(m=>ks(t,m)).join(""),W=a?hs.map(m=>qs(t,m,g.inspectedEquipSlot===m)).join(""):hs.map(m=>ks(t,m)).join(""),F=c.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${c.activeSets.map(m=>{const i=Ne[m.id].tiers.map(k=>`<span class="set-tier-chip ${m.equippedCount>=k.pieces?"active":"inactive"}">(${k.pieces}pc) ${l(k.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${m.color}">${l(m.name)} (${m.equippedCount}/${m.totalPieces})</strong>
                    <div class="set-tier-chips">${i}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",D=$t.map(m=>`<div class="stat-box"><span>${kt[m].label}</span><strong>${S[m]}</strong></div>`).join(""),U=["Bossing","Farming","Skilling"],f=(m,n)=>{const i=t.loadouts?.[m]??null,k=i?.name??U[m]??`Set ${m+1}`;g.inspectedLoadoutSlot=m;const P=i?.equipmentNames?Object.entries(i.equipmentNames).filter(([,y])=>!!y):[],M=P.length>0?P.map(([y,o])=>`<div class="loadout-tt-row"><span>${l(xe[y]??y)}</span><strong>${l(o)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',d=i?.actionBars?.length??0,q=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${m+1}: ${l(k)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${M}</div>
      ${d>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${d} action bar${d===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${l(k)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${i?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${i?"Save &amp; Rename":"Save Current"}</button>
        ${i?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;Pe({owner:"character",key:`loadout:${m}`,anchorEl:n,html:q,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${m+1}`,bindEvents:y=>{y.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("character")}),y.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{x("character"),s.send({type:"apply_loadout",slot:m})});const o=y.querySelector("#btn-loadout-tt-save");o?.addEventListener("click",()=>{const A=y.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(i&&o.dataset.confirmed!=="1"){o.dataset.confirmed="1",o.textContent="Confirm Overwrite?",o.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:m,name:A||void 0})});const v=y.querySelector("#btn-loadout-tt-delete");v?.addEventListener("click",()=>{if(v.dataset.confirmed!=="1"){v.dataset.confirmed="1",v.textContent="Confirm Delete?";return}x("character"),s.send({type:"delete_loadout",slot:m})})}})},$=Array.from({length:$a},(m,n)=>{const i=t.loadouts?.[n]??null,k=i?.name??U[n]??`Set ${n+1}`,P=i?Object.keys(i.equipmentIds??{}).length:0,M=g.activeEquipTooltipOwner==="character"&&g.inspectedLoadoutSlot===n;return`
      <div class="loadout-slot-card${i?" is-saved":""}${M?" is-selected":""}">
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
            <strong class="loadout-slot-name">${l(k)}</strong>
          </div>
          <div class="loadout-slot-count">${i?`${P} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${n}" ${i?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${n}" data-has-preset="${i?"1":"0"}" title="${i?"Overwrite saved gear & action bars in slot "+(n+1):"Save current worn gear & action bars into slot "+(n+1)}">Save</button>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${w}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${a?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${B}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${l(t.guildTag)}]</span> `:""}${l(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level} ${p?`<span style="color:${p.color}; font-weight:700;">${l(p.name)}</span>`:mt(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${l(b.name)} path)</span>`:l(b.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${$s(Ve.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${W}</div>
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
          <div class="stats-summary">${D}</div>
          ${(t.unspentAp??0)>0?`<button type="button" class="btn-secondary btn-xs char-ap-cta" data-goto-talents="1">Spend ${t.unspentAp} Stat Pts →</button>`:""}
        </div>
        <div class="loadout-presets-card">
          <div class="loadout-presets-head">
            <strong>Gear Loadout Presets</strong>
            <span>Tap preset to preview, rename, or delete</span>
          </div>
          <div class="loadout-presets-grid">${$}</div>
        </div>
      </div>
    </div>
  `;const L=e.querySelector("#paper-doll-canvas");if(L&&yt(L,t),e.querySelectorAll("[data-char-subtab]").forEach(m=>{m.addEventListener("click",()=>{s.onSetCharacterSubTab(m.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",m=>{const n=Ra(t.classId),i=n.indexOf(Ve.pose);Ve.pose=n[(i+1)%n.length],m.currentTarget.textContent=`Pose: ${$s(Ve.pose)}`,L&&yt(L,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Ve.flip=!Ve.flip,L&&yt(L,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(m=>{m.addEventListener("click",n=>{n.stopPropagation();const i=m.dataset.inspectSlot;if(g.inspectedEquipSlot===i&&g.activeEquipTooltipOwner==="character"){x("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(k=>{const P=k===m;k.classList.toggle("is-selected",P),P?k.style.borderColor="#ffe07d":k.dataset.baseBorderColor?k.style.borderColor=k.dataset.baseBorderColor:k.style.removeProperty("border-color")}),g.inspectedEquipSlot=i,Qt(e,s,i,m)})}),a&&g.inspectedEquipSlot&&g.activeEquipTooltipOwner==="character"){const m=e.querySelector(`[data-inspect-slot="${g.inspectedEquipSlot}"]`);if(m){const n=m.getBoundingClientRect();n.width>0&&n.height>0?Qt(e,s,g.inspectedEquipSlot,m):requestAnimationFrame(()=>{g.inspectedEquipSlot&&m.isConnected&&Qt(e,s,g.inspectedEquipSlot,m)})}else x("character")}e.querySelectorAll("[data-unequip]").forEach(m=>{m.addEventListener("click",()=>s.send({type:"unequip_slot",slot:m.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(m=>{m.addEventListener("click",()=>{const n=Number(m.dataset.inspectLoadout);Number.isFinite(n)&&(g.activeEquipTooltipOwner==="character"&&g.activeEquipTooltipKey===`loadout:${n}`?x("character"):f(n,m))})}),e.querySelectorAll("[data-save-loadout]").forEach(m=>{m.addEventListener("click",()=>{const n=Number(m.dataset.saveLoadout);if(Number.isFinite(n)){if(m.dataset.hasPreset==="1"&&m.dataset.confirmed!=="1"){m.dataset.confirmed="1",m.textContent="Overwrite?",m.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:n})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(m=>{m.addEventListener("click",()=>{const n=Number(m.dataset.applyLoadout);Number.isFinite(n)&&(x("character"),s.send({type:"apply_loadout",slot:n}))})})}function ke(e,s){const{player:t,compactPhone:a,isBankOpen:r}=s,[c,b]=At(t),p=oe[c],S=oe[b],C=ps(t,c),h=ps(t,b),w=t.questItems??[],B=g.bagSearchQuery.trim().toLowerCase(),W=g.bagSubTab,F=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${W==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${W==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Backpack</span>
        <span class="bag-inv-tab-pill">${t.inventory.length}/${at}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${W==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${W==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${H("scroll","px-icon-xs")} Quest Items</span>
        ${w.length>0?`<span class="bag-inv-tab-pill">${w.length}</span>`:""}
      </button>
    </div>
  `,D=()=>{e.querySelectorAll("[data-bag-subtab]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.bagSubtab;!L||L===g.bagSubTab||(g.bagSubTab=L,x("inventory"),ke(e,s))})})};if(W==="quest"){const $=w.filter(i=>B?i.name.toLowerCase().includes(B)||i.description.toLowerCase().includes(B):!0),L=(i,k)=>{const P=i.quantity>1?` ×${i.quantity}`:"",M=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${de(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${l(i.name)}${P}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${l(i.description)}</div>
      `;g.inspectedBagItemId=null,g.inspectedQuestPouchId=i.id,Pe({owner:"inventory",key:`qp:${i.id}`,anchorEl:k,html:M,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:i.name,bindEvents:d=>{d.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")})}})},m=w.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:$.length===0?`<div class="quest-inv-empty">No quest items match "${l(g.bagSearchQuery)}".</div>`:a||r?`<div class="compact-icon-grid">${$.map(i=>{const k=g.inspectedQuestPouchId===i.id&&g.activeEquipTooltipOwner==="inventory";return`
                    <button
                      type="button"
                      class="compact-icon-tile${k?" is-selected":""}"
                      data-inspect-qp="${i.id}"
                      data-tt-anchor="1"
                      data-tt-owner="inventory"
                      data-base-border-color="#d6a84c"
                      style="border-color:${k?"#ffe07d":"#d6a84c"};"
                      title="${l(i.name)} • Quest Item (Cannot be banked)"
                      aria-label="${l(i.name)} (Quest Item)"
                    >
                      <img src="${de(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:""}
                    </button>`}).join("")}</div>`:`<div class="quest-inv-list">${$.map(i=>`
                    <div class="quest-inv-card" title="${l(i.description)}">
                      <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                        <img src="${de(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      </div>
                      <div class="quest-inv-card-body">
                        <div class="quest-inv-card-head">
                          <strong>${l(i.name)}${i.quantity>1?` ×${i.quantity}`:""}</strong>
                          <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                        </div>
                        <div class="quest-inv-card-desc">${l(i.description)}</div>
                      </div>
                    </div>`).join("")}</div>`;e.innerHTML=`
      ${F}
      ${r?`<div class="quest-inv-nonbank-banner" role="status">
               ${H("lock","px-icon-xs")}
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
          value="${l(g.bagSearchQuery)}"
          aria-label="Search Quest Items"
        />
        ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${m}
    `,D(),Fe(e,"inventory");const n=e.querySelector("#bag-search-input");if(n?.addEventListener("input",()=>{const i=n.selectionStart??n.value.length;g.bagSearchQuery=n.value,x("inventory"),ke(e,s);const k=e.querySelector("#bag-search-input");k&&(k.focus(),k.setSelectionRange(i,i))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{g.bagSearchQuery="",x("inventory"),ke(e,s)}),e.querySelectorAll("[data-inspect-qp]").forEach(i=>{i.addEventListener("click",()=>{const k=i.dataset.inspectQp;if(g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey===`qp:${k}`){x("inventory");return}const P=w.find(M=>M.id===k);P&&L(P,i)})}),g.activeEquipTooltipOwner==="inventory"&&g.inspectedQuestPouchId){const i=w.find(P=>P.id===g.inspectedQuestPouchId),k=i?e.querySelector(`[data-inspect-qp="${i.id}"]`):null;i&&k?L(i,k):x("inventory")}return}const U=($,L)=>{if($.kind==="quest")return!1;if(L&&g.bagRarityFilter!=="all"){const m=bs.indexOf(g.bagRarityFilter);if(bs.indexOf($.rarity)<m)return!1}return B?$.name.toLowerCase().includes(B)||$.description.toLowerCase().includes(B)||$.rarity.toLowerCase().includes(B):!0};if(r){const $=s.bankVaultTab==="shared",L=new Set(t.inventory.filter(d=>!d.locked&&d.kind!=="quest").map(d=>d.id));for(const d of Array.from(ue))L.has(d)||ue.delete(d);const m=(d,q)=>{const y=re[d.rarity],o=d.kind==="equipment"?Oe(d):{},v=d.kind==="equipment"?_e(o):l(d.description),A=d.quantity>1?` ×${d.quantity}`:"",G=d.upgradeLevel>0?` +${d.upgradeLevel}`:"",T=d.kind==="equipment"&&d.slot?et(t,o,d.slot,!0):"",Q=Math.max(1,Math.min(d.quantity,Te.get(`bag:${d.id}`)??d.quantity));Te.set(`bag:${d.id}`,Q);const N=$?nt(d,Q):0,K=!$||t.gold>=N,j=`
        <div class="equip-tooltip-head">
          ${Se(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,quantity:d.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${y.color}">${d.locked?`${H("lock","px-icon-xs")} `:""}${l(d.name)}${G}${A}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Ae(d,t)}
              <span class="item-rarity-pill" style="color:${y.color}">${y.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${v}</div>
        ${T}
        ${tt(d,!0)}
        ${d.locked?"":Ps(d.quantity,Q)}
        ${$&&!d.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${K?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${N}g</strong>${K?"":` (Have ${t.gold}g)`}</div>`:""}
        ${d.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${d.id}">${H("unlock","px-icon-xs")} Unlock</button>
               </div>`:$?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${d.id}" ${K?"":"disabled"}>
                     Send${d.quantity>1?` ×${Q}`:""} to Shared Vault (-${N}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${d.id}">Deposit${d.quantity>1?` ×${Q}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${d.id}" title="Lock item so Deposit All keeps it safe">${H("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;Pe({owner:"inventory",key:`bank-bag:${d.id}`,anchorEl:q,html:j,borderColor:y.color,preferredSide:"vertical",ariaLabel:d.name,highlightAnchor:!!(d.locked||$),bindEvents:ee=>{let ae=Q;const Y=se=>{if(ae=Math.max(1,Math.min(d.quantity,se)),Te.set(`bag:${d.id}`,ae),ee.querySelectorAll("[data-split-qty]").forEach(ce=>{ce.classList.toggle("active",Number(ce.dataset.splitQty)===ae)}),$){const ce=nt(d,ae),ye=t.gold>=ce,ie=ee.querySelector("[data-tt-fee-line]");ie&&(ie.style.color=ye?"#fde68a":"#fca5a5",ie.innerHTML=`${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${ce}g</strong>${ye?"":` (Have ${t.gold}g)`}`);const fe=ee.querySelector("[data-tt-shared-deposit]");fe&&(fe.disabled=!ye,fe.textContent=`Send${d.quantity>1?` ×${ae}`:""} to Shared Vault (-${ce}g)`)}else{const ce=ee.querySelector("[data-tt-deposit]");ce&&(ce.textContent=`Deposit${d.quantity>1?` ×${ae}`:""}`)}};ee.querySelectorAll("[data-split-qty]").forEach(se=>{se.addEventListener("click",()=>{Y(Number(se.dataset.splitQty))})}),ee.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ue.delete(d.id),x("inventory"),ke(e,s)}),ee.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{ue.delete(d.id),Te.delete(`bag:${d.id}`),x("inventory"),s.send({type:"bank_deposit",itemId:d.id,quantity:ae})}),ee.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{ue.delete(d.id),Te.delete(`bag:${d.id}`),x("inventory"),s.send({type:"shared_bank_deposit",itemId:d.id,quantity:ae})}),ee.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{ue.delete(d.id),x("inventory"),s.send({type:"toggle_lock_item",itemId:d.id})})}})},n=t.inventory.filter(d=>U(d,!1)),i=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':n.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${l(g.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${n.map(d=>{const q=re[d.rarity],y=st(d),o=!$&&ue.has(d.id),v=$?` • Transfer Fee ${nt(d,d.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${o?" is-bank-picked":""}${d.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${d.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${q.color}"
                    style="border-color:${o?"#4ade80":q.color};"
                    title="${l(d.name)} • ${l(y.label)}${v}${d.locked?" (Locked)":""}"
                    aria-label="${l(d.name)} (${l(y.label)})"
                  >
                    <img src="${de(d.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${o?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${d.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${d.upgradeLevel>0?`<span class="compact-tile-upg">+${d.upgradeLevel}</span>`:""}
                    ${d.quantity>1?`<span class="compact-tile-qty">×${d.quantity}</span>`:Ge(d,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,k=ue.size,P=L.size;e.innerHTML=`
      ${F}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${$?"Shared Vault Transfer":"Banking Mode"}</span>
        <span class="bank-mode-meta">${t.inventory.length}/${at} • ${$?`${H("coin","px-icon-xs")} ${t.gold}g (Fee per item)`:`${H("lock","px-icon-xs")} Locked kept safe`}</span>
      </div>
      <div class="bag-search-bar">
        <input
          id="bag-search-input"
          class="bag-search-input"
          type="text"
          placeholder="Search backpack..."
          value="${l(g.bagSearchQuery)}"
          aria-label="Search Backpack"
        />
        ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${i}
      ${$?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${k>0?`<strong>${k}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${k>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${k===0?"disabled":""}>
                   ${k>0?`Deposit (${k})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${P===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${P})
                 </button>
               </div>
             </div>`}
    `,D(),Fe(e,"inventory");const M=e.querySelector("#bag-search-input");if(M?.addEventListener("input",()=>{const d=M.selectionStart??M.value.length;g.bagSearchQuery=M.value,x("inventory"),ke(e,s);const q=e.querySelector("#bag-search-input");q&&(q.focus(),q.setSelectionRange(d,d))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{g.bagSearchQuery="",x("inventory"),ke(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(d=>{d.addEventListener("click",()=>{const q=d.dataset.bankBagTile,y=t.inventory.find(A=>A.id===q);if(!y)return;if($||y.locked){g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey===`bank-bag:${q}`?x("inventory"):m(y,d);return}ue.has(q)?ue.delete(q):ue.add(q);const o=e.closest(".rpg-window-scroll"),v=o?.scrollTop??0;if(ke(e,s),o&&(o.scrollTop=v),ue.size===1){const[A]=Array.from(ue),G=t.inventory.find(Q=>Q.id===A),T=e.querySelector(`[data-bank-bag-tile="${A}"]`);G&&T&&m(G,T)}else x("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{ue.clear(),x("inventory"),ke(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const d=Array.from(ue);d.length!==0&&(ue.clear(),x("inventory"),d.length===1?s.send({type:"bank_deposit",itemId:d[0]}):s.send({type:"bank_deposit_batch",itemIds:d}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{ue.clear(),x("inventory"),s.send({type:"bank_deposit_all"})}),g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey?.startsWith("bank-bag:")){const d=g.activeEquipTooltipKey.slice(9),q=t.inventory.find(o=>o.id===d),y=q?e.querySelector(`[data-bank-bag-tile="${d}"]`):null;q&&y&&($||q.locked||ue.size===1)?m(q,y):x("inventory")}return}if(a){const $=(i,k)=>{const P=re[i.rarity],M=i.kind==="equipment"?Oe(i):{},d=i.kind==="equipment"?_e(M):l(i.description),q=i.quantity>1?` ×${i.quantity}`:"",y=i.upgradeLevel>0?` +${i.upgradeLevel}`:"",o=i.kind==="tool"?"Tool • Weapon":P.label,v=oe[i.templateId],A=i.kind==="consumable"&&!!(v?.healHp||v?.healMp||v?.foodBuff),G=A&&c===i.templateId,T=A&&b===i.templateId,Q=i.reqStats??v?.reqStats,N=dt(t,i),K=N.ok&&i.kind==="equipment"&&Q?`<div class="item-req-line met">Req: ${$t.filter(ie=>(Q[ie]??0)>0).map(ie=>`${Q[ie]} ${kt[ie].label}`).join(" • ")} ✓</div>`:"",j=N.ok?K:N.reasons.map(ie=>`<div class="item-req-line unmet">! ${l(ie)}</div>`).join(""),ee=i.setId??v?.setId,ae=ee?`<span class="set-tag-pill" style="color:${Ne[ee].color}">${l(Ne[ee].name)} Set</span>`:"",Y=_t(i),se=i.kind==="equipment"&&i.slot?et(t,M,i.slot,!0):"",ce=N.isEquippable,ye=`
        <div class="equip-tooltip-head">
          ${Se(i.templateId,i.rarity,{upgradeLevel:i.upgradeLevel,quantity:i.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${P.color}">${i.locked?`${H("lock","px-icon-xs")} `:""}${l(i.name)}${y}${q}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Ae(i,t)}
              <span class="item-rarity-pill" style="color:${P.color}">${o}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${d}</div>
        ${se}
        ${tt(i,!1)}
        ${j}
        ${Y||ae?`<div class="item-meta-pills">${Y}${ae}</div>`:""}
        <div class="equip-tooltip-actions">
          ${ce?`<button type="button" class="btn-primary btn-xs${N.ok?"":" is-equip-blocked"}" data-equip="${i.id}">Equip</button>`:""}
          ${i.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${i.id}">Use</button>`:""}
          ${A?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${G?" is-bound":""}" data-bind-quick="0:${i.templateId}">${G?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${A?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${T?" is-bound":""}" data-bind-quick="1:${i.templateId}">${T?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${i.locked?" is-locked":""}" data-toggle-lock="${i.id}" title="${i.locked?"Unlock item":"Lock item to prevent selling or trading"}">${i.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${i.id}" ${i.locked?'disabled title="Unlock item first"':""}>Sell (${i.sellValue+i.upgradeLevel*15}g)</button>
        </div>
      `;g.inspectedQuestPouchId=null,g.inspectedBagItemId=i.id,Pe({owner:"inventory",key:`bag:${i.id}`,anchorEl:k,html:ye,borderColor:P.color,preferredSide:"left",ariaLabel:i.name,bindEvents:ie=>{ie.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")}),ie.querySelector("[data-equip]")?.addEventListener("click",()=>{const fe=dt(t,i);if(!fe.ok){ys(i,fe.reasons);return}x("inventory"),s.send({type:"equip_item",itemId:i.id})}),ie.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:i.id})}),ie.querySelectorAll("[data-bind-quick]").forEach(fe=>{fe.addEventListener("click",()=>{const[we,qe]=fe.dataset.bindQuick.split(":"),_=Number(we),V=[...At(t)];(_===0||_===1)&&(V[_]=qe,s.send({type:"set_quick_consumables",slots:V}))})}),ie.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:i.id})}),ie.querySelector("[data-sell]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"sell_item",itemId:i.id})})}})},L=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${l(g.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(i=>{const k=i==="all"?"All":`${re[i].label}+`;return`<button type="button" class="bag-rarity-pill${g.bagRarityFilter===i?" active":""}" data-bag-rarity-filter="${i}">${k}</button>`}).join("")}
        </div>
      </div>
    `,m=t.inventory.filter(i=>U(i,!0)),n=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':m.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No backpack items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${m.map(i=>{const k=re[i.rarity],P=oe[i.templateId],M=st(i),d=i.kind==="consumable"&&!!(P?.healHp||P?.healMp||P?.foodBuff),q=d&&c===i.templateId?"Q":d&&b===i.templateId?"E":"",y=dt(t,i),o=y.isEquippable&&!y.ok,v=g.inspectedBagItemId===i.id&&g.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${v?" is-selected":""}${i.locked?" is-item-locked":""}"
                    data-inspect-bag="${i.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${k.color}"
                    style="border-color:${v?"#ffe07d":k.color};"
                    title="${l(i.name)} • ${l(M.label)}${i.locked?" (Locked)":""}"
                    aria-label="${l(i.name)} (${l(M.label)})"
                  >
                    <img src="${de(i.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${q?`<span class="compact-tile-key">${q}</span>`:o?'<span class="compact-tile-warn">!</span>':""}
                    ${i.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${i.upgradeLevel>0?`<span class="compact-tile-upg">+${i.upgradeLevel}</span>`:""}
                    ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:Ge(i,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${F}
      <div class="compact-quick-bar">
        <div class="compact-quick-pill" title="${l(p?.name??c)}">
          <span class="quick-slot-key">Q</span>
          <img src="${de(c)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${C}</strong>
        </div>
        <div class="compact-quick-pill" title="${l(S?.name??b)}">
          <span class="quick-slot-key">E</span>
          <img src="${de(b)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${h}</strong>
        </div>
        <span class="gold-pill" style="margin-left:auto;">${t.gold}g</span>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length}/${at})${t.inventory.length>=at?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${ft(t,!0)}
        </div>
        ${L}
        ${vt(t)}
        ${n}
      </div>
    `,Fe(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(i=>{i.addEventListener("click",()=>{const k=i.dataset.inspectBag;if(g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey===`bag:${k}`){x("inventory");return}const P=t.inventory.find(M=>M.id===k);P&&$(P,i)})}),g.activeEquipTooltipOwner==="inventory"&&g.inspectedBagItemId){const i=t.inventory.find(P=>P.id===g.inspectedBagItemId),k=i?e.querySelector(`[data-inspect-bag="${i.id}"]`):null;i&&k?$(i,k):x("inventory")}}else{const $=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${l(g.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(n=>{const i=n==="all"?"All":`${re[n].label}+`;return`<button type="button" class="bag-rarity-pill${g.bagRarityFilter===n?" active":""}" data-bag-rarity-filter="${n}">${i}</button>`}).join("")}
        </div>
      </div>
    `,L=t.inventory.filter(n=>U(n,!0)),m=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':L.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':L.map(n=>{const i=re[n.rarity],k=n.kind==="equipment"?Oe(n):{},P=n.kind==="equipment"?_e(k):l(n.description),M=n.quantity>1?` ×${n.quantity}`:"",d=n.upgradeLevel>0?` +${n.upgradeLevel}`:"",q=n.kind==="tool"?"Tool • Weapon":i.label,y=oe[n.templateId],o=n.kind==="consumable"&&!!(y?.healHp||y?.healMp||y?.foodBuff),v=o&&c===n.templateId,A=o&&b===n.templateId,G=n.reqStats??y?.reqStats,T=dt(t,n),Q=T.ok&&n.kind==="equipment"&&G?`<div class="item-req-line met">Req: ${$t.filter(se=>(G[se]??0)>0).map(se=>`${G[se]} ${kt[se].label}`).join(" • ")} ✓</div>`:"",N=T.ok?Q:T.reasons.map(se=>`<div class="item-req-line unmet">! ${l(se)}</div>`).join(""),K=n.setId??y?.setId,j=K?`<span class="set-tag-pill" style="color:${Ne[K].color}">${l(Ne[K].name)} Set</span>`:"",ee=_t(n),ae=n.kind==="equipment"&&n.slot?et(t,k,n.slot,!1):"",Y=T.isEquippable;return`
                  <div class="item-card item-card-with-sprite${n.locked?" item-card-locked":""}" style="border-color: ${i.color}44">
                    ${Se(n.templateId,n.rarity,{upgradeLevel:n.upgradeLevel,quantity:n.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${i.color}">${n.locked?`${H("lock","px-icon-xs")} `:""}${l(n.name)}${d}${M}</span>
                        <span class="item-card-pills">
                          ${Ae(n,t)}
                          <span class="item-rarity-pill" style="color: ${i.color}">${q}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${P}</div>
                      ${ae}
                      ${tt(n)}
                      ${N}
                      ${ee||j?`<div class="item-meta-pills">${ee}${j}</div>`:""}
                      <div class="item-actions">
                        ${Y?`<button type="button" class="btn-secondary${T.ok?"":" is-equip-blocked"}" data-equip="${n.id}">Equip</button>`:""}
                        ${n.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${n.id}">Use</button>`:""}
                        ${o?`<button type="button" class="btn-secondary btn-bind-slot${v?" is-bound":""}" data-bind-quick="0:${n.templateId}">${v?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${o?`<button type="button" class="btn-secondary btn-bind-slot${A?" is-bound":""}" data-bind-quick="1:${n.templateId}">${A?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${n.locked?" is-locked":""}" data-toggle-lock="${n.id}" title="${n.locked?"Unlock item":"Lock item to protect from selling & trading"}">${n.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${n.id}" ${n.locked?'disabled title="Unlock item first"':""}>Sell (${n.sellValue+n.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${F}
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
              <strong>${l(p?.name??c)}</strong>
              <span>Owned: ×${C}</span>
            </div>
          </div>
          <div class="quick-slot-chip">
            <span class="quick-slot-key">E</span>
            <img src="${de(b)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${l(S?.name??b)}</strong>
              <span>Owned: ×${h}</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length} / ${at})${t.inventory.length>=at?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${ft(t,!1)}
        </div>
        ${$}
        ${vt(t)}
        <div style="display:flex; flex-direction:column; gap:7px;">${m}</div>
      </div>
    `}D();const f=e.querySelector("#bag-search-input");f?.addEventListener("input",()=>{const $=f.selectionStart??f.value.length;g.bagSearchQuery=f.value,x("inventory"),ke(e,s);const L=e.querySelector("#bag-search-input");L&&(L.focus(),L.setSelectionRange($,$))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{g.bagSearchQuery="",x("inventory"),ke(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.bagRarityFilter;L&&(g.bagRarityFilter=L,x("inventory"),ke(e,s))})}),St(e,s,()=>ke(e,s)),e.querySelectorAll("[data-toggle-lock]").forEach($=>{$.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:$.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.equip,m=t.inventory.find(n=>n.id===L);if(m){const n=dt(t,m);if(!n.ok){ys(m,n.reasons);return}}s.send({type:"equip_item",itemId:L})})}),e.querySelectorAll("[data-use]").forEach($=>{$.addEventListener("click",()=>s.send({type:"use_item",itemId:$.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach($=>{$.addEventListener("click",()=>{const[L,m]=$.dataset.bindQuick.split(":"),n=Number(L),i=[...At(t)];(n===0||n===1)&&(i[n]=m,s.send({type:"set_quick_consumables",slots:i}))})}),e.querySelectorAll("[data-sell]").forEach($=>{$.addEventListener("click",()=>s.send({type:"sell_item",itemId:$.dataset.sell}))})}function Rs(e,s){const{player:t,compactPhone:a}=s,r=[];for(const f of Object.values(t.equipment))f&&r.push({item:f,equipped:!0});for(const f of t.inventory)f.kind==="equipment"&&r.push({item:f,equipped:!1});const c=t.inventory.find(f=>f.templateId==="starlight_stone")?.quantity??0,b=t.inventory.find(f=>f.templateId==="safe_charm")?.quantity??0,p=r.find(f=>f.item.id===s.selectedForgeItemId)?.item??r[0]?.item??null,S=p?aa(p.upgradeLevel):null,C=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${l(s.lastUpgradeResult.message)}</div>`:"",h=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${l(s.lastScrollResult.message)}</div>`:"";let w='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',B="";if(p){const f=re[p.rarity],$=Oe(p),L=S?Oe({...p,upgradeLevel:p.upgradeLevel+1}):$,m=oe[p.templateId],n=typeof p.scrollSlotsRemaining=="number"?p.scrollSlotsRemaining:m?Ms(m):5,i=p.scrollSuccesses??0,k=S!==null&&t.gold>=S.goldCost&&c>=S.stoneCost;w=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${Se(p.templateId,p.rarity,{upgradeLevel:p.upgradeLevel,compact:a,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${f.color}; font-size:${a?"0.84rem":"0.95rem"};">
                ${l(p.name)} +${p.upgradeLevel} ${S?`→ +${S.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${Ae(p,t)}
                <span class="item-rarity-pill" style="color:${f.color}">${f.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${_e($)}</div>
            ${S?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${S.targetLevel}):</strong> ${_e(L)}</div>`:""}
            ${p.slot&&t.equipment[p.slot]?.id!==p.id?et(t,$,p.slot,a):""}
            ${tt(p,a)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${n}${i>0?` • Passed ×${i}`:""}</span>
              ${p.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${p.imbuedRune.color}; color:${p.imbuedRune.color};">◆ ${l(p.imbuedRune.name)} (${_e(p.imbuedRune.stats)})</span>`:""}
            </div>
          </div>
        </div>
        ${S?`
          <div class="forge-odds-row">
            <div class="stat-box"><span>SUCCESS</span><strong>${Math.round(S.successRate*100)}%</strong></div>
            <div class="stat-box"><span>GOLD</span><strong>${S.goldCost}g</strong></div>
            <div class="stat-box"><span>STONES</span><strong>${S.stoneCost} / ${c}</strong></div>
          </div>
          ${S.downgradeOnFail?`<label class="forge-checkbox">
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${b<1?"disabled":""} />
                  Use Warding Charm (${b} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${k?"":"disabled"}>
            Temper to +${S.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${oa}) Achieved!</div>`}
        ${(()=>{const M=p.slot?t.equipment[p.slot]?.id===p.id:!1,d=p.rarity==="rare"||p.rarity==="epic"||p.rarity==="mythic",q=d&&t.gold>=Bt&&c>=1,y=M?null:la(p),o=!!(y&&!p.locked),v=Ke===p.id,A=t.skills?.runecrafting?.level??1,G=Object.values(ia).map(Q=>{const N=t.inventory.find(j=>j.templateId===Q.templateId)?.quantity??0,K=N>0&&A>=Q.reqRunecraftingLevel&&t.gold>=Tt;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${Q.templateId}" ${K?"":"disabled"} title="${l(Q.summary)} • Requires Runecrafting Lv.${Q.reqRunecraftingLevel} & ${Tt}g">
                ◆ ${l(Q.name)} (×${N})
              </button>`}).join(""),T=y?`+${y.stones} Stone${y.stones===1?"":"s"}, +${y.essence} Essence, +${y.gold}g`:M?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${q?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${Bt}g (+35 Smithing XP)">
                  ${H("hammer","px-icon-xs")} Reforge (${Bt}g + 1 Stone)
                </button>
                <button type="button" class="${v?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${o?"":"disabled"} title="${l(T)}${p.locked?" (Unlock item first)":""}">
                  ${H("sparkle","px-icon-xs")} ${p.locked?"Locked (Salvage)":v&&y?`Confirm Salvage (${y.stones}S / ${y.essence}E / ${y.gold}g)`:y?`Salvage (+${y.stones} Stone, +${y.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${G}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${d?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${l(T)}. Rune Imbues cost ${Tt}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const P=(M,d)=>{const q=oe[M],y=q?.scrollSpec;if(!q||!y)return;const o=t.inventory.find(Q=>Q.templateId===M)?.quantity??0,v=!y.targetSlots||(p.slot?y.targetSlots.includes(p.slot):!1),A=v&&n>0&&o>0,G=re[q.defaultRarity??"common"];g.inspectedForgeScrollId=M;const T=`
        <div class="equip-tooltip-head">
          ${Se(q.id,q.defaultRarity??"common",{quantity:o>0?o:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${G.color}">${l(q.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(y.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${o}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${_e(y.stats)}${y.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${v?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${y.targetSlots?.join("/")}</div>`}
        ${n<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${q.id}" ${A?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Pe({owner:"forge",key:`forge-scroll:${M}`,anchorEl:d,html:T,borderColor:G.color,preferredSide:"right",ariaLabel:q.name,bindEvents:Q=>{Q.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("forge")}),Q.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const N=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:p.id,scrollTemplateId:M,useSafeCharm:!!(N?.checked??s.useSafeCharm)})})}})};if(a){const M=as.map(d=>{const q=oe[d],y=q?.scrollSpec;if(!q||!y)return"";const o=t.inventory.find(T=>T.templateId===d)?.quantity??0,v=!y.targetSlots||(p.slot?y.targetSlots.includes(p.slot):!1),A=re[q.defaultRarity??"common"],G=g.activeEquipTooltipOwner==="forge"&&g.inspectedForgeScrollId===d;return`
          <button
            type="button"
            class="compact-icon-tile${G?" is-selected":""}${!v||o===0?" is-dimmed":""}"
            data-inspect-scroll="${d}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${A.color}"
            style="border-color:${G?"#ffe07d":A.color};"
            title="${l(q.name)}"
          >
            <img src="${de(q.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(y.successRate*100)}%</span>
            <span class="compact-tile-qty">×${o}</span>
          </button>`}).join("");B=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${n} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${b>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${b})
                </label>`:""}
          <div class="compact-icon-grid">${M}</div>
        </div>`}else{const M=as.map(d=>{const q=oe[d],y=q?.scrollSpec;if(!q||!y)return"";const o=t.inventory.find(T=>T.templateId===d)?.quantity??0,v=!y.targetSlots||(p.slot?y.targetSlots.includes(p.slot):!1),A=v&&n>0&&o>0,G=re[q.defaultRarity??"common"];return`
          <div class="scroll-apply-card${v?"":" scroll-incompatible"}" style="border-color:${G.color}44;">
            ${Se(q.id,q.defaultRarity??"common",{quantity:o>0?o:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${G.color}; font-size:0.77rem;">${l(q.name)}</strong>
                <span class="item-rarity-pill">${Math.round(y.successRate*100)}% • ×${o}</span>
              </div>
              <div class="item-stats-line">${_e(y.stats)}${y.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${v?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${y.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${d}" ${A?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");B=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${n} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${b>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${b} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${M}</div>
        </div>`}e.__openForgeScrollTooltip=P}const W=`
    <div>
      <h3 class="section-heading">${a?`Pick Gear (${r.length})`:`Select Equipment (${r.length})`}</h3>
      <div class="compact-icon-grid">
        ${r.map(({item:f,equipped:$})=>{const L=re[f.rarity],m=p?.id===f.id;return`
              <button
                type="button"
                class="compact-icon-tile${m?" is-selected":""}"
                data-pick-forge="${f.id}"
                style="border-color:${m?"#ffe07d":L.color};"
                title="${l(f.name)}${f.upgradeLevel>0?` +${f.upgradeLevel}`:""}${$?" (Equipped)":" (Bag)"}"
              >
                <img src="${de(f.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${$?'<span class="compact-tile-key">EQ</span>':""}
                ${f.upgradeLevel>0?`<span class="compact-tile-upg">+${f.upgradeLevel}</span>`:""}
                ${Ge(f,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${c}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${b}</strong></span>
    </div>
    ${C}
    ${h}
    ${W}
    ${w}
    ${B}
  `,Fe(e,"forge");const F=e.querySelector("#forge-charm-toggle"),D=e.querySelector("#scroll-charm-toggle");F?.addEventListener("change",()=>s.onToggleSafeCharm(F.checked)),D?.addEventListener("change",()=>s.onToggleSafeCharm(D.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{p&&s.send({type:"upgrade_item",itemId:p.id,useSafeCharm:!!(F?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{p&&(Ke=null,s.send({type:"forge_reforge_item",itemId:p.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(p){if(Ke!==p.id){Ke=p.id,Rs(e,s);return}Ke=null,s.send({type:"forge_salvage_item",itemId:p.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(f=>{f.addEventListener("click",()=>{if(!p)return;Ke=null;const $=f.dataset.forgeImbue;$&&s.send({type:"forge_imbue_rune",itemId:p.id,runeTemplateId:$})})});const U=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(f=>{f.addEventListener("click",()=>{const $=f.dataset.inspectScroll;g.activeEquipTooltipOwner==="forge"&&g.activeEquipTooltipKey===`forge-scroll:${$}`?x("forge"):U?.($,f)})}),e.querySelectorAll("[data-apply-scroll]").forEach(f=>{f.addEventListener("click",()=>{if(!p)return;const $=f.dataset.applyScroll;$&&s.send({type:"apply_scroll",itemId:p.id,scrollTemplateId:$,useSafeCharm:!!(D?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(f=>{f.addEventListener("click",()=>{Ke=null,x("forge"),s.onSelectForgeItem(f.dataset.pickForge)})}),a&&g.activeEquipTooltipOwner==="forge"&&g.inspectedForgeScrollId&&U){const f=e.querySelector(`[data-inspect-scroll="${g.inspectedForgeScrollId}"]`);f?U(g.inspectedForgeScrollId,f):x("forge")}}const wt={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},ut='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Xt(e,s){const{player:t,compactPhone:a,abilitiesTab:r}=s,c=rt[t.classId],b=wt[t.classId],p=mt(t),S=t.subClass?Be[t.subClass]:null,C=Math.max(0,Math.floor(t.unspentSp??0)),h=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${r==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Abilities &amp; Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${r==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Ability Tree${C>0?` <span class="tab-badge">${C}</span>`:""}
      </button>
    </div>
  `;if(r==="tree"){Ua(e,s,h);return}g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey?.startsWith("tree-node:")&&x("spells");const w=Ks(),B=Bs(t.classId),W=Ys(t.classId,t.subClass),F=[...w,...B,...W],D=Xs(t),U=Zs(t),f=ea(t),$=ta(t),L=U?U.id:D.id,m=$?He($.id)??Ze(f.id):Ze(f.id),n=$?$.name:f.name,i=Gt(t.classId,t.subClass),k=Ma(t),P=Math.max(0,Math.min(k.length-1,t.activeActionBar??0)),M=Math.max(0,Math.min(k.length-1,s.selectedActionBarIdx)),d=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),q=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:sa(t.classId,t.level,t.subClass,p),y=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,o=y!==null,v=!o&&!!g.selectingMainAttackSlot,A=o?q[y]:k[M]?.[d]??"",G=_=>{const V=_.jobTier??(_.classId==="beginner"?0:_.requiredSubClass?2:1);return V===1&&p<1?`1st Job (${c.name}) • Lv.${_.unlockLevel}`:V===2&&!t.subClass?`2nd Job • Lv.${ge}`:_.requiredSubClass&&_.requiredSubClass!==t.subClass?`${Be[_.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${_.unlockLevel}`},T=_=>_.jobTier===1&&p<1?`1st Job (${c.name}) • Lv.${_.unlockLevel}`:_.jobTier===2&&!t.subClass?`2nd Job • Lv.${ge}`:_.requiredSubClass&&_.requiredSubClass!==t.subClass?`${Be[_.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${_.unlockLevel}`,Q=_=>_===0?"Starter":_===1?"1st Job":"2nd Job",N=_=>ct(_)?'<span class="spell-role-tag tag-move">Move Slot</span>':_.isSpammable?'<span class="spell-role-tag tag-spam">SPAM</span>':_.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':_.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':_.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",K=_=>_.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${Be[_.requiredSubClass].color}88; color:${Be[_.requiredSubClass].color}">${l(Be[_.requiredSubClass].name)}</span>`:"",j=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:i.filter(_=>_.jobTier===0),spells:w},{key:"job1",title:`1st Job — ${c.name}`,subtitle:`Lv.${he}–29`,accent:c.accentColor,statusHtml:p>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=he?`<span class="ab-job-pill is-ready-instructor" title="Visit ${l(b.name)} inside Valenhold's ${l(b.hall)} to advance!">Visit ${l(b.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${he} Required</span>`,basicAttacks:i.filter(_=>_.jobTier===1),spells:B},{key:"job2",title:`2nd Job — ${S?S.name:"Specialization"}`,subtitle:`Lv.${ge}+`,accent:S?S.color:"#facc15",statusHtml:S?'<span class="ab-job-pill is-unlocked">Mastered</span>':p>=1&&t.level>=ge?`<span class="ab-job-pill is-ready-instructor" title="Visit ${l(b.name)} inside Valenhold's ${l(b.hall)} to choose your 2nd Job!">Visit ${l(b.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${ge} Required</span>`,basicAttacks:i.filter(_=>_.jobTier===2),spells:W}],ee=(d+1)%3,ae=k.map((_,V)=>{const I=!o&&V===M,z=V===P,te=(s.actionBarNames?.[V]??"").trim(),R=te?`${V+1}·${te}`:`Bar ${V+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${I?" is-selected":""}"
          data-select-bar-tab="${V}"
          title="${z?"Currently active in combat":`Edit Bar ${V+1}`}"
        >
          ${z?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${l(R)}</span>
        </button>`}).join(""),Y=k[M]??["","",""],se=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${v?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to slot any Basic Attack or Attack Ability!"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${m.bg2}, ${m.bg} 82%); border-color:${m.rim}; color:${m.fg};">${m.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${l(m.short)}</strong>
      </span>
    </button>
  `,ce=[0,1,2].map(_=>{const V=Y[_]??"",I=He(V),z=!v&&!o&&_===d,te=I?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${I.bg2}, ${I.bg} 82%); border-color:${I.rim}; color:${I.fg};">${I.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${u.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${z?" selected":""}"
          data-select-slot="${M}:${_}"
        >
          ${te}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">S${_+1}</span>
            <strong class="ab-dock-slot-name">${I?l(I.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),ye=[0,1].map(_=>{const V=q[_]??"",I=He(V),z=y===_,te=I?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${I.bg2}, ${I.bg} 82%); border-color:${I.rim}; color:${I.fg};">${I.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${u.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${z?" selected":""}"
          data-select-move-slot="${_}"
          title="Dedicated Right-Side Movement Slot ${_+1} (stays active across all bars!)"
        >
          ${te}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">M${_+1}</span>
            <strong class="ab-dock-slot-name">${I?l(I.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),ie=(s.actionBarNames?.[M]??"").trim(),fe=`
    <div class="ab-bars-sticky">
      <div class="ab-dock-bar-tabs">
        ${ae}
        ${k.length<ts?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Add Action Bar">+</button>':""}
        <span class="ab-dock-tab-actions">
          ${!o&&M!==P?`<button type="button" class="ab-mini-btn" data-activate-bar="${M}">Use</button>`:""}
          ${!v&&!o?`<button type="button" class="ab-mini-btn" id="btn-swap-action-slot" title="Swap Slot ${d+1} with Slot ${ee+1}">⇄</button>`:""}
          ${o&&A?`<button type="button" class="ab-remove-btn" data-clear-move-slot="${y}" title="Clear Movement Slot ${y+1}">Clear</button>`:!v&&!o&&A?'<button type="button" class="ab-remove-btn" data-bind-entry="" title="Clear selected slot">Clear</button>':""}
          ${!o&&k.length>1?`<button type="button" class="ab-remove-btn" data-remove-bar="${M}" title="Remove Bar ${M+1}">✕</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row">
        ${se}
        ${ce}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Right-Side Movement Slots">
        <span class="ab-dock-move-label" title="Always stays to the right of Main Attack when swapping bars">MOVE</span>
        ${ye}
      </div>
    </div>
  `,we=Ca();if(a){const _=(z,te)=>{const R=z.startsWith("basic:")?Cs[z.slice(6)]??null:null,O=R?null:F.find(ne=>ne.id===z)??null,X=!R&&!O?we.find(ne=>ne.id===z)??null:null;if(!R&&!O&&!X)return;g.inspectedSpellEntryId=z;let le="",pe="#e5b864",be="Ability Details";if(R){const ne=Mt(t,R),Z=Ze(R.id),J=L===R.id;pe=J?"#4ade80":Z.rim,be=R.name,le=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Z.bg2}, ${Z.bg} 82%); border-color:${Z.rim}; color:${Z.fg};">${Z.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${ne?Z.rim:"var(--ink-muted)"}">${l(R.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">Range ${R.range}t • ${Math.round(R.powerMultiplier*100)}%</span>
                ${K(R)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${l(R.description)}</div>
          <div class="equip-tooltip-actions">
            ${J?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':ne?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${R.id}">Set on Main Button</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${l(T(R))}</span>`}
          </div>`}else if(O){const ne=Et(t,O),Z=He(O.id),J=_a(t,O),Ce=J.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${l(J.shortBadge)}</span>`:`<span class="spell-role-tag ${J.ok?"tag-weapon":"tag-weapon-missing"}">${J.ok?l(J.shortBadge):`Needs ${l(J.shortBadge)}`}</span>`,Re=!v&&!o&&A===O.id,$e=ss(O),De=ct(O),Je=L===O.id,Me=y??0,Le=q[Me]===O.id;pe=Je?"#4ade80":Le?"#5eead4":Z.rim,be=O.name;const qt=O.cooldownMs<1e3?`${(O.cooldownMs/1e3).toFixed(2)}s`:`${(O.cooldownMs/1e3).toFixed(1)}s`;le=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Z.bg2}, ${Z.bg} 82%); border-color:${Z.rim}; color:${Z.fg};">${Z.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${ne?Z.rim:"var(--ink-muted)"}">${l(O.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${O.mpCost} MP • ${qt}</span>
                ${Ce}${K(O)}${N(O)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${l(O.description)}${!J.ok&&J.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${l(J.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${ne?`${De?`<button type="button" class="${o?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${Me}:${O.id}">
                           ${Le?`On Move ${Me+1} ✓`:`Bind Move ${Me+1}`}
                         </button>`:o?'<span class="item-rarity-pill" style="color:#99f6e4;">Movement abilities only for M1/M2</span>':""}${$e?Je?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${O.id}">Set as Main</button>`:""}
                   <button type="button" class="${$e&&v||De&&o?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${O.id}">
                     ${Re?`On Bar ${M+1} · S${d+1} ✓`:`Bind Bar ${M+1} · S${d+1}`}
                   </button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${l(G(O))}</span>`}
          </div>`}else if(X){const ne=X.itemId?Nt(t,X.itemId):0,Z=X.itemId?oe[X.itemId]:void 0,J=!o&&A===X.id;pe=X.rim,be=X.name,le=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${X.rim}">${l(X.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${ne}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${l(Z?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${X.id}">
              ${J?"Bound Here ✓":`Bind to Bar ${M+1} · Slot ${d+1}`}
            </button>
          </div>`}Pe({owner:"spells",key:`spell:${z}`,anchorEl:te,html:le,borderColor:pe,preferredSide:"right",ariaLabel:be,bindEvents:ne=>{ne.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),ne.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const Z=ne.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;Z&&(s.send({type:"set_basic_attack",attackId:Z}),x("spells"))}),ne.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const Z=ne.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[J,Ce]=Z.split(":"),Re=Number(J)===1?1:0;if(Ce){const $e=[q[0],q[1]];$e[Re]=Ce,s.send({type:"set_movement_slots",movementSlots:$e}),x("spells")}}),ne.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{g.selectingMainAttackSlot=!1,s.onSelectMovementSlot?.(null);const Z=k.map(J=>[...J]);if(Z[M][d]=z,s.send({type:"set_action_bars",actionBars:Z,activeActionBar:P}),x("spells"),z){const J=Z[M].findIndex((Ce,Re)=>!Ce&&Re!==d);J!==-1&&s.onSelectActionSlot(M,J)}})}})},V=j.map(z=>{const te=z.basicAttacks.map(O=>{const X=Mt(t,O),le=Ze(O.id),pe=L===O.id,be=`basic:${O.id}`;return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId===be?" is-selected":""}${pe?" is-bound":""}${!X||o?" is-dimmed":""}"
                data-inspect-spell="${be}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${l(O.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">MAIN</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${le.bg2}, ${le.bg} 82%); border-color:${le.rim}; color:${le.fg};">${le.iconSvg}</span>
                <span class="compact-orb-label">${l(le.short)}</span>
                <span class="compact-orb-sub">${pe?"Active":X?`${O.range}t`:`Lv${O.unlockLevel}`}</span>
              </button>`}).join(""),R=z.spells.map(O=>{const X=Et(t,O),le=He(O.id),pe=L===O.id,be=q.indexOf(O.id),ne=!v&&A===O.id,Z=g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId===O.id,J=!X||o&&!ct(O);return`
              <button
                type="button"
                class="compact-orb-tile${Z?" is-selected":""}${ne||pe||be!==-1?" is-bound":""}${J?" is-dimmed":""}"
                data-inspect-spell="${O.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${l(O.name)}"
              >
                ${pe?'<span class="compact-orb-main-tag">MAIN</span>':be!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">M${be+1}</span>`:ct(O)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">MOVE</span>':O.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">SPAM</span>':""}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${le.bg2}, ${le.bg} 82%); border-color:${le.rim}; color:${le.fg};">${le.iconSvg}</span>
                <span class="compact-orb-label">${l(le.short)}</span>
                <span class="compact-orb-sub">${pe?"Main":be!==-1?`Move ${be+1}`:X?`${O.mpCost}m`:`Lv${O.unlockLevel}`}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${z.key}">
            <div class="ab-job-section-head" style="border-left-color:${z.accent};">
              <div>
                <strong style="color:${z.accent}">${l(z.title)}</strong>
                <span class="ab-job-section-sub">${l(z.subtitle)}</span>
              </div>
              ${z.statusHtml}
            </div>
            <div class="compact-orb-grid">${te}${R}</div>
          </div>`}).join(""),I=we.map(z=>{const te=z.itemId?Nt(t,z.itemId):0,R=!v&&!o&&A===z.id;return`
          <button
            type="button"
            class="compact-orb-tile${g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId===z.id?" is-selected":""}${R?" is-bound":""}${te===0||o?" is-dimmed":""}"
            data-inspect-spell="${z.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${l(z.name)}"
          >
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${z.bg2}, ${z.bg} 82%); border-color:${z.rim}; color:${z.fg};">${z.iconSvg}</span>
            <span class="compact-orb-label">${l(z.short)}</span>
            <span class="compact-orb-sub">×${te}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${h}
      ${fe}
      <div class="compact-inspector-hint">
        ${o?`Editing <strong>MOVE SLOT ${y+1}</strong> (movement abilities only) — tap a teal <strong>MOVE</strong> ability below to bind.`:v?`Editing <strong>MAIN BUTTON</strong> (${l(n)}) — tap any Main Attack or offensive ability below to swap.`:`Editing <strong>Bar ${M+1} · Slot ${d+1}</strong> — tap any orb to inspect, set as Main, or bind.`}
      </div>
      ${V}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Action Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${I}</div>
      </div>
    `,Fe(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(z=>{z.addEventListener("click",()=>{const te=z.dataset.inspectSpell;g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey===`spell:${te}`?x("spells"):_(te,z)})}),g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId){const z=e.querySelector(`[data-inspect-spell="${g.inspectedSpellEntryId}"]`);z?_(g.inspectedSpellEntryId,z):x("spells")}}else{const _=j.map(I=>{const z=I.basicAttacks.map(R=>{const O=Mt(t,R),X=Ze(R.id),le=L===R.id,pe=O?le?"Active Main Button ✓":`Set Main • Range ${R.range}t`:T(R);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${le?" bound-here":""}${!O||o?" locked":""}"
                data-set-basic-attack="${R.id}"
                ${O&&!le&&!o?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${O?X.rim:"var(--ink-muted)"}">${l(R.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${K(R)}</strong>
                    <span class="item-rarity-pill">${l(pe)}</span>
                  </span>
                  <span class="ab-palette-desc">${l(R.description)}</span>
                </span>
              </button>
            `}).join(""),te=I.spells.map(R=>{const O=Et(t,R),X=He(R.id),le=!v&&!o&&A===R.id,pe=L===R.id,be=ss(R),ne=ct(R),Z=q.indexOf(R.id),J=y??0,Ce=o&&q[y]===R.id,Re=!le&&k.some(Le=>Le.includes(R.id)),$e=R.cooldownMs<1e3?`${(R.cooldownMs/1e3).toFixed(2)}s`:`${(R.cooldownMs/1e3).toFixed(1)}s`,De=O?pe?"On Main Button ✓":Z!==-1?`On Move ${Z+1} ✓`:le?"Bound Here":Re?"Bound":`${R.mpCost} MP • ${$e}`:G(R),Je=o&&ne?`data-bind-move-entry="${y}:${R.id}"`:v&&be?`data-set-basic-attack="${R.id}"`:`data-bind-entry="${R.id}"`,Me=!O||o&&!ne;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${le||Ce||v&&pe?" bound-here":""}${Me?" locked":""}"
                  ${Je}
                  ${Me?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${O?X.rim:"var(--ink-muted)"}">${l(R.name)} ${K(R)}${N(R)}</strong>
                      <span class="item-rarity-pill">${l(De)}</span>
                    </span>
                    <span class="ab-palette-desc">${l(R.description)}</span>
                  </span>
                </button>
                ${O&&ne?`<button type="button" class="ab-set-main-mini${q[J]===R.id?" is-active":""}" data-bind-move-entry="${J}:${R.id}" ${q[J]===R.id?"disabled":""}>${q[J]===R.id?`M${J+1} ✓`:`Set M${J+1}`}</button>`:O&&be?`<button type="button" class="ab-set-main-mini${pe?" is-active":""}" data-set-basic-attack="${R.id}" ${pe?"disabled":""}>${pe?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${I.key}">
            <div class="ab-job-section-head" style="border-left-color:${I.accent};">
              <div>
                <strong style="color:${I.accent}">${l(I.title)}</strong>
                <span class="ab-job-section-sub">${l(I.subtitle)}</span>
              </div>
              ${I.statusHtml}
            </div>
            <div class="ab-palette-list">${z}${te}</div>
          </div>`}).join(""),V=we.map(I=>{const z=I.itemId?Nt(t,I.itemId):0,te=I.itemId?oe[I.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!v&&!o&&A===I.id?" bound-here":""}${o?" locked":""}"
            data-bind-entry="${I.id}"
            ${o?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${I.bg2}, ${I.bg} 82%); border-color:${I.rim}; color:${I.fg};">${I.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${I.rim}">${l(I.name)}</strong>
                <span class="item-rarity-pill">×${z}</span>
              </span>
              <span class="ab-palette-desc">${l(te?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${h}
      ${fe}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${o?`Bind Movement Slot M${y+1} (Movement Abilities Only)`:v?`Set Main Attack Button (Active: ${l(n)} • ${Q(D.jobTier)})`:`Bind to Bar ${M+1} · Slot ${d+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${M}"
              maxlength="12"
              placeholder="Name Bar ${M+1}..."
              value="${l(ie)}"
              aria-label="Label for Action Bar ${M+1}"
            />
          </div>
        </div>
        ${_}
        <div class="ab-job-section" data-job-section="consumables" style="margin-top:8px;">
          <div class="ab-job-section-head" style="border-left-color:#f5b041;">
            <div>
              <strong style="color:#f5b041">Consumables</strong>
              <span class="ab-job-section-sub">Optional Action Bar Bind</span>
            </div>
          </div>
          <div class="ab-palette-grid">${V}</div>
        </div>
      </div>
    `}e.querySelectorAll("[data-abilities-tab]").forEach(_=>{_.addEventListener("click",()=>{x("spells");const V=_.dataset.abilitiesTab;V&&s.onSetAbilitiesTab(V)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(_=>{_.addEventListener("click",()=>{const V=Number(_.dataset.selectBarTab);g.selectingMainAttackSlot=!1,s.onSelectActionSlot(V,d)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{g.selectingMainAttackSlot=!0,s.onSelectMovementSlot?.(null),x("spells"),Xt(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(_=>{_.addEventListener("click",()=>{g.selectingMainAttackSlot=!1;const[V,I]=_.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(V,I)})}),e.querySelectorAll("[data-select-move-slot]").forEach(_=>{_.addEventListener("click",()=>{g.selectingMainAttackSlot=!1,x("spells");const V=Number(_.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(V)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(_=>{_.addEventListener("click",()=>{const V=Number(_.dataset.clearMoveSlot)===1?1:0,I=[q[0],q[1]];I[V]="",s.send({type:"set_movement_slots",movementSlots:I})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(_=>{_.addEventListener("click",()=>{const V=_.dataset.bindMoveEntry??"",[I,z]=V.split(":"),te=Number(I)===1?1:0;if(z){const R=[q[0],q[1]];R[te]=z,s.send({type:"set_movement_slots",movementSlots:R})}})}),e.querySelectorAll("[data-activate-bar]").forEach(_=>{_.addEventListener("click",()=>{const V=Number(_.dataset.activateBar);g.selectingMainAttackSlot=!1,s.onSelectActionSlot(V,0),s.send({type:"set_active_action_bar",index:V})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(k.length>=ts)return;g.selectingMainAttackSlot=!1;const _=[...k.map(I=>[...I]),["","",""]],V=_.length-1;s.onSelectActionSlot(V,0),s.send({type:"set_action_bars",actionBars:_,activeActionBar:P})}),e.querySelector("#btn-swap-action-slot")?.addEventListener("click",()=>{const _=(d+1)%3,V=k.map(z=>[...z]),I=V[M][d];V[M][d]=V[M][_],V[M][_]=I,s.onSelectActionSlot(M,_),s.send({type:"set_action_bars",actionBars:V,activeActionBar:P})}),e.querySelectorAll("[data-remove-bar]").forEach(_=>{_.addEventListener("click",()=>{if(k.length<=1)return;const V=Number(_.dataset.removeBar),I=k.map(te=>[...te]).filter((te,R)=>R!==V),z=Math.min(P,I.length-1);s.onSelectActionSlot(Math.min(M,I.length-1),d),s.send({type:"set_action_bars",actionBars:I,activeActionBar:z})})}),e.querySelectorAll("[data-bind-entry]").forEach(_=>{_.addEventListener("click",()=>{g.selectingMainAttackSlot=!1,s.onSelectMovementSlot?.(null);const V=_.dataset.bindEntry??"",I=k.map(z=>[...z]);if(I[M][d]=V,s.send({type:"set_action_bars",actionBars:I,activeActionBar:P}),V){const z=I[M].findIndex((te,R)=>!te&&R!==d);z!==-1&&s.onSelectActionSlot(M,z)}})});const qe=new Map;e.querySelectorAll("[data-bar-name]").forEach(_=>{const V=()=>{const I=Number(_.dataset.barName);Number.isFinite(I)&&s.onRenameActionBar(I,_.value.trim().slice(0,12))};_.addEventListener("input",()=>{const I=Number(_.dataset.barName);if(!Number.isFinite(I))return;const z=qe.get(I);z&&window.clearTimeout(z),qe.set(I,window.setTimeout(()=>{qe.delete(I),V()},350))}),_.addEventListener("change",()=>{const I=Number(_.dataset.barName),z=qe.get(I);z&&(window.clearTimeout(z),qe.delete(I)),V()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(_=>{_.addEventListener("click",()=>{const V=_.dataset.setBasicAttack;V&&s.send({type:"set_basic_attack",attackId:V})})})}function Ua(e,s,t){const{player:a}=s,r=rt[a.classId],c=wt[a.classId],b=Math.max(0,Math.floor(a.unspentSp??0)),p=mt(a),S=a.subClass?Be[a.subClass]:null,C=a.inventory.find(N=>N.templateId==="sp_reset_scroll");ws!==a.id&&(ws=a.id,ot=null);const h=p<1,w=p<2||!S,B=w?h?0:1:2,W=ot??B,F=W>B?B:W;ot!==null&&ot>B&&(ot=B),g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey&&!g.activeEquipTooltipKey.startsWith("tree-node:")&&x("spells");const D=Rt(a.classId,0),U=Rt(a.classId,1),f=Rt(a.classId,2,a.subClass),$=[...D,...U,...f],L=F===0?D:F===1?U:f,m=ka(a.classId,a.subClass),n=Ht(a,0),i=zt(a.classId,0),k=Ht(a,1),P=zt(a.classId,1),M=Ht(a,2),d=S?zt(a.classId,2,S.id):14,q=h?{blocked:!1}:jt(a,1),y=w?{blocked:!1}:jt(a,2),o=jt(a,F),v=(N,K)=>{const j=m.find(R=>R.id===N);if(!j)return;const ee=$.find(R=>R.id===j.branchId),ae=ee?.accent??"#f2c15a",Y=ms(j.id,ae),se=Qe(a,j.id),ce=gs(a,j.id),ye=se>=j.maxRank,ie=j.exclusiveGroup?m.find(R=>R.id!==j.id&&R.exclusiveGroup===j.exclusiveGroup):void 0,fe=!!(ie&&se===0&&Qe(a,ie.id)>0),we=us(a,j.branchId),qe=j.kind==="mutator"?"MUTATOR RUNE":j.kind==="passive"?"PASSIVE":"MASTERY",_=Array.from({length:j.maxRank},(R,O)=>`<span class="rank-pip${O<se?" filled":""}"></span>`).join(""),I=j.kind==="mastery"||j.reqBranchPoints===0?Ls[j.spellId??ee?.spellId??""]??null:null,z=I?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${I.mpCost>0?`${I.mpCost} MP`:"0 MP"} • ${(I.cooldownMs/1e3).toFixed(1)}s CD${I.range>0?` • ${I.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${l(I.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";g.inspectedTreeNodeId=N;const te=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${j.kind}" style="--node-bg:${Y.bg}; --node-bg2:${Y.bg2}; --node-rim:${Y.rim}; --node-fg:${Y.fg};">
          ${Y.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${ae}">${l(j.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${j.kind==="mutator"?"#f4b860":j.kind==="passive"?"#7dd3fc":"#fde68a"};">${qe}</span>
            <span class="item-rarity-pill">Rank ${se}/${j.maxRank}</span>
            ${ee?`<span class="item-rarity-pill">${l(ee.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${_}</div>
        <span class="tree-tt-req${we>=j.reqBranchPoints?" is-met":""}">${j.reqBranchPoints>0?`1 pt/rank • Req ${j.reqBranchPoints} pt${j.reqBranchPoints===1?"":"s"} (${we}/${j.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${z}
      <div class="equip-tooltip-stats">${l(j.description)}</div>
      ${ie?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${l(ie.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${ye?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':fe?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':ce.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${j.id}">${j.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${b} left)`}</button>`:`<span class="tree-tt-lock-reason">${l(ce.reason??"Requirements not met")}</span>`}
      </div>`;Pe({owner:"spells",key:`tree-node:${N}`,anchorEl:K,html:te,borderColor:ye?"#4ade80":ae,preferredSide:"right",ariaLabel:j.name,bindEvents:R=>{R.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),R.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:j.id})})}})},A=L.map(N=>{const K=us(a,N.id),j=Sa(N.id),ee=m.filter(J=>J.branchId===N.id),ae=ee.find(J=>J.kind==="mastery"),Y=ee.filter(J=>J.kind==="mutator"),se=Y[0],ce=Y[1],ye=ee.find(J=>J.kind==="passive"),ie=N.jobTier>p,fe=!!(N.requiredSubClass&&N.requiredSubClass!==a.subClass),we=(N.unlockLevel??1)>a.level,qe=ie||fe||we||o.blocked,_=ie?`<span class="branch-pts-pill is-locked">${N.jobTier===1?"1st Job":"2nd Job"}</span>`:fe&&N.requiredSubClass?`<span class="branch-pts-pill is-locked">${l(Be[N.requiredSubClass].badge)}</span>`:we?`<span class="branch-pts-pill is-locked">Lv.${N.unlockLevel}</span>`:`<span class="branch-pts-pill${K>=j?" is-maxed":""}">${K}/${j}</span>`,V=ae?Qe(a,ae.id):0,I=se?Qe(a,se.id):0,z=ce?Qe(a,ce.id):0,te=ye?Qe(a,ye.id):0,R=V>0?"is-active":"is-locked",O=I>0?"is-active":z>0?"is-rival":K>=1?"is-ready":"is-locked",X=z>0?"is-active":I>0?"is-rival":K>=1?"is-ready":"is-locked",le=I>0&&te>0?"is-active":I>0&&K>=2?"is-ready":z>0?"is-rival":"is-locked",pe=z>0&&te>0?"is-active":z>0&&K>=2?"is-ready":I>0?"is-rival":"is-locked",be=K>=2&&I===0&&z===0?te>0?"is-active":"is-ready":"is-hidden",ne=te>0?"is-active":K>=2?"is-ready":"is-locked",Z=(J,Ce,Re)=>{const $e=Qe(a,J.id),De=gs(a,J.id),Je=$e>=J.maxRank,Me=!!J.exclusiveGroup&&$e===0&&m.some(Lt=>Lt.id!==J.id&&Lt.exclusiveGroup===J.exclusiveGroup&&Qe(a,Lt.id)>0),Le=ms(J.id,N.accent),qt=g.activeEquipTooltipOwner==="spells"&&g.inspectedTreeNodeId===J.id;return`
          <button
            type="button"
            class="tree-node-btn ${Je?"is-maxed":Me?"is-rival-locked":$e>0?De.ok?"is-invested is-available":"is-invested":De.ok?"is-available":"is-locked"}${qt?" is-selected":""}"
            data-tree-node="${J.id}"
            data-node-kind="${J.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${Ce}%; top:${Re}%; --node-bg:${Le.bg}; --node-bg2:${Le.bg2}; --node-rim:${Le.rim}; --node-fg:${Le.fg}; --branch-accent:${N.accent};"
            title="${l(J.name)} (${$e}/${J.maxRank})"
            aria-label="${l(J.name)} (${$e}/${J.maxRank})"
            ${o.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${J.kind}">
              ${Le.iconSvg}
              ${De.ok&&!Je?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${Me?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${$e}/${J.maxRank}</span>
            </span>
            <span class="tree-node-label">${l(Le.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${qe?" is-branch-locked":""}" style="--branch-accent:${N.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${N.accent}">${l(N.name)}</strong>
            ${_}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${R}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${O}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${X}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${be}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${le}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${pe}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${ne}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${ae?Z(ae,50,16.5):""}
            ${se?Z(se,25,49):""}
            ${ce?Z(ce,75,49):""}
            ${ye?Z(ye,50,81):""}
          </div>
        </div>`}).join(""),G=L.length<=2||L.length===4?" is-cols-2":"",T=F===0?"Starter Trees (Lv.1–9) • 20 pts max":F===1?`${r.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${S?S.name:"2nd Job"} Trees (Lv.30+) • ${d} pts max`,Q=o.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${ut}</div>
          <div class="ability-tree-gate-title">${l(o.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${l(o.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${o.requiredTier??0}">
            Go to ${l(o.requiredTierLabel??"Beginner")} Abilities (${o.remaining} left)
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${b}</strong></div>
          <div class="talents-banner-sub">${l(T)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${C?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${C.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${F===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${n}/${i}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${F===1?" active":""}${h?" is-tier-locked":q.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${h?`disabled aria-disabled="true" title="Unlock 1st Job (${l(r.name)}) at Lv.${he} via ${l(c.shortName)} in ${l(c.hall)}"`:q.blocked?`title="${l(q.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${h?`${ut}Lv.${he}`:q.blocked?`${ut}${k}/${P}`:`${k}/${P}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${F===2?" active":""}${w?" is-tier-locked":y.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${w?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${ge} via ${l(c.shortName)} in ${l(c.hall)}"`:y.blocked?`title="${l(y.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${w?`${ut}Lv.${ge}`:y.blocked?`${ut}${M}/${d}`:`${M}/${d}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${o.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${G}"${o.blocked?' aria-hidden="true"':""}>${A}</div>
        ${Q}
      </div>
    </div>
  `,Fe(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(N=>{N.addEventListener("click",()=>{x("spells");const K=N.dataset.abilitiesTab;K&&s.onSetAbilitiesTab(K)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(N=>{N.addEventListener("click",()=>{if(N.disabled)return;const K=N.dataset.treeTier??N.dataset.gotoTreeTier,j=Number(K);j>B||(x("spells"),(j===0||j===1||j===2)&&(ot=j,Xt(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{C&&(x("spells"),s.send({type:"use_item",itemId:C.id}))}),o.blocked){x("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(N=>{N.addEventListener("click",()=>{const K=N.dataset.treeNode;K&&(g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey===`tree-node:${K}`?x("spells"):v(K,N))})}),g.activeEquipTooltipOwner==="spells"&&g.inspectedTreeNodeId){const N=e.querySelector(`[data-tree-node="${g.inspectedTreeNodeId}"]`);N?v(g.inspectedTreeNodeId,N):x("spells")}}function bt(e,s){const{player:t,compactPhone:a}=s,r=t.buybackItems??[],c=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${pt==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${pt==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${r.length})</button>
    </div>`,b=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(S=>{S.addEventListener("click",()=>{const C=S.dataset.merchantTab==="buyback"?"buyback":"stock";C!==pt&&(pt=C,x("merchant"),bt(e,s))})})};if(pt==="buyback"){const S=r.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:r.map(C=>{const h=C.item,w=re[h.rarity],B=t.gold>=C.soldPrice,W=h.kind==="equipment"?Oe(h):{},F=h.kind==="equipment"?_e(W):l(h.description),D=h.upgradeLevel>0?` +${h.upgradeLevel}`:"",U=h.quantity>1?` ×${h.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${w.color}66;">
                  ${Se(h.templateId,h.rarity,{upgradeLevel:h.upgradeLevel,quantity:h.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${w.color};">${l(h.name)}${D}${U}</span>
                      <span class="item-card-pills">
                        ${Ae(h,t)}
                        <span class="gold-pill">${C.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${F}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${h.id}" ${B?"":"disabled"}>
                        Buy Back (${C.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${c}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${ft(t,a)}
      </div>
      ${vt(t)}
      <div class="shop-grid">${S}</div>
    `,b(),St(e,s,()=>bt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(C=>{C.addEventListener("click",()=>{const h=C.dataset.buybackId;h&&s.send({type:"buyback_item",itemId:h})})});return}if(a){Na(e,s,"merchant",es,`${c}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${ft(t,!0)}
      </div>${vt(t)}`,()=>bt(e,s),!1),b();return}const p=es.map(S=>{const C=oe[S.templateId],h=S.templateId==="safe_charm"?"rare":S.templateId==="starlight_stone"?"uncommon":"common",w=Vt(S.templateId),B=!!(w&&!Ut(t,w)),W=w?Es[w]:null,F=C.kind==="equipment"&&C.slot&&C.baseStats?et(t,C.baseStats,C.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${B?" shop-item-locked":""}">
        ${Se(S.templateId,h,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${l(C.name)}</span>
            <span class="item-card-pills">
              ${Ae(C,t)}
              <span class="gold-pill">${S.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${l(C.description)}</div>
          ${F}
          ${B&&W?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Quest Required: <strong>${l(W.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${S.templateId}" ${B||t.gold<S.price?"disabled":""}>
              ${B?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${S.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${c}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${ft(t,!1)}
    </div>
    ${vt(t)}
    <div class="shop-grid">${p}</div>
  `,b(),St(e,s,()=>bt(e,s)),e.querySelectorAll("[data-buy]").forEach(S=>{S.addEventListener("click",()=>s.send({type:"buy_item",templateId:S.dataset.buy}))})}function Hs(e,s){const t=Math.round(s.minimapScale*100),a=Math.round(s.musicVolume*100),r=Math.round(s.sfxVolume*100),b=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(o=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-o.scale)<.03?" active":""}" data-minimap-preset="${o.scale}" ${s.showMinimap?"":"disabled"}>${o.label}</button>`).join(""),S=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(o=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-o.vol)<.04?" active":""}" data-music-preset="${o.vol}" ${s.musicEnabled?"":"disabled"}>${o.label}</button>`).join(""),h=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(o=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-o.vol)<.04?" active":""}" data-sfx-preset="${o.vol}" ${s.soundEnabled?"":"disabled"}>${o.label}</button>`).join("");e.innerHTML=`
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
          ${h}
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
          ${b}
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
          ${["common","uncommon","rare","epic"].map(o=>{const v=s.player.lootSettings?.minLootRarity??"common",A=o==="common"?"All":`${re[o].label}+`;return`<button type="button" class="settings-preset-btn${v===o?" active":""}" data-loot-filter="${o}">${A}</button>`}).join("")}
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
          ${Ct.filter(o=>Zt(s.player,o.id)).length} / ${Ct.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${Ct.map(o=>{const v=Zt(s.player,o.id),A=(s.player.damageSkin??"classic")===o.id;return`
            <button
              type="button"
              class="damage-skin-tile${A?" is-active":""}${v?"":" is-locked"}"
              data-damage-skin="${o.id}"
              ${v?"":"disabled"}
              title="${l(v?o.tagline:`Locked: ${o.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${o.hitColor}; font-family:${o.fontFamily}; text-shadow: 0 1px 0 ${o.critOutline}, 1px 0 0 ${o.critOutline}, -1px 0 0 ${o.critOutline}, 0 -1px 0 ${o.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${o.critColor}; font-family:${o.fontFamily}; text-shadow: 0 2px 0 ${o.critOutline}, 1px 0 0 ${o.critOutline}, -1px 0 0 ${o.critOutline}, 0 -1px 0 ${o.critOutline};">${l(o.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${l(o.name)}</strong>
                <span>${v?A?"Equipped ✓":"Tap to Equip":`${H("lock","px-icon-xs")} ${l(o.unlockLabel)}`}</span>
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
        ${Aa.map(o=>{const v=g.capturingKeybindAction===o.id,A=s.keybinds[o.id]??xa[o.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${l(o.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${v?" is-capturing":""}"
                data-rebind-action="${o.id}"
                aria-label="Rebind ${l(o.label)}"
              >${v?"Press key...":l(Fa(A))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const w=e.querySelector("#modal-minimap-size-row"),B=e.querySelector("#modal-minimap-size-value"),W=e.querySelector("#modal-minimap-size-slider"),F=Array.from(e.querySelectorAll("[data-minimap-preset]")),D=(o,v)=>{const A=Math.round(o*100);B&&(B.textContent=`${A}%`),W&&(W.value=String(A),W.disabled=!v),w&&w.classList.toggle("settings-row-disabled",!v),F.forEach(G=>{const T=Number(G.dataset.minimapPreset);G.classList.toggle("active",Math.abs(o-T)<.03),G.disabled=!v})},U=e.querySelector("#modal-music-vol-row"),f=e.querySelector("#modal-music-vol-value"),$=e.querySelector("#modal-music-vol-slider"),L=Array.from(e.querySelectorAll("[data-music-preset]")),m=(o,v)=>{const A=Math.round(o*100);f&&(f.textContent=`${A}%`),$&&($.value=String(A),$.disabled=!v),U&&U.classList.toggle("settings-row-disabled",!v),L.forEach(G=>{const T=Number(G.dataset.musicPreset);G.classList.toggle("active",Math.abs(o-T)<.04),G.disabled=!v})},n=e.querySelector("#modal-sfx-vol-row"),i=e.querySelector("#modal-sfx-vol-value"),k=e.querySelector("#modal-sfx-vol-slider"),P=Array.from(e.querySelectorAll("[data-sfx-preset]")),M=(o,v)=>{const A=Math.round(o*100);i&&(i.textContent=`${A}%`),k&&(k.value=String(A),k.disabled=!v),n&&n.classList.toggle("settings-row-disabled",!v),P.forEach(G=>{const T=Number(G.dataset.sfxPreset);G.classList.toggle("active",Math.abs(o-T)<.04),G.disabled=!v})};e.querySelector("#modal-toggle-music")?.addEventListener("change",o=>{const v=o.currentTarget.checked;s.onToggleMusic(v);const A=$?Number($.value)/100:s.musicVolume;m(A,v)}),$?.addEventListener("input",()=>{const o=Number($.value)/100;s.onChangeMusicVolume(o),m(o,!0)}),L.forEach(o=>{o.addEventListener("click",()=>{const v=Number(o.dataset.musicPreset);s.onChangeMusicVolume(v),m(v,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",o=>{const v=o.currentTarget.checked;s.onToggleMinimap(v);const A=W?Number(W.value)/100:s.minimapScale;D(A,v)}),W?.addEventListener("input",()=>{const o=Number(W.value)/100;s.onChangeMinimapScale(o),D(o,!0)}),F.forEach(o=>{o.addEventListener("click",()=>{const v=Number(o.dataset.minimapPreset);s.onChangeMinimapScale(v),D(v,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",o=>{const v=o.currentTarget.checked;s.onToggleSound(v);const A=k?Number(k.value)/100:s.sfxVolume;M(A,v)}),k?.addEventListener("input",()=>{const o=Number(k.value)/100;s.onChangeSfxVolume(o),M(o,!0)}),P.forEach(o=>{o.addEventListener("click",()=>{const v=Number(o.dataset.sfxPreset);s.onChangeSfxVolume(v),M(v,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",o=>{s.onToggleWeather(o.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",o=>{s.onToggleDayNightCycle(o.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",o=>{s.send({type:"set_loot_settings",autoGoldPickup:o.currentTarget.checked})});const d=Array.from(e.querySelectorAll("[data-loot-filter]"));d.forEach(o=>{o.addEventListener("click",()=>{const v=o.dataset.lootFilter;v&&(d.forEach(A=>A.classList.toggle("active",A===o)),s.send({type:"set_loot_settings",minLootRarity:v}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(o=>{o.addEventListener("click",()=>{const v=o.dataset.hudLayout;v&&s.onChangeHudLayout(v)})});const q=Array.from(e.querySelectorAll("[data-ui-font-scale]"));q.forEach(o=>{o.addEventListener("click",()=>{const v=Number(o.dataset.uiFontScale),A=v===1.3?1.3:v===1.15?1.15:1;q.forEach(G=>G.classList.toggle("active",G===o)),s.onChangeUiFontScale(A)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",o=>{s.onToggleReducedShake(o.currentTarget.checked)});const y=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));y.forEach(o=>{o.addEventListener("click",()=>{const v=o.dataset.dmgTextScale;v&&(y.forEach(A=>A.classList.toggle("active",A===o)),s.onChangeDamageTextScale(v))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",o=>{s.onToggleColorblindMode(o.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",o=>{s.onToggleLeftHandedHud(o.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",o=>{s.onToggleCombatMeter(o.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",o=>{s.onToggleTapGroundToWalk(o.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(o=>{o.addEventListener("click",()=>{const v=o.dataset.damageSkin;v&&s.send({type:"set_damage_skin",skinId:v})})}),e.querySelectorAll("[data-rebind-action]").forEach(o=>{o.addEventListener("click",()=>{const v=o.dataset.rebindAction;v&&(g.capturingKeybindAction=g.capturingKeybindAction===v?null:v,Hs(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{g.capturingKeybindAction=null,s.onResetKeybinds()})}function Ga(e,s){const{player:t,questsTab:a,miniEvent:r,serverNow:c}=s,b=na(t),p=b.totalCount>0?Math.round(b.completedCount/b.totalCount*100):0,S=ra(t.dailyBounties,c),C=ca(S),h=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${a==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${b.completedCount}/${b.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${a==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${C>0?` <span class="tab-badge tab-badge-gold">${C}</span>`:""}
      </button>
    </div>`;if(a==="bounties"){const f=S.tasks.every(i=>i.progress>=i.target),$=S.tasks.filter(i=>i.progress>=i.target).length,L={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let m="";if(r){const i=r.state==="active"?Math.max(0,Math.ceil((r.endsAt-c)/1e3)):Math.max(0,Math.ceil((r.nextStartsAt-c)/1e3)),k=Math.floor(i/60),P=String(i%60).padStart(2,"0");m=`
        <div class="mini-event-card${r.state==="active"?" is-live":""}" style="--event-accent:${r.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${r.accentColor};">
              ${H(Ba(r.skill),"px-icon-sm")} ${l(r.name)}
            </strong>
            <span class="mini-event-timer">${r.state==="active"?`LIVE • ${k}:${P}`:`Next in ${k}:${P}`}</span>
          </div>
          <div class="mini-event-desc">${l(r.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${H("pin","px-icon-xs")} ${l(r.zoneName)} • +${r.bonusXpPct}% ${l(r.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const n=S.tasks.map(i=>{const k=L[i.category]??{name:"BOUNTY",color:"#facc15"},P=Math.min(100,Math.round(i.progress/Math.max(1,i.target)*100)),M=i.progress>=i.target&&!i.claimed;return`
          <div class="bounty-card${i.claimed?" is-claimed":M?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${k.color}; border-color:${k.color}66;">${k.name}</span>
              <strong class="bounty-title">${l(i.title)}</strong>
              <span class="bounty-reward-pill">+${i.rewardGold}g • +${i.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${l(i.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${P}%; background:${i.claimed||M?"#4ade80":k.color};"></div>
                </div>
                <span class="bounty-prog-text">${i.progress} / ${i.target}</span>
              </div>
              <button
                type="button"
                class="${M?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${l(i.id)}"
                ${M?"":"disabled"}
              >
                ${i.claimed?"Claimed ✓":M?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${h}
      ${m}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${$}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${l(S.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${H("node_fire","px-icon-xs")} Streak: ${S.streak}d</span>
      </div>
      <div class="bounty-list">${n}</div>
      <div class="bounty-bonus-chest${f&&!S.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${H("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${ht.gold}g • +${ht.xp} XP • ${ht.starlightStones}× Starlight Stone • ${ht.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${f&&!S.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${f&&!S.bonusClaimed?"":"disabled"}
        >
          ${S.bonusClaimed?"Bonus Claimed ✓":f?"Claim Bonus Chest!":`${$}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(i=>{i.addEventListener("click",()=>s.onSetQuestsTab(i.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{r&&(g.selectedWorldMapZoneId=r.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(i=>{i.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:i.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&os[s.selectedQuestId]){const f=os[s.selectedQuestId],$=ls(t,f.id),L=$.status,m=is(t,f),n=L==="completed"?"Completed":L==="in_progress"?"In Progress":"Not Started";let i="";if(L==="not_started")i=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${l(f.startHint)}</p>
          <p class="quest-journal-sub">${l(f.shortSummary)}</p>
        </div>`;else{const y=f.stages.map((v,A)=>{if(L==="completed"||A<$.stage)return`<li class="quest-log-done"><s>${l(v.journalEntry)}</s></li>`;if(A===$.stage){const G=ns(t,f,A),T=G?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(G.current/Math.max(1,G.target)*100)}%"></div>
                   </div>
                   <span>${G.current} / ${G.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${l(v.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${l(v.journalEntry)}</div>
                ${T}
              </li>`}return""}).join(""),o=L==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${l(f.completionSummary)}</p>
             </div>`:"";i=`<ul class="quest-journal-list">${y}</ul>${o}`}const k=m.checks.length>0?m.checks.map(y=>`<span class="quest-req-chip${y.met?" met":" unmet"}">${y.met?"✓":"✗"} ${l(y.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',P=(f.rewards.items??[]).map(y=>{const o=oe[y.templateId];if(!o)return"";const v=y.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${de(o.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${v>1?`${v}× `:""}${l(o.name)}
          </span>`}).join(""),M=(f.rewards.unlocks??[]).map(y=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} ${l(rs(y))}</div>`).join(""),d=t.pinnedQuestId===f.id,q=L==="in_progress"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${d?" is-pinned":""}" data-pin-quest="${f.id}">${d?`${H("pin","px-icon-xs")} Pinned ✓`:`${H("pin","px-icon-xs")} Pin to HUD`}</button>`:"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${q}
          <span class="quest-qp-pill">${f.questPoints} QP • ${_s[f.difficulty]??f.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${L}">
        <div class="quest-detail-title-row">
          <h3 class="quest-title-${L}">${l(f.name)}</h3>
          <span class="quest-status-badge status-${L}">${n}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${l(f.startNpcName)}</strong></span>
          <span>•</span>
          <span>${l(f.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${k}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${i}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${f.rewards.summaryLines.map(y=>`<li>${l(y)}</li>`).join("")}
        </ul>
        ${P?`<div class="quest-reward-items-row">${P}</div>`:""}
        ${M?`<div class="quest-unlocks-col">${M}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",y=>{const v=y.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:v})});return}const w=s.questSearch.trim().toLowerCase(),B=It.filter(f=>{const $=da(t,f.id);return s.questFilter!=="all"&&$!==s.questFilter?!1:w?f.name.toLowerCase().includes(w)||f.startNpcName.toLowerCase().includes(w)||f.startLocationHint.toLowerCase().includes(w)||f.shortSummary.toLowerCase().includes(w)||f.rewards.summaryLines.some(L=>L.toLowerCase().includes(w)):!0}),W=It.length-b.completedCount-b.inProgressCount,F=[{id:"all",label:`All (${It.length})`},{id:"not_started",label:`Unstarted (${W})`,dotClass:"dot-red"},{id:"in_progress",label:`In Progress (${b.inProgressCount})`,dotClass:"dot-yellow"},{id:"completed",label:`Completed (${b.completedCount})`,dotClass:"dot-green"}],D=B.length>0?B.map(f=>{const $=ls(t,f.id),L=$.status,m=is(t,f),n=L==="in_progress"?f.stages[$.stage]:null,i=n?ns(t,f,$.stage):null,k=L==="in_progress"&&t.pinnedQuestId===f.id;let P="";if(L==="in_progress"&&n){const d=i?` (${i.current}/${i.target})`:"";P=`➤ ${l(n.objectiveLabel)}${l(d)}`}else if(L==="completed"){const d=(f.rewards.unlocks??[]).map(q=>rs(q)).join(", ");P=d?`✓ Unlocked: ${l(d)}`:`✓ ${l(f.shortSummary)}`}else if(m.met)P=`Speak to ${l(f.startNpcName)} • ${l(f.startLocationHint)}`;else{const d=m.checks.filter(q=>!q.met).map(q=>q.label).join(", ");P=`${H("lock","px-icon-xs")} Requires ${l(d)}`}const M=L==="in_progress"?`<button type="button" class="quest-row-pin-btn${k?" is-pinned":""}" data-pin-quest="${f.id}" title="${k?"Unpin from HUD":"Pin to HUD"}">${H("pin","px-icon-xs")}</button>`:"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${L}" data-quest-id="${f.id}">
                  <span class="quest-status-dot status-${L}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${L}">${l(f.name)}</span>
                      <span class="quest-row-badges">
                        <span class="quest-diff-tag">${_s[f.difficulty]??f.difficulty}</span>
                        <span class="quest-qp-tag">${f.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${P}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${M}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${h}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${b.earned} / ${b.total}</span></strong>
          <div class="quest-overview-sub">Completed ${b.completedCount} of ${b.totalCount} Quests (${p}%) • Red = Unstarted • Yellow = In Progress • Green = Complete</div>
        </div>
      </div>
      <div class="skill-xp-track">
        <div class="skill-xp-fill" style="width:${p}%; background: linear-gradient(90deg, #facc15, #4ade80);"></div>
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
        ${F.map(f=>`
          <button type="button" class="quest-filter-pill${s.questFilter===f.id?" active":""}" data-quest-filter="${f.id}">
            ${f.dotClass?`<span class="qf-dot ${f.dotClass}"></span>`:""}${l(f.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${D}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(f=>{f.addEventListener("click",()=>s.onSetQuestsTab(f.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(f=>{f.addEventListener("click",()=>s.onSelectQuest(f.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(f=>{f.addEventListener("click",$=>{$.stopPropagation(),s.send({type:"pin_quest",questId:f.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(f=>{f.addEventListener("click",()=>s.onSetQuestFilter(f.dataset.questFilter))});const U=e.querySelector("#quest-search-input");U?.addEventListener("input",()=>{s.onSetQuestSearch(U.value)})}function Ja(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const a=s.getNpcSpriteUrl(t.npc.sprite),r=t.choices.map(c=>`
        <button
          type="button"
          class="${c.tone==="turnin"?"btn-dialogue-choice tone-turnin":c.tone==="quest"?"btn-dialogue-choice tone-quest":c.tone==="primary"?"btn-dialogue-choice tone-primary":"btn-dialogue-choice tone-secondary"}"
          data-dlg-action="${c.action}"
          data-dlg-quest="${c.questId??""}"
          ${c.disabled?"disabled":""}
        >
          <span class="dlg-choice-label">${l(c.label)}</span>
          ${c.hint?`<span class="dlg-choice-hint">${l(c.hint)}</span>`:""}
        </button>`).join("");e.innerHTML=`
    <div class="npc-dialogue-card">
      <div class="npc-dialogue-header">
        <div class="npc-portrait-frame">
          ${a?`<img src="${a}" alt="${l(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:H(Fs(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${l(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${l(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${l(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${r}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.dlgAction,p=c.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,b,p)})})}function Wa(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const a=(t.items??[]).map(b=>{const S=oe[b.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${Se(b.templateId,S,{compact:!0,quantity:b.quantity>1?b.quantity:void 0})}
          <span>${b.quantity>1?`${b.quantity}× `:""}${l(b.name)}</span>
        </div>`}).join(""),r=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&r.push(`+${t.gold} Gold`),t.xp&&r.push(`+${t.xp} Combat XP`);for(const b of t.skillXp??[]){const p=b.skill.charAt(0).toUpperCase()+b.skill.slice(1);r.push(`+${b.xp} ${p} XP`)}const c=t.unlockLabels.map(b=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} Unlocked: ${l(b)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${l(t.questName)}!</h3>
      <p class="qc-summary">${l(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${r.map(b=>`<span class="qc-stat-pill">${l(b)}</span>`).join("")}
      </div>

      ${a?`<div class="qc-items-grid">${a}</div>`:""}
      ${c?`<div class="quest-unlocks-col">${c}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function Ka(e,s){const{player:t}=s,a=Ts(t),r=Is(t),c=Math.max(0,Math.floor(t.unspentAp??0)),b=t.inventory.find(S=>S.templateId==="ap_reset_scroll"),p=$t.map(S=>{const C=kt[S],h=r[S];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${C.color}66; color:${C.color}">${C.label}</span>
          <div class="ap-stat-info">
            <strong>${C.fullName}</strong>
            <span>${C.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${C.color}">${h}</strong>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${S}:1" ${c<1?"disabled":""}>+1</button>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${S}:5" ${c<5?"disabled":""}>+5</button>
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
          ${b?`<button type="button" class="btn-secondary btn-xs" id="btn-use-ap-reset">Use Stat Reset (×${b.quantity})</button>`:""}
        </div>
      </div>

      <div class="ap-stats-grid">${p}</div>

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
  `,e.querySelectorAll("[data-alloc-ap]").forEach(S=>{S.addEventListener("click",()=>{const[C,h]=(S.dataset.allocAp??"").split(":");C&&s.send({type:"allocate_ap",stat:C,amount:Number(h)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{b&&s.send({type:"use_item",itemId:b.id})})}function Ya(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function Xa(e,s){const{player:t,activeJobInstructor:a}=s,r=Ya(a,t.classId),c=r===t.classId,b=rt[r],p=rt[t.classId],S=wt[t.classId],C=wt[r],h=mt(t),w=t.subClass?Be[t.subClass]:null,B=c&&h<1&&t.level>=he,W=c&&h>=1&&t.level>=ge&&!t.subClass,F=c&&h>=1,D=c&&F&&t.level>=ge,U=a?.sprite??C.npcId,f=s.getNpcSpriteUrl(U),$=a?.name??C.name,L=a?.dialogue??`Train hard to unlock your Level ${he} 1st Job and Level ${ge} 2nd Job specialization!`,m=`
    <div class="job-instructor-hero" style="border-color:${b.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${b.accentColor}88;">
        ${f?`<img src="${f}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${b.accentColor}">${l($)}</div>
        <div class="job-instructor-quote">${l(L)}</div>
      </div>
    </div>
  `,n=c?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${l(b.name)}</strong> job paths. To advance your <strong>${l(p.name)}</strong>, visit <strong>${l(S.shortName)}</strong> inside Valenhold's ${l(S.hall)}.
       </div>`,i=pa(r),k=oe[b.starterWeaponId],P=oe[b.beginnerWeaponId],M=Bs(r).filter(T=>T.unlockLevel<=he),d=Gt(r).find(T=>T.jobTier===1),q=r==="knight"?`${k?.name??"Iron Runeblade"} + Oak Buckler`:k?.name??"Class Weapon",y=d?(()=>{const T=Ze(d.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${T.bg2}, ${T.bg} 82%); border-color:${T.rim}; color:${T.fg};">${T.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${T.rim}">${l(d.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${d.range}t)</span></strong>
              <span>${l(d.description)}</span>
            </div>
          </div>`})():"",o=M.map(T=>{const Q=He(T.id);return`
        <div class="subclass-spell-row">
          ${Q?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${Q.bg2}, ${Q.bg} 82%); border-color:${Q.rim}; color:${Q.fg};">${Q.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${T.color}">${l(T.name)} <span style="color:var(--ink-muted); font-weight:500;">(${T.mpCost} MP • ${(T.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${l(T.description)}</span>
          </div>
        </div>`}).join(""),v=`
    <div class="first-job-card${F?" is-chosen":B?" is-ready":""}" style="border-color:${F?b.accentColor:B?"#fde047":`${b.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${b.accentColor}88;">
          <img src="${de(b.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${b.accentColor}; margin:0;">1st Job — ${l(b.name)} (Lv.${he})</h4>
          <span class="subclass-title">${l(b.title)} • Upgrades from Beginner (${l(P?.name??"Training Gear")})</span>
        </div>
        ${F?'<span class="skill-node-state state-active">COMPLETED ✓</span>':B?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${l(b.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${l(b.name)} weapons &amp; shields</strong> (grants <strong>${l(q)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${l(d?.name??`${b.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${l(b.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${he})</div>
        ${y}${o}
      </div>
      <div class="subclass-footer">
        ${c?F?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${l(b.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${B?"":"disabled"}>${B?`Advance to 1st Job: ${l(b.name)} (+2 Pts)`:`Unlocks at Lv.${he} (${t.level}/${he})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${l(b.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,A=i.map(T=>{const Q=c&&t.subClass===T.id,N=!D||!!t.subClass,K=ua(T.id),j=Gt(r,T.id).find(Y=>Y.jobTier===2),ee=j?(()=>{const Y=Ze(j.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${Y.bg2}, ${Y.bg} 82%); border-color:${Y.rim}; color:${Y.fg};">${Y.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${Y.rim}">${l(j.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${j.range}t)</span></strong>
                  <span>${l(j.description)}</span>
                </div>
              </div>`})():"",ae=K.length>0||ee?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${ee}
              ${K.map(Y=>{const se=He(Y.id);return`
                    <div class="subclass-spell-row">
                      ${se?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${se.bg2}, ${se.bg} 82%); border-color:${se.rim}; color:${se.fg};">${se.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${Y.color}">${l(Y.name)} <span style="color:var(--ink-muted); font-weight:500;">(${Y.mpCost} MP • ${(Y.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${l(Y.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${Q?" is-chosen":""}" style="border-color:${Q?T.color:`${T.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${T.color}; color:${T.color}">${l(T.badge)}</span>
            <div>
              <h4 style="color:${T.color}; margin:0;">${l(T.name)}</h4>
              <span class="subclass-title">${l(T.title)}</span>
            </div>
            ${Q?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${l(T.description)}</p>
          <ul class="subclass-perks">
            ${T.perks.map(Y=>`<li>${l(Y)}</li>`).join("")}
          </ul>
          ${ae}
          <div class="subclass-footer">
            ${c?Q?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${T.id}">Switch to ${l(T.name)} (${t.inventory.some(Y=>Y.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${T.id}" ${N?"disabled":""}>${F?D?`Advance to ${l(T.name)} (+2 Pts)`:`Unlocks at Lv.${ge}`:`Requires 1st Job (Lv.${he}) &amp; Lv.${ge}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${l(b.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),G=c?`
      <div class="job-roadmap-strip">
        <div class="job-step${h===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${h===1?" is-current":h>=2?" is-done":B?" is-ready":""}">
          <span class="job-step-lvl">Lv.${he}</span>
          <strong>1st Job: ${l(b.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${h>=2?" is-current":W?" is-ready":""}">
          <span class="job-step-lvl">Lv.${ge}</span>
          <strong>2nd Job: ${w?l(w.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${w?w.color:h===0?"#d6cbb5":b.accentColor}">${l(ba(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${w?`You have mastered the 2nd Job path of the ${w.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:B?`You reached Level ${he}! Advance to ${b.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:h===0?`Train as a Beginner until Level ${he} to advance into your 1st Job (${b.name}), then specialize at Level ${ge}!`:D?`Choose your Level ${ge} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${ge} to specialize your ${b.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${m}
      ${n}
      ${G}
      ${v}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${ge})</h3>
      <div class="subclass-grid">${A}</div>
    </div>
  `,c&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(T=>{T.addEventListener("click",()=>{const Q=T.dataset.chooseSubclass;Q&&s.send({type:"choose_subclass",subClass:Q})})}),e.querySelectorAll("[data-respec-subclass]").forEach(T=>{T.addEventListener("click",()=>{const Q=T.dataset.respecSubclass;Q&&s.send({type:"respec_subclass",subClass:Q})})}))}function it(e,s){const{player:t,bankFilter:a,bankVaultTab:r}=s,c=t.bank??[],b=t.sharedBank??[],p=r==="shared",S=p?b:c,C=p?xt:cs(t);if(p)me.clear();else{const n=new Set(c.map(i=>i.id));for(const i of Array.from(me))n.has(i)||me.delete(i)}const h=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${p?"":" active"}" data-bank-vault-tab="personal">
        ${H("npc_banker","px-icon-xs")} Personal (${c.length}/${cs(t)})
      </button>
      <button type="button" class="talents-tab-btn${p?" active":""}" data-bank-vault-tab="shared">
        ${H("crate","px-icon-xs")} Shared Account (${b.length}/${xt})
      </button>
    </div>`,w=g.bankSearchQuery.trim().toLowerCase(),B=n=>{if(w&&!(n.name.toLowerCase().includes(w)||n.description.toLowerCase().includes(w)||n.rarity.toLowerCase().includes(w)))return!1;if(a==="all")return!0;const i=oe[n.templateId];return a==="scroll"?!!(i?.scrollSpec||n.templateId.includes("reset_scroll")):a==="equipment"?n.kind==="equipment"||n.kind==="tool":a==="consumable"?n.kind==="consumable":n.kind==="material"&&!i?.scrollSpec},W=S.filter(B),D=[{id:"all",label:`All (${S.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(n=>`<button type="button" class="talents-tab-btn${a===n.id?" active":""}" data-bank-filter="${n.id}">${n.label}</button>`).join(""),U=(n,i)=>{const k=re[n.rarity],P=n.kind==="equipment"?Oe(n):{},M=n.kind==="equipment"?_e(P):l(n.description),d=n.upgradeLevel>0?` +${n.upgradeLevel}`:"",q=n.quantity>1?` ×${n.quantity}`:"",y=n.kind==="equipment"&&n.slot?et(t,P,n.slot,!0):"",o=Math.max(1,Math.min(n.quantity,Te.get(`vault:${n.id}`)??n.quantity));Te.set(`vault:${n.id}`,o);const v=p?nt(n,o):0,A=!p||t.gold>=v,G=`
      <div class="equip-tooltip-head">
        ${Se(n.templateId,n.rarity,{upgradeLevel:n.upgradeLevel,quantity:n.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${k.color}">${n.locked?`${H("lock","px-icon-xs")} `:""}${l(n.name)}${d}${q}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Ae(n,t)}
            <span class="item-rarity-pill" style="color:${k.color}">${k.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${M}</div>
      ${y}
      ${tt(n,!0)}
      ${Ps(n.quantity,o)}
      ${p?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${A?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${v}g</strong>${A?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${n.id}" ${A?"":"disabled"}>
                 Withdraw${n.quantity>1?` ×${o}`:""} to Bag (-${v}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${n.id}">
                 Withdraw${n.quantity>1?` ×${o}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Pe({owner:"bank",key:`bank-vault:${n.id}`,anchorEl:i,html:G,borderColor:k.color,preferredSide:"vertical",ariaLabel:n.name,highlightAnchor:p,bindEvents:T=>{let Q=o;const N=K=>{if(Q=Math.max(1,Math.min(n.quantity,K)),Te.set(`vault:${n.id}`,Q),T.querySelectorAll("[data-split-qty]").forEach(j=>{j.classList.toggle("active",Number(j.dataset.splitQty)===Q)}),p){const j=nt(n,Q),ee=t.gold>=j,ae=T.querySelector("[data-tt-fee-line]");ae&&(ae.style.color=ee?"#fde68a":"#fca5a5",ae.innerHTML=`${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${j}g</strong>${ee?"":` (Have ${t.gold}g)`}`);const Y=T.querySelector("[data-tt-shared-withdraw]");Y&&(Y.disabled=!ee,Y.textContent=`Withdraw${n.quantity>1?` ×${Q}`:""} to Bag (-${j}g)`)}else{const j=T.querySelector("[data-tt-withdraw]");j&&(j.textContent=`Withdraw${n.quantity>1?` ×${Q}`:""}`)}};T.querySelectorAll("[data-split-qty]").forEach(K=>{K.addEventListener("click",()=>{N(Number(K.dataset.splitQty))})}),T.querySelector("[data-close-tt]")?.addEventListener("click",()=>{me.delete(n.id),x("bank"),it(e,s)}),T.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{me.delete(n.id),Te.delete(`vault:${n.id}`),x("bank"),s.send({type:"bank_withdraw",itemId:n.id,quantity:Q})}),T.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{Te.delete(`vault:${n.id}`),x("bank"),s.send({type:"shared_bank_withdraw",itemId:n.id,quantity:Q})})}})},f=W.length===0?w?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${l(g.bankSearchQuery)}".</p>`:p?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${W.map(n=>{const i=re[n.rarity],k=st(n),P=!p&&me.has(n.id),M=p?` • Withdraw Fee ${nt(n,n.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${P?" is-bank-picked":""}${n.locked?" is-item-locked":""}"
                data-bank-vault-tile="${n.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${i.color}"
                style="border-color:${P?"#4ade80":i.color};"
                title="${l(n.name)} • ${l(k.label)}${M}${n.locked?" (Locked)":""}"
                aria-label="${l(n.name)} (${l(k.label)})"
              >
                <img src="${de(n.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${P?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${n.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                ${n.upgradeLevel>0?`<span class="compact-tile-upg">+${n.upgradeLevel}</span>`:""}
                ${n.quantity>1?`<span class="compact-tile-qty">×${n.quantity}</span>`:Ge(n,t.classId,"is-br")}
              </button>`}).join("")}</div>`,$=me.size,L=ga;e.innerHTML=`
    ${h}
    ${p?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${H("coin","px-icon-xs")} Account Shared Vault (${b.length}/${xt})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${L.common}g · Uncommon ${L.uncommon}g · Rare ${L.rare}g · Epic ${L.epic}g · Mythic ${L.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${H("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${S.length}/${C}</strong>${C>ds?` <span style="color:#86efac;">(+${C-ds} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${H("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-deposit-resources" title="Deposit all unlocked gathering materials">Deposit Mats</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${l(g.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${g.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${D}</div>
    ${f}
    ${p?`<div class="bank-batch-bar">
             <span class="bank-batch-status">Tap any item to withdraw (-Transfer Fee) • Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
           </div>`:`<div class="bank-batch-bar">
             <span class="bank-batch-status">${$>0?`<strong>${$}</strong> selected`:"Tap 1 or multiple items"}</span>
             <div class="bank-batch-actions">
               ${$>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-vault-clear">Clear</button>':""}
               <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bank-withdraw-selected" ${$===0?"disabled":""}>
                 ${$>0?`Withdraw (${$})`:"Withdraw Selected"}
               </button>
             </div>
           </div>`}
  `,Fe(e,"bank");const m=e.querySelector("#bank-search-input");if(m?.addEventListener("input",()=>{const n=m.selectionStart??m.value.length;g.bankSearchQuery=m.value,x("bank"),it(e,s);const i=e.querySelector("#bank-search-input");i&&(i.focus(),i.setSelectionRange(n,n))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{g.bankSearchQuery="",x("bank"),it(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.bankVaultTab==="shared"?"shared":"personal";i!==r&&(Ta(),s.onSetBankVaultTab(i))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.bankVaultTile,k=S.find(d=>d.id===i);if(!k)return;if(p){g.activeEquipTooltipOwner==="bank"&&g.activeEquipTooltipKey===`bank-vault:${i}`?x("bank"):U(k,n);return}me.has(i)?me.delete(i):me.add(i);const P=e.closest(".rpg-window-scroll"),M=P?.scrollTop??0;if(it(e,s),P&&(P.scrollTop=M),me.size===1){const[d]=Array.from(me),q=S.find(o=>o.id===d),y=e.querySelector(`[data-bank-vault-tile="${d}"]`);q&&y&&U(q,y)}else x("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{me.clear(),x("bank"),it(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const n=Array.from(me);n.length!==0&&(me.clear(),x("bank"),n.length===1?s.send({type:"bank_withdraw",itemId:n[0]}):s.send({type:"bank_withdraw_batch",itemIds:n}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(n=>{n.addEventListener("click",()=>{x("bank");const i=n.dataset.bankFilter;i&&s.onSetBankFilter(i)})}),g.activeEquipTooltipOwner==="bank"&&g.activeEquipTooltipKey?.startsWith("bank-vault:")){const n=g.activeEquipTooltipKey.slice(11),i=S.find(P=>P.id===n),k=i?e.querySelector(`[data-bank-vault-tile="${n}"]`):null;i&&k&&(p||me.size===1)?U(i,k):x("bank")}}export{Ae as A,st as B,Ge as C,xa as D,ja as E,Fe as F,Na as G,Pe as H,Ba as I,_t as J,tt as K,Jt as L,hs as R,u as S,Yt as _,Da as a,ao as b,Ta as c,x as d,so as e,co as f,Ma as g,He as h,ro as i,oo as j,Ze as k,no as l,g as m,La as n,l as o,po as p,lo as q,uo as r,ys as s,io as t,Ia as u,Se as v,As as w,xe as x,_e as y,et as z};
