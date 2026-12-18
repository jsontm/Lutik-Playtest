const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-DYl32EoB.js","./sprites-C_jFhWZP.js","./shared-D5iMGEDQ.js","./skillingPanel-RszYP7il.js","./atlasPanel-DlfLPxex.js"])))=>i.map(i=>d[i]);
import{n as se,p as j,e as As,d as Ps,C as Rs,m as Hs,c as zs}from"./sprites-C_jFhWZP.js";import{B as fs,I as X,R as te,q as dt,a as js,x as Rt,k as Ht,y as Ns,z as Ot,A as Os,C as Ke,F as Fs,G as Ds,s as lt,H as oe,J as le,L as Qs,K as vs,N as qe,O as we,U as Vs,V as ms,X as yt,Y as Vt,_ as Ut,$ as fe,a0 as Us,a1 as hs,a2 as Gs,a3 as Js,a4 as zt,a5 as $t,a6 as kt,a7 as Ye,a8 as Ws,a9 as Ks,aa as St,ab as Ys,ac as Xs,ad as _t,ae as Gt,af as Zs,ag as ea,ah as ta,ai as nt,Q as Jt,g as Wt,aj as Kt,ak as Yt,al as Xt,am as wt,an as sa,ao as aa,ap as oa,aq as la,c as ys,ar as $s,as as pt,at as ut,au as qt,av as Zt,aw as We,ax as ia,ay as es,az as Lt,aA as ts,aB as Qe,aC as Xe,aD as na,aE as ra,aF as Ct,aG as ca,aH as da,aI as pa,aJ as ua,aK as Et,aL as ba,aM as Mt,aN as Tt,aO as Bt,aP as ss,aQ as ga,v as Ee,aR as as,aS as os}from"./shared-D5iMGEDQ.js";const fa="modulepreload",va=function(e,s){return new URL(e,s).href},ls={},Ft=function(s,t,a){let c=Promise.resolve();if(t&&t.length>0){let p=function($){return Promise.all($.map(L=>Promise.resolve(L).then(I=>({status:"fulfilled",value:I}),I=>({status:"rejected",reason:I}))))};const d=document.getElementsByTagName("link"),S=document.querySelector("meta[property=csp-nonce]"),E=S?.nonce||S?.getAttribute("nonce");c=p(t.map($=>{if($=va($,a),$ in ls)return;ls[$]=!0;const L=$.endsWith(".css"),I=L?'[rel="stylesheet"]':"";if(!!a)for(let O=d.length-1;O>=0;O--){const D=d[O];if(D.href===$&&(!L||D.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${$}"]${I}`))return;const Q=document.createElement("link");if(Q.rel=L?"stylesheet":fa,L||(Q.as="script"),Q.crossOrigin="",Q.href=$,E&&Q.setAttribute("nonce",E),document.head.appendChild(Q),L)return new Promise((O,D)=>{Q.addEventListener("load",O),Q.addEventListener("error",()=>D(new Error(`Unable to preload CSS for ${$}`)))})}))}function r(p){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=p,window.dispatchEvent(d),!d.defaultPrevented)throw p}return c.then(p=>{for(const d of p||[])d.status==="rejected"&&r(d.reason);return s().catch(r)})},f={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>'},ma={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:f.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:f.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:f.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:f.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.war_banner},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:f.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:f.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:f.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:f.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:f.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:f.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:f.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:f.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:f.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:f.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:f.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:f.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:f.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:f.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:f.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.leaf}};function Ja(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${se(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:f.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:f.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:f.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:f.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:f.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:f.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:f.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:f.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:f.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:f.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:f.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste")return{svgHtml:f.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:f.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:f.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:f.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:f.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:f.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:f.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:f.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};const a=f[t];return a?{svgHtml:a,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:f.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function ha(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=X[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function ya(){const e=[];for(const s of Object.values(X)){if(s.kind!=="consumable")continue;const t=He(`item:${s.id}`);t&&e.push(t)}return e}function Wa(e){return e==="knight"?f.sword:e==="wizard"?f.fireball:f.bow}function He(e){if(!e)return null;if(e.startsWith("item:")){const a=e.slice(5),c=X[a];if(!c||c.kind!=="consumable")return null;const r=ha(a),p=se(a),d=c.name.split(" "),S=a==="health_potion"?"HP Pot":a==="mana_potion"?"MP Pot":d[d.length-1].slice(0,7),E=c.defaultRarity?te[c.defaultRarity].color:r.rim;return{id:e,name:c.name,short:S,bg:r.bg,bg2:r.bg2,rim:a==="health_potion"||a==="mana_potion"?r.rim:E,fg:r.fg,iconSvg:`<img src="${p}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:a}}const s=dt[e];if(!s)return null;const t=ma[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:f.bolt}}function $a(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function rt(e,s){let t=0;for(const a of e.inventory)a.templateId===s&&(t+=a.quantity);return t}const T={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},ka={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:f.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:f.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:T.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:f.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:f.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:f.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:T.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:T.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:f.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:T.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:T.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:f.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:T.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:T.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:T.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:f.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:T.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:T.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:T.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:T.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:f.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:T.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:f.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:T.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:T.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:T.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:T.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:f.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:T.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:T.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:T.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:f.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:T.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:T.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:T.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:f.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:T.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:f.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:T.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:T.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:T.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:f.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:f.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:T.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:T.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:f.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:f.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:T.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:T.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:T.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:T.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:f.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:T.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:f.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:T.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:f.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:T.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:T.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:T.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:f.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:f.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:T.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:T.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:T.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:T.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:T.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:T.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:T.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:f.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:f.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:f.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:T.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:T.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:f.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:T.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:T.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:f.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:T.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:f.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:T.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:T.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:T.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:T.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:f.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:T.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:T.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:f.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:f.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:T.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:f.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:T.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:f.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:T.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:f.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:f.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:f.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:T.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:f.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:f.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:f.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:T.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:f.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:T.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:f.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:T.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:f.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:T.quicksilver_draw}};function Je(e){const s=fs[e],t={stick:f.stick,wand:f.wand,slingshot:f.slingshot,sword:f.sword,fireball:f.fireball,bow:f.bow,cleave:f.cleave,meteor:f.meteor,frost:f.frost,arrow:f.arrow,volley:f.volley},c={basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...c,iconSvg:t[s?.icon??"sword"]??f.sword}}function is(e,s="#f2c15a"){const t=ka[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:f.arcane_brilliance}}function Sa(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function Ka(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function Ya(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function Xa(e){return e.replace(/👑/g,j("crown","px-icon-xs")).replace(/🔥/g,j("flame","px-icon-xs")).replace(/🚩/g,j("flag","px-icon-xs")).replace(/🏆/g,j("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,j("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,j("sword_cross","px-icon-xs")).replace(/🪙|💰/g,j("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,j("hammer","px-icon-xs")).replace(/🍀/g,j("clover","px-icon-xs")).replace(/🧭/g,j("compass","px-icon-xs")).replace(/🍃/g,j("leaf","px-icon-xs")).replace(/📜/g,j("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,j("biome_skull","px-icon-xs")).replace(/✨/g,j("sparkle","px-icon-xs")).replace(/⭐|🌟/g,j("star","px-icon-xs")).replace(/🐾|🐶/g,j("paw","px-icon-xs")).replace(/🔔/g,j("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,j("node_pickaxe","px-icon-xs")).replace(/🐟/g,j("node_fish","px-icon-xs")).replace(/🌿/g,j("node_herb","px-icon-xs")).replace(/🪵|🌲/g,j("node_axe","px-icon-xs")).replace(/💎|🔮/g,j("node_rune","px-icon-xs")).replace(/📦/g,j("crate","px-icon-xs")).replace(/🏦/g,j("npc_banker","px-icon-xs"))}const ae=new Set,re=new Set;function _a(){ae.clear(),re.clear(),P("bank"),P("inventory")}const wa={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},qa={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},La=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function i(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function be(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const he={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},ks={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},jt=["helm","armor","gloves","boots"],ns=["weapon","offhand","cape","amulet","ring"];function ze(e,s,t,a=!1){if(!t||!s)return"";const c=e.equipment[t],r=Os(s,c);if(!c){const L=r.map(I=>`<span class="cmp-chip cmp-up">${i(I.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${a?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${he[t]}:</span>
        ${L||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const p=`${c.name}${c.upgradeLevel>0?` +${c.upgradeLevel}`:""}`,d=r.filter(L=>L.delta>0).length,S=r.filter(L=>L.delta<0).length,E=d>0&&S===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':S>0&&d===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':d>0&&S>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",$=r.length>0?r.map(L=>`<span class="cmp-chip ${L.delta>0?"cmp-up":"cmp-down"}">${i(L.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${a?" is-compact":""}">
      ${E}
      <span class="compare-label">vs ${i(p)}:</span>
      ${$}
    </div>`}let ge=0,st=null;function xe(){st!==null&&(window.clearTimeout(st),st=null)}function at(e,s=!1){const t=Ns(e),a=Ot(e),c=a.count>0&&Date.now()<ge,r=s?t.count>0?`Sell Junk (${t.totalGold}g)`:"No Junk":t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",p=c?`Confirm Sell All? (${a.totalGold}g)`:s?a.count>0?`Sell All (${a.totalGold}g)`:"Sell All":a.count>0?`Sell All (${a.count} • ${a.totalGold}g)`:"Sell All";return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class (your class gear first, then off-class gear grouped by class) and compact stacks">⇅ Sort</button>
      <button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${r}</button>
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${a.count>0?" has-items":""}${c?" is-confirming":""}" ${a.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${p}</button>
    </div>`}function ot(e){const s=Ot(e);if(!(s.count>0&&Date.now()<ge)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const c=[];s.toolCount>0&&c.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&c.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&c.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const r=s.notableNames.length>0?` (${s.notableNames.map(p=>i(p)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${j("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${c.join(" &amp; ")}${r}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${j("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function bt(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{ge=0,xe(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{ge=0,xe(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{ge=0,xe(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{ge=0,xe(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{ge=0,xe(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const a=Date.now();if(a<ge)ge=0,xe(),s.send({type:"sell_all_bag"});else{const c=Ot(s.player),p=c.toolCount>0||c.rareOrHigherCount>0||c.upgradedCount>0?9e3:4500;ge=a+p,xe(),st=window.setTimeout(()=>{st=null,e.isConnected&&t()},p+60),t()}})}function Ne(e){let s;return typeof e=="string"?s=X[e]?.classRestriction:"templateId"in e?s=e.classRestriction??X[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function ye(e,s,t={}){const a=typeof s=="string"?s:s?.classId,c=typeof s=="object"&&s?s:void 0,r=Ne(e),p=!!(a&&r.classId&&r.classId!==a),d=p&&a?`${r.label} only (your hero is ${Ke[a]?.name??a})`:r.title,S=t.mini?r.short:r.label,E=`<span class="item-class-pill ${r.cssMod}${p?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${r.classId??"all"}" title="${i(d)}">${i(S)}</span>`,$=typeof e=="string"?X[e]:"templateId"in e?X[e.templateId]:X[e.id],L=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,I=typeof e=="string"?$?.kind:e.kind??$?.kind,G=typeof e=="string"?$?.slot:e.slot??$?.slot;if(!G||I!=="equipment"&&I!=="tool")return E;const Q=typeof e=="string"?$?.requiredJobTier:e.requiredJobTier??$?.requiredJobTier,O=Fs({templateId:L,kind:I,slot:G,classRestriction:r.classId??void 0,requiredJobTier:Q}),D=Math.max(1,typeof e=="string"?$?.minLevel??1:e.minLevel??$?.minLevel??1);if(I==="tool"){const x=$?.toolKind,k=x?Ds[x]:null,n=Math.max(1,$?.reqSkillLevel??1),y=k?k[0].toUpperCase()+k.slice(1):"Skill",R=c&&k?c.skills[k]?.level??1:null,V=R!==null&&R<n,b=V?" is-req-unmet":R!==null?" is-req-met":"";if(t.mini)return`${E}<span class="item-req-pill is-lvl is-mini${b}" title="${i(`${y} Lv.${n} required`)}">Lv.${n}</span>`;const q='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',B=`<span class="item-req-pill is-lvl${b}" title="${i(V?`Requires ${y} Lv.${n} (you are Lv.${R})`:`Requires ${y} Lv.${n}`)}">${i(`${y} Lv.${n}`)}</span>`;return`${E}${q}${B}`}const m=c?lt(c):null,h=m!==null&&m<O,C=c!==void 0&&c.level<D,v=h?" is-req-unmet":"",o=C?" is-req-unmet":c?" is-req-met":"";if(t.mini){const x=O>0?`<span class="item-req-pill is-job is-job-${O} is-mini${v}" title="${O===1?"1st Job required":"2nd Job required"}">${O===1?"1st":"2nd"}</span>`:"",k=`<span class="item-req-pill is-lvl is-mini${o}" title="Character Level ${D} required">Lv.${D}</span>`;return`${E}${x}${k}`}const l=O===2?"2nd Job":O===1?"1st Job":"Beginner+",w=O===2?`Requires 2nd Job (Lv.${oe}+)`:O===1?`Requires 1st Job (${r.classId?r.label:"Class"}, Lv.${le}+)`:"Usable by Beginner (Lv.1+) and higher jobs",H=C?`Requires Character Level ${D} (you are Level ${c?.level??1})`:`Requires Character Level ${D}`,F=`<span class="item-req-pill is-job is-job-${O}${v}" title="${i(w)}">${l}</span>`,u=`<span class="item-req-pill is-lvl${o}" title="${i(H)}">Lv.${D}</span>`;return`${E}${F}${u}`}function Ca(){document.getElementById("equip-error-popup")?.remove()}function rs(e,s){Ca();const t=s.filter(E=>E.trim().length>0);if(t.length===0)return;const a=document.createElement("div");a.id="equip-error-popup",a.className="equip-error-overlay",a.setAttribute("role","alertdialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Cannot Equip Item");const c=e?te[e.rarity].color:"#fca5a5",r=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",p=e?`
      <div class="equip-error-item-row">
        ${pe(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${c}">${i(e.name)}${r}</strong>
          <span>Equip requirements not met</span>
        </div>
      </div>`:"";a.innerHTML=`
    <div class="equip-error-dialog">
      <div class="equip-error-head">
        <span class="equip-error-badge" aria-hidden="true">!</span>
        <strong>Cannot Equip</strong>
        <button type="button" class="equip-tooltip-close" data-close-equip-err="1" aria-label="Close">✕</button>
      </div>
      ${p}
      <ul class="equip-error-reasons">
        ${t.map(E=>`<li>${i(E)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const d=()=>{window.removeEventListener("keydown",S),a.remove()},S=E=>{(E.key==="Escape"||E.key==="Enter")&&(E.preventDefault(),d())};a.addEventListener("click",E=>{E.target===a&&d()}),a.querySelectorAll("[data-close-equip-err]").forEach(E=>{E.addEventListener("click",d)}),window.addEventListener("keydown",S),document.body.appendChild(a)}function Be(e,s,t=""){const a=Ne(e);if(!a.classId)return"";const c=!!(s&&a.classId!==s);return`<span class="item-tile-cls-pip ${a.cssMod}${c?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${a.short}</span>`}function pe(e,s,t={}){const a=te[s].color,c=se(e),r=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",p=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",d=Be(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${a}88; box-shadow: inset 0 0 12px ${a}24;">
      <img src="${c}" alt="" class="item-sprite-img" draggable="false" />
      ${d}
      ${r}
      ${p}
    </div>`}function ct(e,s){const t=e.getContext("2d");if(!t)return;const a=e.width,c=e.height;t.clearRect(0,0,a,c);const r=s.equipment.weapon?.upgradeLevel??0,p=r>=8?"rgba(255, 213, 79, 0.34)":r>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",d=t.createRadialGradient(a*.5,c*.48,8,a*.5,c*.48,a*.46);d.addColorStop(0,p),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.fillRect(0,0,a,c),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(a*.5,c*.87,a*.31,c*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(a*.5,c*.86,a*.29,c*.075,0,0,Math.PI*2),t.stroke();const S=As(s.equipment),E=Ps(s.classId,Me.pose,S,s.cosmetics),$=Math.round(a*.78),L=Math.round($*(Rs/Hs)),I=$+L*2,G=Math.round((a-$)/2),Q=Math.round(c*.86-$+4);t.save(),t.imageSmoothingEnabled=!1,Me.flip&&(t.translate(a,0),t.scale(-1,1)),t.drawImage(E,G-L,Q-L,I,I),t.restore()}const Me={pose:"idle",flip:!1};function Ea(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function cs(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const g={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,inspectedForgeScrollId:null,inspectedTreeNodeId:null,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:Vs[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function gt(e){if(e.kind!=="equipment")return"";const s=X[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?vs(s):5,a=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${a>0?` • +${a} Scrolled`:""}</span>`}function je(e,s=!1){if(!e.legendaryAspect)return"";const t=Qs[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${i(t.description)}"><strong>★ ${i(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${i(t.name)}</strong>
      <span>${i(t.description)}</span>
    </div>`:""}function ds(e,s){const t=e.equipment[s];if(!t){const d=se(ks[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${d}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${he[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${he[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const a=te[t.rarity],c=qe(t),r=t.setId??X[t.templateId]?.setId,p=r?`<span class="set-tag-pill" style="color:${we[r].color}">${i(we[r].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${a.color}66">
      ${pe(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${a.color}">${i(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${he[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?i(t.description):be(c)}</div>
        ${je(t,!0)}
        <div class="item-meta-pills">${ye(t,e)}${gt(t)}${p}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let me=null,ps=!1;function Za(){return!!(me&&me.isConnected)}function P(e){if(e&&g.activeEquipTooltipOwner&&g.activeEquipTooltipOwner!==e)return;const s=e??g.activeEquipTooltipOwner;me&&(me.remove(),me=null),(!e||e==="character")&&(g.inspectedEquipSlot=null,g.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(g.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(g.inspectedBagItemId=null,g.inspectedQuestPouchId=null),(!e||e==="spells")&&(g.inspectedSpellEntryId=null),(!e||e==="skills")&&(g.inspectedSkillKey=null,g.inspectedCollectionEntryId=null),(!e||e==="forge")&&(g.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(g.inspectedShopOfferId=null),(!e||e==="codex")&&(g.selectedBestiaryId=null),(!e||e==="world_map")&&(g.selectedWorldMapZoneId=null,g.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(g.selectedSellItemId=null,g.inspectedMarketListingId=null),(!e||e==="talents")&&(g.inspectedTreeNodeId=null),g.activeEquipTooltipOwner=null,g.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(a=>{a.classList.remove("is-selected");const c=a.dataset.baseBorderColor;c?a.style.borderColor=c:(a.classList.contains("equip-icon-btn")||a.classList.contains("compact-slot-tile"))&&a.style.removeProperty("border-color")})}function Ma(){ps||(ps=!0,document.addEventListener("pointerdown",e=>{if(!me)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||P()}),window.addEventListener("resize",()=>P()))}function Ta(e,s,t){const a=s.getBoundingClientRect(),c=window.innerWidth,r=window.innerHeight,p=8,d=8,S=s.closest(".rpg-window");let E=p;S&&S.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(v=>{const o=v.getBoundingClientRect();o.width>0&&o.height>0&&o.bottom>E&&o.bottom<r*.68&&(E=Math.max(E,o.bottom+4))});const $=Math.max(160,r-p*2);e.style.maxHeight=`${$}px`,e.classList.toggle("is-scrollable",e.scrollHeight>$+2);const L=e.offsetWidth,I=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const G=a.right+d+L<=c-p,Q=a.left-d-L>=p,O=S?.getBoundingClientRect()??null;let D=t;if(t==="right"){const C=O?a.right+d<O.right-8:!1,v=O?a.left-d-L<=O.left+8:!1,o=E>p+20&&a.top-4<E;Q&&o&&C&&v?D="left":D=G?"right":Q?"left":"vertical"}else t==="left"&&(D=Q?"left":G?"right":"vertical");let m=p,h=p;if(D==="right"||D==="left"){m=D==="right"?a.right+d:a.left-d-L,m=Math.max(p,Math.min(c-L-p,m));const v=(O?m<O.right-4&&m+L>O.left+4:!1)&&r-I-p>=E?E:p;h=Math.max(v,Math.min(r-I-p,a.top-4));const o=Math.max(14,Math.min(I-14,a.top+a.height/2-h));e.classList.add(D==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(o)}px`)}else{const C=a.bottom+d+I<=r-p,v=a.top-d-I>=E,o=C||!v;h=o?a.bottom+d:a.top-d-I;const l=r-I-p>=E?E:p;h=Math.max(l,Math.min(r-I-p,h)),m=Math.max(p,Math.min(c-L-p,a.left+a.width/2-L/2));const w=Math.max(14,Math.min(L-14,a.left+a.width/2-m));e.classList.add(o?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(w)}px`)}e.style.left=`${Math.round(m)}px`,e.style.top=`${Math.round(h)}px`}function $e(e){Ma();const s=new Set([e.owner]);g.activeEquipTooltipOwner&&s.add(g.activeEquipTooltipOwner),s.forEach(d=>{document.querySelectorAll(`[data-tt-owner="${d}"].is-selected`).forEach(S=>{S.classList.remove("is-selected"),S.dataset.baseBorderColor&&(S.style.borderColor=S.dataset.baseBorderColor)})}),me&&(me.remove(),me=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,a=document.createElement("div");a.id="equip-stat-tooltip",a.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.ariaLabel??"Details"),a.dataset.tooltipOwner=e.owner,a.style.borderColor=e.borderColor,a.innerHTML=e.html;const c=e.anchorEl.closest(".rpg-window"),r=Array.from(document.querySelectorAll(".rpg-window")).reduce((d,S)=>Math.max(d,parseInt(S.style.zIndex||"50",10)||50),50),p=c&&parseInt(c.style.zIndex||"50",10)||50;a.style.zIndex=String(Math.max(r,p)+25),a.style.visibility="hidden",a.style.left="8px",a.style.top="8px",t.appendChild(a),Ta(a,e.anchorEl,e.preferredSide??"right"),a.style.visibility="visible",e.bindEvents?.(a),me=a,g.activeEquipTooltipOwner=e.owner,g.activeEquipTooltipKey=e.key}function Ba(e,s,t,a,c,r){$e({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:a,preferredSide:c,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:r})}function Le(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{g.activeEquipTooltipOwner===s&&P(s)},{passive:!0}))}function Ia(e,s,t,a,c,r,p=!1){const{player:d}=s,S=($,L)=>{const I=X[$.templateId];if(!I)return;g.inspectedShopOfferId=$.templateId;const G=I.defaultRarity??($.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common"),Q=te[G],O=p&&d.inventory.some(o=>o.templateId===$.templateId),D=Rt($.templateId),m=!!(D&&!Ht(d,D)),h=D?ms[D]:null,C=I.kind==="equipment"&&I.slot&&I.baseStats?ze(d,I.baseStats,I.slot,!0):"",v=`
      <div class="equip-tooltip-head">
        ${pe($.templateId,G,{compact:!0,viewerClassId:d.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${Q.color}">${i(I.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${ye(I,d)}
            <span class="gold-pill">${$.price}g</span>
            ${O?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${i(I.description)}</div>
      ${C}
      ${m&&h?`<div class="quest-lock-note">${j("lock","px-icon-xs")} Complete <strong>${i(h.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${$.templateId}" ${m||d.gold<$.price?"disabled":""}>
          ${m?`${j("lock","px-icon-xs")} Quest Locked`:`Buy (${$.price}g)`}
        </button>
      </div>`;$e({owner:t,key:`shop:${$.templateId}`,anchorEl:L,html:v,borderColor:Q.color,preferredSide:"right",ariaLabel:I.name,bindEvents:o=>{o.querySelector("[data-close-tt]")?.addEventListener("click",()=>{P(t)}),o.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:$.templateId})})}})},E=a.map($=>{const L=X[$.templateId];if(!L)return"";const I=L.defaultRarity??($.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common"),G=te[I],Q=Rt($.templateId),O=!!(Q&&!Ht(d,Q)),D=p&&d.inventory.some(C=>C.templateId===$.templateId),m=g.activeEquipTooltipOwner===t&&g.inspectedShopOfferId===$.templateId,h=Ne(L);return`
        <button
          type="button"
          class="compact-shop-tile${m?" is-selected":""}${O?" is-dimmed":""}"
          data-inspect-shop="${$.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${G.color}"
          style="border-color:${m?"#ffe07d":G.color};"
          title="${i(L.name)} • ${i(h.label)} (${$.price}g)"
        >
          <img src="${se($.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${O?`<span class="compact-tile-warn">${j("lock","px-icon-xs")}</span>`:D?'<span class="compact-tile-key">✓</span>':""}
          ${Be(L,d.classId,"is-tr")}
          <span class="compact-shop-price">${$.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${c}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${E}</div>
  `,Le(e,t),bt(e,s,r),e.querySelectorAll("[data-inspect-shop]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.inspectShop,I=a.find(G=>G.templateId===L);I&&(g.activeEquipTooltipOwner===t&&g.activeEquipTooltipKey===`shop:${L}`?P(t):S(I,$))})}),g.activeEquipTooltipOwner===t&&g.inspectedShopOfferId){const $=a.find(I=>I.templateId===g.inspectedShopOfferId),L=$?e.querySelector(`[data-inspect-shop="${g.inspectedShopOfferId}"]`):null;$&&L?S($,L):P(t)}}function eo(e){js[e]&&(g.selectedWorldMapZoneId=e,g.pendingFocusWorldMapTooltip=!0)}const ve=new Map;function xa(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(a=>a.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Ss(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${xa(e).map(a=>`<button type="button" class="bank-split-chip${s===a.qty?" active":""}" data-split-qty="${a.qty}">${a.label}</button>`).join("")}
    </div>`}function Aa(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const us={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let Ze="stock",Ae=null,Ve=null,bs=null,Se=null,_e=null,Te=null,It=null,xt=null,At=null;const Nt=new WeakMap;function Pe(){return Se?Promise.resolve(Se):(It||(It=Ft(()=>import("./socialPanel-DYl32EoB.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(Se=e,e))),It)}function Re(){return _e?Promise.resolve(_e):(xt||(xt=Ft(()=>import("./skillingPanel-RszYP7il.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(_e=e,e))),xt)}function Ue(){return Te?Promise.resolve(Te):(At||(At=Ft(()=>import("./atlasPanel-DlfLPxex.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(Te=e,e))),At)}function to(){const e=()=>{Ue(),Re(),Pe()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function ne(e,s,t,a,c,r){if(Nt.set(e,{modal:s,ctx:t}),a){r(a,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${i(Pa(s))}…</div>`),c().then(p=>{delete e.dataset.lazyLoading;const d=Nt.get(e);!e.isConnected||!d||d.modal!==s||r(p,e,d.ctx)})}function Pa(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack & Quick Slots";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function so(e,s,t){switch(Nt.set(e,{modal:s,ctx:t}),s){case"character":Ha(e,t);break;case"inventory":de(e,t);break;case"bank":Ge(e,t);break;case"market":ne(e,s,t,Te,Ue,(a,c,r)=>a.renderMarket(c,r));break;case"talents":Fa(e,t);break;case"jobs":Qa(e,t);break;case"quests":ja(e,t);break;case"dialogue":Na(e,t);break;case"quest_complete":Oa(e,t);break;case"forge":_s(e,t);break;case"spells":ws(e,t);break;case"skills":ne(e,s,t,_e,Re,(a,c,r)=>a.renderSkills(c,r));break;case"slayer":ne(e,s,t,Te,Ue,(a,c,r)=>a.renderSlayer(c,r));break;case"world_map":ne(e,s,t,Te,Ue,(a,c,r)=>a.renderWorldMap(c,r));break;case"pets":ne(e,s,t,Te,Ue,(a,c,r)=>a.renderPets(c,r));break;case"cooking":ne(e,s,t,_e,Re,(a,c,r)=>a.renderCooking(c,r));break;case"smithing":ne(e,s,t,_e,Re,(a,c,r)=>a.renderSmithing(c,r));break;case"herblore":ne(e,s,t,_e,Re,(a,c,r)=>a.renderHerblore(c,r));break;case"runecrafting":ne(e,s,t,_e,Re,(a,c,r)=>a.renderRunecrafting(c,r));break;case"skilling_vendor":ne(e,s,t,_e,Re,(a,c,r)=>a.renderSkillingVendor(c,r));break;case"party":ne(e,s,t,Se,Pe,(a,c,r)=>a.renderPartyAndPq(c,r));break;case"guild":ne(e,s,t,Se,Pe,(a,c,r)=>a.renderGuild(c,r));break;case"friends":ne(e,s,t,Se,Pe,(a,c,r)=>a.renderFriends(c,r));break;case"inspect":ne(e,s,t,Se,Pe,(a,c,r)=>a.renderInspect(c,r));break;case"trade":ne(e,s,t,Se,Pe,(a,c,r)=>a.renderTrade(c,r));break;case"codex":ne(e,s,t,Te,Ue,(a,c,r)=>a.renderCodex(c,r));break;case"chat":ne(e,s,t,Se,Pe,(a,c,r)=>a.renderChat(c,r));break;case"merchant":tt(e,t);break;case"settings":qs(e,t);break}}function gs(e,s,t){const a=e.equipment[s];if(!a){const p=se(ks[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${he[s]} (Empty)"
        aria-label="${he[s]} Empty"
      >
        <img src="${p}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${wa[s]}</span>
      </button>`}const c=te[a.rarity],r=Ne(a);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${c.color}"
      style="border-color: ${t?"#ffe07d":c.color};"
      title="${i(a.name)}${a.upgradeLevel>0?` +${a.upgradeLevel}`:""} • ${i(r.label)}"
      aria-label="${i(a.name)} (${i(r.label)})"
    >
      <img src="${se(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${Be(a,e.classId)}
      ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
    </button>`}function Ra(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${he[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${he[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const a=te[t.rarity],c=qe(t),r=t.setId??X[t.templateId]?.setId,p=r?`<span class="set-tag-pill" style="color:${we[r].color}">${i(we[r].name)}</span>`:"";return{borderColor:a.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${a.color}99;">
          <img src="${se(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${Be(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${a.color}">${i(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${a.color}">${a.label}</span>
            ${ye(t,e)}
            <span class="equip-slot-tag">${he[s]}</span>
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?i(t.description):be(c)}</div>
      ${je(t,!0)}
      <div class="item-meta-pills">${gt(t)}${p}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Pt(e,s,t,a){const{html:c,borderColor:r}=Ra(s.player,t),p=jt.includes(t)?"right":"left";Ba("character",a,c,r,p,d=>{d.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{P("character")}),d.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{P("character"),s.onOpenModal?.("inventory")}),d.querySelector("[data-unequip]")?.addEventListener("click",()=>{P("character"),s.send({type:"unequip_slot",slot:t})})}),Le(e,"character")}function Ha(e,s){const{player:t,compactPhone:a,characterSubTab:c}=s,r=ys(t),p=Ke[t.classId],d=t.subClass?fe[t.subClass]:null,S=$s(t),E=na(t).length,$=ra(t),L=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${c==="gear"?" active":""}" data-char-subtab="gear">${j("sword_cross","px-icon-xs")} Gear &amp; Stats</button>
      <button type="button" class="talents-tab-btn${c==="style"?" active":""}" data-char-subtab="style">${j("sparkle","px-icon-xs")} Style &amp; Titles (${E}/${Ct.length})</button>
    </div>
  `;if(c==="style"){g.activeEquipTooltipOwner==="character"&&P("character");const v=t.cosmetics?.hairStyle??"classic",o=t.cosmetics?.hairColor??"",l=t.cosmetics?.cloakTint??null,w=t.cosmetics?.titleId??null,H=ca.map(n=>`<button type="button" class="style-chip-btn${v===n.id?" active":""}" data-cosmetic-hair-style="${n.id}">${i(n.label)}</button>`).join(""),F=da.map(n=>`<button type="button" class="style-swatch-btn${o===n.hex?" active":""}" data-cosmetic-hair-color="${n.hex??""}" style="background:${n.hex??"#666"};" title="Hair: ${i(n.label)}" aria-label="${i(n.label)}"></button>`).join(""),u=pa.map(n=>`<button type="button" class="style-swatch-btn${(l??"")===(n.hex??"")?" active":""}${n.hex?"":" is-reset"}" data-cosmetic-cloak="${n.hex??""}" style="${n.hex?`background:${n.hex};`:""}" title="Cloak Dye: ${i(n.label)}" aria-label="${i(n.label)}">${n.hex?"":"↺"}</button>`).join(""),x=[`<button type="button" class="title-badge-btn${w?"":" active"}" data-cosmetic-title="">No Title</button>`,...Ct.map(n=>{const y=n.isUnlocked(t),R=w===n.id;return`
          <button
            type="button"
            class="title-badge-btn${R?" active":""}${y?"":" is-locked"}"
            data-cosmetic-title="${n.id}"
            ${y?"":"disabled"}
            style="${y?`border-color:${n.badgeColor}66;`:""}"
            title="${i(y?`${n.label} — Tap to display above your hero`:`Locked: ${n.unlockHint}`)}"
          >
            <span style="color:${y?n.badgeColor:"var(--ink-muted)"}; font-weight:700;">${y?`«${i(n.label)}»`:`${j("lock","px-icon-xs")} ${i(n.label)}`}</span>
            <small>${y?R?"Equipped ✓":"Equip":i(n.unlockHint)}</small>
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
            <div class="style-chip-row">${H}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${F}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${u}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${E}/${Ct.length})</h3>
        <div class="titles-grid">${x}</div>
      </div>
    `;const k=e.querySelector("#paper-doll-canvas");k&&ct(k,t),e.querySelectorAll("[data-char-subtab]").forEach(n=>{n.addEventListener("click",()=>{s.onSetCharacterSubTab(n.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(n=>{n.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:n.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(n=>{n.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:n.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:y||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:y||null})})});return}!a&&g.activeEquipTooltipOwner==="character"&&P("character");const I=a?jt.map(v=>gs(t,v,g.inspectedEquipSlot===v)).join(""):jt.map(v=>ds(t,v)).join(""),G=a?ns.map(v=>gs(t,v,g.inspectedEquipSlot===v)).join(""):ns.map(v=>ds(t,v)).join(""),Q=r.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${r.activeSets.map(v=>{const l=we[v.id].tiers.map(w=>`<span class="set-tier-chip ${v.equippedCount>=w.pieces?"active":"inactive"}">(${w.pieces}pc) ${i(w.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${v.color}">${i(v.name)} (${v.equippedCount}/${v.totalPieces})</strong>
                    <div class="set-tier-chips">${l}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",O=pt.map(v=>`<div class="stat-box"><span>${ut[v].label}</span><strong>${S[v]}</strong></div>`).join(""),D=["Bossing","Farming","Skilling"],m=(v,o)=>{const l=t.loadouts?.[v]??null,w=l?.name??D[v]??`Set ${v+1}`;g.inspectedLoadoutSlot=v;const H=l?.equipmentNames?Object.entries(l.equipmentNames).filter(([,k])=>!!k):[],F=H.length>0?H.map(([k,n])=>`<div class="loadout-tt-row"><span>${i(he[k]??k)}</span><strong>${i(n)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',u=l?.actionBars?.length??0,x=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${v+1}: ${i(w)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${F}</div>
      ${u>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${u} action bar${u===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${i(w)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${l?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${l?"Save &amp; Rename":"Save Current"}</button>
        ${l?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;$e({owner:"character",key:`loadout:${v}`,anchorEl:o,html:x,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${v+1}`,bindEvents:k=>{k.querySelector("[data-close-tt]")?.addEventListener("click",()=>{P("character")}),k.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{P("character"),s.send({type:"apply_loadout",slot:v})});const n=k.querySelector("#btn-loadout-tt-save");n?.addEventListener("click",()=>{const R=k.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(l&&n.dataset.confirmed!=="1"){n.dataset.confirmed="1",n.textContent="Confirm Overwrite?",n.classList.add("btn-danger");return}P("character"),s.send({type:"save_loadout",slot:v,name:R||void 0})});const y=k.querySelector("#btn-loadout-tt-delete");y?.addEventListener("click",()=>{if(y.dataset.confirmed!=="1"){y.dataset.confirmed="1",y.textContent="Confirm Delete?";return}P("character"),s.send({type:"delete_loadout",slot:v})})}})},h=Array.from({length:ua},(v,o)=>{const l=t.loadouts?.[o]??null,w=l?.name??D[o]??`Set ${o+1}`,H=l?Object.keys(l.equipmentIds??{}).length:0,F=g.activeEquipTooltipOwner==="character"&&g.inspectedLoadoutSlot===o;return`
      <div class="loadout-slot-card${l?" is-saved":""}${F?" is-selected":""}">
        <button
          type="button"
          class="loadout-slot-preview-btn"
          data-inspect-loadout="${o}"
          data-tt-anchor="1"
          data-tt-owner="character"
          title="Tap to preview gear, rename, or delete loadout #${o+1}"
        >
          <div class="loadout-slot-head">
            <span class="loadout-slot-num">${o+1}</span>
            <strong class="loadout-slot-name">${i(w)}</strong>
          </div>
          <div class="loadout-slot-count">${l?`${H} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${o}" ${l?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${o}" data-has-preset="${l?"1":"0"}" title="${l?"Overwrite saved gear & action bars in slot "+(o+1):"Save current worn gear & action bars into slot "+(o+1)}">Save</button>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${L}
    <div class="${a?"paperdoll-layout-compact":"paperdoll-layout"}">
      <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${I}</div>
      <div class="paperdoll-stage">
        <div class="paperdoll-stage-head">
          <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${i(t.guildTag)}]</span> `:""}${i(t.name)}</strong>
          <span class="paperdoll-hero-sub">Lv.${t.level} ${d?`<span style="color:${d.color}; font-weight:700;">${i(d.name)}</span>`:lt(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${i(p.name)} path)</span>`:i(p.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
        </div>
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
        <div class="paperdoll-controls">
          <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${cs(Me.pose)}</button>
          <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
        </div>
      </div>
      <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${G}</div>
    </div>
    ${Q}
    <div>
      <div class="stats-summary">
        <div class="stat-box"><span>${t.classId==="wizard"?"MAGIC":"ATTACK"}</span><strong>${t.classId==="wizard"?r.magicPower:r.attackPower}</strong></div>
        <div class="stat-box"><span>DEFENSE</span><strong>${r.defense}</strong></div>
        <div class="stat-box"><span>CRIT</span><strong>${r.critChance}%</strong></div>
        <div class="stat-box"><span>${t.classId==="knight"?"MELEE LV":t.classId==="wizard"?"MAGIC LV":"DIST LV"}</span><strong>Lv.${r.primarySkillLevel}</strong></div>
      </div>
    </div>
    <div class="char-core-strip">
      <div class="stats-summary">${O}</div>
      ${(t.unspentAp??0)>0?`<button type="button" class="btn-secondary btn-xs char-ap-cta" data-goto-talents="1">Spend ${t.unspentAp} Stat Pts →</button>`:""}
    </div>
    <div class="loadout-presets-card">
      <div class="loadout-presets-head">
        <strong>Gear Loadout Presets</strong>
        <span>Tap preset to preview, rename, or delete</span>
      </div>
      <div class="loadout-presets-grid">${h}</div>
    </div>
  `;const C=e.querySelector("#paper-doll-canvas");if(C&&ct(C,t),e.querySelectorAll("[data-char-subtab]").forEach(v=>{v.addEventListener("click",()=>{s.onSetCharacterSubTab(v.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",v=>{const o=Ea(t.classId),l=o.indexOf(Me.pose);Me.pose=o[(l+1)%o.length],v.currentTarget.textContent=`Pose: ${cs(Me.pose)}`,C&&ct(C,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Me.flip=!Me.flip,C&&ct(C,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(v=>{v.addEventListener("click",o=>{o.stopPropagation();const l=v.dataset.inspectSlot;if(g.inspectedEquipSlot===l&&g.activeEquipTooltipOwner==="character"){P("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(w=>{const H=w===v;w.classList.toggle("is-selected",H),H?w.style.borderColor="#ffe07d":w.dataset.baseBorderColor?w.style.borderColor=w.dataset.baseBorderColor:w.style.removeProperty("border-color")}),g.inspectedEquipSlot=l,Pt(e,s,l,v)})}),a&&g.inspectedEquipSlot&&g.activeEquipTooltipOwner==="character"){const v=e.querySelector(`[data-inspect-slot="${g.inspectedEquipSlot}"]`);if(v){const o=v.getBoundingClientRect();o.width>0&&o.height>0?Pt(e,s,g.inspectedEquipSlot,v):requestAnimationFrame(()=>{g.inspectedEquipSlot&&v.isConnected&&Pt(e,s,g.inspectedEquipSlot,v)})}else P("character")}e.querySelectorAll("[data-unequip]").forEach(v=>{v.addEventListener("click",()=>s.send({type:"unequip_slot",slot:v.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{P("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(v=>{v.addEventListener("click",()=>{const o=Number(v.dataset.inspectLoadout);Number.isFinite(o)&&(g.activeEquipTooltipOwner==="character"&&g.activeEquipTooltipKey===`loadout:${o}`?P("character"):m(o,v))})}),e.querySelectorAll("[data-save-loadout]").forEach(v=>{v.addEventListener("click",()=>{const o=Number(v.dataset.saveLoadout);if(Number.isFinite(o)){if(v.dataset.hasPreset==="1"&&v.dataset.confirmed!=="1"){v.dataset.confirmed="1",v.textContent="Overwrite?",v.classList.add("btn-danger");return}P("character"),s.send({type:"save_loadout",slot:o})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(v=>{v.addEventListener("click",()=>{const o=Number(v.dataset.applyLoadout);Number.isFinite(o)&&(P("character"),s.send({type:"apply_loadout",slot:o}))})})}function de(e,s){const{player:t,compactPhone:a,isBankOpen:c}=s,[r,p]=Lt(t),d=X[r],S=X[p],E=ts(t,r),$=ts(t,p),L=t.questItems??[],I=g.bagSearchQuery.trim().toLowerCase(),G=g.bagSubTab,Q=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${G==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${G==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Backpack</span>
        <span class="bag-inv-tab-pill">${t.inventory.length}/${Qe}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${G==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${G==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${j("scroll","px-icon-xs")} Quest Items</span>
        ${L.length>0?`<span class="bag-inv-tab-pill">${L.length}</span>`:""}
      </button>
    </div>
  `,O=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(h=>{h.addEventListener("click",()=>{const C=h.dataset.bagSubtab;!C||C===g.bagSubTab||(g.bagSubTab=C,P("inventory"),de(e,s))})})};if(G==="quest"){const h=L.filter(l=>I?l.name.toLowerCase().includes(I)||l.description.toLowerCase().includes(I):!0),C=(l,w)=>{const H=l.quantity>1?` ×${l.quantity}`:"",F=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${se(l.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${i(l.name)}${H}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${i(l.description)}</div>
      `;g.inspectedBagItemId=null,g.inspectedQuestPouchId=l.id,$e({owner:"inventory",key:`qp:${l.id}`,anchorEl:w,html:F,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:l.name,bindEvents:u=>{u.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{P("inventory")})}})},v=L.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:h.length===0?`<div class="quest-inv-empty">No quest items match "${i(g.bagSearchQuery)}".</div>`:a||c?`<div class="compact-icon-grid">${h.map(l=>{const w=g.inspectedQuestPouchId===l.id&&g.activeEquipTooltipOwner==="inventory";return`
                    <button
                      type="button"
                      class="compact-icon-tile${w?" is-selected":""}"
                      data-inspect-qp="${l.id}"
                      data-tt-anchor="1"
                      data-tt-owner="inventory"
                      data-base-border-color="#d6a84c"
                      style="border-color:${w?"#ffe07d":"#d6a84c"};"
                      title="${i(l.name)} • Quest Item (Cannot be banked)"
                      aria-label="${i(l.name)} (Quest Item)"
                    >
                      <img src="${se(l.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      ${l.quantity>1?`<span class="compact-tile-qty">×${l.quantity}</span>`:""}
                    </button>`}).join("")}</div>`:`<div class="quest-inv-list">${h.map(l=>`
                    <div class="quest-inv-card" title="${i(l.description)}">
                      <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                        <img src="${se(l.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      </div>
                      <div class="quest-inv-card-body">
                        <div class="quest-inv-card-head">
                          <strong>${i(l.name)}${l.quantity>1?` ×${l.quantity}`:""}</strong>
                          <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                        </div>
                        <div class="quest-inv-card-desc">${i(l.description)}</div>
                      </div>
                    </div>`).join("")}</div>`;e.innerHTML=`
      ${Q}
      ${c?`<div class="quest-inv-nonbank-banner" role="status">
               ${j("lock","px-icon-xs")}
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
          value="${i(g.bagSearchQuery)}"
          aria-label="Search Quest Items"
        />
        ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${v}
    `,O(),Le(e,"inventory");const o=e.querySelector("#bag-search-input");if(o?.addEventListener("input",()=>{const l=o.selectionStart??o.value.length;g.bagSearchQuery=o.value,P("inventory"),de(e,s);const w=e.querySelector("#bag-search-input");w&&(w.focus(),w.setSelectionRange(l,l))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{g.bagSearchQuery="",P("inventory"),de(e,s)}),e.querySelectorAll("[data-inspect-qp]").forEach(l=>{l.addEventListener("click",()=>{const w=l.dataset.inspectQp;if(g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey===`qp:${w}`){P("inventory");return}const H=L.find(F=>F.id===w);H&&C(H,l)})}),g.activeEquipTooltipOwner==="inventory"&&g.inspectedQuestPouchId){const l=L.find(H=>H.id===g.inspectedQuestPouchId),w=l?e.querySelector(`[data-inspect-qp="${l.id}"]`):null;l&&w?C(l,w):P("inventory")}return}const D=(h,C)=>{if(h.kind==="quest")return!1;if(C&&g.bagRarityFilter!=="all"){const v=as.indexOf(g.bagRarityFilter);if(as.indexOf(h.rarity)<v)return!1}return I?h.name.toLowerCase().includes(I)||h.description.toLowerCase().includes(I)||h.rarity.toLowerCase().includes(I):!0};if(c){const h=s.bankVaultTab==="shared",C=new Set(t.inventory.filter(u=>!u.locked&&u.kind!=="quest").map(u=>u.id));for(const u of Array.from(ae))C.has(u)||ae.delete(u);const v=(u,x)=>{const k=te[u.rarity],n=u.kind==="equipment"?qe(u):{},y=u.kind==="equipment"?be(n):i(u.description),R=u.quantity>1?` ×${u.quantity}`:"",V=u.upgradeLevel>0?` +${u.upgradeLevel}`:"",b=u.kind==="equipment"&&u.slot?ze(t,n,u.slot,!0):"",q=Math.max(1,Math.min(u.quantity,ve.get(`bag:${u.id}`)??u.quantity));ve.set(`bag:${u.id}`,q);const B=h?We(u,q):0,A=!h||t.gold>=B,_=`
        <div class="equip-tooltip-head">
          ${pe(u.templateId,u.rarity,{upgradeLevel:u.upgradeLevel,quantity:u.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${k.color}">${u.locked?`${j("lock","px-icon-xs")} `:""}${i(u.name)}${V}${R}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${ye(u,t)}
              <span class="item-rarity-pill" style="color:${k.color}">${k.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${y}</div>
        ${b}
        ${je(u,!0)}
        ${u.locked?"":Ss(u.quantity,q)}
        ${h&&!u.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${A?"#fde68a":"#fca5a5"}; margin-top:4px;">${j("coin","px-icon-xs")} Account Transfer Fee: <strong>${B}g</strong>${A?"":` (Have ${t.gold}g)`}</div>`:""}
        ${u.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${u.id}">${j("unlock","px-icon-xs")} Unlock</button>
               </div>`:h?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${u.id}" ${A?"":"disabled"}>
                     Send${u.quantity>1?` ×${q}`:""} to Shared Vault (-${B}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${u.id}">Deposit${u.quantity>1?` ×${q}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${u.id}" title="Lock item so Deposit All keeps it safe">${j("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;$e({owner:"inventory",key:`bank-bag:${u.id}`,anchorEl:x,html:_,borderColor:k.color,preferredSide:"vertical",ariaLabel:u.name,highlightAnchor:!!(u.locked||h),bindEvents:U=>{let z=q;const M=N=>{if(z=Math.max(1,Math.min(u.quantity,N)),ve.set(`bag:${u.id}`,z),U.querySelectorAll("[data-split-qty]").forEach(J=>{J.classList.toggle("active",Number(J.dataset.splitQty)===z)}),h){const J=We(u,z),Z=t.gold>=J,W=U.querySelector("[data-tt-fee-line]");W&&(W.style.color=Z?"#fde68a":"#fca5a5",W.innerHTML=`${j("coin","px-icon-xs")} Account Transfer Fee: <strong>${J}g</strong>${Z?"":` (Have ${t.gold}g)`}`);const K=U.querySelector("[data-tt-shared-deposit]");K&&(K.disabled=!Z,K.textContent=`Send${u.quantity>1?` ×${z}`:""} to Shared Vault (-${J}g)`)}else{const J=U.querySelector("[data-tt-deposit]");J&&(J.textContent=`Deposit${u.quantity>1?` ×${z}`:""}`)}};U.querySelectorAll("[data-split-qty]").forEach(N=>{N.addEventListener("click",()=>{M(Number(N.dataset.splitQty))})}),U.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ae.delete(u.id),P("inventory"),de(e,s)}),U.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{ae.delete(u.id),ve.delete(`bag:${u.id}`),P("inventory"),s.send({type:"bank_deposit",itemId:u.id,quantity:z})}),U.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{ae.delete(u.id),ve.delete(`bag:${u.id}`),P("inventory"),s.send({type:"shared_bank_deposit",itemId:u.id,quantity:z})}),U.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{ae.delete(u.id),P("inventory"),s.send({type:"toggle_lock_item",itemId:u.id})})}})},o=t.inventory.filter(u=>D(u,!1)),l=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':o.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${i(g.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${o.map(u=>{const x=te[u.rarity],k=Ne(u),n=!h&&ae.has(u.id),y=h?` • Transfer Fee ${We(u,u.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${n?" is-bank-picked":""}${u.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${u.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${x.color}"
                    style="border-color:${n?"#4ade80":x.color};"
                    title="${i(u.name)} • ${i(k.label)}${y}${u.locked?" (Locked)":""}"
                    aria-label="${i(u.name)} (${i(k.label)})"
                  >
                    <img src="${se(u.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${n?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${u.locked?`<span class="compact-tile-lock" aria-hidden="true">${j("lock","px-icon-xs")}</span>`:""}
                    ${u.upgradeLevel>0?`<span class="compact-tile-upg">+${u.upgradeLevel}</span>`:""}
                    ${u.quantity>1?`<span class="compact-tile-qty">×${u.quantity}</span>`:Be(u,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,w=ae.size,H=C.size;e.innerHTML=`
      ${Q}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${h?"Shared Vault Transfer":"Banking Mode"}</span>
        <span class="bank-mode-meta">${t.inventory.length}/${Qe} • ${h?`${j("coin","px-icon-xs")} ${t.gold}g (Fee per item)`:`${j("lock","px-icon-xs")} Locked kept safe`}</span>
      </div>
      <div class="bag-search-bar">
        <input
          id="bag-search-input"
          class="bag-search-input"
          type="text"
          placeholder="Search backpack..."
          value="${i(g.bagSearchQuery)}"
          aria-label="Search Backpack"
        />
        ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${l}
      ${h?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${w>0?`<strong>${w}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${w>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${w===0?"disabled":""}>
                   ${w>0?`Deposit (${w})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${H===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${H})
                 </button>
               </div>
             </div>`}
    `,O(),Le(e,"inventory");const F=e.querySelector("#bag-search-input");if(F?.addEventListener("input",()=>{const u=F.selectionStart??F.value.length;g.bagSearchQuery=F.value,P("inventory"),de(e,s);const x=e.querySelector("#bag-search-input");x&&(x.focus(),x.setSelectionRange(u,u))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{g.bagSearchQuery="",P("inventory"),de(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(u=>{u.addEventListener("click",()=>{const x=u.dataset.bankBagTile,k=t.inventory.find(R=>R.id===x);if(!k)return;if(h||k.locked){g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey===`bank-bag:${x}`?P("inventory"):v(k,u);return}ae.has(x)?ae.delete(x):ae.add(x);const n=e.closest(".rpg-window-scroll"),y=n?.scrollTop??0;if(de(e,s),n&&(n.scrollTop=y),ae.size===1){const[R]=Array.from(ae),V=t.inventory.find(q=>q.id===R),b=e.querySelector(`[data-bank-bag-tile="${R}"]`);V&&b&&v(V,b)}else P("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{ae.clear(),P("inventory"),de(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const u=Array.from(ae);u.length!==0&&(ae.clear(),P("inventory"),u.length===1?s.send({type:"bank_deposit",itemId:u[0]}):s.send({type:"bank_deposit_batch",itemIds:u}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{ae.clear(),P("inventory"),s.send({type:"bank_deposit_all"})}),g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey?.startsWith("bank-bag:")){const u=g.activeEquipTooltipKey.slice(9),x=t.inventory.find(n=>n.id===u),k=x?e.querySelector(`[data-bank-bag-tile="${u}"]`):null;x&&k&&(h||x.locked||ae.size===1)?v(x,k):P("inventory")}return}if(a){const h=(l,w)=>{const H=te[l.rarity],F=l.kind==="equipment"?qe(l):{},u=l.kind==="equipment"?be(F):i(l.description),x=l.quantity>1?` ×${l.quantity}`:"",k=l.upgradeLevel>0?` +${l.upgradeLevel}`:"",n=l.kind==="tool"?"Tool • Weapon":H.label,y=X[l.templateId],R=l.kind==="consumable"&&!!(y?.healHp||y?.healMp||y?.foodBuff),V=R&&r===l.templateId,b=R&&p===l.templateId,q=l.reqStats??y?.reqStats,B=Xe(t,l),A=B.ok&&l.kind==="equipment"&&q?`<div class="item-req-line met">Req: ${pt.filter(W=>(q[W]??0)>0).map(W=>`${q[W]} ${ut[W].label}`).join(" • ")} ✓</div>`:"",_=B.ok?A:B.reasons.map(W=>`<div class="item-req-line unmet">! ${i(W)}</div>`).join(""),U=l.setId??y?.setId,z=U?`<span class="set-tag-pill" style="color:${we[U].color}">${i(we[U].name)} Set</span>`:"",M=gt(l),N=l.kind==="equipment"&&l.slot?ze(t,F,l.slot,!0):"",J=B.isEquippable,Z=`
        <div class="equip-tooltip-head">
          ${pe(l.templateId,l.rarity,{upgradeLevel:l.upgradeLevel,quantity:l.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${H.color}">${l.locked?`${j("lock","px-icon-xs")} `:""}${i(l.name)}${k}${x}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${ye(l,t)}
              <span class="item-rarity-pill" style="color:${H.color}">${n}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${u}</div>
        ${N}
        ${je(l,!1)}
        ${_}
        ${M||z?`<div class="item-meta-pills">${M}${z}</div>`:""}
        <div class="equip-tooltip-actions">
          ${J?`<button type="button" class="btn-primary btn-xs${B.ok?"":" is-equip-blocked"}" data-equip="${l.id}">Equip</button>`:""}
          ${l.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${l.id}">Use</button>`:""}
          ${R?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${V?" is-bound":""}" data-bind-quick="0:${l.templateId}">${V?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${R?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${b?" is-bound":""}" data-bind-quick="1:${l.templateId}">${b?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${l.locked?" is-locked":""}" data-toggle-lock="${l.id}" title="${l.locked?"Unlock item":"Lock item to prevent selling or trading"}">${l.locked?`${j("lock","px-icon-xs")} Locked`:`${j("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${l.id}" ${l.locked?'disabled title="Unlock item first"':""}>Sell (${l.sellValue+l.upgradeLevel*15}g)</button>
        </div>
      `;g.inspectedQuestPouchId=null,g.inspectedBagItemId=l.id,$e({owner:"inventory",key:`bag:${l.id}`,anchorEl:w,html:Z,borderColor:H.color,preferredSide:"left",ariaLabel:l.name,bindEvents:W=>{W.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{P("inventory")}),W.querySelector("[data-equip]")?.addEventListener("click",()=>{const K=Xe(t,l);if(!K.ok){rs(l,K.reasons);return}P("inventory"),s.send({type:"equip_item",itemId:l.id})}),W.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:l.id})}),W.querySelectorAll("[data-bind-quick]").forEach(K=>{K.addEventListener("click",()=>{const[Y,ie]=K.dataset.bindQuick.split(":"),ke=Number(Y),Ie=[...Lt(t)];(ke===0||ke===1)&&(Ie[ke]=ie,s.send({type:"set_quick_consumables",slots:Ie}))})}),W.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:l.id})}),W.querySelector("[data-sell]")?.addEventListener("click",()=>{P("inventory"),s.send({type:"sell_item",itemId:l.id})})}})},C=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${i(g.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(l=>{const w=l==="all"?"All":`${te[l].label}+`;return`<button type="button" class="bag-rarity-pill${g.bagRarityFilter===l?" active":""}" data-bag-rarity-filter="${l}">${w}</button>`}).join("")}
        </div>
      </div>
    `,v=t.inventory.filter(l=>D(l,!0)),o=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':v.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No backpack items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${v.map(l=>{const w=te[l.rarity],H=X[l.templateId],F=Ne(l),u=l.kind==="consumable"&&!!(H?.healHp||H?.healMp||H?.foodBuff),x=u&&r===l.templateId?"Q":u&&p===l.templateId?"E":"",k=Xe(t,l),n=k.isEquippable&&!k.ok,y=g.inspectedBagItemId===l.id&&g.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${y?" is-selected":""}${l.locked?" is-item-locked":""}"
                    data-inspect-bag="${l.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${w.color}"
                    style="border-color:${y?"#ffe07d":w.color};"
                    title="${i(l.name)} • ${i(F.label)}${l.locked?" (Locked)":""}"
                    aria-label="${i(l.name)} (${i(F.label)})"
                  >
                    <img src="${se(l.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${x?`<span class="compact-tile-key">${x}</span>`:n?'<span class="compact-tile-warn">!</span>':""}
                    ${l.locked?`<span class="compact-tile-lock" aria-hidden="true">${j("lock","px-icon-xs")}</span>`:""}
                    ${l.upgradeLevel>0?`<span class="compact-tile-upg">+${l.upgradeLevel}</span>`:""}
                    ${l.quantity>1?`<span class="compact-tile-qty">×${l.quantity}</span>`:Be(l,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${Q}
      <div class="compact-quick-bar">
        <div class="compact-quick-pill" title="${i(d?.name??r)}">
          <span class="quick-slot-key">Q</span>
          <img src="${se(r)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${E}</strong>
        </div>
        <div class="compact-quick-pill" title="${i(S?.name??p)}">
          <span class="quick-slot-key">E</span>
          <img src="${se(p)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${$}</strong>
        </div>
        <span class="gold-pill" style="margin-left:auto;">${t.gold}g</span>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length}/${Qe})${t.inventory.length>=Qe?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${at(t,!0)}
        </div>
        ${C}
        ${ot(t)}
        ${o}
      </div>
    `,Le(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(l=>{l.addEventListener("click",()=>{const w=l.dataset.inspectBag;if(g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey===`bag:${w}`){P("inventory");return}const H=t.inventory.find(F=>F.id===w);H&&h(H,l)})}),g.activeEquipTooltipOwner==="inventory"&&g.inspectedBagItemId){const l=t.inventory.find(H=>H.id===g.inspectedBagItemId),w=l?e.querySelector(`[data-inspect-bag="${l.id}"]`):null;l&&w?h(l,w):P("inventory")}}else{const h=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${i(g.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(o=>{const l=o==="all"?"All":`${te[o].label}+`;return`<button type="button" class="bag-rarity-pill${g.bagRarityFilter===o?" active":""}" data-bag-rarity-filter="${o}">${l}</button>`}).join("")}
        </div>
      </div>
    `,C=t.inventory.filter(o=>D(o,!0)),v=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':C.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':C.map(o=>{const l=te[o.rarity],w=o.kind==="equipment"?qe(o):{},H=o.kind==="equipment"?be(w):i(o.description),F=o.quantity>1?` ×${o.quantity}`:"",u=o.upgradeLevel>0?` +${o.upgradeLevel}`:"",x=o.kind==="tool"?"Tool • Weapon":l.label,k=X[o.templateId],n=o.kind==="consumable"&&!!(k?.healHp||k?.healMp||k?.foodBuff),y=n&&r===o.templateId,R=n&&p===o.templateId,V=o.reqStats??k?.reqStats,b=Xe(t,o),q=b.ok&&o.kind==="equipment"&&V?`<div class="item-req-line met">Req: ${pt.filter(N=>(V[N]??0)>0).map(N=>`${V[N]} ${ut[N].label}`).join(" • ")} ✓</div>`:"",B=b.ok?q:b.reasons.map(N=>`<div class="item-req-line unmet">! ${i(N)}</div>`).join(""),A=o.setId??k?.setId,_=A?`<span class="set-tag-pill" style="color:${we[A].color}">${i(we[A].name)} Set</span>`:"",U=gt(o),z=o.kind==="equipment"&&o.slot?ze(t,w,o.slot,!1):"",M=b.isEquippable;return`
                  <div class="item-card item-card-with-sprite${o.locked?" item-card-locked":""}" style="border-color: ${l.color}44">
                    ${pe(o.templateId,o.rarity,{upgradeLevel:o.upgradeLevel,quantity:o.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${l.color}">${o.locked?`${j("lock","px-icon-xs")} `:""}${i(o.name)}${u}${F}</span>
                        <span class="item-card-pills">
                          ${ye(o,t)}
                          <span class="item-rarity-pill" style="color: ${l.color}">${x}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${H}</div>
                      ${z}
                      ${je(o)}
                      ${B}
                      ${U||_?`<div class="item-meta-pills">${U}${_}</div>`:""}
                      <div class="item-actions">
                        ${M?`<button type="button" class="btn-secondary${b.ok?"":" is-equip-blocked"}" data-equip="${o.id}">Equip</button>`:""}
                        ${o.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${o.id}">Use</button>`:""}
                        ${n?`<button type="button" class="btn-secondary btn-bind-slot${y?" is-bound":""}" data-bind-quick="0:${o.templateId}">${y?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${n?`<button type="button" class="btn-secondary btn-bind-slot${R?" is-bound":""}" data-bind-quick="1:${o.templateId}">${R?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${o.locked?" is-locked":""}" data-toggle-lock="${o.id}" title="${o.locked?"Unlock item":"Lock item to protect from selling & trading"}">${o.locked?`${j("lock","px-icon-xs")} Locked`:`${j("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${o.id}" ${o.locked?'disabled title="Unlock item first"':""}>Sell (${o.sellValue+o.upgradeLevel*15}g)</button>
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
            <img src="${se(r)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${i(d?.name??r)}</strong>
              <span>Owned: ×${E}</span>
            </div>
          </div>
          <div class="quick-slot-chip">
            <span class="quick-slot-key">E</span>
            <img src="${se(p)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${i(S?.name??p)}</strong>
              <span>Owned: ×${$}</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length} / ${Qe})${t.inventory.length>=Qe?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${at(t,!1)}
        </div>
        ${h}
        ${ot(t)}
        <div style="display:flex; flex-direction:column; gap:7px;">${v}</div>
      </div>
    `}O();const m=e.querySelector("#bag-search-input");m?.addEventListener("input",()=>{const h=m.selectionStart??m.value.length;g.bagSearchQuery=m.value,P("inventory"),de(e,s);const C=e.querySelector("#bag-search-input");C&&(C.focus(),C.setSelectionRange(h,h))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{g.bagSearchQuery="",P("inventory"),de(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(h=>{h.addEventListener("click",()=>{const C=h.dataset.bagRarityFilter;C&&(g.bagRarityFilter=C,P("inventory"),de(e,s))})}),bt(e,s,()=>de(e,s)),e.querySelectorAll("[data-toggle-lock]").forEach(h=>{h.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:h.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(h=>{h.addEventListener("click",()=>{const C=h.dataset.equip,v=t.inventory.find(o=>o.id===C);if(v){const o=Xe(t,v);if(!o.ok){rs(v,o.reasons);return}}s.send({type:"equip_item",itemId:C})})}),e.querySelectorAll("[data-use]").forEach(h=>{h.addEventListener("click",()=>s.send({type:"use_item",itemId:h.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(h=>{h.addEventListener("click",()=>{const[C,v]=h.dataset.bindQuick.split(":"),o=Number(C),l=[...Lt(t)];(o===0||o===1)&&(l[o]=v,s.send({type:"set_quick_consumables",slots:l}))})}),e.querySelectorAll("[data-sell]").forEach(h=>{h.addEventListener("click",()=>s.send({type:"sell_item",itemId:h.dataset.sell}))})}function _s(e,s){const{player:t,compactPhone:a}=s,c=[];for(const m of Object.values(t.equipment))m&&c.push({item:m,equipped:!0});for(const m of t.inventory)m.kind==="equipment"&&c.push({item:m,equipped:!1});const r=t.inventory.find(m=>m.templateId==="starlight_stone")?.quantity??0,p=t.inventory.find(m=>m.templateId==="safe_charm")?.quantity??0,d=c.find(m=>m.item.id===s.selectedForgeItemId)?.item??c[0]?.item??null,S=d?Ws(d.upgradeLevel):null,E=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${i(s.lastUpgradeResult.message)}</div>`:"",$=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${i(s.lastScrollResult.message)}</div>`:"";let L='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',I="";if(d){const m=te[d.rarity],h=qe(d),C=S?qe({...d,upgradeLevel:d.upgradeLevel+1}):h,v=X[d.templateId],o=typeof d.scrollSlotsRemaining=="number"?d.scrollSlotsRemaining:v?vs(v):5,l=d.scrollSuccesses??0,w=S!==null&&t.gold>=S.goldCost&&r>=S.stoneCost;L=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${pe(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,compact:a,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${m.color}; font-size:${a?"0.84rem":"0.95rem"};">
                ${i(d.name)} +${d.upgradeLevel} ${S?`→ +${S.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${ye(d,t)}
                <span class="item-rarity-pill" style="color:${m.color}">${m.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${be(h)}</div>
            ${S?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${S.targetLevel}):</strong> ${be(C)}</div>`:""}
            ${d.slot&&t.equipment[d.slot]?.id!==d.id?ze(t,h,d.slot,a):""}
            ${je(d,a)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${o}${l>0?` • Passed ×${l}`:""}</span>
              ${d.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${d.imbuedRune.color}; color:${d.imbuedRune.color};">◆ ${i(d.imbuedRune.name)} (${be(d.imbuedRune.stats)})</span>`:""}
            </div>
          </div>
        </div>
        ${S?`
          <div class="forge-odds-row">
            <div class="stat-box"><span>SUCCESS</span><strong>${Math.round(S.successRate*100)}%</strong></div>
            <div class="stat-box"><span>GOLD</span><strong>${S.goldCost}g</strong></div>
            <div class="stat-box"><span>STONES</span><strong>${S.stoneCost} / ${r}</strong></div>
          </div>
          ${S.downgradeOnFail?`<label class="forge-checkbox">
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${p<1?"disabled":""} />
                  Use Warding Charm (${p} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${w?"":"disabled"}>
            Temper to +${S.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${Ks}) Achieved!</div>`}
        ${(()=>{const F=d.slot?t.equipment[d.slot]?.id===d.id:!1,u=d.rarity==="rare"||d.rarity==="epic"||d.rarity==="mythic",x=u&&t.gold>=St&&r>=1,k=F?null:Ys(d),n=!!(k&&!d.locked),y=Ae===d.id,R=t.skills?.runecrafting?.level??1,V=Object.values(Xs).map(q=>{const B=t.inventory.find(_=>_.templateId===q.templateId)?.quantity??0,A=B>0&&R>=q.reqRunecraftingLevel&&t.gold>=_t;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${q.templateId}" ${A?"":"disabled"} title="${i(q.summary)} • Requires Runecrafting Lv.${q.reqRunecraftingLevel} & ${_t}g">
                ◆ ${i(q.name)} (×${B})
              </button>`}).join(""),b=k?`+${k.stones} Stone${k.stones===1?"":"s"}, +${k.essence} Essence, +${k.gold}g`:F?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${x?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${St}g (+35 Smithing XP)">
                  ${j("hammer","px-icon-xs")} Reforge (${St}g + 1 Stone)
                </button>
                <button type="button" class="${y?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${n?"":"disabled"} title="${i(b)}${d.locked?" (Unlock item first)":""}">
                  ${j("sparkle","px-icon-xs")} ${d.locked?"Locked (Salvage)":y&&k?`Confirm Salvage (${k.stones}S / ${k.essence}E / ${k.gold}g)`:k?`Salvage (+${k.stones} Stone, +${k.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${V}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${u?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${i(b)}. Rune Imbues cost ${_t}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const H=(F,u)=>{const x=X[F],k=x?.scrollSpec;if(!x||!k)return;const n=t.inventory.find(q=>q.templateId===F)?.quantity??0,y=!k.targetSlots||(d.slot?k.targetSlots.includes(d.slot):!1),R=y&&o>0&&n>0,V=te[x.defaultRarity??"common"];g.inspectedForgeScrollId=F;const b=`
        <div class="equip-tooltip-head">
          ${pe(x.id,x.defaultRarity??"common",{quantity:n>0?n:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${V.color}">${i(x.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(k.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${n}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${be(k.stats)}${k.destroyOnFailChance?` • ${j("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${y?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${k.targetSlots?.join("/")}</div>`}
        ${o<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${x.id}" ${R?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;$e({owner:"forge",key:`forge-scroll:${F}`,anchorEl:u,html:b,borderColor:V.color,preferredSide:"right",ariaLabel:x.name,bindEvents:q=>{q.querySelector("[data-close-tt]")?.addEventListener("click",()=>{P("forge")}),q.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const B=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:F,useSafeCharm:!!(B?.checked??s.useSafeCharm)})})}})};if(a){const F=Gt.map(u=>{const x=X[u],k=x?.scrollSpec;if(!x||!k)return"";const n=t.inventory.find(b=>b.templateId===u)?.quantity??0,y=!k.targetSlots||(d.slot?k.targetSlots.includes(d.slot):!1),R=te[x.defaultRarity??"common"],V=g.activeEquipTooltipOwner==="forge"&&g.inspectedForgeScrollId===u;return`
          <button
            type="button"
            class="compact-icon-tile${V?" is-selected":""}${!y||n===0?" is-dimmed":""}"
            data-inspect-scroll="${u}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${R.color}"
            style="border-color:${V?"#ffe07d":R.color};"
            title="${i(x.name)}"
          >
            <img src="${se(x.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(k.successRate*100)}%</span>
            <span class="compact-tile-qty">×${n}</span>
          </button>`}).join("");I=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${o} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${p>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${p})
                </label>`:""}
          <div class="compact-icon-grid">${F}</div>
        </div>`}else{const F=Gt.map(u=>{const x=X[u],k=x?.scrollSpec;if(!x||!k)return"";const n=t.inventory.find(b=>b.templateId===u)?.quantity??0,y=!k.targetSlots||(d.slot?k.targetSlots.includes(d.slot):!1),R=y&&o>0&&n>0,V=te[x.defaultRarity??"common"];return`
          <div class="scroll-apply-card${y?"":" scroll-incompatible"}" style="border-color:${V.color}44;">
            ${pe(x.id,x.defaultRarity??"common",{quantity:n>0?n:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${V.color}; font-size:0.77rem;">${i(x.name)}</strong>
                <span class="item-rarity-pill">${Math.round(k.successRate*100)}% • ×${n}</span>
              </div>
              <div class="item-stats-line">${be(k.stats)}${k.destroyOnFailChance?` • ${j("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${y?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${k.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${u}" ${R?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");I=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${o} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${p>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${p} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${F}</div>
        </div>`}e.__openForgeScrollTooltip=H}const G=`
    <div>
      <h3 class="section-heading">${a?`Pick Gear (${c.length})`:`Select Equipment (${c.length})`}</h3>
      <div class="compact-icon-grid">
        ${c.map(({item:m,equipped:h})=>{const C=te[m.rarity],v=d?.id===m.id;return`
              <button
                type="button"
                class="compact-icon-tile${v?" is-selected":""}"
                data-pick-forge="${m.id}"
                style="border-color:${v?"#ffe07d":C.color};"
                title="${i(m.name)}${m.upgradeLevel>0?` +${m.upgradeLevel}`:""}${h?" (Equipped)":" (Bag)"}"
              >
                <img src="${se(m.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${h?'<span class="compact-tile-key">EQ</span>':""}
                ${m.upgradeLevel>0?`<span class="compact-tile-upg">+${m.upgradeLevel}</span>`:""}
                ${Be(m,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${r}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${p}</strong></span>
    </div>
    ${E}
    ${$}
    ${G}
    ${L}
    ${I}
  `,Le(e,"forge");const Q=e.querySelector("#forge-charm-toggle"),O=e.querySelector("#scroll-charm-toggle");Q?.addEventListener("change",()=>s.onToggleSafeCharm(Q.checked)),O?.addEventListener("change",()=>s.onToggleSafeCharm(O.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{d&&s.send({type:"upgrade_item",itemId:d.id,useSafeCharm:!!(Q?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{d&&(Ae=null,s.send({type:"forge_reforge_item",itemId:d.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(d){if(Ae!==d.id){Ae=d.id,_s(e,s);return}Ae=null,s.send({type:"forge_salvage_item",itemId:d.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(m=>{m.addEventListener("click",()=>{if(!d)return;Ae=null;const h=m.dataset.forgeImbue;h&&s.send({type:"forge_imbue_rune",itemId:d.id,runeTemplateId:h})})});const D=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(m=>{m.addEventListener("click",()=>{const h=m.dataset.inspectScroll;g.activeEquipTooltipOwner==="forge"&&g.activeEquipTooltipKey===`forge-scroll:${h}`?P("forge"):D?.(h,m)})}),e.querySelectorAll("[data-apply-scroll]").forEach(m=>{m.addEventListener("click",()=>{if(!d)return;const h=m.dataset.applyScroll;h&&s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:h,useSafeCharm:!!(O?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(m=>{m.addEventListener("click",()=>{Ae=null,P("forge"),s.onSelectForgeItem(m.dataset.pickForge)})}),a&&g.activeEquipTooltipOwner==="forge"&&g.inspectedForgeScrollId&&D){const m=e.querySelector(`[data-inspect-scroll="${g.inspectedForgeScrollId}"]`);m?D(g.inspectedForgeScrollId,m):P("forge")}}const ft={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},et='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function ws(e,s){const{player:t,compactPhone:a,abilitiesTab:c}=s,r=Ke[t.classId],p=ft[t.classId],d=lt(t),S=t.subClass?fe[t.subClass]:null,E=Math.max(0,Math.floor(t.unspentSp??0)),$=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${c==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Abilities &amp; Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${c==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Ability Tree${E>0?` <span class="tab-badge">${E}</span>`:""}
      </button>
    </div>
  `;if(c==="tree"){za(e,s,$);return}g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey?.startsWith("tree-node:")&&P("spells");const L=Us(),I=hs(t.classId),G=Gs(t.classId,t.subClass),Q=[...L,...I,...G],O=Js(t),D=Je(O.id),m=zt(t.classId,t.subClass),h=$a(t),C=Math.max(0,Math.min(h.length-1,t.activeActionBar??0)),v=Math.max(0,Math.min(h.length-1,s.selectedActionBarIdx)),o=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),l=h[v]?.[o]??"",w=b=>{const q=b.jobTier??(b.classId==="beginner"?0:b.requiredSubClass?2:1);return q===1&&d<1?`1st Job (${r.name}) • Lv.${b.unlockLevel}`:q===2&&!t.subClass?`2nd Job • Lv.${oe}`:b.requiredSubClass&&b.requiredSubClass!==t.subClass?`${fe[b.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${b.unlockLevel}`},H=b=>b.jobTier===1&&d<1?`1st Job (${r.name}) • Lv.${b.unlockLevel}`:b.jobTier===2&&!t.subClass?`2nd Job • Lv.${oe}`:b.requiredSubClass&&b.requiredSubClass!==t.subClass?`${fe[b.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${b.unlockLevel}`,F=b=>b===0?"Starter":b===1?"1st Job":"2nd Job",u=b=>b.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':b.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Circle</span>':b.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",x=b=>b.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${fe[b.requiredSubClass].color}88; color:${fe[b.requiredSubClass].color}">${i(fe[b.requiredSubClass].name)}</span>`:"",k=`
    <div class="ab-main-attack-bar" style="border-color:${D.rim}66;">
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${D.bg2}, ${D.bg} 82%); border-color:${D.rim}; color:${D.fg};">${D.iconSvg}</span>
      <div class="ab-main-attack-meta">
        <div class="ab-main-attack-title-row">
          <span class="spell-role-tag tag-main-atk">MAIN ATTACK</span>
          <strong style="color:${D.rim}">${i(O.name)}</strong>
          <span class="item-rarity-pill">${F(O.jobTier)}</span>
        </div>
        <div class="ab-main-attack-sub">
          ${O.mode==="melee"?"Melee":"Ranged"} • Range ${O.range}t • ${Math.round(O.powerMultiplier*100)}% Power${O.extraCrit?` • +${O.extraCrit}% Crit`:""} — Tap any Main Attack below to swap
        </div>
      </div>
    </div>
  `,n=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:m.filter(b=>b.jobTier===0),spells:L},{key:"job1",title:`1st Job — ${r.name}`,subtitle:`Lv.${le}–29`,accent:r.accentColor,statusHtml:d>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=le?`<span class="ab-job-pill is-ready-instructor" title="Visit ${i(p.name)} inside Valenhold's ${i(p.hall)} to advance!">Visit ${i(p.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${le} Required</span>`,basicAttacks:m.filter(b=>b.jobTier===1),spells:I},{key:"job2",title:`2nd Job — ${S?S.name:"Specialization"}`,subtitle:`Lv.${oe}+`,accent:S?S.color:"#facc15",statusHtml:S?'<span class="ab-job-pill is-unlocked">Mastered</span>':d>=1&&t.level>=oe?`<span class="ab-job-pill is-ready-instructor" title="Visit ${i(p.name)} inside Valenhold's ${i(p.hall)} to choose your 2nd Job!">Visit ${i(p.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${oe} Required</span>`,basicAttacks:m.filter(b=>b.jobTier===2),spells:G}],y=h.map((b,q)=>{const B=q===C,A=[0,1,2].map(U=>{const z=b[U]??"",M=He(z),N=q===v&&U===o,J=z&&dt[z]?dt[z]:null,Z=M?M.isPotion&&M.itemId?`×${rt(t,M.itemId)}`:J?`${J.mpCost}mp`:"":"Tap to bind",W=M?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${M.bg2}, ${M.bg} 82%); border-color:${M.rim}; color:${M.fg};">${M.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${f.plus}</span>`;return`
            <button
              type="button"
              class="ab-editor-slot${N?" selected":""}"
              data-select-slot="${q}:${U}"
            >
              ${W}
              <span class="ab-editor-slot-meta">
                <span class="ab-editor-slot-num">Slot ${U+1}</span>
                <strong class="ab-editor-slot-name">${M?i(M.short):"Empty"}</strong>
                <span class="ab-editor-slot-sub">${i(Z)}</span>
              </span>
            </button>
          `}).join(""),_=(s.actionBarNames?.[q]??"").trim();return`
        <div class="ab-bar-card${B?" active-bar":""}">
          <div class="ab-bar-header">
            <div class="ab-bar-title-group">
              <strong>Bar ${q+1}</strong>
              <input
                type="text"
                class="ab-bar-name-input"
                data-bar-name="${q}"
                maxlength="12"
                placeholder="${q===0?"Solo":q===1?"Boss":"Label..."}"
                value="${i(_)}"
                aria-label="Label for Action Bar ${q+1}"
              />
              ${B?'<span class="ab-active-pill">Active</span>':`<button type="button" class="ab-mini-btn" data-activate-bar="${q}">Use</button>`}
            </div>
            ${h.length>1?`<button type="button" class="ab-remove-btn" data-remove-bar="${q}">Remove</button>`:""}
          </div>
          <div class="ab-bar-slots">${A}</div>
        </div>
      `}).join(""),R=ya();if(a){const b=(_,U)=>{const z=_.startsWith("basic:")?fs[_.slice(6)]??null:null,M=z?null:Q.find(K=>K.id===_)??null,N=!z&&!M?R.find(K=>K.id===_)??null:null;if(!z&&!M&&!N)return;g.inspectedSpellEntryId=_;let J="",Z="#e5b864",W="Ability Details";if(z){const K=$t(t,z),Y=Je(z.id),ie=O.id===z.id;Z=ie?"#4ade80":Y.rim,W=z.name,J=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Y.bg2}, ${Y.bg} 82%); border-color:${Y.rim}; color:${Y.fg};">${Y.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${K?Y.rim:"var(--ink-muted)"}">${i(z.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">Range ${z.range}t • ${Math.round(z.powerMultiplier*100)}%</span>
                ${x(z)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${i(z.description)}</div>
          <div class="equip-tooltip-actions">
            ${ie?'<span class="skill-node-state state-active">ACTIVE MAIN ATTACK ✓</span>':K?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${z.id}">Equip as Main Attack</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${i(H(z))}</span>`}
          </div>`}else if(M){const K=kt(t,M),Y=He(M.id),ie=l===M.id;Z=Y.rim,W=M.name,J=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${Y.bg2}, ${Y.bg} 82%); border-color:${Y.rim}; color:${Y.fg};">${Y.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${K?Y.rim:"var(--ink-muted)"}">${i(M.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${M.mpCost} MP • ${(M.cooldownMs/1e3).toFixed(1)}s</span>
                ${x(M)}${u(M)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${i(M.description)}</div>
          <div class="equip-tooltip-actions">
            ${K?`<button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${M.id}">
                     ${ie?`Bound on Bar ${v+1} · Slot ${o+1} ✓`:`Bind to Bar ${v+1} · Slot ${o+1}`}
                   </button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${i(w(M))}</span>`}
          </div>`}else if(N){const K=N.itemId?rt(t,N.itemId):0,Y=N.itemId?X[N.itemId]:void 0,ie=l===N.id;Z=N.rim,W=N.name,J=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${N.bg2}, ${N.bg} 82%); border-color:${N.rim}; color:${N.fg};">${N.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${N.rim}">${i(N.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${K}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${i(Y?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${N.id}">
              ${ie?"Bound Here ✓":`Bind to Bar ${v+1} · Slot ${o+1}`}
            </button>
          </div>`}$e({owner:"spells",key:`spell:${_}`,anchorEl:U,html:J,borderColor:Z,preferredSide:"right",ariaLabel:W,bindEvents:K=>{K.querySelector("[data-close-tt]")?.addEventListener("click",()=>{P("spells")}),K.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const Y=K.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;Y&&s.send({type:"set_basic_attack",attackId:Y})}),K.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{const Y=h.map(ie=>[...ie]);if(Y[v][o]=_,s.send({type:"set_action_bars",actionBars:Y,activeActionBar:C}),_){const ie=Y[v].findIndex((ke,Ie)=>!ke&&Ie!==o);ie!==-1&&s.onSelectActionSlot(v,ie)}})}})},q=n.map(_=>{const U=_.basicAttacks.map(M=>{const N=$t(t,M),J=Je(M.id),Z=O.id===M.id,W=`basic:${M.id}`;return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId===W?" is-selected":""}${Z?" is-bound":""}${N?"":" is-dimmed"}"
                data-inspect-spell="${W}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${i(M.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">MAIN</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${J.bg2}, ${J.bg} 82%); border-color:${J.rim}; color:${J.fg};">${J.iconSvg}</span>
                <span class="compact-orb-label">${i(J.short)}</span>
                <span class="compact-orb-sub">${Z?"Active":N?`${M.range}t`:`Lv${M.unlockLevel}`}</span>
              </button>`}).join(""),z=_.spells.map(M=>{const N=kt(t,M),J=He(M.id),Z=l===M.id;return`
              <button
                type="button"
                class="compact-orb-tile${g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId===M.id?" is-selected":""}${Z?" is-bound":""}${N?"":" is-dimmed"}"
                data-inspect-spell="${M.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${i(M.name)}"
              >
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${J.bg2}, ${J.bg} 82%); border-color:${J.rim}; color:${J.fg};">${J.iconSvg}</span>
                <span class="compact-orb-label">${i(J.short)}</span>
                <span class="compact-orb-sub">${N?`${M.mpCost}m`:`Lv${M.unlockLevel}`}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${_.key}">
            <div class="ab-job-section-head" style="border-left-color:${_.accent};">
              <div>
                <strong style="color:${_.accent}">${i(_.title)}</strong>
                <span class="ab-job-section-sub">${i(_.subtitle)}</span>
              </div>
              ${_.statusHtml}
            </div>
            <div class="compact-orb-grid">${U}${z}</div>
          </div>`}).join(""),B=R.map(_=>{const U=_.itemId?rt(t,_.itemId):0,z=l===_.id;return`
          <button
            type="button"
            class="compact-orb-tile${g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId===_.id?" is-selected":""}${z?" is-bound":""}${U===0?" is-dimmed":""}"
            data-inspect-spell="${_.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${i(_.name)}"
          >
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${_.bg2}, ${_.bg} 82%); border-color:${_.rim}; color:${_.fg};">${_.iconSvg}</span>
            <span class="compact-orb-label">${i(_.short)}</span>
            <span class="compact-orb-sub">×${U}</span>
          </button>`}).join(""),A=(o+1)%3;if(e.innerHTML=`
      ${$}
      ${k}
      <div class="ab-bars-sticky">
        <div class="ab-bars-list">${y}</div>
        <div class="ab-sticky-tools">
          <button
            type="button"
            id="btn-add-action-bar"
            class="btn-secondary btn-xs"
            ${h.length>=Ye?"disabled":""}
          >
            + Bar (${h.length}/${Ye})
          </button>
          <div style="display:flex; gap:5px; align-items:center;">
            <button type="button" class="btn-secondary btn-xs" id="btn-swap-action-slot" title="Swap Slot ${o+1} with Slot ${A+1}">⇄ S${o+1}↔S${A+1}</button>
            ${l?'<button type="button" class="ab-remove-btn" data-bind-entry="">Clear Slot</button>':""}
          </div>
        </div>
      </div>
      <div class="compact-inspector-hint">Tap any orb to inspect, swap your Main Attack, or bind to Bar ${v+1} · Slot ${o+1}.</div>
      ${q}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Action Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${B}</div>
      </div>
    `,Le(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(_=>{_.addEventListener("click",()=>{const U=_.dataset.inspectSpell;g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey===`spell:${U}`?P("spells"):b(U,_)})}),g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId){const _=e.querySelector(`[data-inspect-spell="${g.inspectedSpellEntryId}"]`);_?b(g.inspectedSpellEntryId,_):P("spells")}}else{const b=n.map(A=>{const _=A.basicAttacks.map(z=>{const M=$t(t,z),N=Je(z.id),J=O.id===z.id,Z=M?J?"Active Main Attack ✓":`Set Main • Range ${z.range}t`:H(z);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${J?" bound-here":""}${M?"":" locked"}"
                data-set-basic-attack="${z.id}"
                ${M&&!J?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${N.bg2}, ${N.bg} 82%); border-color:${N.rim}; color:${N.fg};">${N.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${M?N.rim:"var(--ink-muted)"}">${i(z.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${x(z)}</strong>
                    <span class="item-rarity-pill">${i(Z)}</span>
                  </span>
                  <span class="ab-palette-desc">${i(z.description)}</span>
                </span>
              </button>
            `}).join(""),U=A.spells.map(z=>{const M=kt(t,z),N=He(z.id),J=l===z.id,Z=!J&&h.some(K=>K.includes(z.id)),W=M?J?"Bound Here":Z?"Bound":`${z.mpCost} MP • ${(z.cooldownMs/1e3).toFixed(1)}s`:w(z);return`
              <button
                type="button"
                class="ab-palette-card${J?" bound-here":""}${M?"":" locked"}"
                data-bind-entry="${z.id}"
                ${M?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${N.bg2}, ${N.bg} 82%); border-color:${N.rim}; color:${N.fg};">${N.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${M?N.rim:"var(--ink-muted)"}">${i(z.name)} ${x(z)}${u(z)}</strong>
                    <span class="item-rarity-pill">${i(W)}</span>
                  </span>
                  <span class="ab-palette-desc">${i(z.description)}</span>
                </span>
              </button>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${A.key}">
            <div class="ab-job-section-head" style="border-left-color:${A.accent};">
              <div>
                <strong style="color:${A.accent}">${i(A.title)}</strong>
                <span class="ab-job-section-sub">${i(A.subtitle)}</span>
              </div>
              ${A.statusHtml}
            </div>
            <div class="ab-palette-list">${_}${U}</div>
          </div>`}).join(""),q=R.map(A=>{const _=A.itemId?rt(t,A.itemId):0,U=A.itemId?X[A.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${l===A.id?" bound-here":""}"
            data-bind-entry="${A.id}"
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${A.bg2}, ${A.bg} 82%); border-color:${A.rim}; color:${A.fg};">${A.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${A.rim}">${i(A.name)}</strong>
                <span class="item-rarity-pill">×${_}</span>
              </span>
              <span class="ab-palette-desc">${i(U?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join(""),B=(o+1)%3;e.innerHTML=`
      ${$}
      <div class="ab-editor-intro">
        <p>
          Swap your <strong>Main Attack</strong> across <strong>Starter</strong>, <strong>1st Job (Lv.${le})</strong>, and <strong>2nd Job (Lv.${oe})</strong>, or bind abilities to any 3-slot Action Bar.
        </p>
        <button
          type="button"
          id="btn-add-action-bar"
          class="btn-secondary ab-add-bar-btn"
          ${h.length>=Ye?"disabled":""}
        >
          + Add Action Bar (${h.length}/${Ye})
        </button>
      </div>

      ${k}

      <div class="ab-bars-sticky">
        <div class="ab-bars-list">${y}</div>
      </div>

      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">Bind to Action Bar ${v+1} · Slot ${o+1}</h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <button type="button" class="btn-secondary btn-xs" id="btn-swap-action-slot" title="Swap Slot ${o+1} with Slot ${B+1}">⇄ Swap S${o+1}↔S${B+1}</button>
            ${l?'<button type="button" class="ab-remove-btn" data-bind-entry="">Clear Slot</button>':""}
          </div>
        </div>
        ${b}
        <div class="ab-job-section" data-job-section="consumables" style="margin-top:8px;">
          <div class="ab-job-section-head" style="border-left-color:#f5b041;">
            <div>
              <strong style="color:#f5b041">Consumables</strong>
              <span class="ab-job-section-sub">Optional Action Bar Bind</span>
            </div>
          </div>
          <div class="ab-palette-grid">${q}</div>
        </div>
      </div>
    `}e.querySelectorAll("[data-abilities-tab]").forEach(b=>{b.addEventListener("click",()=>{P("spells");const q=b.dataset.abilitiesTab;q&&s.onSetAbilitiesTab(q)})}),e.querySelectorAll("[data-select-slot]").forEach(b=>{b.addEventListener("click",()=>{const[q,B]=b.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(q,B)})}),e.querySelectorAll("[data-activate-bar]").forEach(b=>{b.addEventListener("click",()=>{const q=Number(b.dataset.activateBar);s.onSelectActionSlot(q,0),s.send({type:"set_active_action_bar",index:q})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(h.length>=Ye)return;const b=[...h.map(B=>[...B]),["","",""]],q=b.length-1;s.onSelectActionSlot(q,0),s.send({type:"set_action_bars",actionBars:b,activeActionBar:C})}),e.querySelector("#btn-swap-action-slot")?.addEventListener("click",()=>{const b=(o+1)%3,q=h.map(A=>[...A]),B=q[v][o];q[v][o]=q[v][b],q[v][b]=B,s.onSelectActionSlot(v,b),s.send({type:"set_action_bars",actionBars:q,activeActionBar:C})}),e.querySelectorAll("[data-remove-bar]").forEach(b=>{b.addEventListener("click",()=>{if(h.length<=1)return;const q=Number(b.dataset.removeBar),B=h.map(_=>[..._]).filter((_,U)=>U!==q),A=Math.min(C,B.length-1);s.onSelectActionSlot(Math.min(v,B.length-1),o),s.send({type:"set_action_bars",actionBars:B,activeActionBar:A})})}),e.querySelectorAll("[data-bind-entry]").forEach(b=>{b.addEventListener("click",()=>{const q=b.dataset.bindEntry??"",B=h.map(A=>[...A]);if(B[v][o]=q,s.send({type:"set_action_bars",actionBars:B,activeActionBar:C}),q){const A=B[v].findIndex((_,U)=>!_&&U!==o);A!==-1&&s.onSelectActionSlot(v,A)}})});const V=new Map;e.querySelectorAll("[data-bar-name]").forEach(b=>{const q=()=>{const B=Number(b.dataset.barName);Number.isFinite(B)&&s.onRenameActionBar(B,b.value.trim().slice(0,12))};b.addEventListener("input",()=>{const B=Number(b.dataset.barName);if(!Number.isFinite(B))return;const A=V.get(B);A&&window.clearTimeout(A),V.set(B,window.setTimeout(()=>{V.delete(B),q()},350))}),b.addEventListener("change",()=>{const B=Number(b.dataset.barName),A=V.get(B);A&&(window.clearTimeout(A),V.delete(B)),q()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(b=>{b.addEventListener("click",()=>{const q=b.dataset.setBasicAttack;q&&s.send({type:"set_basic_attack",attackId:q})})})}function za(e,s,t){const{player:a}=s,c=Ke[a.classId],r=ft[a.classId],p=Math.max(0,Math.floor(a.unspentSp??0)),d=lt(a),S=a.subClass?fe[a.subClass]:null,E=a.inventory.find(B=>B.templateId==="sp_reset_scroll");bs!==a.id&&(bs=a.id,Ve=null);const $=d<1,L=d<2||!S,I=L?$?0:1:2,G=Ve??I,Q=G>I?I:G;Ve!==null&&Ve>I&&(Ve=I),g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey&&!g.activeEquipTooltipKey.startsWith("tree-node:")&&P("spells");const O=Et(a.classId,0),D=Et(a.classId,1),m=Et(a.classId,2,a.subClass),h=[...O,...D,...m],C=Q===0?O:Q===1?D:m,v=ba(a.classId,a.subClass),o=Mt(a,0),l=Tt(a.classId,0),w=Mt(a,1),H=Tt(a.classId,1),F=Mt(a,2),u=S?Tt(a.classId,2,S.id):14,x=$?{blocked:!1}:Bt(a,1),k=L?{blocked:!1}:Bt(a,2),n=Bt(a,Q),y=(B,A)=>{const _=v.find(ue=>ue.id===B);if(!_)return;const U=h.find(ue=>ue.id===_.branchId),z=U?.accent??"#f2c15a",M=is(_.id,z),N=Ee(a,_.id),J=os(a,_.id),Z=N>=_.maxRank,W=_.exclusiveGroup?v.find(ue=>ue.id!==_.id&&ue.exclusiveGroup===_.exclusiveGroup):void 0,K=!!(W&&N===0&&Ee(a,W.id)>0),Y=ss(a,_.branchId),ie=_.kind==="mutator"?"MUTATOR RUNE":_.kind==="passive"?"PASSIVE":"MASTERY",ke=Array.from({length:_.maxRank},(ue,vt)=>`<span class="rank-pip${vt<N?" filled":""}"></span>`).join(""),ce=_.kind==="mastery"||_.reqBranchPoints===0?dt[_.spellId??U?.spellId??""]??null:null,Ce=ce?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${ce.mpCost>0?`${ce.mpCost} MP`:"0 MP"} • ${(ce.cooldownMs/1e3).toFixed(1)}s CD${ce.range>0?` • ${ce.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${i(ce.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";g.inspectedTreeNodeId=B;const Oe=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${_.kind}" style="--node-bg:${M.bg}; --node-bg2:${M.bg2}; --node-rim:${M.rim}; --node-fg:${M.fg};">
          ${M.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${z}">${i(_.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${_.kind==="mutator"?"#f4b860":_.kind==="passive"?"#7dd3fc":"#fde68a"};">${ie}</span>
            <span class="item-rarity-pill">Rank ${N}/${_.maxRank}</span>
            ${U?`<span class="item-rarity-pill">${i(U.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${ke}</div>
        <span class="tree-tt-req${Y>=_.reqBranchPoints?" is-met":""}">${_.reqBranchPoints>0?`1 pt/rank • Req ${_.reqBranchPoints} pt${_.reqBranchPoints===1?"":"s"} (${Y}/${_.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${Ce}
      <div class="equip-tooltip-stats">${i(_.description)}</div>
      ${W?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${i(W.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${Z?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':K?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':J.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${_.id}">${_.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${p} left)`}</button>`:`<span class="tree-tt-lock-reason">${i(J.reason??"Requirements not met")}</span>`}
      </div>`;$e({owner:"spells",key:`tree-node:${B}`,anchorEl:A,html:Oe,borderColor:Z?"#4ade80":z,preferredSide:"right",ariaLabel:_.name,bindEvents:ue=>{ue.querySelector("[data-close-tt]")?.addEventListener("click",()=>{P("spells")}),ue.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:_.id})})}})},R=C.map(B=>{const A=ss(a,B.id),_=ga(B.id),U=v.filter(ee=>ee.branchId===B.id),z=U.find(ee=>ee.kind==="mastery"),M=U.filter(ee=>ee.kind==="mutator"),N=M[0],J=M[1],Z=U.find(ee=>ee.kind==="passive"),W=B.jobTier>d,K=!!(B.requiredSubClass&&B.requiredSubClass!==a.subClass),Y=(B.unlockLevel??1)>a.level,ie=W||K||Y||n.blocked,ke=W?`<span class="branch-pts-pill is-locked">${B.jobTier===1?"1st Job":"2nd Job"}</span>`:K&&B.requiredSubClass?`<span class="branch-pts-pill is-locked">${i(fe[B.requiredSubClass].badge)}</span>`:Y?`<span class="branch-pts-pill is-locked">Lv.${B.unlockLevel}</span>`:`<span class="branch-pts-pill${A>=_?" is-maxed":""}">${A}/${_}</span>`,Ie=z?Ee(a,z.id):0,ce=N?Ee(a,N.id):0,Ce=J?Ee(a,J.id):0,Oe=Z?Ee(a,Z.id):0,ue=Ie>0?"is-active":"is-locked",vt=ce>0?"is-active":Ce>0?"is-rival":A>=1?"is-ready":"is-locked",Ls=Ce>0?"is-active":ce>0?"is-rival":A>=1?"is-ready":"is-locked",Cs=ce>0&&Oe>0?"is-active":ce>0&&A>=2?"is-ready":Ce>0?"is-rival":"is-locked",Es=Ce>0&&Oe>0?"is-active":Ce>0&&A>=2?"is-ready":ce>0?"is-rival":"is-locked",Ms=A>=2&&ce===0&&Ce===0?Oe>0?"is-active":"is-ready":"is-hidden",Ts=Oe>0?"is-active":A>=2?"is-ready":"is-locked",it=(ee,Bs,Is)=>{const Fe=Ee(a,ee.id),mt=os(a,ee.id),Dt=Fe>=ee.maxRank,Qt=!!ee.exclusiveGroup&&Fe===0&&v.some(ht=>ht.id!==ee.id&&ht.exclusiveGroup===ee.exclusiveGroup&&Ee(a,ht.id)>0),De=is(ee.id,B.accent),xs=g.activeEquipTooltipOwner==="spells"&&g.inspectedTreeNodeId===ee.id;return`
          <button
            type="button"
            class="tree-node-btn ${Dt?"is-maxed":Qt?"is-rival-locked":Fe>0?mt.ok?"is-invested is-available":"is-invested":mt.ok?"is-available":"is-locked"}${xs?" is-selected":""}"
            data-tree-node="${ee.id}"
            data-node-kind="${ee.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${Bs}%; top:${Is}%; --node-bg:${De.bg}; --node-bg2:${De.bg2}; --node-rim:${De.rim}; --node-fg:${De.fg}; --branch-accent:${B.accent};"
            title="${i(ee.name)} (${Fe}/${ee.maxRank})"
            aria-label="${i(ee.name)} (${Fe}/${ee.maxRank})"
            ${n.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${ee.kind}">
              ${De.iconSvg}
              ${mt.ok&&!Dt?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${Qt?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${Fe}/${ee.maxRank}</span>
            </span>
            <span class="tree-node-label">${i(De.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${ie?" is-branch-locked":""}" style="--branch-accent:${B.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${B.accent}">${i(B.name)}</strong>
            ${ke}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${ue}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${vt}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${Ls}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${Ms}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${Cs}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${Es}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${Ts}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${z?it(z,50,16.5):""}
            ${N?it(N,25,49):""}
            ${J?it(J,75,49):""}
            ${Z?it(Z,50,81):""}
          </div>
        </div>`}).join(""),V=C.length<=2||C.length===4?" is-cols-2":"",b=Q===0?"Starter Trees (Lv.1–9) • 20 pts max":Q===1?`${c.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${S?S.name:"2nd Job"} Trees (Lv.30+) • ${u} pts max`,q=n.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${et}</div>
          <div class="ability-tree-gate-title">${i(n.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${i(n.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${n.requiredTier??0}">
            Go to ${i(n.requiredTierLabel??"Beginner")} Abilities (${n.remaining} left)
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${p}</strong></div>
          <div class="talents-banner-sub">${i(b)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${E?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${E.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${Q===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${o}/${l}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${Q===1?" active":""}${$?" is-tier-locked":x.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${$?`disabled aria-disabled="true" title="Unlock 1st Job (${i(c.name)}) at Lv.${le} via ${i(r.shortName)} in ${i(r.hall)}"`:x.blocked?`title="${i(x.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${$?`${et}Lv.${le}`:x.blocked?`${et}${w}/${H}`:`${w}/${H}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${Q===2?" active":""}${L?" is-tier-locked":k.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${L?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${oe} via ${i(r.shortName)} in ${i(r.hall)}"`:k.blocked?`title="${i(k.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${L?`${et}Lv.${oe}`:k.blocked?`${et}${F}/${u}`:`${F}/${u}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${n.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${V}"${n.blocked?' aria-hidden="true"':""}>${R}</div>
        ${q}
      </div>
    </div>
  `,Le(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(B=>{B.addEventListener("click",()=>{P("spells");const A=B.dataset.abilitiesTab;A&&s.onSetAbilitiesTab(A)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(B=>{B.addEventListener("click",()=>{if(B.disabled)return;const A=B.dataset.treeTier??B.dataset.gotoTreeTier,_=Number(A);_>I||(P("spells"),(_===0||_===1||_===2)&&(Ve=_,ws(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{E&&(P("spells"),s.send({type:"use_item",itemId:E.id}))}),n.blocked){P("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(B=>{B.addEventListener("click",()=>{const A=B.dataset.treeNode;A&&(g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey===`tree-node:${A}`?P("spells"):y(A,B))})}),g.activeEquipTooltipOwner==="spells"&&g.inspectedTreeNodeId){const B=e.querySelector(`[data-tree-node="${g.inspectedTreeNodeId}"]`);B?y(g.inspectedTreeNodeId,B):P("spells")}}function tt(e,s){const{player:t,compactPhone:a}=s,c=t.buybackItems??[],r=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${Ze==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${Ze==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${c.length})</button>
    </div>`,p=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(S=>{S.addEventListener("click",()=>{const E=S.dataset.merchantTab==="buyback"?"buyback":"stock";E!==Ze&&(Ze=E,P("merchant"),tt(e,s))})})};if(Ze==="buyback"){const S=c.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:c.map(E=>{const $=E.item,L=te[$.rarity],I=t.gold>=E.soldPrice,G=$.kind==="equipment"?qe($):{},Q=$.kind==="equipment"?be(G):i($.description),O=$.upgradeLevel>0?` +${$.upgradeLevel}`:"",D=$.quantity>1?` ×${$.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${L.color}66;">
                  ${pe($.templateId,$.rarity,{upgradeLevel:$.upgradeLevel,quantity:$.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${L.color};">${i($.name)}${O}${D}</span>
                      <span class="item-card-pills">
                        ${ye($,t)}
                        <span class="gold-pill">${E.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${Q}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${$.id}" ${I?"":"disabled"}>
                        Buy Back (${E.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${r}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${at(t,a)}
      </div>
      ${ot(t)}
      <div class="shop-grid">${S}</div>
    `,p(),bt(e,s,()=>tt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(E=>{E.addEventListener("click",()=>{const $=E.dataset.buybackId;$&&s.send({type:"buyback_item",itemId:$})})});return}if(a){Ia(e,s,"merchant",Ut,`${r}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${at(t,!0)}
      </div>${ot(t)}`,()=>tt(e,s),!1),p();return}const d=Ut.map(S=>{const E=X[S.templateId],$=S.templateId==="safe_charm"?"rare":S.templateId==="starlight_stone"?"uncommon":"common",L=Rt(S.templateId),I=!!(L&&!Ht(t,L)),G=L?ms[L]:null,Q=E.kind==="equipment"&&E.slot&&E.baseStats?ze(t,E.baseStats,E.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${I?" shop-item-locked":""}">
        ${pe(S.templateId,$,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${i(E.name)}</span>
            <span class="item-card-pills">
              ${ye(E,t)}
              <span class="gold-pill">${S.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${i(E.description)}</div>
          ${Q}
          ${I&&G?`<div class="quest-lock-note">${j("lock","px-icon-xs")} Quest Required: <strong>${i(G.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${S.templateId}" ${I||t.gold<S.price?"disabled":""}>
              ${I?`${j("lock","px-icon-xs")} Quest Locked`:`Buy (${S.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${r}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${at(t,!1)}
    </div>
    ${ot(t)}
    <div class="shop-grid">${d}</div>
  `,p(),bt(e,s,()=>tt(e,s)),e.querySelectorAll("[data-buy]").forEach(S=>{S.addEventListener("click",()=>s.send({type:"buy_item",templateId:S.dataset.buy}))})}function qs(e,s){const t=Math.round(s.minimapScale*100),a=Math.round(s.musicVolume*100),c=Math.round(s.sfxVolume*100),p=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(n=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-n.scale)<.03?" active":""}" data-minimap-preset="${n.scale}" ${s.showMinimap?"":"disabled"}>${n.label}</button>`).join(""),S=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(n=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-n.vol)<.04?" active":""}" data-music-preset="${n.vol}" ${s.musicEnabled?"":"disabled"}>${n.label}</button>`).join(""),$=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(n=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-n.vol)<.04?" active":""}" data-sfx-preset="${n.vol}" ${s.soundEnabled?"":"disabled"}>${n.label}</button>`).join("");e.innerHTML=`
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
          <span id="modal-sfx-vol-value" class="settings-range-value">${c}%</span>
        </div>
        <input
          id="modal-sfx-vol-slider"
          class="settings-range-slider"
          type="range"
          min="0"
          max="100"
          step="5"
          value="${c}"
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
          ${p}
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
          ${["common","uncommon","rare","epic"].map(n=>{const y=s.player.lootSettings?.minLootRarity??"common",R=n==="common"?"All":`${te[n].label}+`;return`<button type="button" class="settings-preset-btn${y===n?" active":""}" data-loot-filter="${n}">${R}</button>`}).join("")}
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
          ${yt.filter(n=>Vt(s.player,n.id)).length} / ${yt.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${yt.map(n=>{const y=Vt(s.player,n.id),R=(s.player.damageSkin??"classic")===n.id;return`
            <button
              type="button"
              class="damage-skin-tile${R?" is-active":""}${y?"":" is-locked"}"
              data-damage-skin="${n.id}"
              ${y?"":"disabled"}
              title="${i(y?n.tagline:`Locked: ${n.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${n.hitColor}; font-family:${n.fontFamily}; text-shadow: 0 1px 0 ${n.critOutline}, 1px 0 0 ${n.critOutline}, -1px 0 0 ${n.critOutline}, 0 -1px 0 ${n.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${n.critColor}; font-family:${n.fontFamily}; text-shadow: 0 2px 0 ${n.critOutline}, 1px 0 0 ${n.critOutline}, -1px 0 0 ${n.critOutline}, 0 -1px 0 ${n.critOutline};">${i(n.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${i(n.name)}</strong>
                <span>${y?R?"Equipped ✓":"Tap to Equip":`${j("lock","px-icon-xs")} ${i(n.unlockLabel)}`}</span>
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
        ${La.map(n=>{const y=g.capturingKeybindAction===n.id,R=s.keybinds[n.id]??qa[n.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${i(n.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${y?" is-capturing":""}"
                data-rebind-action="${n.id}"
                aria-label="Rebind ${i(n.label)}"
              >${y?"Press key...":i(Aa(R))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const L=e.querySelector("#modal-minimap-size-row"),I=e.querySelector("#modal-minimap-size-value"),G=e.querySelector("#modal-minimap-size-slider"),Q=Array.from(e.querySelectorAll("[data-minimap-preset]")),O=(n,y)=>{const R=Math.round(n*100);I&&(I.textContent=`${R}%`),G&&(G.value=String(R),G.disabled=!y),L&&L.classList.toggle("settings-row-disabled",!y),Q.forEach(V=>{const b=Number(V.dataset.minimapPreset);V.classList.toggle("active",Math.abs(n-b)<.03),V.disabled=!y})},D=e.querySelector("#modal-music-vol-row"),m=e.querySelector("#modal-music-vol-value"),h=e.querySelector("#modal-music-vol-slider"),C=Array.from(e.querySelectorAll("[data-music-preset]")),v=(n,y)=>{const R=Math.round(n*100);m&&(m.textContent=`${R}%`),h&&(h.value=String(R),h.disabled=!y),D&&D.classList.toggle("settings-row-disabled",!y),C.forEach(V=>{const b=Number(V.dataset.musicPreset);V.classList.toggle("active",Math.abs(n-b)<.04),V.disabled=!y})},o=e.querySelector("#modal-sfx-vol-row"),l=e.querySelector("#modal-sfx-vol-value"),w=e.querySelector("#modal-sfx-vol-slider"),H=Array.from(e.querySelectorAll("[data-sfx-preset]")),F=(n,y)=>{const R=Math.round(n*100);l&&(l.textContent=`${R}%`),w&&(w.value=String(R),w.disabled=!y),o&&o.classList.toggle("settings-row-disabled",!y),H.forEach(V=>{const b=Number(V.dataset.sfxPreset);V.classList.toggle("active",Math.abs(n-b)<.04),V.disabled=!y})};e.querySelector("#modal-toggle-music")?.addEventListener("change",n=>{const y=n.currentTarget.checked;s.onToggleMusic(y);const R=h?Number(h.value)/100:s.musicVolume;v(R,y)}),h?.addEventListener("input",()=>{const n=Number(h.value)/100;s.onChangeMusicVolume(n),v(n,!0)}),C.forEach(n=>{n.addEventListener("click",()=>{const y=Number(n.dataset.musicPreset);s.onChangeMusicVolume(y),v(y,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",n=>{const y=n.currentTarget.checked;s.onToggleMinimap(y);const R=G?Number(G.value)/100:s.minimapScale;O(R,y)}),G?.addEventListener("input",()=>{const n=Number(G.value)/100;s.onChangeMinimapScale(n),O(n,!0)}),Q.forEach(n=>{n.addEventListener("click",()=>{const y=Number(n.dataset.minimapPreset);s.onChangeMinimapScale(y),O(y,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",n=>{const y=n.currentTarget.checked;s.onToggleSound(y);const R=w?Number(w.value)/100:s.sfxVolume;F(R,y)}),w?.addEventListener("input",()=>{const n=Number(w.value)/100;s.onChangeSfxVolume(n),F(n,!0)}),H.forEach(n=>{n.addEventListener("click",()=>{const y=Number(n.dataset.sfxPreset);s.onChangeSfxVolume(y),F(y,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",n=>{s.onToggleWeather(n.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",n=>{s.onToggleDayNightCycle(n.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",n=>{s.send({type:"set_loot_settings",autoGoldPickup:n.currentTarget.checked})});const u=Array.from(e.querySelectorAll("[data-loot-filter]"));u.forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.lootFilter;y&&(u.forEach(R=>R.classList.toggle("active",R===n)),s.send({type:"set_loot_settings",minLootRarity:y}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.hudLayout;y&&s.onChangeHudLayout(y)})});const x=Array.from(e.querySelectorAll("[data-ui-font-scale]"));x.forEach(n=>{n.addEventListener("click",()=>{const y=Number(n.dataset.uiFontScale),R=y===1.3?1.3:y===1.15?1.15:1;x.forEach(V=>V.classList.toggle("active",V===n)),s.onChangeUiFontScale(R)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",n=>{s.onToggleReducedShake(n.currentTarget.checked)});const k=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));k.forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.dmgTextScale;y&&(k.forEach(R=>R.classList.toggle("active",R===n)),s.onChangeDamageTextScale(y))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",n=>{s.onToggleColorblindMode(n.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",n=>{s.onToggleLeftHandedHud(n.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",n=>{s.onToggleCombatMeter(n.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",n=>{s.onToggleTapGroundToWalk(n.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.damageSkin;y&&s.send({type:"set_damage_skin",skinId:y})})}),e.querySelectorAll("[data-rebind-action]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.rebindAction;y&&(g.capturingKeybindAction=g.capturingKeybindAction===y?null:y,qs(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{g.capturingKeybindAction=null,s.onResetKeybinds()})}function ja(e,s){const{player:t,questsTab:a,miniEvent:c,serverNow:r}=s,p=Zs(t),d=p.totalCount>0?Math.round(p.completedCount/p.totalCount*100):0,S=ea(t.dailyBounties,r),E=ta(S),$=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${a==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${p.completedCount}/${p.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${a==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${E>0?` <span class="tab-badge tab-badge-gold">${E}</span>`:""}
      </button>
    </div>`;if(a==="bounties"){const m=S.tasks.every(l=>l.progress>=l.target),h=S.tasks.filter(l=>l.progress>=l.target).length,C={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let v="";if(c){const l=c.state==="active"?Math.max(0,Math.ceil((c.endsAt-r)/1e3)):Math.max(0,Math.ceil((c.nextStartsAt-r)/1e3)),w=Math.floor(l/60),H=String(l%60).padStart(2,"0");v=`
        <div class="mini-event-card${c.state==="active"?" is-live":""}" style="--event-accent:${c.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${c.accentColor};">
              ${j(Sa(c.skill),"px-icon-sm")} ${i(c.name)}
            </strong>
            <span class="mini-event-timer">${c.state==="active"?`LIVE • ${w}:${H}`:`Next in ${w}:${H}`}</span>
          </div>
          <div class="mini-event-desc">${i(c.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${j("pin","px-icon-xs")} ${i(c.zoneName)} • +${c.bonusXpPct}% ${i(c.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const o=S.tasks.map(l=>{const w=C[l.category]??{name:"BOUNTY",color:"#facc15"},H=Math.min(100,Math.round(l.progress/Math.max(1,l.target)*100)),F=l.progress>=l.target&&!l.claimed;return`
          <div class="bounty-card${l.claimed?" is-claimed":F?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${w.color}; border-color:${w.color}66;">${w.name}</span>
              <strong class="bounty-title">${i(l.title)}</strong>
              <span class="bounty-reward-pill">+${l.rewardGold}g • +${l.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${i(l.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${H}%; background:${l.claimed||F?"#4ade80":w.color};"></div>
                </div>
                <span class="bounty-prog-text">${l.progress} / ${l.target}</span>
              </div>
              <button
                type="button"
                class="${F?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${i(l.id)}"
                ${F?"":"disabled"}
              >
                ${l.claimed?"Claimed ✓":F?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${$}
      ${v}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${h}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${i(S.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${j("node_fire","px-icon-xs")} Streak: ${S.streak}d</span>
      </div>
      <div class="bounty-list">${o}</div>
      <div class="bounty-bonus-chest${m&&!S.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${j("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${nt.gold}g • +${nt.xp} XP • ${nt.starlightStones}× Starlight Stone • ${nt.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${m&&!S.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${m&&!S.bonusClaimed?"":"disabled"}
        >
          ${S.bonusClaimed?"Bonus Claimed ✓":m?"Claim Bonus Chest!":`${h}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(l=>{l.addEventListener("click",()=>s.onSetQuestsTab(l.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{c&&(g.selectedWorldMapZoneId=c.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(l=>{l.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:l.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&Jt[s.selectedQuestId]){const m=Jt[s.selectedQuestId],h=Wt(t,m.id),C=h.status,v=Kt(t,m),o=C==="completed"?"Completed":C==="in_progress"?"In Progress":"Not Started";let l="";if(C==="not_started")l=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${i(m.startHint)}</p>
          <p class="quest-journal-sub">${i(m.shortSummary)}</p>
        </div>`;else{const k=m.stages.map((y,R)=>{if(C==="completed"||R<h.stage)return`<li class="quest-log-done"><s>${i(y.journalEntry)}</s></li>`;if(R===h.stage){const V=Yt(t,m,R),b=V?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(V.current/Math.max(1,V.target)*100)}%"></div>
                   </div>
                   <span>${V.current} / ${V.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${i(y.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${i(y.journalEntry)}</div>
                ${b}
              </li>`}return""}).join(""),n=C==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${i(m.completionSummary)}</p>
             </div>`:"";l=`<ul class="quest-journal-list">${k}</ul>${n}`}const w=v.checks.length>0?v.checks.map(k=>`<span class="quest-req-chip${k.met?" met":" unmet"}">${k.met?"✓":"✗"} ${i(k.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',H=(m.rewards.items??[]).map(k=>{const n=X[k.templateId];if(!n)return"";const y=k.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${se(n.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${y>1?`${y}× `:""}${i(n.name)}
          </span>`}).join(""),F=(m.rewards.unlocks??[]).map(k=>`<div class="quest-unlock-pill">${j("unlock","px-icon-xs")} ${i(Xt(k))}</div>`).join(""),u=t.pinnedQuestId===m.id,x=C==="in_progress"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${u?" is-pinned":""}" data-pin-quest="${m.id}">${u?`${j("pin","px-icon-xs")} Pinned ✓`:`${j("pin","px-icon-xs")} Pin to HUD`}</button>`:"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${x}
          <span class="quest-qp-pill">${m.questPoints} QP • ${us[m.difficulty]??m.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${C}">
        <div class="quest-detail-title-row">
          <h3 class="quest-title-${C}">${i(m.name)}</h3>
          <span class="quest-status-badge status-${C}">${o}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${i(m.startNpcName)}</strong></span>
          <span>•</span>
          <span>${i(m.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${w}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${l}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${m.rewards.summaryLines.map(k=>`<li>${i(k)}</li>`).join("")}
        </ul>
        ${H?`<div class="quest-reward-items-row">${H}</div>`:""}
        ${F?`<div class="quest-unlocks-col">${F}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",k=>{const y=k.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:y})});return}const L=s.questSearch.trim().toLowerCase(),I=wt.filter(m=>{const h=sa(t,m.id);return s.questFilter!=="all"&&h!==s.questFilter?!1:L?m.name.toLowerCase().includes(L)||m.startNpcName.toLowerCase().includes(L)||m.startLocationHint.toLowerCase().includes(L)||m.shortSummary.toLowerCase().includes(L)||m.rewards.summaryLines.some(C=>C.toLowerCase().includes(L)):!0}),G=wt.length-p.completedCount-p.inProgressCount,Q=[{id:"all",label:`All (${wt.length})`},{id:"not_started",label:`Unstarted (${G})`,dotClass:"dot-red"},{id:"in_progress",label:`In Progress (${p.inProgressCount})`,dotClass:"dot-yellow"},{id:"completed",label:`Completed (${p.completedCount})`,dotClass:"dot-green"}],O=I.length>0?I.map(m=>{const h=Wt(t,m.id),C=h.status,v=Kt(t,m),o=C==="in_progress"?m.stages[h.stage]:null,l=o?Yt(t,m,h.stage):null,w=C==="in_progress"&&t.pinnedQuestId===m.id;let H="";if(C==="in_progress"&&o){const u=l?` (${l.current}/${l.target})`:"";H=`➤ ${i(o.objectiveLabel)}${i(u)}`}else if(C==="completed"){const u=(m.rewards.unlocks??[]).map(x=>Xt(x)).join(", ");H=u?`✓ Unlocked: ${i(u)}`:`✓ ${i(m.shortSummary)}`}else if(v.met)H=`Speak to ${i(m.startNpcName)} • ${i(m.startLocationHint)}`;else{const u=v.checks.filter(x=>!x.met).map(x=>x.label).join(", ");H=`${j("lock","px-icon-xs")} Requires ${i(u)}`}const F=C==="in_progress"?`<button type="button" class="quest-row-pin-btn${w?" is-pinned":""}" data-pin-quest="${m.id}" title="${w?"Unpin from HUD":"Pin to HUD"}">${j("pin","px-icon-xs")}</button>`:"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${C}" data-quest-id="${m.id}">
                  <span class="quest-status-dot status-${C}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${C}">${i(m.name)}</span>
                      <span class="quest-row-badges">
                        <span class="quest-diff-tag">${us[m.difficulty]??m.difficulty}</span>
                        <span class="quest-qp-tag">${m.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${H}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${F}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${$}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${p.earned} / ${p.total}</span></strong>
          <div class="quest-overview-sub">Completed ${p.completedCount} of ${p.totalCount} Quests (${d}%) • Red = Unstarted • Yellow = In Progress • Green = Complete</div>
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
        value="${i(s.questSearch)}"
        autocomplete="off"
      />
      <div class="quest-filter-row">
        ${Q.map(m=>`
          <button type="button" class="quest-filter-pill${s.questFilter===m.id?" active":""}" data-quest-filter="${m.id}">
            ${m.dotClass?`<span class="qf-dot ${m.dotClass}"></span>`:""}${i(m.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${O}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(m=>{m.addEventListener("click",()=>s.onSetQuestsTab(m.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(m=>{m.addEventListener("click",()=>s.onSelectQuest(m.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(m=>{m.addEventListener("click",h=>{h.stopPropagation(),s.send({type:"pin_quest",questId:m.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(m=>{m.addEventListener("click",()=>s.onSetQuestFilter(m.dataset.questFilter))});const D=e.querySelector("#quest-search-input");D?.addEventListener("input",()=>{s.onSetQuestSearch(D.value)})}function Na(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const a=s.getNpcSpriteUrl(t.npc.sprite),c=t.choices.map(r=>`
        <button
          type="button"
          class="${r.tone==="turnin"?"btn-dialogue-choice tone-turnin":r.tone==="quest"?"btn-dialogue-choice tone-quest":r.tone==="primary"?"btn-dialogue-choice tone-primary":"btn-dialogue-choice tone-secondary"}"
          data-dlg-action="${r.action}"
          data-dlg-quest="${r.questId??""}"
          ${r.disabled?"disabled":""}
        >
          <span class="dlg-choice-label">${i(r.label)}</span>
          ${r.hint?`<span class="dlg-choice-hint">${i(r.hint)}</span>`:""}
        </button>`).join("");e.innerHTML=`
    <div class="npc-dialogue-card">
      <div class="npc-dialogue-header">
        <div class="npc-portrait-frame">
          ${a?`<img src="${a}" alt="${i(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:j(zs(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${i(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${i(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${i(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${c}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(r=>{r.addEventListener("click",()=>{const p=r.dataset.dlgAction,d=r.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,p,d)})})}function Oa(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const a=(t.items??[]).map(p=>{const S=X[p.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${pe(p.templateId,S,{compact:!0,quantity:p.quantity>1?p.quantity:void 0})}
          <span>${p.quantity>1?`${p.quantity}× `:""}${i(p.name)}</span>
        </div>`}).join(""),c=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&c.push(`+${t.gold} Gold`),t.xp&&c.push(`+${t.xp} Combat XP`);for(const p of t.skillXp??[]){const d=p.skill.charAt(0).toUpperCase()+p.skill.slice(1);c.push(`+${p.xp} ${d} XP`)}const r=t.unlockLabels.map(p=>`<div class="quest-unlock-pill">${j("unlock","px-icon-xs")} Unlocked: ${i(p)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${i(t.questName)}!</h3>
      <p class="qc-summary">${i(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${c.map(p=>`<span class="qc-stat-pill">${i(p)}</span>`).join("")}
      </div>

      ${a?`<div class="qc-items-grid">${a}</div>`:""}
      ${r?`<div class="quest-unlocks-col">${r}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function Fa(e,s){const{player:t}=s,a=ys(t),c=$s(t),r=Math.max(0,Math.floor(t.unspentAp??0)),p=t.inventory.find(S=>S.templateId==="ap_reset_scroll"),d=pt.map(S=>{const E=ut[S],$=c[S];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${E.color}66; color:${E.color}">${E.label}</span>
          <div class="ap-stat-info">
            <strong>${E.fullName}</strong>
            <span>${E.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${E.color}">${$}</strong>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${S}:1" ${r<1?"disabled":""}>+1</button>
          <button type="button" class="btn-secondary btn-xs" data-alloc-ap="${S}:5" ${r<5?"disabled":""}>+5</button>
        </div>
      </div>
    `}).join("");e.innerHTML=`
    <div class="talents-body">
      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Available Stat Points: <strong style="color:var(--gold-bright)">${r}</strong></div>
          <div class="talents-banner-sub">+5 Stat Points every level-up • High-tier gear (Lv.5+) checks core stats</div>
        </div>
        <div class="talents-banner-actions">
          <button type="button" class="btn-primary btn-xs" id="btn-auto-ap" ${r<=0?"disabled":""}>Auto-Assign (${r})</button>
          ${p?`<button type="button" class="btn-secondary btn-xs" id="btn-use-ap-reset">Use Stat Reset (×${p.quantity})</button>`:""}
        </div>
      </div>

      <div class="ap-stats-grid">${d}</div>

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
  `,e.querySelectorAll("[data-alloc-ap]").forEach(S=>{S.addEventListener("click",()=>{const[E,$]=(S.dataset.allocAp??"").split(":");E&&s.send({type:"allocate_ap",stat:E,amount:Number($)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{p&&s.send({type:"use_item",itemId:p.id})})}function Da(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function Qa(e,s){const{player:t,activeJobInstructor:a}=s,c=Da(a,t.classId),r=c===t.classId,p=Ke[c],d=Ke[t.classId],S=ft[t.classId],E=ft[c],$=lt(t),L=t.subClass?fe[t.subClass]:null,I=r&&$<1&&t.level>=le,G=r&&$>=1&&t.level>=oe&&!t.subClass,Q=r&&$>=1,O=r&&Q&&t.level>=oe,D=a?.sprite??E.npcId,m=s.getNpcSpriteUrl(D),h=a?.name??E.name,C=a?.dialogue??`Train hard to unlock your Level ${le} 1st Job and Level ${oe} 2nd Job specialization!`,v=`
    <div class="job-instructor-hero" style="border-color:${p.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${p.accentColor}88;">
        ${m?`<img src="${m}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${p.accentColor}">${i(h)}</div>
        <div class="job-instructor-quote">${i(C)}</div>
      </div>
    </div>
  `,o=r?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${i(p.name)}</strong> job paths. To advance your <strong>${i(d.name)}</strong>, visit <strong>${i(S.shortName)}</strong> inside Valenhold's ${i(S.hall)}.
       </div>`,l=aa(c),w=X[p.starterWeaponId],H=X[p.beginnerWeaponId],F=hs(c).filter(b=>b.unlockLevel<=le),u=zt(c).find(b=>b.jobTier===1),x=c==="knight"?`${w?.name??"Iron Runeblade"} + Oak Buckler`:w?.name??"Class Weapon",k=u?(()=>{const b=Je(u.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${b.bg2}, ${b.bg} 82%); border-color:${b.rim}; color:${b.fg};">${b.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${b.rim}">${i(u.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${u.range}t)</span></strong>
              <span>${i(u.description)}</span>
            </div>
          </div>`})():"",n=F.map(b=>{const q=He(b.id);return`
        <div class="subclass-spell-row">
          ${q?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${q.bg2}, ${q.bg} 82%); border-color:${q.rim}; color:${q.fg};">${q.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${b.color}">${i(b.name)} <span style="color:var(--ink-muted); font-weight:500;">(${b.mpCost} MP • ${(b.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${i(b.description)}</span>
          </div>
        </div>`}).join(""),y=`
    <div class="first-job-card${Q?" is-chosen":I?" is-ready":""}" style="border-color:${Q?p.accentColor:I?"#fde047":`${p.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${p.accentColor}88;">
          <img src="${se(p.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${p.accentColor}; margin:0;">1st Job — ${i(p.name)} (Lv.${le})</h4>
          <span class="subclass-title">${i(p.title)} • Upgrades from Beginner (${i(H?.name??"Training Gear")})</span>
        </div>
        ${Q?'<span class="skill-node-state state-active">COMPLETED ✓</span>':I?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${i(p.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${i(p.name)} weapons &amp; shields</strong> (grants <strong>${i(x)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${i(u?.name??`${p.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${i(p.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${le})</div>
        ${k}${n}
      </div>
      <div class="subclass-footer">
        ${r?Q?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${i(p.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${I?"":"disabled"}>${I?`Advance to 1st Job: ${i(p.name)} (+2 Pts)`:`Unlocks at Lv.${le} (${t.level}/${le})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${i(p.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,R=l.map(b=>{const q=r&&t.subClass===b.id,B=!O||!!t.subClass,A=oa(b.id),_=zt(c,b.id).find(M=>M.jobTier===2),U=_?(()=>{const M=Je(_.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${M.bg2}, ${M.bg} 82%); border-color:${M.rim}; color:${M.fg};">${M.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${M.rim}">${i(_.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${_.range}t)</span></strong>
                  <span>${i(_.description)}</span>
                </div>
              </div>`})():"",z=A.length>0||U?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${U}
              ${A.map(M=>{const N=He(M.id);return`
                    <div class="subclass-spell-row">
                      ${N?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${N.bg2}, ${N.bg} 82%); border-color:${N.rim}; color:${N.fg};">${N.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${M.color}">${i(M.name)} <span style="color:var(--ink-muted); font-weight:500;">(${M.mpCost} MP • ${(M.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${i(M.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${q?" is-chosen":""}" style="border-color:${q?b.color:`${b.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${b.color}; color:${b.color}">${i(b.badge)}</span>
            <div>
              <h4 style="color:${b.color}; margin:0;">${i(b.name)}</h4>
              <span class="subclass-title">${i(b.title)}</span>
            </div>
            ${q?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${i(b.description)}</p>
          <ul class="subclass-perks">
            ${b.perks.map(M=>`<li>${i(M)}</li>`).join("")}
          </ul>
          ${z}
          <div class="subclass-footer">
            ${r?q?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${b.id}">Switch to ${i(b.name)} (${t.inventory.some(M=>M.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${b.id}" ${B?"disabled":""}>${Q?O?`Advance to ${i(b.name)} (+2 Pts)`:`Unlocks at Lv.${oe}`:`Requires 1st Job (Lv.${le}) &amp; Lv.${oe}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${i(p.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),V=r?`
      <div class="job-roadmap-strip">
        <div class="job-step${$===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${$===1?" is-current":$>=2?" is-done":I?" is-ready":""}">
          <span class="job-step-lvl">Lv.${le}</span>
          <strong>1st Job: ${i(p.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${$>=2?" is-current":G?" is-ready":""}">
          <span class="job-step-lvl">Lv.${oe}</span>
          <strong>2nd Job: ${L?i(L.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${L?L.color:$===0?"#d6cbb5":p.accentColor}">${i(la(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${L?`You have mastered the 2nd Job path of the ${L.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:I?`You reached Level ${le}! Advance to ${p.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:$===0?`Train as a Beginner until Level ${le} to advance into your 1st Job (${p.name}), then specialize at Level ${oe}!`:O?`Choose your Level ${oe} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${oe} to specialize your ${p.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${v}
      ${o}
      ${V}
      ${y}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${oe})</h3>
      <div class="subclass-grid">${R}</div>
    </div>
  `,r&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(b=>{b.addEventListener("click",()=>{const q=b.dataset.chooseSubclass;q&&s.send({type:"choose_subclass",subClass:q})})}),e.querySelectorAll("[data-respec-subclass]").forEach(b=>{b.addEventListener("click",()=>{const q=b.dataset.respecSubclass;q&&s.send({type:"respec_subclass",subClass:q})})}))}function Ge(e,s){const{player:t,bankFilter:a,bankVaultTab:c}=s,r=t.bank??[],p=t.sharedBank??[],d=c==="shared",S=d?p:r,E=d?qt:Zt(t);if(d)re.clear();else{const o=new Set(r.map(l=>l.id));for(const l of Array.from(re))o.has(l)||re.delete(l)}const $=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${d?"":" active"}" data-bank-vault-tab="personal">
        ${j("npc_banker","px-icon-xs")} Personal (${r.length}/${Zt(t)})
      </button>
      <button type="button" class="talents-tab-btn${d?" active":""}" data-bank-vault-tab="shared">
        ${j("crate","px-icon-xs")} Shared Account (${p.length}/${qt})
      </button>
    </div>`,L=g.bankSearchQuery.trim().toLowerCase(),I=o=>{if(L&&!(o.name.toLowerCase().includes(L)||o.description.toLowerCase().includes(L)||o.rarity.toLowerCase().includes(L)))return!1;if(a==="all")return!0;const l=X[o.templateId];return a==="scroll"?!!(l?.scrollSpec||o.templateId.includes("reset_scroll")):a==="equipment"?o.kind==="equipment"||o.kind==="tool":a==="consumable"?o.kind==="consumable":o.kind==="material"&&!l?.scrollSpec},G=S.filter(I),O=[{id:"all",label:`All (${S.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(o=>`<button type="button" class="talents-tab-btn${a===o.id?" active":""}" data-bank-filter="${o.id}">${o.label}</button>`).join(""),D=(o,l)=>{const w=te[o.rarity],H=o.kind==="equipment"?qe(o):{},F=o.kind==="equipment"?be(H):i(o.description),u=o.upgradeLevel>0?` +${o.upgradeLevel}`:"",x=o.quantity>1?` ×${o.quantity}`:"",k=o.kind==="equipment"&&o.slot?ze(t,H,o.slot,!0):"",n=Math.max(1,Math.min(o.quantity,ve.get(`vault:${o.id}`)??o.quantity));ve.set(`vault:${o.id}`,n);const y=d?We(o,n):0,R=!d||t.gold>=y,V=`
      <div class="equip-tooltip-head">
        ${pe(o.templateId,o.rarity,{upgradeLevel:o.upgradeLevel,quantity:o.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${w.color}">${o.locked?`${j("lock","px-icon-xs")} `:""}${i(o.name)}${u}${x}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${ye(o,t)}
            <span class="item-rarity-pill" style="color:${w.color}">${w.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${F}</div>
      ${k}
      ${je(o,!0)}
      ${Ss(o.quantity,n)}
      ${d?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${R?"#fde68a":"#fca5a5"}; margin-top:4px;">${j("coin","px-icon-xs")} Royal Transfer Fee: <strong>${y}g</strong>${R?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${o.id}" ${R?"":"disabled"}>
                 Withdraw${o.quantity>1?` ×${n}`:""} to Bag (-${y}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${o.id}">
                 Withdraw${o.quantity>1?` ×${n}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;$e({owner:"bank",key:`bank-vault:${o.id}`,anchorEl:l,html:V,borderColor:w.color,preferredSide:"vertical",ariaLabel:o.name,highlightAnchor:d,bindEvents:b=>{let q=n;const B=A=>{if(q=Math.max(1,Math.min(o.quantity,A)),ve.set(`vault:${o.id}`,q),b.querySelectorAll("[data-split-qty]").forEach(_=>{_.classList.toggle("active",Number(_.dataset.splitQty)===q)}),d){const _=We(o,q),U=t.gold>=_,z=b.querySelector("[data-tt-fee-line]");z&&(z.style.color=U?"#fde68a":"#fca5a5",z.innerHTML=`${j("coin","px-icon-xs")} Royal Transfer Fee: <strong>${_}g</strong>${U?"":` (Have ${t.gold}g)`}`);const M=b.querySelector("[data-tt-shared-withdraw]");M&&(M.disabled=!U,M.textContent=`Withdraw${o.quantity>1?` ×${q}`:""} to Bag (-${_}g)`)}else{const _=b.querySelector("[data-tt-withdraw]");_&&(_.textContent=`Withdraw${o.quantity>1?` ×${q}`:""}`)}};b.querySelectorAll("[data-split-qty]").forEach(A=>{A.addEventListener("click",()=>{B(Number(A.dataset.splitQty))})}),b.querySelector("[data-close-tt]")?.addEventListener("click",()=>{re.delete(o.id),P("bank"),Ge(e,s)}),b.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{re.delete(o.id),ve.delete(`vault:${o.id}`),P("bank"),s.send({type:"bank_withdraw",itemId:o.id,quantity:q})}),b.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{ve.delete(`vault:${o.id}`),P("bank"),s.send({type:"shared_bank_withdraw",itemId:o.id,quantity:q})})}})},m=G.length===0?L?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${i(g.bankSearchQuery)}".</p>`:d?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${G.map(o=>{const l=te[o.rarity],w=Ne(o),H=!d&&re.has(o.id),F=d?` • Withdraw Fee ${We(o,o.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${H?" is-bank-picked":""}${o.locked?" is-item-locked":""}"
                data-bank-vault-tile="${o.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${l.color}"
                style="border-color:${H?"#4ade80":l.color};"
                title="${i(o.name)} • ${i(w.label)}${F}${o.locked?" (Locked)":""}"
                aria-label="${i(o.name)} (${i(w.label)})"
              >
                <img src="${se(o.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${H?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${o.locked?`<span class="compact-tile-lock" aria-hidden="true">${j("lock","px-icon-xs")}</span>`:""}
                ${o.upgradeLevel>0?`<span class="compact-tile-upg">+${o.upgradeLevel}</span>`:""}
                ${o.quantity>1?`<span class="compact-tile-qty">×${o.quantity}</span>`:Be(o,t.classId,"is-br")}
              </button>`}).join("")}</div>`,h=re.size,C=ia;e.innerHTML=`
    ${$}
    ${d?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${j("coin","px-icon-xs")} Account Shared Vault (${p.length}/${qt})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${C.common}g · Uncommon ${C.uncommon}g · Rare ${C.rare}g · Epic ${C.epic}g · Mythic ${C.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${j("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${S.length}/${E}</strong>${E>es?` <span style="color:#86efac;">(+${E-es} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${j("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-deposit-resources" title="Deposit all unlocked gathering materials">Deposit Mats</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${i(g.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${g.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${O}</div>
    ${m}
    ${d?`<div class="bank-batch-bar">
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
  `,Le(e,"bank");const v=e.querySelector("#bank-search-input");if(v?.addEventListener("input",()=>{const o=v.selectionStart??v.value.length;g.bankSearchQuery=v.value,P("bank"),Ge(e,s);const l=e.querySelector("#bank-search-input");l&&(l.focus(),l.setSelectionRange(o,o))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{g.bankSearchQuery="",P("bank"),Ge(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.bankVaultTab==="shared"?"shared":"personal";l!==c&&(_a(),s.onSetBankVaultTab(l))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.bankVaultTile,w=S.find(u=>u.id===l);if(!w)return;if(d){g.activeEquipTooltipOwner==="bank"&&g.activeEquipTooltipKey===`bank-vault:${l}`?P("bank"):D(w,o);return}re.has(l)?re.delete(l):re.add(l);const H=e.closest(".rpg-window-scroll"),F=H?.scrollTop??0;if(Ge(e,s),H&&(H.scrollTop=F),re.size===1){const[u]=Array.from(re),x=S.find(n=>n.id===u),k=e.querySelector(`[data-bank-vault-tile="${u}"]`);x&&k&&D(x,k)}else P("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{re.clear(),P("bank"),Ge(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const o=Array.from(re);o.length!==0&&(re.clear(),P("bank"),o.length===1?s.send({type:"bank_withdraw",itemId:o[0]}):s.send({type:"bank_withdraw_batch",itemIds:o}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{P("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{P("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{P("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(o=>{o.addEventListener("click",()=>{P("bank");const l=o.dataset.bankFilter;l&&s.onSetBankFilter(l)})}),g.activeEquipTooltipOwner==="bank"&&g.activeEquipTooltipKey?.startsWith("bank-vault:")){const o=g.activeEquipTooltipKey.slice(11),l=S.find(H=>H.id===o),w=l?e.querySelector(`[data-bank-vault-tile="${o}"]`):null;l&&w&&(d||re.size===1)?D(l,w):P("bank")}}export{Ne as A,Be as B,Ba as C,qa as D,Le as E,Ia as F,$e as G,Sa as H,gt as I,je as J,jt as L,ns as R,f as S,Ft as _,Pa as a,Ja as b,_a as c,P as d,Je as e,eo as f,$a as g,Wa as h,Za as i,He as j,Xa as k,ha as l,g as m,i as n,Ka as o,to as p,Ya as q,so as r,rs as s,wa as t,pe as u,ks as v,he as w,be as x,ze as y,ye as z};
