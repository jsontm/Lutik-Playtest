const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-C6UnKFSz.js","./sprites-Fod8SWQl.js","./shared-Da-iZT0-.js","./skillingPanel-BYKM4nlh.js","./atlasPanel-XKG1nej8.js"])))=>i.map(i=>d[i]);
import{n as ce,p as H,e as Hs,d as zs,C as js,m as Ns,c as Os}from"./sprites-Fod8SWQl.js";import{I as le,R as re,b as ks,B as Ss,a as Fs,x as zt,l as jt,y as Ds,z as Dt,A as Qs,C as et,F as Us,G as Vs,s as rt,H as ue,J as fe,L as Gs,K as _s,N as Be,O as Me,U as Js,V as ws,X as $t,Y as Jt,_ as Wt,$ as ke,a0 as Ws,a1 as qs,a2 as Ks,a3 as Ys,a4 as Xs,a5 as Nt,a6 as Kt,a7 as kt,a8 as St,a9 as Yt,aa as Zs,ab as ea,ac as _t,ad as ta,ae as sa,af as wt,ag as Xt,ah as aa,ai as oa,aj as la,ak as dt,Q as Zt,g as es,al as ts,am as ss,an as as,ao as qt,ap as ia,aq as na,ar as ra,as as ca,d as Ls,at as Cs,au as ut,av as gt,aw as Lt,ax as os,ay as Ze,az as da,aA as ls,aB as Ct,aC as is,aD as We,aE as tt,aF as pa,aG as ua,aH as Et,aI as ga,aJ as ba,aK as fa,aL as va,aM as Mt,aN as ma,aO as Bt,aP as Tt,aQ as It,aR as ns,aS as ha,v as Ae,aT as rs,aU as cs}from"./shared-Da-iZT0-.js";const ya="modulepreload",$a=function(e,s){return new URL(e,s).href},ds={},Qt=function(s,t,a){let r=Promise.resolve();if(t&&t.length>0){let p=function(y){return Promise.all(y.map(w=>Promise.resolve(w).then(M=>({status:"fulfilled",value:M}),M=>({status:"rejected",reason:M}))))};const d=document.getElementsByTagName("link"),S=document.querySelector("meta[property=csp-nonce]"),q=S?.nonce||S?.getAttribute("nonce");r=p(t.map(y=>{if(y=$a(y,a),y in ds)return;ds[y]=!0;const w=y.endsWith(".css"),M=w?'[rel="stylesheet"]':"";if(!!a)for(let N=d.length-1;N>=0;N--){const F=d[N];if(F.href===y&&(!w||F.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${y}"]${M}`))return;const O=document.createElement("link");if(O.rel=w?"stylesheet":ya,w||(O.as="script"),O.crossOrigin="",O.href=y,q&&O.setAttribute("nonce",q),document.head.appendChild(O),w)return new Promise((N,F)=>{O.addEventListener("load",N),O.addEventListener("error",()=>F(new Error(`Unable to preload CSS for ${y}`)))})}))}function c(p){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=p,window.dispatchEvent(d),!d.defaultPrevented)throw p}return r.then(p=>{for(const d of p||[])d.status==="rejected"&&c(d.reason);return s().catch(c)})},u={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>'},Es={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:u.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:u.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:u.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:u.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:u.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:u.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:u.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:u.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:u.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:u.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.leaf}};function Ya(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${ce(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:u.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:u.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:u.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:u.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:u.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:u.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:u.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:u.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const a=Es[e.id];if(a)return{svgHtml:a.iconSvg,color:a.rim,bg:a.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:u.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:u.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:u.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:u.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:u.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:u.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:u.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:u.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:u.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:u.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:u.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:u.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:u.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:u.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:u.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:u.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:u.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:u.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:u.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:u.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:u.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const r=u[t];return r?{svgHtml:r,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:u.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function ps(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function Xa(e,s){return[...e].sort((t,a)=>{const r=ps(t)-ps(a);return r!==0?r:t.id.localeCompare(a.id)})}function ka(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=le[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function Sa(){const e=[];for(const s of Object.values(le)){if(s.kind!=="consumable")continue;const t=Re(`item:${s.id}`);t&&e.push(t)}return e}function Za(e){return e==="knight"?u.sword:e==="wizard"?u.fireball:u.bow}function Re(e){if(!e)return null;if(e.startsWith("item:")){const a=e.slice(5),r=le[a];if(!r||r.kind!=="consumable")return null;const c=ka(a),p=ce(a),d=r.name.split(" "),S=a==="health_potion"?"HP Pot":a==="mana_potion"?"MP Pot":d[d.length-1].slice(0,7),q=r.defaultRarity?re[r.defaultRarity].color:c.rim;return{id:e,name:r.name,short:S,bg:c.bg,bg2:c.bg2,rim:a==="health_potion"||a==="mana_potion"?c.rim:q,fg:c.fg,iconSvg:`<img src="${p}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:a}}const s=ks[e];if(!s)return null;const t=Es[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:u.bolt}}function _a(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function xt(e,s){let t=0;for(const a of e.inventory)a.templateId===s&&(t+=a.quantity);return t}const L={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},wa={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:u.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:u.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:L.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:u.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:u.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:L.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:L.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:L.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:L.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:L.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:u.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:L.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:L.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:L.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:L.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:L.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:L.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:L.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:L.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:L.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:L.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:L.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:L.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:L.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:L.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:L.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:L.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:L.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:u.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:L.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:L.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:L.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:L.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:L.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:L.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:u.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:L.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:L.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:L.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:L.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:L.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:L.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:L.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:L.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:L.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:L.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:L.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:u.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:L.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:L.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:L.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:L.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:u.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:L.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:L.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:L.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:L.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:L.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:L.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:L.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:u.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:L.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:L.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:u.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:L.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:L.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:L.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:L.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:L.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:L.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:L.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:u.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:L.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:L.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:L.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:L.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:L.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:L.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:L.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:L.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:u.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:u.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:L.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:L.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:L.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:L.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:L.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:L.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:L.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:L.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:L.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:L.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:L.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:L.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:L.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:L.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:L.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:L.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:L.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:u.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:L.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:L.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:L.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:u.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:L.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:L.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:u.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:u.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:L.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:u.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:L.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:L.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:L.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:L.quicksilver_draw}};function De(e){const s=Ss[e],t={stick:u.stick,wand:u.wand,slingshot:u.slingshot,sword:u.sword,fireball:u.fireball,bow:u.bow,cleave:u.cleave,meteor:u.meteor,frost:u.frost,arrow:u.arrow,volley:u.volley},r={basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...r,iconSvg:t[s?.icon??"sword"]??u.sword}}function us(e,s="#f2c15a"){const t=wa[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:u.arcane_brilliance}}function qa(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function eo(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function to(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function so(e){return e.replace(/👑/g,H("crown","px-icon-xs")).replace(/🔥/g,H("flame","px-icon-xs")).replace(/🚩/g,H("flag","px-icon-xs")).replace(/🏆/g,H("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,H("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,H("sword_cross","px-icon-xs")).replace(/🪙|💰/g,H("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,H("hammer","px-icon-xs")).replace(/🍀/g,H("clover","px-icon-xs")).replace(/🧭/g,H("compass","px-icon-xs")).replace(/🍃/g,H("leaf","px-icon-xs")).replace(/📜/g,H("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,H("biome_skull","px-icon-xs")).replace(/✨/g,H("sparkle","px-icon-xs")).replace(/⭐|🌟/g,H("star","px-icon-xs")).replace(/🐾|🐶/g,H("paw","px-icon-xs")).replace(/🔔/g,H("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,H("node_pickaxe","px-icon-xs")).replace(/🐟/g,H("node_fish","px-icon-xs")).replace(/🌿/g,H("node_herb","px-icon-xs")).replace(/🪵|🌲/g,H("node_axe","px-icon-xs")).replace(/💎|🔮/g,H("node_rune","px-icon-xs")).replace(/📦/g,H("crate","px-icon-xs")).replace(/🏦/g,H("npc_banker","px-icon-xs"))}const pe=new Set,be=new Set;function La(){pe.clear(),be.clear(),x("bank"),x("inventory")}const Ca={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},Ea={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},Ma=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function l(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ye(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const we={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},Ms={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},Ot=["helm","armor","gloves","boots"],gs=["weapon","offhand","cape","amulet","ring"];function Qe(e,s,t,a=!1){if(!t||!s)return"";const r=e.equipment[t],c=Qs(s,r);if(!r){const w=c.map(M=>`<span class="cmp-chip cmp-up">${l(M.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${a?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${we[t]}:</span>
        ${w||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const p=`${r.name}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}`,d=c.filter(w=>w.delta>0).length,S=c.filter(w=>w.delta<0).length,q=d>0&&S===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':S>0&&d===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':d>0&&S>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",y=c.length>0?c.map(w=>`<span class="cmp-chip ${w.delta>0?"cmp-up":"cmp-down"}">${l(w.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${a?" is-compact":""}">
      ${q}
      <span class="compare-label">vs ${l(p)}:</span>
      ${y}
    </div>`}let $e=0,lt=null;function je(){lt!==null&&(window.clearTimeout(lt),lt=null)}function it(e,s=!1){const t=Ds(e),a=Dt(e),r=a.count>0&&Date.now()<$e,c=s?t.count>0?`Sell Junk (${t.totalGold}g)`:"No Junk":t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",p=r?`Confirm Sell All? (${a.totalGold}g)`:s?a.count>0?`Sell All (${a.totalGold}g)`:"Sell All":a.count>0?`Sell All (${a.count} • ${a.totalGold}g)`:"Sell All";return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class (your class gear first, then off-class gear grouped by class) and compact stacks">⇅ Sort</button>
      <button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${c}</button>
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${a.count>0?" has-items":""}${r?" is-confirming":""}" ${a.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${p}</button>
    </div>`}function nt(e){const s=Dt(e);if(!(s.count>0&&Date.now()<$e)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const r=[];s.toolCount>0&&r.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&r.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&r.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const c=s.notableNames.length>0?` (${s.notableNames.map(p=>l(p)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${H("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${r.join(" &amp; ")}${c}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${H("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function bt(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{$e=0,je(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{$e=0,je(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{$e=0,je(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{$e=0,je(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{$e=0,je(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const a=Date.now();if(a<$e)$e=0,je(),s.send({type:"sell_all_bag"});else{const r=Dt(s.player),p=r.toolCount>0||r.rareOrHigherCount>0||r.upgradedCount>0?9e3:4500;$e=a+p,je(),lt=window.setTimeout(()=>{lt=null,e.isConnected&&t()},p+60),t()}})}function Ve(e){let s;return typeof e=="string"?s=le[e]?.classRestriction:"templateId"in e?s=e.classRestriction??le[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function qe(e,s,t={}){const a=typeof s=="string"?s:s?.classId,r=typeof s=="object"&&s?s:void 0,c=Ve(e),p=!!(a&&c.classId&&c.classId!==a),d=p&&a?`${c.label} only (your hero is ${et[a]?.name??a})`:c.title,S=t.mini?c.short:c.label,q=`<span class="item-class-pill ${c.cssMod}${p?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${c.classId??"all"}" title="${l(d)}">${l(S)}</span>`,y=typeof e=="string"?le[e]:"templateId"in e?le[e.templateId]:le[e.id],w=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,M=typeof e=="string"?y?.kind:e.kind??y?.kind,J=typeof e=="string"?y?.slot:e.slot??y?.slot;if(!J||M!=="equipment"&&M!=="tool")return q;const O=typeof e=="string"?y?.requiredJobTier:e.requiredJobTier??y?.requiredJobTier,N=Us({templateId:w,kind:M,slot:J,classRestriction:c.classId??void 0,requiredJobTier:O}),F=Math.max(1,typeof e=="string"?y?.minLevel??1:e.minLevel??y?.minLevel??1);if(M==="tool"){const I=y?.toolKind,k=I?Vs[I]:null,n=Math.max(1,y?.reqSkillLevel??1),h=k?k[0].toUpperCase()+k.slice(1):"Skill",A=r&&k?r.skills[k]?.level??1:null,G=A!==null&&A<n,B=G?" is-req-unmet":A!==null?" is-req-met":"";if(t.mini)return`${q}<span class="item-req-pill is-lvl is-mini${B}" title="${l(`${h} Lv.${n} required`)}">Lv.${n}</span>`;const Q='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',j=`<span class="item-req-pill is-lvl${B}" title="${l(G?`Requires ${h} Lv.${n} (you are Lv.${A})`:`Requires ${h} Lv.${n}`)}">${l(`${h} Lv.${n}`)}</span>`;return`${q}${Q}${j}`}const f=r?rt(r):null,$=f!==null&&f<N,C=r!==void 0&&r.level<F,m=$?" is-req-unmet":"",o=C?" is-req-unmet":r?" is-req-met":"";if(t.mini){const I=N>0?`<span class="item-req-pill is-job is-job-${N} is-mini${m}" title="${N===1?"1st Job required":"2nd Job required"}">${N===1?"1st":"2nd"}</span>`:"",k=`<span class="item-req-pill is-lvl is-mini${o}" title="Character Level ${F} required">Lv.${F}</span>`;return`${q}${I}${k}`}const i=N===2?"2nd Job":N===1?"1st Job":"Beginner+",v=N===2?`Requires 2nd Job (Lv.${ue}+)`:N===1?`Requires 1st Job (${c.classId?c.label:"Class"}, Lv.${fe}+)`:"Usable by Beginner (Lv.1+) and higher jobs",E=C?`Requires Character Level ${F} (you are Level ${r?.level??1})`:`Requires Character Level ${F}`,P=`<span class="item-req-pill is-job is-job-${N}${m}" title="${l(v)}">${i}</span>`,g=`<span class="item-req-pill is-lvl${o}" title="${l(E)}">Lv.${F}</span>`;return`${q}${P}${g}`}function Ba(){document.getElementById("equip-error-popup")?.remove()}function bs(e,s){Ba();const t=s.filter(q=>q.trim().length>0);if(t.length===0)return;const a=document.createElement("div");a.id="equip-error-popup",a.className="equip-error-overlay",a.setAttribute("role","alertdialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Cannot Equip Item");const r=e?re[e.rarity].color:"#fca5a5",c=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",p=e?`
      <div class="equip-error-item-row">
        ${he(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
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
      ${p}
      <ul class="equip-error-reasons">
        ${t.map(q=>`<li>${l(q)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const d=()=>{window.removeEventListener("keydown",S),a.remove()},S=q=>{(q.key==="Escape"||q.key==="Enter")&&(q.preventDefault(),d())};a.addEventListener("click",q=>{q.target===a&&d()}),a.querySelectorAll("[data-close-equip-err]").forEach(q=>{q.addEventListener("click",d)}),window.addEventListener("keydown",S),document.body.appendChild(a)}function ze(e,s,t=""){const a=Ve(e);if(!a.classId)return"";const r=!!(s&&a.classId!==s);return`<span class="item-tile-cls-pip ${a.cssMod}${r?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${a.short}</span>`}function he(e,s,t={}){const a=re[s].color,r=ce(e),c=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",p=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",d=ze(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${a}88; box-shadow: inset 0 0 12px ${a}24;">
      <img src="${r}" alt="" class="item-sprite-img" draggable="false" />
      ${d}
      ${c}
      ${p}
    </div>`}function pt(e,s){const t=e.getContext("2d");if(!t)return;const a=e.width,r=e.height;t.clearRect(0,0,a,r);const c=s.equipment.weapon?.upgradeLevel??0,p=c>=8?"rgba(255, 213, 79, 0.34)":c>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",d=t.createRadialGradient(a*.5,r*.48,8,a*.5,r*.48,a*.46);d.addColorStop(0,p),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.fillRect(0,0,a,r),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(a*.5,r*.87,a*.31,r*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(a*.5,r*.86,a*.29,r*.075,0,0,Math.PI*2),t.stroke();const S=Hs(s.equipment),q=zs(s.classId,Pe.pose,S,s.cosmetics),y=Math.round(a*.78),w=Math.round(y*(js/Ns)),M=y+w*2,J=Math.round((a-y)/2),O=Math.round(r*.86-y+4);t.save(),t.imageSmoothingEnabled=!1,Pe.flip&&(t.translate(a,0),t.scale(-1,1)),t.drawImage(q,J-w,O-w,M,M),t.restore()}const Pe={pose:"idle",flip:!1};function Ta(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function fs(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const b={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,inspectedForgeScrollId:null,inspectedTreeNodeId:null,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:Js[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function ft(e){if(e.kind!=="equipment")return"";const s=le[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?_s(s):5,a=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${a>0?` • +${a} Scrolled`:""}</span>`}function Ue(e,s=!1){if(!e.legendaryAspect)return"";const t=Gs[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${l(t.description)}"><strong>★ ${l(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${l(t.name)}</strong>
      <span>${l(t.description)}</span>
    </div>`:""}function vs(e,s){const t=e.equipment[s];if(!t){const d=ce(Ms[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${d}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${we[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${we[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const a=re[t.rarity],r=Be(t),c=t.setId??le[t.templateId]?.setId,p=c?`<span class="set-tag-pill" style="color:${Me[c].color}">${l(Me[c].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${a.color}66">
      ${he(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${a.color}">${l(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${we[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?l(t.description):ye(r)}</div>
        ${Ue(t,!0)}
        <div class="item-meta-pills">${qe(t,e)}${ft(t)}${p}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let _e=null,ms=!1;function ao(){return!!(_e&&_e.isConnected)}function x(e){if(e&&b.activeEquipTooltipOwner&&b.activeEquipTooltipOwner!==e)return;const s=e??b.activeEquipTooltipOwner;_e&&(_e.remove(),_e=null),(!e||e==="character")&&(b.inspectedEquipSlot=null,b.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(b.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(b.inspectedBagItemId=null,b.inspectedQuestPouchId=null),(!e||e==="spells")&&(b.inspectedSpellEntryId=null),(!e||e==="skills")&&(b.inspectedSkillKey=null,b.inspectedCollectionEntryId=null),(!e||e==="forge")&&(b.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(b.inspectedShopOfferId=null),(!e||e==="codex")&&(b.selectedBestiaryId=null),(!e||e==="world_map")&&(b.selectedWorldMapZoneId=null,b.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(b.selectedSellItemId=null,b.inspectedMarketListingId=null),(!e||e==="talents")&&(b.inspectedTreeNodeId=null),b.activeEquipTooltipOwner=null,b.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(a=>{a.classList.remove("is-selected");const r=a.dataset.baseBorderColor;r?a.style.borderColor=r:(a.classList.contains("equip-icon-btn")||a.classList.contains("compact-slot-tile"))&&a.style.removeProperty("border-color")})}function Ia(){ms||(ms=!0,document.addEventListener("pointerdown",e=>{if(!_e)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||x()}),window.addEventListener("resize",()=>x()))}function xa(e,s,t){const a=s.getBoundingClientRect(),r=window.innerWidth,c=window.innerHeight,p=8,d=8,S=s.closest(".rpg-window");let q=p;S&&S.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(m=>{const o=m.getBoundingClientRect();o.width>0&&o.height>0&&o.bottom>q&&o.bottom<c*.68&&(q=Math.max(q,o.bottom+4))});const y=Math.max(160,c-p*2);e.style.maxHeight=`${y}px`,e.classList.toggle("is-scrollable",e.scrollHeight>y+2);const w=e.offsetWidth,M=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const J=a.right+d+w<=r-p,O=a.left-d-w>=p,N=S?.getBoundingClientRect()??null;let F=t;if(t==="right"){const C=N?a.right+d<N.right-8:!1,m=N?a.left-d-w<=N.left+8:!1,o=q>p+20&&a.top-4<q;O&&o&&C&&m?F="left":F=J?"right":O?"left":"vertical"}else t==="left"&&(F=O?"left":J?"right":"vertical");let f=p,$=p;if(F==="right"||F==="left"){f=F==="right"?a.right+d:a.left-d-w,f=Math.max(p,Math.min(r-w-p,f));const m=(N?f<N.right-4&&f+w>N.left+4:!1)&&c-M-p>=q?q:p;$=Math.max(m,Math.min(c-M-p,a.top-4));const o=Math.max(14,Math.min(M-14,a.top+a.height/2-$));e.classList.add(F==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(o)}px`)}else{const C=a.bottom+d+M<=c-p,m=a.top-d-M>=q,o=C||!m;$=o?a.bottom+d:a.top-d-M;const i=c-M-p>=q?q:p;$=Math.max(i,Math.min(c-M-p,$)),f=Math.max(p,Math.min(r-w-p,a.left+a.width/2-w/2));const v=Math.max(14,Math.min(w-14,a.left+a.width/2-f));e.classList.add(o?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(v)}px`)}e.style.left=`${Math.round(f)}px`,e.style.top=`${Math.round($)}px`}function Le(e){Ia();const s=new Set([e.owner]);b.activeEquipTooltipOwner&&s.add(b.activeEquipTooltipOwner),s.forEach(d=>{document.querySelectorAll(`[data-tt-owner="${d}"].is-selected`).forEach(S=>{S.classList.remove("is-selected"),S.dataset.baseBorderColor&&(S.style.borderColor=S.dataset.baseBorderColor)})}),_e&&(_e.remove(),_e=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,a=document.createElement("div");a.id="equip-stat-tooltip",a.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.ariaLabel??"Details"),a.dataset.tooltipOwner=e.owner,a.style.borderColor=e.borderColor,a.innerHTML=e.html;const r=e.anchorEl.closest(".rpg-window"),c=Array.from(document.querySelectorAll(".rpg-window")).reduce((d,S)=>Math.max(d,parseInt(S.style.zIndex||"50",10)||50),50),p=r&&parseInt(r.style.zIndex||"50",10)||50;a.style.zIndex=String(Math.max(c,p)+25),a.style.visibility="hidden",a.style.left="8px",a.style.top="8px",t.appendChild(a),xa(a,e.anchorEl,e.preferredSide??"right"),a.style.visibility="visible",e.bindEvents?.(a),_e=a,b.activeEquipTooltipOwner=e.owner,b.activeEquipTooltipKey=e.key}function Aa(e,s,t,a,r,c){Le({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:a,preferredSide:r,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:c})}function Te(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{b.activeEquipTooltipOwner===s&&x(s)},{passive:!0}))}function Pa(e,s,t,a,r,c,p=!1){const{player:d}=s,S=(y,w)=>{const M=le[y.templateId];if(!M)return;b.inspectedShopOfferId=y.templateId;const J=M.defaultRarity??(y.templateId==="safe_charm"?"rare":y.templateId==="starlight_stone"?"uncommon":"common"),O=re[J],N=p&&d.inventory.some(o=>o.templateId===y.templateId),F=zt(y.templateId),f=!!(F&&!jt(d,F)),$=F?ws[F]:null,C=M.kind==="equipment"&&M.slot&&M.baseStats?Qe(d,M.baseStats,M.slot,!0):"",m=`
      <div class="equip-tooltip-head">
        ${he(y.templateId,J,{compact:!0,viewerClassId:d.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${O.color}">${l(M.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${qe(M,d)}
            <span class="gold-pill">${y.price}g</span>
            ${N?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${l(M.description)}</div>
      ${C}
      ${f&&$?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Complete <strong>${l($.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${y.templateId}" ${f||d.gold<y.price?"disabled":""}>
          ${f?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${y.price}g)`}
        </button>
      </div>`;Le({owner:t,key:`shop:${y.templateId}`,anchorEl:w,html:m,borderColor:O.color,preferredSide:"right",ariaLabel:M.name,bindEvents:o=>{o.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x(t)}),o.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:y.templateId})})}})},q=a.map(y=>{const w=le[y.templateId];if(!w)return"";const M=w.defaultRarity??(y.templateId==="safe_charm"?"rare":y.templateId==="starlight_stone"?"uncommon":"common"),J=re[M],O=zt(y.templateId),N=!!(O&&!jt(d,O)),F=p&&d.inventory.some(C=>C.templateId===y.templateId),f=b.activeEquipTooltipOwner===t&&b.inspectedShopOfferId===y.templateId,$=Ve(w);return`
        <button
          type="button"
          class="compact-shop-tile${f?" is-selected":""}${N?" is-dimmed":""}"
          data-inspect-shop="${y.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${J.color}"
          style="border-color:${f?"#ffe07d":J.color};"
          title="${l(w.name)} • ${l($.label)} (${y.price}g)"
        >
          <img src="${ce(y.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${N?`<span class="compact-tile-warn">${H("lock","px-icon-xs")}</span>`:F?'<span class="compact-tile-key">✓</span>':""}
          ${ze(w,d.classId,"is-tr")}
          <span class="compact-shop-price">${y.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${r}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${q}</div>
  `,Te(e,t),bt(e,s,c),e.querySelectorAll("[data-inspect-shop]").forEach(y=>{y.addEventListener("click",()=>{const w=y.dataset.inspectShop,M=a.find(J=>J.templateId===w);M&&(b.activeEquipTooltipOwner===t&&b.activeEquipTooltipKey===`shop:${w}`?x(t):S(M,y))})}),b.activeEquipTooltipOwner===t&&b.inspectedShopOfferId){const y=a.find(M=>M.templateId===b.inspectedShopOfferId),w=y?e.querySelector(`[data-inspect-shop="${b.inspectedShopOfferId}"]`):null;y&&w?S(y,w):x(t)}}function oo(e){Fs[e]&&(b.selectedWorldMapZoneId=e,b.pendingFocusWorldMapTooltip=!0)}const Se=new Map;function Ra(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(a=>a.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Bs(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${Ra(e).map(a=>`<button type="button" class="bank-split-chip${s===a.qty?" active":""}" data-split-qty="${a.qty}">${a.label}</button>`).join("")}
    </div>`}function Ha(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const hs={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let st="stock",Ne=null,Ke=null,ys=null,Ce=null,Ee=null,He=null,At=null,Pt=null,Rt=null;const Ft=new WeakMap;function Oe(){return Ce?Promise.resolve(Ce):(At||(At=Qt(()=>import("./socialPanel-C6UnKFSz.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(Ce=e,e))),At)}function Fe(){return Ee?Promise.resolve(Ee):(Pt||(Pt=Qt(()=>import("./skillingPanel-BYKM4nlh.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(Ee=e,e))),Pt)}function Ye(){return He?Promise.resolve(He):(Rt||(Rt=Qt(()=>import("./atlasPanel-XKG1nej8.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(He=e,e))),Rt)}function lo(){const e=()=>{Ye(),Fe(),Oe()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function ge(e,s,t,a,r,c){if(Ft.set(e,{modal:s,ctx:t}),a){c(a,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${l(za(s))}…</div>`),r().then(p=>{delete e.dataset.lazyLoading;const d=Ft.get(e);!e.isConnected||!d||d.modal!==s||c(p,e,d.ctx)})}function za(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack & Quick Slots";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function io(e,s,t){switch(Ft.set(e,{modal:s,ctx:t}),s){case"character":Na(e,t);break;case"inventory":me(e,t);break;case"bank":Xe(e,t);break;case"market":ge(e,s,t,He,Ye,(a,r,c)=>a.renderMarket(r,c));break;case"talents":Ua(e,t);break;case"jobs":Ga(e,t);break;case"quests":Fa(e,t);break;case"dialogue":Da(e,t);break;case"quest_complete":Qa(e,t);break;case"forge":Ts(e,t);break;case"spells":Ut(e,t);break;case"skills":ge(e,s,t,Ee,Fe,(a,r,c)=>a.renderSkills(r,c));break;case"slayer":ge(e,s,t,He,Ye,(a,r,c)=>a.renderSlayer(r,c));break;case"world_map":ge(e,s,t,He,Ye,(a,r,c)=>a.renderWorldMap(r,c));break;case"pets":ge(e,s,t,He,Ye,(a,r,c)=>a.renderPets(r,c));break;case"cooking":ge(e,s,t,Ee,Fe,(a,r,c)=>a.renderCooking(r,c));break;case"smithing":ge(e,s,t,Ee,Fe,(a,r,c)=>a.renderSmithing(r,c));break;case"herblore":ge(e,s,t,Ee,Fe,(a,r,c)=>a.renderHerblore(r,c));break;case"runecrafting":ge(e,s,t,Ee,Fe,(a,r,c)=>a.renderRunecrafting(r,c));break;case"skilling_vendor":ge(e,s,t,Ee,Fe,(a,r,c)=>a.renderSkillingVendor(r,c));break;case"party":ge(e,s,t,Ce,Oe,(a,r,c)=>a.renderPartyAndPq(r,c));break;case"guild":ge(e,s,t,Ce,Oe,(a,r,c)=>a.renderGuild(r,c));break;case"friends":ge(e,s,t,Ce,Oe,(a,r,c)=>a.renderFriends(r,c));break;case"inspect":ge(e,s,t,Ce,Oe,(a,r,c)=>a.renderInspect(r,c));break;case"trade":ge(e,s,t,Ce,Oe,(a,r,c)=>a.renderTrade(r,c));break;case"codex":ge(e,s,t,He,Ye,(a,r,c)=>a.renderCodex(r,c));break;case"chat":ge(e,s,t,Ce,Oe,(a,r,c)=>a.renderChat(r,c));break;case"merchant":ot(e,t);break;case"settings":Is(e,t);break}}function $s(e,s,t){const a=e.equipment[s];if(!a){const p=ce(Ms[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${we[s]} (Empty)"
        aria-label="${we[s]} Empty"
      >
        <img src="${p}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${Ca[s]}</span>
      </button>`}const r=re[a.rarity],c=Ve(a);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${r.color}"
      style="border-color: ${t?"#ffe07d":r.color};"
      title="${l(a.name)}${a.upgradeLevel>0?` +${a.upgradeLevel}`:""} • ${l(c.label)}"
      aria-label="${l(a.name)} (${l(c.label)})"
    >
      <img src="${ce(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${ze(a,e.classId)}
      ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
    </button>`}function ja(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${we[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${we[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const a=re[t.rarity],r=Be(t),c=t.setId??le[t.templateId]?.setId,p=c?`<span class="set-tag-pill" style="color:${Me[c].color}">${l(Me[c].name)}</span>`:"";return{borderColor:a.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${a.color}99;">
          <img src="${ce(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${ze(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${a.color}">${l(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${a.color}">${a.label}</span>
            ${qe(t,e)}
            <span class="equip-slot-tag">${we[s]}</span>
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?l(t.description):ye(r)}</div>
      ${Ue(t,!0)}
      <div class="item-meta-pills">${ft(t)}${p}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Ht(e,s,t,a){const{html:r,borderColor:c}=ja(s.player,t),p=Ot.includes(t)?"right":"left";Aa("character",a,r,c,p,d=>{d.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{x("character")}),d.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("inventory")}),d.querySelector("[data-unequip]")?.addEventListener("click",()=>{x("character"),s.send({type:"unequip_slot",slot:t})})}),Te(e,"character")}function Na(e,s){const{player:t,compactPhone:a,characterSubTab:r}=s,c=Ls(t),p=et[t.classId],d=t.subClass?ke[t.subClass]:null,S=Cs(t),q=pa(t).length,y=ua(t),w=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${r==="gear"?" active":""}" data-char-subtab="gear">${H("sword_cross","px-icon-xs")} Gear &amp; Stats</button>
      <button type="button" class="talents-tab-btn${r==="style"?" active":""}" data-char-subtab="style">${H("sparkle","px-icon-xs")} Style &amp; Titles (${q}/${Et.length})</button>
    </div>
  `;if(r==="style"){b.activeEquipTooltipOwner==="character"&&x("character");const m=t.cosmetics?.hairStyle??"classic",o=t.cosmetics?.hairColor??"",i=t.cosmetics?.cloakTint??null,v=t.cosmetics?.titleId??null,E=ga.map(n=>`<button type="button" class="style-chip-btn${m===n.id?" active":""}" data-cosmetic-hair-style="${n.id}">${l(n.label)}</button>`).join(""),P=ba.map(n=>`<button type="button" class="style-swatch-btn${o===n.hex?" active":""}" data-cosmetic-hair-color="${n.hex??""}" style="background:${n.hex??"#666"};" title="Hair: ${l(n.label)}" aria-label="${l(n.label)}"></button>`).join(""),g=fa.map(n=>`<button type="button" class="style-swatch-btn${(i??"")===(n.hex??"")?" active":""}${n.hex?"":" is-reset"}" data-cosmetic-cloak="${n.hex??""}" style="${n.hex?`background:${n.hex};`:""}" title="Cloak Dye: ${l(n.label)}" aria-label="${l(n.label)}">${n.hex?"":"↺"}</button>`).join(""),I=[`<button type="button" class="title-badge-btn${v?"":" active"}" data-cosmetic-title="">No Title</button>`,...Et.map(n=>{const h=n.isUnlocked(t),A=v===n.id;return`
          <button
            type="button"
            class="title-badge-btn${A?" active":""}${h?"":" is-locked"}"
            data-cosmetic-title="${n.id}"
            ${h?"":"disabled"}
            style="${h?`border-color:${n.badgeColor}66;`:""}"
            title="${l(h?`${n.label} — Tap to display above your hero`:`Locked: ${n.unlockHint}`)}"
          >
            <span style="color:${h?n.badgeColor:"var(--ink-muted)"}; font-weight:700;">${h?`«${l(n.label)}»`:`${H("lock","px-icon-xs")} ${l(n.label)}`}</span>
            <small>${h?A?"Equipped ✓":"Equip":l(n.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${w}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${l(t.name)}</strong>
          <div class="item-stats-line">${y?`<span style="color:${y.badgeColor}; font-weight:700;">«${l(y.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${E}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${P}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${g}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${q}/${Et.length})</h3>
        <div class="titles-grid">${I}</div>
      </div>
    `;const k=e.querySelector("#paper-doll-canvas");k&&pt(k,t),e.querySelectorAll("[data-char-subtab]").forEach(n=>{n.addEventListener("click",()=>{s.onSetCharacterSubTab(n.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(n=>{n.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:n.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(n=>{n.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:n.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:h||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:h||null})})});return}!a&&b.activeEquipTooltipOwner==="character"&&x("character");const M=a?Ot.map(m=>$s(t,m,b.inspectedEquipSlot===m)).join(""):Ot.map(m=>vs(t,m)).join(""),J=a?gs.map(m=>$s(t,m,b.inspectedEquipSlot===m)).join(""):gs.map(m=>vs(t,m)).join(""),O=c.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${c.activeSets.map(m=>{const i=Me[m.id].tiers.map(v=>`<span class="set-tier-chip ${m.equippedCount>=v.pieces?"active":"inactive"}">(${v.pieces}pc) ${l(v.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${m.color}">${l(m.name)} (${m.equippedCount}/${m.totalPieces})</strong>
                    <div class="set-tier-chips">${i}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",N=ut.map(m=>`<div class="stat-box"><span>${gt[m].label}</span><strong>${S[m]}</strong></div>`).join(""),F=["Bossing","Farming","Skilling"],f=(m,o)=>{const i=t.loadouts?.[m]??null,v=i?.name??F[m]??`Set ${m+1}`;b.inspectedLoadoutSlot=m;const E=i?.equipmentNames?Object.entries(i.equipmentNames).filter(([,k])=>!!k):[],P=E.length>0?E.map(([k,n])=>`<div class="loadout-tt-row"><span>${l(we[k]??k)}</span><strong>${l(n)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',g=i?.actionBars?.length??0,I=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${m+1}: ${l(v)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${P}</div>
      ${g>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${g} action bar${g===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${l(v)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${i?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${i?"Save &amp; Rename":"Save Current"}</button>
        ${i?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;Le({owner:"character",key:`loadout:${m}`,anchorEl:o,html:I,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${m+1}`,bindEvents:k=>{k.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("character")}),k.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{x("character"),s.send({type:"apply_loadout",slot:m})});const n=k.querySelector("#btn-loadout-tt-save");n?.addEventListener("click",()=>{const A=k.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(i&&n.dataset.confirmed!=="1"){n.dataset.confirmed="1",n.textContent="Confirm Overwrite?",n.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:m,name:A||void 0})});const h=k.querySelector("#btn-loadout-tt-delete");h?.addEventListener("click",()=>{if(h.dataset.confirmed!=="1"){h.dataset.confirmed="1",h.textContent="Confirm Delete?";return}x("character"),s.send({type:"delete_loadout",slot:m})})}})},$=Array.from({length:va},(m,o)=>{const i=t.loadouts?.[o]??null,v=i?.name??F[o]??`Set ${o+1}`,E=i?Object.keys(i.equipmentIds??{}).length:0,P=b.activeEquipTooltipOwner==="character"&&b.inspectedLoadoutSlot===o;return`
      <div class="loadout-slot-card${i?" is-saved":""}${P?" is-selected":""}">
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
            <strong class="loadout-slot-name">${l(v)}</strong>
          </div>
          <div class="loadout-slot-count">${i?`${E} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${o}" ${i?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${o}" data-has-preset="${i?"1":"0"}" title="${i?"Overwrite saved gear & action bars in slot "+(o+1):"Save current worn gear & action bars into slot "+(o+1)}">Save</button>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${w}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${a?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${M}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${l(t.guildTag)}]</span> `:""}${l(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level} ${d?`<span style="color:${d.color}; font-weight:700;">${l(d.name)}</span>`:rt(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${l(p.name)} path)</span>`:l(p.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${fs(Pe.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${J}</div>
        </div>
      </div>
      <div class="char-landscape-right">
        ${O}
        <div>
          <div class="stats-summary">
            <div class="stat-box"><span>${t.classId==="wizard"?"MAGIC":"ATTACK"}</span><strong>${t.classId==="wizard"?c.magicPower:c.attackPower}</strong></div>
            <div class="stat-box"><span>DEFENSE</span><strong>${c.defense}</strong></div>
            <div class="stat-box"><span>CRIT</span><strong>${c.critChance}%</strong></div>
            <div class="stat-box"><span>${t.classId==="knight"?"MELEE LV":t.classId==="wizard"?"MAGIC LV":"DIST LV"}</span><strong>Lv.${c.primarySkillLevel}</strong></div>
          </div>
        </div>
        <div class="char-core-strip">
          <div class="stats-summary">${N}</div>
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
  `;const C=e.querySelector("#paper-doll-canvas");if(C&&pt(C,t),e.querySelectorAll("[data-char-subtab]").forEach(m=>{m.addEventListener("click",()=>{s.onSetCharacterSubTab(m.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",m=>{const o=Ta(t.classId),i=o.indexOf(Pe.pose);Pe.pose=o[(i+1)%o.length],m.currentTarget.textContent=`Pose: ${fs(Pe.pose)}`,C&&pt(C,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Pe.flip=!Pe.flip,C&&pt(C,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(m=>{m.addEventListener("click",o=>{o.stopPropagation();const i=m.dataset.inspectSlot;if(b.inspectedEquipSlot===i&&b.activeEquipTooltipOwner==="character"){x("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(v=>{const E=v===m;v.classList.toggle("is-selected",E),E?v.style.borderColor="#ffe07d":v.dataset.baseBorderColor?v.style.borderColor=v.dataset.baseBorderColor:v.style.removeProperty("border-color")}),b.inspectedEquipSlot=i,Ht(e,s,i,m)})}),a&&b.inspectedEquipSlot&&b.activeEquipTooltipOwner==="character"){const m=e.querySelector(`[data-inspect-slot="${b.inspectedEquipSlot}"]`);if(m){const o=m.getBoundingClientRect();o.width>0&&o.height>0?Ht(e,s,b.inspectedEquipSlot,m):requestAnimationFrame(()=>{b.inspectedEquipSlot&&m.isConnected&&Ht(e,s,b.inspectedEquipSlot,m)})}else x("character")}e.querySelectorAll("[data-unequip]").forEach(m=>{m.addEventListener("click",()=>s.send({type:"unequip_slot",slot:m.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{x("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(m=>{m.addEventListener("click",()=>{const o=Number(m.dataset.inspectLoadout);Number.isFinite(o)&&(b.activeEquipTooltipOwner==="character"&&b.activeEquipTooltipKey===`loadout:${o}`?x("character"):f(o,m))})}),e.querySelectorAll("[data-save-loadout]").forEach(m=>{m.addEventListener("click",()=>{const o=Number(m.dataset.saveLoadout);if(Number.isFinite(o)){if(m.dataset.hasPreset==="1"&&m.dataset.confirmed!=="1"){m.dataset.confirmed="1",m.textContent="Overwrite?",m.classList.add("btn-danger");return}x("character"),s.send({type:"save_loadout",slot:o})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(m=>{m.addEventListener("click",()=>{const o=Number(m.dataset.applyLoadout);Number.isFinite(o)&&(x("character"),s.send({type:"apply_loadout",slot:o}))})})}function me(e,s){const{player:t,compactPhone:a,isBankOpen:r}=s,[c,p]=Ct(t),d=le[c],S=le[p],q=is(t,c),y=is(t,p),w=t.questItems??[],M=b.bagSearchQuery.trim().toLowerCase(),J=b.bagSubTab,O=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${J==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${J==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Backpack</span>
        <span class="bag-inv-tab-pill">${t.inventory.length}/${We}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${J==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${J==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${H("scroll","px-icon-xs")} Quest Items</span>
        ${w.length>0?`<span class="bag-inv-tab-pill">${w.length}</span>`:""}
      </button>
    </div>
  `,N=()=>{e.querySelectorAll("[data-bag-subtab]").forEach($=>{$.addEventListener("click",()=>{const C=$.dataset.bagSubtab;!C||C===b.bagSubTab||(b.bagSubTab=C,x("inventory"),me(e,s))})})};if(J==="quest"){const $=w.filter(i=>M?i.name.toLowerCase().includes(M)||i.description.toLowerCase().includes(M):!0),C=(i,v)=>{const E=i.quantity>1?` ×${i.quantity}`:"",P=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${ce(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${l(i.name)}${E}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${l(i.description)}</div>
      `;b.inspectedBagItemId=null,b.inspectedQuestPouchId=i.id,Le({owner:"inventory",key:`qp:${i.id}`,anchorEl:v,html:P,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:i.name,bindEvents:g=>{g.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")})}})},m=w.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:$.length===0?`<div class="quest-inv-empty">No quest items match "${l(b.bagSearchQuery)}".</div>`:a||r?`<div class="compact-icon-grid">${$.map(i=>{const v=b.inspectedQuestPouchId===i.id&&b.activeEquipTooltipOwner==="inventory";return`
                    <button
                      type="button"
                      class="compact-icon-tile${v?" is-selected":""}"
                      data-inspect-qp="${i.id}"
                      data-tt-anchor="1"
                      data-tt-owner="inventory"
                      data-base-border-color="#d6a84c"
                      style="border-color:${v?"#ffe07d":"#d6a84c"};"
                      title="${l(i.name)} • Quest Item (Cannot be banked)"
                      aria-label="${l(i.name)} (Quest Item)"
                    >
                      <img src="${ce(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:""}
                    </button>`}).join("")}</div>`:`<div class="quest-inv-list">${$.map(i=>`
                    <div class="quest-inv-card" title="${l(i.description)}">
                      <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                        <img src="${ce(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      </div>
                      <div class="quest-inv-card-body">
                        <div class="quest-inv-card-head">
                          <strong>${l(i.name)}${i.quantity>1?` ×${i.quantity}`:""}</strong>
                          <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                        </div>
                        <div class="quest-inv-card-desc">${l(i.description)}</div>
                      </div>
                    </div>`).join("")}</div>`;e.innerHTML=`
      ${O}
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
          value="${l(b.bagSearchQuery)}"
          aria-label="Search Quest Items"
        />
        ${b.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${m}
    `,N(),Te(e,"inventory");const o=e.querySelector("#bag-search-input");if(o?.addEventListener("input",()=>{const i=o.selectionStart??o.value.length;b.bagSearchQuery=o.value,x("inventory"),me(e,s);const v=e.querySelector("#bag-search-input");v&&(v.focus(),v.setSelectionRange(i,i))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{b.bagSearchQuery="",x("inventory"),me(e,s)}),e.querySelectorAll("[data-inspect-qp]").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.inspectQp;if(b.activeEquipTooltipOwner==="inventory"&&b.activeEquipTooltipKey===`qp:${v}`){x("inventory");return}const E=w.find(P=>P.id===v);E&&C(E,i)})}),b.activeEquipTooltipOwner==="inventory"&&b.inspectedQuestPouchId){const i=w.find(E=>E.id===b.inspectedQuestPouchId),v=i?e.querySelector(`[data-inspect-qp="${i.id}"]`):null;i&&v?C(i,v):x("inventory")}return}const F=($,C)=>{if($.kind==="quest")return!1;if(C&&b.bagRarityFilter!=="all"){const m=rs.indexOf(b.bagRarityFilter);if(rs.indexOf($.rarity)<m)return!1}return M?$.name.toLowerCase().includes(M)||$.description.toLowerCase().includes(M)||$.rarity.toLowerCase().includes(M):!0};if(r){const $=s.bankVaultTab==="shared",C=new Set(t.inventory.filter(g=>!g.locked&&g.kind!=="quest").map(g=>g.id));for(const g of Array.from(pe))C.has(g)||pe.delete(g);const m=(g,I)=>{const k=re[g.rarity],n=g.kind==="equipment"?Be(g):{},h=g.kind==="equipment"?ye(n):l(g.description),A=g.quantity>1?` ×${g.quantity}`:"",G=g.upgradeLevel>0?` +${g.upgradeLevel}`:"",B=g.kind==="equipment"&&g.slot?Qe(t,n,g.slot,!0):"",Q=Math.max(1,Math.min(g.quantity,Se.get(`bag:${g.id}`)??g.quantity));Se.set(`bag:${g.id}`,Q);const j=$?Ze(g,Q):0,Y=!$||t.gold>=j,z=`
        <div class="equip-tooltip-head">
          ${he(g.templateId,g.rarity,{upgradeLevel:g.upgradeLevel,quantity:g.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${k.color}">${g.locked?`${H("lock","px-icon-xs")} `:""}${l(g.name)}${G}${A}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${qe(g,t)}
              <span class="item-rarity-pill" style="color:${k.color}">${k.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${h}</div>
        ${B}
        ${Ue(g,!0)}
        ${g.locked?"":Bs(g.quantity,Q)}
        ${$&&!g.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${Y?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${j}g</strong>${Y?"":` (Have ${t.gold}g)`}</div>`:""}
        ${g.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${g.id}">${H("unlock","px-icon-xs")} Unlock</button>
               </div>`:$?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${g.id}" ${Y?"":"disabled"}>
                     Send${g.quantity>1?` ×${Q}`:""} to Shared Vault (-${j}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${g.id}">Deposit${g.quantity>1?` ×${Q}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${g.id}" title="Lock item so Deposit All keeps it safe">${H("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;Le({owner:"inventory",key:`bank-bag:${g.id}`,anchorEl:I,html:z,borderColor:k.color,preferredSide:"vertical",ariaLabel:g.name,highlightAnchor:!!(g.locked||$),bindEvents:ee=>{let se=Q;const W=Z=>{if(se=Math.max(1,Math.min(g.quantity,Z)),Se.set(`bag:${g.id}`,se),ee.querySelectorAll("[data-split-qty]").forEach(_=>{_.classList.toggle("active",Number(_.dataset.splitQty)===se)}),$){const _=Ze(g,se),U=t.gold>=_,T=ee.querySelector("[data-tt-fee-line]");T&&(T.style.color=U?"#fde68a":"#fca5a5",T.innerHTML=`${H("coin","px-icon-xs")} Account Transfer Fee: <strong>${_}g</strong>${U?"":` (Have ${t.gold}g)`}`);const R=ee.querySelector("[data-tt-shared-deposit]");R&&(R.disabled=!U,R.textContent=`Send${g.quantity>1?` ×${se}`:""} to Shared Vault (-${_}g)`)}else{const _=ee.querySelector("[data-tt-deposit]");_&&(_.textContent=`Deposit${g.quantity>1?` ×${se}`:""}`)}};ee.querySelectorAll("[data-split-qty]").forEach(Z=>{Z.addEventListener("click",()=>{W(Number(Z.dataset.splitQty))})}),ee.querySelector("[data-close-tt]")?.addEventListener("click",()=>{pe.delete(g.id),x("inventory"),me(e,s)}),ee.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{pe.delete(g.id),Se.delete(`bag:${g.id}`),x("inventory"),s.send({type:"bank_deposit",itemId:g.id,quantity:se})}),ee.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{pe.delete(g.id),Se.delete(`bag:${g.id}`),x("inventory"),s.send({type:"shared_bank_deposit",itemId:g.id,quantity:se})}),ee.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{pe.delete(g.id),x("inventory"),s.send({type:"toggle_lock_item",itemId:g.id})})}})},o=t.inventory.filter(g=>F(g,!1)),i=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':o.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${l(b.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${o.map(g=>{const I=re[g.rarity],k=Ve(g),n=!$&&pe.has(g.id),h=$?` • Transfer Fee ${Ze(g,g.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${n?" is-bank-picked":""}${g.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${g.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${I.color}"
                    style="border-color:${n?"#4ade80":I.color};"
                    title="${l(g.name)} • ${l(k.label)}${h}${g.locked?" (Locked)":""}"
                    aria-label="${l(g.name)} (${l(k.label)})"
                  >
                    <img src="${ce(g.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${n?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${g.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${g.upgradeLevel>0?`<span class="compact-tile-upg">+${g.upgradeLevel}</span>`:""}
                    ${g.quantity>1?`<span class="compact-tile-qty">×${g.quantity}</span>`:ze(g,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,v=pe.size,E=C.size;e.innerHTML=`
      ${O}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${$?"Shared Vault Transfer":"Banking Mode"}</span>
        <span class="bank-mode-meta">${t.inventory.length}/${We} • ${$?`${H("coin","px-icon-xs")} ${t.gold}g (Fee per item)`:`${H("lock","px-icon-xs")} Locked kept safe`}</span>
      </div>
      <div class="bag-search-bar">
        <input
          id="bag-search-input"
          class="bag-search-input"
          type="text"
          placeholder="Search backpack..."
          value="${l(b.bagSearchQuery)}"
          aria-label="Search Backpack"
        />
        ${b.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${i}
      ${$?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${v>0?`<strong>${v}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${v>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${v===0?"disabled":""}>
                   ${v>0?`Deposit (${v})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${E===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${E})
                 </button>
               </div>
             </div>`}
    `,N(),Te(e,"inventory");const P=e.querySelector("#bag-search-input");if(P?.addEventListener("input",()=>{const g=P.selectionStart??P.value.length;b.bagSearchQuery=P.value,x("inventory"),me(e,s);const I=e.querySelector("#bag-search-input");I&&(I.focus(),I.setSelectionRange(g,g))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{b.bagSearchQuery="",x("inventory"),me(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(g=>{g.addEventListener("click",()=>{const I=g.dataset.bankBagTile,k=t.inventory.find(A=>A.id===I);if(!k)return;if($||k.locked){b.activeEquipTooltipOwner==="inventory"&&b.activeEquipTooltipKey===`bank-bag:${I}`?x("inventory"):m(k,g);return}pe.has(I)?pe.delete(I):pe.add(I);const n=e.closest(".rpg-window-scroll"),h=n?.scrollTop??0;if(me(e,s),n&&(n.scrollTop=h),pe.size===1){const[A]=Array.from(pe),G=t.inventory.find(Q=>Q.id===A),B=e.querySelector(`[data-bank-bag-tile="${A}"]`);G&&B&&m(G,B)}else x("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{pe.clear(),x("inventory"),me(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const g=Array.from(pe);g.length!==0&&(pe.clear(),x("inventory"),g.length===1?s.send({type:"bank_deposit",itemId:g[0]}):s.send({type:"bank_deposit_batch",itemIds:g}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{pe.clear(),x("inventory"),s.send({type:"bank_deposit_all"})}),b.activeEquipTooltipOwner==="inventory"&&b.activeEquipTooltipKey?.startsWith("bank-bag:")){const g=b.activeEquipTooltipKey.slice(9),I=t.inventory.find(n=>n.id===g),k=I?e.querySelector(`[data-bank-bag-tile="${g}"]`):null;I&&k&&($||I.locked||pe.size===1)?m(I,k):x("inventory")}return}if(a){const $=(i,v)=>{const E=re[i.rarity],P=i.kind==="equipment"?Be(i):{},g=i.kind==="equipment"?ye(P):l(i.description),I=i.quantity>1?` ×${i.quantity}`:"",k=i.upgradeLevel>0?` +${i.upgradeLevel}`:"",n=i.kind==="tool"?"Tool • Weapon":E.label,h=le[i.templateId],A=i.kind==="consumable"&&!!(h?.healHp||h?.healMp||h?.foodBuff),G=A&&c===i.templateId,B=A&&p===i.templateId,Q=i.reqStats??h?.reqStats,j=tt(t,i),Y=j.ok&&i.kind==="equipment"&&Q?`<div class="item-req-line met">Req: ${ut.filter(T=>(Q[T]??0)>0).map(T=>`${Q[T]} ${gt[T].label}`).join(" • ")} ✓</div>`:"",z=j.ok?Y:j.reasons.map(T=>`<div class="item-req-line unmet">! ${l(T)}</div>`).join(""),ee=i.setId??h?.setId,se=ee?`<span class="set-tag-pill" style="color:${Me[ee].color}">${l(Me[ee].name)} Set</span>`:"",W=ft(i),Z=i.kind==="equipment"&&i.slot?Qe(t,P,i.slot,!0):"",_=j.isEquippable,U=`
        <div class="equip-tooltip-head">
          ${he(i.templateId,i.rarity,{upgradeLevel:i.upgradeLevel,quantity:i.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${E.color}">${i.locked?`${H("lock","px-icon-xs")} `:""}${l(i.name)}${k}${I}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${qe(i,t)}
              <span class="item-rarity-pill" style="color:${E.color}">${n}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${g}</div>
        ${Z}
        ${Ue(i,!1)}
        ${z}
        ${W||se?`<div class="item-meta-pills">${W}${se}</div>`:""}
        <div class="equip-tooltip-actions">
          ${_?`<button type="button" class="btn-primary btn-xs${j.ok?"":" is-equip-blocked"}" data-equip="${i.id}">Equip</button>`:""}
          ${i.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${i.id}">Use</button>`:""}
          ${A?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${G?" is-bound":""}" data-bind-quick="0:${i.templateId}">${G?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${A?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${B?" is-bound":""}" data-bind-quick="1:${i.templateId}">${B?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${i.locked?" is-locked":""}" data-toggle-lock="${i.id}" title="${i.locked?"Unlock item":"Lock item to prevent selling or trading"}">${i.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${i.id}" ${i.locked?'disabled title="Unlock item first"':""}>Sell (${i.sellValue+i.upgradeLevel*15}g)</button>
        </div>
      `;b.inspectedQuestPouchId=null,b.inspectedBagItemId=i.id,Le({owner:"inventory",key:`bag:${i.id}`,anchorEl:v,html:U,borderColor:E.color,preferredSide:"left",ariaLabel:i.name,bindEvents:T=>{T.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{x("inventory")}),T.querySelector("[data-equip]")?.addEventListener("click",()=>{const R=tt(t,i);if(!R.ok){bs(i,R.reasons);return}x("inventory"),s.send({type:"equip_item",itemId:i.id})}),T.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:i.id})}),T.querySelectorAll("[data-bind-quick]").forEach(R=>{R.addEventListener("click",()=>{const[ae,D]=R.dataset.bindQuick.split(":"),V=Number(ae),K=[...Ct(t)];(V===0||V===1)&&(K[V]=D,s.send({type:"set_quick_consumables",slots:K}))})}),T.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:i.id})}),T.querySelector("[data-sell]")?.addEventListener("click",()=>{x("inventory"),s.send({type:"sell_item",itemId:i.id})})}})},C=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${l(b.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${b.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(i=>{const v=i==="all"?"All":`${re[i].label}+`;return`<button type="button" class="bag-rarity-pill${b.bagRarityFilter===i?" active":""}" data-bag-rarity-filter="${i}">${v}</button>`}).join("")}
        </div>
      </div>
    `,m=t.inventory.filter(i=>F(i,!0)),o=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':m.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No backpack items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${m.map(i=>{const v=re[i.rarity],E=le[i.templateId],P=Ve(i),g=i.kind==="consumable"&&!!(E?.healHp||E?.healMp||E?.foodBuff),I=g&&c===i.templateId?"Q":g&&p===i.templateId?"E":"",k=tt(t,i),n=k.isEquippable&&!k.ok,h=b.inspectedBagItemId===i.id&&b.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${h?" is-selected":""}${i.locked?" is-item-locked":""}"
                    data-inspect-bag="${i.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${v.color}"
                    style="border-color:${h?"#ffe07d":v.color};"
                    title="${l(i.name)} • ${l(P.label)}${i.locked?" (Locked)":""}"
                    aria-label="${l(i.name)} (${l(P.label)})"
                  >
                    <img src="${ce(i.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${I?`<span class="compact-tile-key">${I}</span>`:n?'<span class="compact-tile-warn">!</span>':""}
                    ${i.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                    ${i.upgradeLevel>0?`<span class="compact-tile-upg">+${i.upgradeLevel}</span>`:""}
                    ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:ze(i,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${O}
      <div class="compact-quick-bar">
        <div class="compact-quick-pill" title="${l(d?.name??c)}">
          <span class="quick-slot-key">Q</span>
          <img src="${ce(c)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${q}</strong>
        </div>
        <div class="compact-quick-pill" title="${l(S?.name??p)}">
          <span class="quick-slot-key">E</span>
          <img src="${ce(p)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${y}</strong>
        </div>
        <span class="gold-pill" style="margin-left:auto;">${t.gold}g</span>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length}/${We})${t.inventory.length>=We?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${it(t,!0)}
        </div>
        ${C}
        ${nt(t)}
        ${o}
      </div>
    `,Te(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.inspectBag;if(b.activeEquipTooltipOwner==="inventory"&&b.activeEquipTooltipKey===`bag:${v}`){x("inventory");return}const E=t.inventory.find(P=>P.id===v);E&&$(E,i)})}),b.activeEquipTooltipOwner==="inventory"&&b.inspectedBagItemId){const i=t.inventory.find(E=>E.id===b.inspectedBagItemId),v=i?e.querySelector(`[data-inspect-bag="${i.id}"]`):null;i&&v?$(i,v):x("inventory")}}else{const $=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${l(b.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${b.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(o=>{const i=o==="all"?"All":`${re[o].label}+`;return`<button type="button" class="bag-rarity-pill${b.bagRarityFilter===o?" active":""}" data-bag-rarity-filter="${o}">${i}</button>`}).join("")}
        </div>
      </div>
    `,C=t.inventory.filter(o=>F(o,!0)),m=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':C.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':C.map(o=>{const i=re[o.rarity],v=o.kind==="equipment"?Be(o):{},E=o.kind==="equipment"?ye(v):l(o.description),P=o.quantity>1?` ×${o.quantity}`:"",g=o.upgradeLevel>0?` +${o.upgradeLevel}`:"",I=o.kind==="tool"?"Tool • Weapon":i.label,k=le[o.templateId],n=o.kind==="consumable"&&!!(k?.healHp||k?.healMp||k?.foodBuff),h=n&&c===o.templateId,A=n&&p===o.templateId,G=o.reqStats??k?.reqStats,B=tt(t,o),Q=B.ok&&o.kind==="equipment"&&G?`<div class="item-req-line met">Req: ${ut.filter(Z=>(G[Z]??0)>0).map(Z=>`${G[Z]} ${gt[Z].label}`).join(" • ")} ✓</div>`:"",j=B.ok?Q:B.reasons.map(Z=>`<div class="item-req-line unmet">! ${l(Z)}</div>`).join(""),Y=o.setId??k?.setId,z=Y?`<span class="set-tag-pill" style="color:${Me[Y].color}">${l(Me[Y].name)} Set</span>`:"",ee=ft(o),se=o.kind==="equipment"&&o.slot?Qe(t,v,o.slot,!1):"",W=B.isEquippable;return`
                  <div class="item-card item-card-with-sprite${o.locked?" item-card-locked":""}" style="border-color: ${i.color}44">
                    ${he(o.templateId,o.rarity,{upgradeLevel:o.upgradeLevel,quantity:o.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${i.color}">${o.locked?`${H("lock","px-icon-xs")} `:""}${l(o.name)}${g}${P}</span>
                        <span class="item-card-pills">
                          ${qe(o,t)}
                          <span class="item-rarity-pill" style="color: ${i.color}">${I}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${E}</div>
                      ${se}
                      ${Ue(o)}
                      ${j}
                      ${ee||z?`<div class="item-meta-pills">${ee}${z}</div>`:""}
                      <div class="item-actions">
                        ${W?`<button type="button" class="btn-secondary${B.ok?"":" is-equip-blocked"}" data-equip="${o.id}">Equip</button>`:""}
                        ${o.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${o.id}">Use</button>`:""}
                        ${n?`<button type="button" class="btn-secondary btn-bind-slot${h?" is-bound":""}" data-bind-quick="0:${o.templateId}">${h?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${n?`<button type="button" class="btn-secondary btn-bind-slot${A?" is-bound":""}" data-bind-quick="1:${o.templateId}">${A?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${o.locked?" is-locked":""}" data-toggle-lock="${o.id}" title="${o.locked?"Unlock item":"Lock item to protect from selling & trading"}">${o.locked?`${H("lock","px-icon-xs")} Locked`:`${H("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${o.id}" ${o.locked?'disabled title="Unlock item first"':""}>Sell (${o.sellValue+o.upgradeLevel*15}g)</button>
                      </div>
                    </div>
                  </div>`}).join("");e.innerHTML=`
      ${O}
      <div class="quick-slots-card">
        <div class="quick-slots-head">
          <span class="section-heading" style="margin:0;">Quick Consumable Slots (HUD Q / E)</span>
          <span class="quick-slots-hint">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
        </div>
        <div class="quick-slots-grid">
          <div class="quick-slot-chip">
            <span class="quick-slot-key">Q</span>
            <img src="${ce(c)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${l(d?.name??c)}</strong>
              <span>Owned: ×${q}</span>
            </div>
          </div>
          <div class="quick-slot-chip">
            <span class="quick-slot-key">E</span>
            <img src="${ce(p)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${l(S?.name??p)}</strong>
              <span>Owned: ×${y}</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length} / ${We})${t.inventory.length>=We?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${it(t,!1)}
        </div>
        ${$}
        ${nt(t)}
        <div style="display:flex; flex-direction:column; gap:7px;">${m}</div>
      </div>
    `}N();const f=e.querySelector("#bag-search-input");f?.addEventListener("input",()=>{const $=f.selectionStart??f.value.length;b.bagSearchQuery=f.value,x("inventory"),me(e,s);const C=e.querySelector("#bag-search-input");C&&(C.focus(),C.setSelectionRange($,$))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{b.bagSearchQuery="",x("inventory"),me(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach($=>{$.addEventListener("click",()=>{const C=$.dataset.bagRarityFilter;C&&(b.bagRarityFilter=C,x("inventory"),me(e,s))})}),bt(e,s,()=>me(e,s)),e.querySelectorAll("[data-toggle-lock]").forEach($=>{$.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:$.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach($=>{$.addEventListener("click",()=>{const C=$.dataset.equip,m=t.inventory.find(o=>o.id===C);if(m){const o=tt(t,m);if(!o.ok){bs(m,o.reasons);return}}s.send({type:"equip_item",itemId:C})})}),e.querySelectorAll("[data-use]").forEach($=>{$.addEventListener("click",()=>s.send({type:"use_item",itemId:$.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach($=>{$.addEventListener("click",()=>{const[C,m]=$.dataset.bindQuick.split(":"),o=Number(C),i=[...Ct(t)];(o===0||o===1)&&(i[o]=m,s.send({type:"set_quick_consumables",slots:i}))})}),e.querySelectorAll("[data-sell]").forEach($=>{$.addEventListener("click",()=>s.send({type:"sell_item",itemId:$.dataset.sell}))})}function Ts(e,s){const{player:t,compactPhone:a}=s,r=[];for(const f of Object.values(t.equipment))f&&r.push({item:f,equipped:!0});for(const f of t.inventory)f.kind==="equipment"&&r.push({item:f,equipped:!1});const c=t.inventory.find(f=>f.templateId==="starlight_stone")?.quantity??0,p=t.inventory.find(f=>f.templateId==="safe_charm")?.quantity??0,d=r.find(f=>f.item.id===s.selectedForgeItemId)?.item??r[0]?.item??null,S=d?Zs(d.upgradeLevel):null,q=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${l(s.lastUpgradeResult.message)}</div>`:"",y=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${l(s.lastScrollResult.message)}</div>`:"";let w='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',M="";if(d){const f=re[d.rarity],$=Be(d),C=S?Be({...d,upgradeLevel:d.upgradeLevel+1}):$,m=le[d.templateId],o=typeof d.scrollSlotsRemaining=="number"?d.scrollSlotsRemaining:m?_s(m):5,i=d.scrollSuccesses??0,v=S!==null&&t.gold>=S.goldCost&&c>=S.stoneCost;w=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${he(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,compact:a,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${f.color}; font-size:${a?"0.84rem":"0.95rem"};">
                ${l(d.name)} +${d.upgradeLevel} ${S?`→ +${S.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${qe(d,t)}
                <span class="item-rarity-pill" style="color:${f.color}">${f.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${ye($)}</div>
            ${S?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${S.targetLevel}):</strong> ${ye(C)}</div>`:""}
            ${d.slot&&t.equipment[d.slot]?.id!==d.id?Qe(t,$,d.slot,a):""}
            ${Ue(d,a)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${o}${i>0?` • Passed ×${i}`:""}</span>
              ${d.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${d.imbuedRune.color}; color:${d.imbuedRune.color};">◆ ${l(d.imbuedRune.name)} (${ye(d.imbuedRune.stats)})</span>`:""}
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
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${p<1?"disabled":""} />
                  Use Warding Charm (${p} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${v?"":"disabled"}>
            Temper to +${S.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${ea}) Achieved!</div>`}
        ${(()=>{const P=d.slot?t.equipment[d.slot]?.id===d.id:!1,g=d.rarity==="rare"||d.rarity==="epic"||d.rarity==="mythic",I=g&&t.gold>=_t&&c>=1,k=P?null:ta(d),n=!!(k&&!d.locked),h=Ne===d.id,A=t.skills?.runecrafting?.level??1,G=Object.values(sa).map(Q=>{const j=t.inventory.find(z=>z.templateId===Q.templateId)?.quantity??0,Y=j>0&&A>=Q.reqRunecraftingLevel&&t.gold>=wt;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${Q.templateId}" ${Y?"":"disabled"} title="${l(Q.summary)} • Requires Runecrafting Lv.${Q.reqRunecraftingLevel} & ${wt}g">
                ◆ ${l(Q.name)} (×${j})
              </button>`}).join(""),B=k?`+${k.stones} Stone${k.stones===1?"":"s"}, +${k.essence} Essence, +${k.gold}g`:P?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${I?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${_t}g (+35 Smithing XP)">
                  ${H("hammer","px-icon-xs")} Reforge (${_t}g + 1 Stone)
                </button>
                <button type="button" class="${h?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${n?"":"disabled"} title="${l(B)}${d.locked?" (Unlock item first)":""}">
                  ${H("sparkle","px-icon-xs")} ${d.locked?"Locked (Salvage)":h&&k?`Confirm Salvage (${k.stones}S / ${k.essence}E / ${k.gold}g)`:k?`Salvage (+${k.stones} Stone, +${k.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${G}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${g?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${l(B)}. Rune Imbues cost ${wt}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const E=(P,g)=>{const I=le[P],k=I?.scrollSpec;if(!I||!k)return;const n=t.inventory.find(Q=>Q.templateId===P)?.quantity??0,h=!k.targetSlots||(d.slot?k.targetSlots.includes(d.slot):!1),A=h&&o>0&&n>0,G=re[I.defaultRarity??"common"];b.inspectedForgeScrollId=P;const B=`
        <div class="equip-tooltip-head">
          ${he(I.id,I.defaultRarity??"common",{quantity:n>0?n:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${G.color}">${l(I.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(k.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${n}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${ye(k.stats)}${k.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${h?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${k.targetSlots?.join("/")}</div>`}
        ${o<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${I.id}" ${A?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Le({owner:"forge",key:`forge-scroll:${P}`,anchorEl:g,html:B,borderColor:G.color,preferredSide:"right",ariaLabel:I.name,bindEvents:Q=>{Q.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("forge")}),Q.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const j=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:P,useSafeCharm:!!(j?.checked??s.useSafeCharm)})})}})};if(a){const P=Xt.map(g=>{const I=le[g],k=I?.scrollSpec;if(!I||!k)return"";const n=t.inventory.find(B=>B.templateId===g)?.quantity??0,h=!k.targetSlots||(d.slot?k.targetSlots.includes(d.slot):!1),A=re[I.defaultRarity??"common"],G=b.activeEquipTooltipOwner==="forge"&&b.inspectedForgeScrollId===g;return`
          <button
            type="button"
            class="compact-icon-tile${G?" is-selected":""}${!h||n===0?" is-dimmed":""}"
            data-inspect-scroll="${g}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${A.color}"
            style="border-color:${G?"#ffe07d":A.color};"
            title="${l(I.name)}"
          >
            <img src="${ce(I.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(k.successRate*100)}%</span>
            <span class="compact-tile-qty">×${n}</span>
          </button>`}).join("");M=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${o} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${p>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${p})
                </label>`:""}
          <div class="compact-icon-grid">${P}</div>
        </div>`}else{const P=Xt.map(g=>{const I=le[g],k=I?.scrollSpec;if(!I||!k)return"";const n=t.inventory.find(B=>B.templateId===g)?.quantity??0,h=!k.targetSlots||(d.slot?k.targetSlots.includes(d.slot):!1),A=h&&o>0&&n>0,G=re[I.defaultRarity??"common"];return`
          <div class="scroll-apply-card${h?"":" scroll-incompatible"}" style="border-color:${G.color}44;">
            ${he(I.id,I.defaultRarity??"common",{quantity:n>0?n:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${G.color}; font-size:0.77rem;">${l(I.name)}</strong>
                <span class="item-rarity-pill">${Math.round(k.successRate*100)}% • ×${n}</span>
              </div>
              <div class="item-stats-line">${ye(k.stats)}${k.destroyOnFailChance?` • ${H("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${h?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${k.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${g}" ${A?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");M=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${o} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${p>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${p} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${P}</div>
        </div>`}e.__openForgeScrollTooltip=E}const J=`
    <div>
      <h3 class="section-heading">${a?`Pick Gear (${r.length})`:`Select Equipment (${r.length})`}</h3>
      <div class="compact-icon-grid">
        ${r.map(({item:f,equipped:$})=>{const C=re[f.rarity],m=d?.id===f.id;return`
              <button
                type="button"
                class="compact-icon-tile${m?" is-selected":""}"
                data-pick-forge="${f.id}"
                style="border-color:${m?"#ffe07d":C.color};"
                title="${l(f.name)}${f.upgradeLevel>0?` +${f.upgradeLevel}`:""}${$?" (Equipped)":" (Bag)"}"
              >
                <img src="${ce(f.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${$?'<span class="compact-tile-key">EQ</span>':""}
                ${f.upgradeLevel>0?`<span class="compact-tile-upg">+${f.upgradeLevel}</span>`:""}
                ${ze(f,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${c}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${p}</strong></span>
    </div>
    ${q}
    ${y}
    ${J}
    ${w}
    ${M}
  `,Te(e,"forge");const O=e.querySelector("#forge-charm-toggle"),N=e.querySelector("#scroll-charm-toggle");O?.addEventListener("change",()=>s.onToggleSafeCharm(O.checked)),N?.addEventListener("change",()=>s.onToggleSafeCharm(N.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{d&&s.send({type:"upgrade_item",itemId:d.id,useSafeCharm:!!(O?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{d&&(Ne=null,s.send({type:"forge_reforge_item",itemId:d.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(d){if(Ne!==d.id){Ne=d.id,Ts(e,s);return}Ne=null,s.send({type:"forge_salvage_item",itemId:d.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(f=>{f.addEventListener("click",()=>{if(!d)return;Ne=null;const $=f.dataset.forgeImbue;$&&s.send({type:"forge_imbue_rune",itemId:d.id,runeTemplateId:$})})});const F=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(f=>{f.addEventListener("click",()=>{const $=f.dataset.inspectScroll;b.activeEquipTooltipOwner==="forge"&&b.activeEquipTooltipKey===`forge-scroll:${$}`?x("forge"):F?.($,f)})}),e.querySelectorAll("[data-apply-scroll]").forEach(f=>{f.addEventListener("click",()=>{if(!d)return;const $=f.dataset.applyScroll;$&&s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:$,useSafeCharm:!!(N?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(f=>{f.addEventListener("click",()=>{Ne=null,x("forge"),s.onSelectForgeItem(f.dataset.pickForge)})}),a&&b.activeEquipTooltipOwner==="forge"&&b.inspectedForgeScrollId&&F){const f=e.querySelector(`[data-inspect-scroll="${b.inspectedForgeScrollId}"]`);f?F(b.inspectedForgeScrollId,f):x("forge")}}const vt={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},at='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Ut(e,s){const{player:t,compactPhone:a,abilitiesTab:r}=s,c=et[t.classId],p=vt[t.classId],d=rt(t),S=t.subClass?ke[t.subClass]:null,q=Math.max(0,Math.floor(t.unspentSp??0)),y=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${r==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Abilities &amp; Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${r==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Ability Tree${q>0?` <span class="tab-badge">${q}</span>`:""}
      </button>
    </div>
  `;if(r==="tree"){Oa(e,s,y);return}b.activeEquipTooltipOwner==="spells"&&b.activeEquipTooltipKey?.startsWith("tree-node:")&&x("spells");const w=Ws(),M=qs(t.classId),J=Ks(t.classId,t.subClass),O=[...w,...M,...J],N=Ys(t),F=Xs(t),f=F?F.id:N.id,$=F?Re(F.id)??De(N.id):De(N.id),C=F?F.name:N.name,m=Nt(t.classId,t.subClass),o=_a(t),i=Math.max(0,Math.min(o.length-1,t.activeActionBar??0)),v=Math.max(0,Math.min(o.length-1,s.selectedActionBarIdx)),E=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),P=!!b.selectingMainAttackSlot,g=o[v]?.[E]??"",I=_=>{const U=_.jobTier??(_.classId==="beginner"?0:_.requiredSubClass?2:1);return U===1&&d<1?`1st Job (${c.name}) • Lv.${_.unlockLevel}`:U===2&&!t.subClass?`2nd Job • Lv.${ue}`:_.requiredSubClass&&_.requiredSubClass!==t.subClass?`${ke[_.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${_.unlockLevel}`},k=_=>_.jobTier===1&&d<1?`1st Job (${c.name}) • Lv.${_.unlockLevel}`:_.jobTier===2&&!t.subClass?`2nd Job • Lv.${ue}`:_.requiredSubClass&&_.requiredSubClass!==t.subClass?`${ke[_.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${_.unlockLevel}`,n=_=>_===0?"Starter":_===1?"1st Job":"2nd Job",h=_=>_.isSpammable?'<span class="spell-role-tag tag-spam">SPAM</span>':_.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':_.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':_.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",A=_=>_.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${ke[_.requiredSubClass].color}88; color:${ke[_.requiredSubClass].color}">${l(ke[_.requiredSubClass].name)}</span>`:"",G=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:m.filter(_=>_.jobTier===0),spells:w},{key:"job1",title:`1st Job — ${c.name}`,subtitle:`Lv.${fe}–29`,accent:c.accentColor,statusHtml:d>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=fe?`<span class="ab-job-pill is-ready-instructor" title="Visit ${l(p.name)} inside Valenhold's ${l(p.hall)} to advance!">Visit ${l(p.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${fe} Required</span>`,basicAttacks:m.filter(_=>_.jobTier===1),spells:M},{key:"job2",title:`2nd Job — ${S?S.name:"Specialization"}`,subtitle:`Lv.${ue}+`,accent:S?S.color:"#facc15",statusHtml:S?'<span class="ab-job-pill is-unlocked">Mastered</span>':d>=1&&t.level>=ue?`<span class="ab-job-pill is-ready-instructor" title="Visit ${l(p.name)} inside Valenhold's ${l(p.hall)} to choose your 2nd Job!">Visit ${l(p.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${ue} Required</span>`,basicAttacks:m.filter(_=>_.jobTier===2),spells:J}],B=(E+1)%3,Q=o.map((_,U)=>{const T=U===v,R=U===i,ae=(s.actionBarNames?.[U]??"").trim(),D=ae?`${U+1}·${ae}`:`Bar ${U+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${T?" is-selected":""}"
          data-select-bar-tab="${U}"
          title="${R?"Currently active in combat":`Edit Bar ${U+1}`}"
        >
          ${R?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${l(D)}</span>
        </button>`}).join(""),j=o[v]??["","",""],Y=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${P?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to slot any Basic Attack or Attack Ability!"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${$.bg2}, ${$.bg} 82%); border-color:${$.rim}; color:${$.fg};">${$.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${l($.short)}</strong>
      </span>
    </button>
  `,z=[0,1,2].map(_=>{const U=j[_]??"",T=Re(U),R=!P&&_===E,ae=T?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${T.bg2}, ${T.bg} 82%); border-color:${T.rim}; color:${T.fg};">${T.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${u.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${R?" selected":""}"
          data-select-slot="${v}:${_}"
        >
          ${ae}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">S${_+1}</span>
            <strong class="ab-dock-slot-name">${T?l(T.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),ee=(s.actionBarNames?.[v]??"").trim(),se=`
    <div class="ab-bars-sticky">
      <div class="ab-dock-bar-tabs">
        ${Q}
        ${o.length<Kt?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Add Action Bar">+</button>':""}
        <span class="ab-dock-tab-actions">
          ${v!==i?`<button type="button" class="ab-mini-btn" data-activate-bar="${v}">Use</button>`:""}
          ${P?"":`<button type="button" class="ab-mini-btn" id="btn-swap-action-slot" title="Swap Slot ${E+1} with Slot ${B+1}">⇄</button>`}
          ${!P&&g?'<button type="button" class="ab-remove-btn" data-bind-entry="" title="Clear selected slot">Clear</button>':""}
          ${o.length>1?`<button type="button" class="ab-remove-btn" data-remove-bar="${v}" title="Remove Bar ${v+1}">✕</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row">
        ${Y}
        ${z}
      </div>
    </div>
  `,W=Sa();if(a){const _=(R,ae)=>{const D=R.startsWith("basic:")?Ss[R.slice(6)]??null:null,V=D?null:O.find(te=>te.id===R)??null,K=!D&&!V?W.find(te=>te.id===R)??null:null;if(!D&&!V&&!K)return;b.inspectedSpellEntryId=R;let X="",ie="#e5b864",de="Ability Details";if(D){const te=kt(t,D),oe=De(D.id),ve=f===D.id;ie=ve?"#4ade80":oe.rim,de=D.name,X=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${oe.bg2}, ${oe.bg} 82%); border-color:${oe.rim}; color:${oe.fg};">${oe.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?oe.rim:"var(--ink-muted)"}">${l(D.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">Range ${D.range}t • ${Math.round(D.powerMultiplier*100)}%</span>
                ${A(D)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${l(D.description)}</div>
          <div class="equip-tooltip-actions">
            ${ve?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':te?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${D.id}">Set on Main Button</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${l(k(D))}</span>`}
          </div>`}else if(V){const te=St(t,V),oe=Re(V.id),ve=g===V.id,Ie=Yt(V),xe=f===V.id;ie=xe?"#4ade80":oe.rim,de=V.name;const mt=V.cooldownMs<1e3?`${(V.cooldownMs/1e3).toFixed(2)}s`:`${(V.cooldownMs/1e3).toFixed(1)}s`;X=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${oe.bg2}, ${oe.bg} 82%); border-color:${oe.rim}; color:${oe.fg};">${oe.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${te?oe.rim:"var(--ink-muted)"}">${l(V.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${V.mpCost} MP • ${mt}</span>
                ${A(V)}${h(V)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${l(V.description)}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${te?`${Ie?xe?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${V.id}">Set as Main</button>`:""}
                   <button type="button" class="${Ie&&P?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${V.id}">
                     ${ve?`On Bar ${v+1} · S${E+1} ✓`:`Bind Bar ${v+1} · S${E+1}`}
                   </button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${l(I(V))}</span>`}
          </div>`}else if(K){const te=K.itemId?xt(t,K.itemId):0,oe=K.itemId?le[K.itemId]:void 0,ve=g===K.id;ie=K.rim,de=K.name,X=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${K.bg2}, ${K.bg} 82%); border-color:${K.rim}; color:${K.fg};">${K.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${K.rim}">${l(K.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${te}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${l(oe?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${K.id}">
              ${ve?"Bound Here ✓":`Bind to Bar ${v+1} · Slot ${E+1}`}
            </button>
          </div>`}Le({owner:"spells",key:`spell:${R}`,anchorEl:ae,html:X,borderColor:ie,preferredSide:"right",ariaLabel:de,bindEvents:te=>{te.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),te.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const oe=te.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;oe&&(s.send({type:"set_basic_attack",attackId:oe}),x("spells"))}),te.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{b.selectingMainAttackSlot=!1;const oe=o.map(ve=>[...ve]);if(oe[v][E]=R,s.send({type:"set_action_bars",actionBars:oe,activeActionBar:i}),x("spells"),R){const ve=oe[v].findIndex((Ie,xe)=>!Ie&&xe!==E);ve!==-1&&s.onSelectActionSlot(v,ve)}})}})},U=G.map(R=>{const ae=R.basicAttacks.map(V=>{const K=kt(t,V),X=De(V.id),ie=f===V.id,de=`basic:${V.id}`;return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${b.activeEquipTooltipOwner==="spells"&&b.inspectedSpellEntryId===de?" is-selected":""}${ie?" is-bound":""}${K?"":" is-dimmed"}"
                data-inspect-spell="${de}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${l(V.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">MAIN</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                <span class="compact-orb-label">${l(X.short)}</span>
                <span class="compact-orb-sub">${ie?"Active":K?`${V.range}t`:`Lv${V.unlockLevel}`}</span>
              </button>`}).join(""),D=R.spells.map(V=>{const K=St(t,V),X=Re(V.id),ie=f===V.id,de=!P&&g===V.id;return`
              <button
                type="button"
                class="compact-orb-tile${b.activeEquipTooltipOwner==="spells"&&b.inspectedSpellEntryId===V.id?" is-selected":""}${de||ie?" is-bound":""}${K?"":" is-dimmed"}"
                data-inspect-spell="${V.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${l(V.name)}"
              >
                ${ie?'<span class="compact-orb-main-tag">MAIN</span>':V.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">SPAM</span>':""}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                <span class="compact-orb-label">${l(X.short)}</span>
                <span class="compact-orb-sub">${ie?"Main":K?`${V.mpCost}m`:`Lv${V.unlockLevel}`}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${R.key}">
            <div class="ab-job-section-head" style="border-left-color:${R.accent};">
              <div>
                <strong style="color:${R.accent}">${l(R.title)}</strong>
                <span class="ab-job-section-sub">${l(R.subtitle)}</span>
              </div>
              ${R.statusHtml}
            </div>
            <div class="compact-orb-grid">${ae}${D}</div>
          </div>`}).join(""),T=W.map(R=>{const ae=R.itemId?xt(t,R.itemId):0,D=!P&&g===R.id;return`
          <button
            type="button"
            class="compact-orb-tile${b.activeEquipTooltipOwner==="spells"&&b.inspectedSpellEntryId===R.id?" is-selected":""}${D?" is-bound":""}${ae===0?" is-dimmed":""}"
            data-inspect-spell="${R.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${l(R.name)}"
          >
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${R.bg2}, ${R.bg} 82%); border-color:${R.rim}; color:${R.fg};">${R.iconSvg}</span>
            <span class="compact-orb-label">${l(R.short)}</span>
            <span class="compact-orb-sub">×${ae}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${y}
      ${se}
      <div class="compact-inspector-hint">
        ${P?`Editing <strong>MAIN BUTTON</strong> (${l(C)}) — tap any Main Attack or offensive ability below to swap.`:`Editing <strong>Bar ${v+1} · Slot ${E+1}</strong> — tap any orb to inspect, set as Main, or bind.`}
      </div>
      ${U}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Action Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${T}</div>
      </div>
    `,Te(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(R=>{R.addEventListener("click",()=>{const ae=R.dataset.inspectSpell;b.activeEquipTooltipOwner==="spells"&&b.activeEquipTooltipKey===`spell:${ae}`?x("spells"):_(ae,R)})}),b.activeEquipTooltipOwner==="spells"&&b.inspectedSpellEntryId){const R=e.querySelector(`[data-inspect-spell="${b.inspectedSpellEntryId}"]`);R?_(b.inspectedSpellEntryId,R):x("spells")}}else{const _=G.map(T=>{const R=T.basicAttacks.map(D=>{const V=kt(t,D),K=De(D.id),X=f===D.id,ie=V?X?"Active Main Button ✓":`Set Main • Range ${D.range}t`:k(D);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${X?" bound-here":""}${V?"":" locked"}"
                data-set-basic-attack="${D.id}"
                ${V&&!X?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${K.bg2}, ${K.bg} 82%); border-color:${K.rim}; color:${K.fg};">${K.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${V?K.rim:"var(--ink-muted)"}">${l(D.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${A(D)}</strong>
                    <span class="item-rarity-pill">${l(ie)}</span>
                  </span>
                  <span class="ab-palette-desc">${l(D.description)}</span>
                </span>
              </button>
            `}).join(""),ae=T.spells.map(D=>{const V=St(t,D),K=Re(D.id),X=!P&&g===D.id,ie=f===D.id,de=Yt(D),te=!X&&o.some(xe=>xe.includes(D.id)),oe=D.cooldownMs<1e3?`${(D.cooldownMs/1e3).toFixed(2)}s`:`${(D.cooldownMs/1e3).toFixed(1)}s`,ve=V?ie?"On Main Button ✓":X?"Bound Here":te?"Bound":`${D.mpCost} MP • ${oe}`:I(D),Ie=P&&de?`data-set-basic-attack="${D.id}"`:`data-bind-entry="${D.id}"`;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${X||P&&ie?" bound-here":""}${V?"":" locked"}"
                  ${Ie}
                  ${V?"":"disabled"}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${K.bg2}, ${K.bg} 82%); border-color:${K.rim}; color:${K.fg};">${K.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${V?K.rim:"var(--ink-muted)"}">${l(D.name)} ${A(D)}${h(D)}</strong>
                      <span class="item-rarity-pill">${l(ve)}</span>
                    </span>
                    <span class="ab-palette-desc">${l(D.description)}</span>
                  </span>
                </button>
                ${V&&de?`<button type="button" class="ab-set-main-mini${ie?" is-active":""}" data-set-basic-attack="${D.id}" ${ie?"disabled":""}>${ie?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${T.key}">
            <div class="ab-job-section-head" style="border-left-color:${T.accent};">
              <div>
                <strong style="color:${T.accent}">${l(T.title)}</strong>
                <span class="ab-job-section-sub">${l(T.subtitle)}</span>
              </div>
              ${T.statusHtml}
            </div>
            <div class="ab-palette-list">${R}${ae}</div>
          </div>`}).join(""),U=W.map(T=>{const R=T.itemId?xt(t,T.itemId):0,ae=T.itemId?le[T.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!P&&g===T.id?" bound-here":""}"
            data-bind-entry="${T.id}"
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${T.bg2}, ${T.bg} 82%); border-color:${T.rim}; color:${T.fg};">${T.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${T.rim}">${l(T.name)}</strong>
                <span class="item-rarity-pill">×${R}</span>
              </span>
              <span class="ab-palette-desc">${l(ae?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${y}
      ${se}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${P?`Set Main Attack Button (Active: ${l(C)} • ${n(N.jobTier)})`:`Bind to Bar ${v+1} · Slot ${E+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${v}"
              maxlength="12"
              placeholder="Name Bar ${v+1}..."
              value="${l(ee)}"
              aria-label="Label for Action Bar ${v+1}"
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
          <div class="ab-palette-grid">${U}</div>
        </div>
      </div>
    `}e.querySelectorAll("[data-abilities-tab]").forEach(_=>{_.addEventListener("click",()=>{x("spells");const U=_.dataset.abilitiesTab;U&&s.onSetAbilitiesTab(U)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(_=>{_.addEventListener("click",()=>{const U=Number(_.dataset.selectBarTab);b.selectingMainAttackSlot=!1,s.onSelectActionSlot(U,E)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{b.selectingMainAttackSlot=!0,x("spells"),Ut(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(_=>{_.addEventListener("click",()=>{b.selectingMainAttackSlot=!1;const[U,T]=_.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(U,T)})}),e.querySelectorAll("[data-activate-bar]").forEach(_=>{_.addEventListener("click",()=>{const U=Number(_.dataset.activateBar);b.selectingMainAttackSlot=!1,s.onSelectActionSlot(U,0),s.send({type:"set_active_action_bar",index:U})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(o.length>=Kt)return;b.selectingMainAttackSlot=!1;const _=[...o.map(T=>[...T]),["","",""]],U=_.length-1;s.onSelectActionSlot(U,0),s.send({type:"set_action_bars",actionBars:_,activeActionBar:i})}),e.querySelector("#btn-swap-action-slot")?.addEventListener("click",()=>{const _=(E+1)%3,U=o.map(R=>[...R]),T=U[v][E];U[v][E]=U[v][_],U[v][_]=T,s.onSelectActionSlot(v,_),s.send({type:"set_action_bars",actionBars:U,activeActionBar:i})}),e.querySelectorAll("[data-remove-bar]").forEach(_=>{_.addEventListener("click",()=>{if(o.length<=1)return;const U=Number(_.dataset.removeBar),T=o.map(ae=>[...ae]).filter((ae,D)=>D!==U),R=Math.min(i,T.length-1);s.onSelectActionSlot(Math.min(v,T.length-1),E),s.send({type:"set_action_bars",actionBars:T,activeActionBar:R})})}),e.querySelectorAll("[data-bind-entry]").forEach(_=>{_.addEventListener("click",()=>{b.selectingMainAttackSlot=!1;const U=_.dataset.bindEntry??"",T=o.map(R=>[...R]);if(T[v][E]=U,s.send({type:"set_action_bars",actionBars:T,activeActionBar:i}),U){const R=T[v].findIndex((ae,D)=>!ae&&D!==E);R!==-1&&s.onSelectActionSlot(v,R)}})});const Z=new Map;e.querySelectorAll("[data-bar-name]").forEach(_=>{const U=()=>{const T=Number(_.dataset.barName);Number.isFinite(T)&&s.onRenameActionBar(T,_.value.trim().slice(0,12))};_.addEventListener("input",()=>{const T=Number(_.dataset.barName);if(!Number.isFinite(T))return;const R=Z.get(T);R&&window.clearTimeout(R),Z.set(T,window.setTimeout(()=>{Z.delete(T),U()},350))}),_.addEventListener("change",()=>{const T=Number(_.dataset.barName),R=Z.get(T);R&&(window.clearTimeout(R),Z.delete(T)),U()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(_=>{_.addEventListener("click",()=>{const U=_.dataset.setBasicAttack;U&&s.send({type:"set_basic_attack",attackId:U})})})}function Oa(e,s,t){const{player:a}=s,r=et[a.classId],c=vt[a.classId],p=Math.max(0,Math.floor(a.unspentSp??0)),d=rt(a),S=a.subClass?ke[a.subClass]:null,q=a.inventory.find(j=>j.templateId==="sp_reset_scroll");ys!==a.id&&(ys=a.id,Ke=null);const y=d<1,w=d<2||!S,M=w?y?0:1:2,J=Ke??M,O=J>M?M:J;Ke!==null&&Ke>M&&(Ke=M),b.activeEquipTooltipOwner==="spells"&&b.activeEquipTooltipKey&&!b.activeEquipTooltipKey.startsWith("tree-node:")&&x("spells");const N=Mt(a.classId,0),F=Mt(a.classId,1),f=Mt(a.classId,2,a.subClass),$=[...N,...F,...f],C=O===0?N:O===1?F:f,m=ma(a.classId,a.subClass),o=Bt(a,0),i=Tt(a.classId,0),v=Bt(a,1),E=Tt(a.classId,1),P=Bt(a,2),g=S?Tt(a.classId,2,S.id):14,I=y?{blocked:!1}:It(a,1),k=w?{blocked:!1}:It(a,2),n=It(a,O),h=(j,Y)=>{const z=m.find(te=>te.id===j);if(!z)return;const ee=$.find(te=>te.id===z.branchId),se=ee?.accent??"#f2c15a",W=us(z.id,se),Z=Ae(a,z.id),_=cs(a,z.id),U=Z>=z.maxRank,T=z.exclusiveGroup?m.find(te=>te.id!==z.id&&te.exclusiveGroup===z.exclusiveGroup):void 0,R=!!(T&&Z===0&&Ae(a,T.id)>0),ae=ns(a,z.branchId),D=z.kind==="mutator"?"MUTATOR RUNE":z.kind==="passive"?"PASSIVE":"MASTERY",V=Array.from({length:z.maxRank},(te,oe)=>`<span class="rank-pip${oe<Z?" filled":""}"></span>`).join(""),X=z.kind==="mastery"||z.reqBranchPoints===0?ks[z.spellId??ee?.spellId??""]??null:null,ie=X?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${X.mpCost>0?`${X.mpCost} MP`:"0 MP"} • ${(X.cooldownMs/1e3).toFixed(1)}s CD${X.range>0?` • ${X.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${l(X.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";b.inspectedTreeNodeId=j;const de=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${z.kind}" style="--node-bg:${W.bg}; --node-bg2:${W.bg2}; --node-rim:${W.rim}; --node-fg:${W.fg};">
          ${W.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${se}">${l(z.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${z.kind==="mutator"?"#f4b860":z.kind==="passive"?"#7dd3fc":"#fde68a"};">${D}</span>
            <span class="item-rarity-pill">Rank ${Z}/${z.maxRank}</span>
            ${ee?`<span class="item-rarity-pill">${l(ee.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${V}</div>
        <span class="tree-tt-req${ae>=z.reqBranchPoints?" is-met":""}">${z.reqBranchPoints>0?`1 pt/rank • Req ${z.reqBranchPoints} pt${z.reqBranchPoints===1?"":"s"} (${ae}/${z.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${ie}
      <div class="equip-tooltip-stats">${l(z.description)}</div>
      ${T?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${l(T.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${U?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':R?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':_.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${z.id}">${z.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${p} left)`}</button>`:`<span class="tree-tt-lock-reason">${l(_.reason??"Requirements not met")}</span>`}
      </div>`;Le({owner:"spells",key:`tree-node:${j}`,anchorEl:Y,html:de,borderColor:U?"#4ade80":se,preferredSide:"right",ariaLabel:z.name,bindEvents:te=>{te.querySelector("[data-close-tt]")?.addEventListener("click",()=>{x("spells")}),te.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:z.id})})}})},A=C.map(j=>{const Y=ns(a,j.id),z=ha(j.id),ee=m.filter(ne=>ne.branchId===j.id),se=ee.find(ne=>ne.kind==="mastery"),W=ee.filter(ne=>ne.kind==="mutator"),Z=W[0],_=W[1],U=ee.find(ne=>ne.kind==="passive"),T=j.jobTier>d,R=!!(j.requiredSubClass&&j.requiredSubClass!==a.subClass),ae=(j.unlockLevel??1)>a.level,D=T||R||ae||n.blocked,V=T?`<span class="branch-pts-pill is-locked">${j.jobTier===1?"1st Job":"2nd Job"}</span>`:R&&j.requiredSubClass?`<span class="branch-pts-pill is-locked">${l(ke[j.requiredSubClass].badge)}</span>`:ae?`<span class="branch-pts-pill is-locked">Lv.${j.unlockLevel}</span>`:`<span class="branch-pts-pill${Y>=z?" is-maxed":""}">${Y}/${z}</span>`,K=se?Ae(a,se.id):0,X=Z?Ae(a,Z.id):0,ie=_?Ae(a,_.id):0,de=U?Ae(a,U.id):0,te=K>0?"is-active":"is-locked",oe=X>0?"is-active":ie>0?"is-rival":Y>=1?"is-ready":"is-locked",ve=ie>0?"is-active":X>0?"is-rival":Y>=1?"is-ready":"is-locked",Ie=X>0&&de>0?"is-active":X>0&&Y>=2?"is-ready":ie>0?"is-rival":"is-locked",xe=ie>0&&de>0?"is-active":ie>0&&Y>=2?"is-ready":X>0?"is-rival":"is-locked",mt=Y>=2&&X===0&&ie===0?de>0?"is-active":"is-ready":"is-hidden",xs=de>0?"is-active":Y>=2?"is-ready":"is-locked",ct=(ne,As,Ps)=>{const Ge=Ae(a,ne.id),ht=cs(a,ne.id),Vt=Ge>=ne.maxRank,Gt=!!ne.exclusiveGroup&&Ge===0&&m.some(yt=>yt.id!==ne.id&&yt.exclusiveGroup===ne.exclusiveGroup&&Ae(a,yt.id)>0),Je=us(ne.id,j.accent),Rs=b.activeEquipTooltipOwner==="spells"&&b.inspectedTreeNodeId===ne.id;return`
          <button
            type="button"
            class="tree-node-btn ${Vt?"is-maxed":Gt?"is-rival-locked":Ge>0?ht.ok?"is-invested is-available":"is-invested":ht.ok?"is-available":"is-locked"}${Rs?" is-selected":""}"
            data-tree-node="${ne.id}"
            data-node-kind="${ne.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${As}%; top:${Ps}%; --node-bg:${Je.bg}; --node-bg2:${Je.bg2}; --node-rim:${Je.rim}; --node-fg:${Je.fg}; --branch-accent:${j.accent};"
            title="${l(ne.name)} (${Ge}/${ne.maxRank})"
            aria-label="${l(ne.name)} (${Ge}/${ne.maxRank})"
            ${n.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${ne.kind}">
              ${Je.iconSvg}
              ${ht.ok&&!Vt?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${Gt?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${Ge}/${ne.maxRank}</span>
            </span>
            <span class="tree-node-label">${l(Je.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${D?" is-branch-locked":""}" style="--branch-accent:${j.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${j.accent}">${l(j.name)}</strong>
            ${V}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${te}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${oe}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${ve}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${mt}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${Ie}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${xe}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${xs}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${se?ct(se,50,16.5):""}
            ${Z?ct(Z,25,49):""}
            ${_?ct(_,75,49):""}
            ${U?ct(U,50,81):""}
          </div>
        </div>`}).join(""),G=C.length<=2||C.length===4?" is-cols-2":"",B=O===0?"Starter Trees (Lv.1–9) • 20 pts max":O===1?`${r.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${S?S.name:"2nd Job"} Trees (Lv.30+) • ${g} pts max`,Q=n.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${at}</div>
          <div class="ability-tree-gate-title">${l(n.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${l(n.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${n.requiredTier??0}">
            Go to ${l(n.requiredTierLabel??"Beginner")} Abilities (${n.remaining} left)
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${p}</strong></div>
          <div class="talents-banner-sub">${l(B)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${q?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${q.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${O===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${o}/${i}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${O===1?" active":""}${y?" is-tier-locked":I.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${y?`disabled aria-disabled="true" title="Unlock 1st Job (${l(r.name)}) at Lv.${fe} via ${l(c.shortName)} in ${l(c.hall)}"`:I.blocked?`title="${l(I.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${y?`${at}Lv.${fe}`:I.blocked?`${at}${v}/${E}`:`${v}/${E}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${O===2?" active":""}${w?" is-tier-locked":k.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${w?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${ue} via ${l(c.shortName)} in ${l(c.hall)}"`:k.blocked?`title="${l(k.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${w?`${at}Lv.${ue}`:k.blocked?`${at}${P}/${g}`:`${P}/${g}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${n.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${G}"${n.blocked?' aria-hidden="true"':""}>${A}</div>
        ${Q}
      </div>
    </div>
  `,Te(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(j=>{j.addEventListener("click",()=>{x("spells");const Y=j.dataset.abilitiesTab;Y&&s.onSetAbilitiesTab(Y)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(j=>{j.addEventListener("click",()=>{if(j.disabled)return;const Y=j.dataset.treeTier??j.dataset.gotoTreeTier,z=Number(Y);z>M||(x("spells"),(z===0||z===1||z===2)&&(Ke=z,Ut(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{q&&(x("spells"),s.send({type:"use_item",itemId:q.id}))}),n.blocked){x("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(j=>{j.addEventListener("click",()=>{const Y=j.dataset.treeNode;Y&&(b.activeEquipTooltipOwner==="spells"&&b.activeEquipTooltipKey===`tree-node:${Y}`?x("spells"):h(Y,j))})}),b.activeEquipTooltipOwner==="spells"&&b.inspectedTreeNodeId){const j=e.querySelector(`[data-tree-node="${b.inspectedTreeNodeId}"]`);j?h(b.inspectedTreeNodeId,j):x("spells")}}function ot(e,s){const{player:t,compactPhone:a}=s,r=t.buybackItems??[],c=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${st==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${st==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${r.length})</button>
    </div>`,p=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(S=>{S.addEventListener("click",()=>{const q=S.dataset.merchantTab==="buyback"?"buyback":"stock";q!==st&&(st=q,x("merchant"),ot(e,s))})})};if(st==="buyback"){const S=r.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:r.map(q=>{const y=q.item,w=re[y.rarity],M=t.gold>=q.soldPrice,J=y.kind==="equipment"?Be(y):{},O=y.kind==="equipment"?ye(J):l(y.description),N=y.upgradeLevel>0?` +${y.upgradeLevel}`:"",F=y.quantity>1?` ×${y.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${w.color}66;">
                  ${he(y.templateId,y.rarity,{upgradeLevel:y.upgradeLevel,quantity:y.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${w.color};">${l(y.name)}${N}${F}</span>
                      <span class="item-card-pills">
                        ${qe(y,t)}
                        <span class="gold-pill">${q.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${O}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${y.id}" ${M?"":"disabled"}>
                        Buy Back (${q.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${c}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${it(t,a)}
      </div>
      ${nt(t)}
      <div class="shop-grid">${S}</div>
    `,p(),bt(e,s,()=>ot(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(q=>{q.addEventListener("click",()=>{const y=q.dataset.buybackId;y&&s.send({type:"buyback_item",itemId:y})})});return}if(a){Pa(e,s,"merchant",Wt,`${c}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${it(t,!0)}
      </div>${nt(t)}`,()=>ot(e,s),!1),p();return}const d=Wt.map(S=>{const q=le[S.templateId],y=S.templateId==="safe_charm"?"rare":S.templateId==="starlight_stone"?"uncommon":"common",w=zt(S.templateId),M=!!(w&&!jt(t,w)),J=w?ws[w]:null,O=q.kind==="equipment"&&q.slot&&q.baseStats?Qe(t,q.baseStats,q.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${M?" shop-item-locked":""}">
        ${he(S.templateId,y,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${l(q.name)}</span>
            <span class="item-card-pills">
              ${qe(q,t)}
              <span class="gold-pill">${S.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${l(q.description)}</div>
          ${O}
          ${M&&J?`<div class="quest-lock-note">${H("lock","px-icon-xs")} Quest Required: <strong>${l(J.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${S.templateId}" ${M||t.gold<S.price?"disabled":""}>
              ${M?`${H("lock","px-icon-xs")} Quest Locked`:`Buy (${S.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${c}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${it(t,!1)}
    </div>
    ${nt(t)}
    <div class="shop-grid">${d}</div>
  `,p(),bt(e,s,()=>ot(e,s)),e.querySelectorAll("[data-buy]").forEach(S=>{S.addEventListener("click",()=>s.send({type:"buy_item",templateId:S.dataset.buy}))})}function Is(e,s){const t=Math.round(s.minimapScale*100),a=Math.round(s.musicVolume*100),r=Math.round(s.sfxVolume*100),p=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(n=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-n.scale)<.03?" active":""}" data-minimap-preset="${n.scale}" ${s.showMinimap?"":"disabled"}>${n.label}</button>`).join(""),S=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(n=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-n.vol)<.04?" active":""}" data-music-preset="${n.vol}" ${s.musicEnabled?"":"disabled"}>${n.label}</button>`).join(""),y=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(n=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-n.vol)<.04?" active":""}" data-sfx-preset="${n.vol}" ${s.soundEnabled?"":"disabled"}>${n.label}</button>`).join("");e.innerHTML=`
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
          ${y}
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
          ${["common","uncommon","rare","epic"].map(n=>{const h=s.player.lootSettings?.minLootRarity??"common",A=n==="common"?"All":`${re[n].label}+`;return`<button type="button" class="settings-preset-btn${h===n?" active":""}" data-loot-filter="${n}">${A}</button>`}).join("")}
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
          ${$t.filter(n=>Jt(s.player,n.id)).length} / ${$t.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${$t.map(n=>{const h=Jt(s.player,n.id),A=(s.player.damageSkin??"classic")===n.id;return`
            <button
              type="button"
              class="damage-skin-tile${A?" is-active":""}${h?"":" is-locked"}"
              data-damage-skin="${n.id}"
              ${h?"":"disabled"}
              title="${l(h?n.tagline:`Locked: ${n.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${n.hitColor}; font-family:${n.fontFamily}; text-shadow: 0 1px 0 ${n.critOutline}, 1px 0 0 ${n.critOutline}, -1px 0 0 ${n.critOutline}, 0 -1px 0 ${n.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${n.critColor}; font-family:${n.fontFamily}; text-shadow: 0 2px 0 ${n.critOutline}, 1px 0 0 ${n.critOutline}, -1px 0 0 ${n.critOutline}, 0 -1px 0 ${n.critOutline};">${l(n.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${l(n.name)}</strong>
                <span>${h?A?"Equipped ✓":"Tap to Equip":`${H("lock","px-icon-xs")} ${l(n.unlockLabel)}`}</span>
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
        ${Ma.map(n=>{const h=b.capturingKeybindAction===n.id,A=s.keybinds[n.id]??Ea[n.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${l(n.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${h?" is-capturing":""}"
                data-rebind-action="${n.id}"
                aria-label="Rebind ${l(n.label)}"
              >${h?"Press key...":l(Ha(A))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const w=e.querySelector("#modal-minimap-size-row"),M=e.querySelector("#modal-minimap-size-value"),J=e.querySelector("#modal-minimap-size-slider"),O=Array.from(e.querySelectorAll("[data-minimap-preset]")),N=(n,h)=>{const A=Math.round(n*100);M&&(M.textContent=`${A}%`),J&&(J.value=String(A),J.disabled=!h),w&&w.classList.toggle("settings-row-disabled",!h),O.forEach(G=>{const B=Number(G.dataset.minimapPreset);G.classList.toggle("active",Math.abs(n-B)<.03),G.disabled=!h})},F=e.querySelector("#modal-music-vol-row"),f=e.querySelector("#modal-music-vol-value"),$=e.querySelector("#modal-music-vol-slider"),C=Array.from(e.querySelectorAll("[data-music-preset]")),m=(n,h)=>{const A=Math.round(n*100);f&&(f.textContent=`${A}%`),$&&($.value=String(A),$.disabled=!h),F&&F.classList.toggle("settings-row-disabled",!h),C.forEach(G=>{const B=Number(G.dataset.musicPreset);G.classList.toggle("active",Math.abs(n-B)<.04),G.disabled=!h})},o=e.querySelector("#modal-sfx-vol-row"),i=e.querySelector("#modal-sfx-vol-value"),v=e.querySelector("#modal-sfx-vol-slider"),E=Array.from(e.querySelectorAll("[data-sfx-preset]")),P=(n,h)=>{const A=Math.round(n*100);i&&(i.textContent=`${A}%`),v&&(v.value=String(A),v.disabled=!h),o&&o.classList.toggle("settings-row-disabled",!h),E.forEach(G=>{const B=Number(G.dataset.sfxPreset);G.classList.toggle("active",Math.abs(n-B)<.04),G.disabled=!h})};e.querySelector("#modal-toggle-music")?.addEventListener("change",n=>{const h=n.currentTarget.checked;s.onToggleMusic(h);const A=$?Number($.value)/100:s.musicVolume;m(A,h)}),$?.addEventListener("input",()=>{const n=Number($.value)/100;s.onChangeMusicVolume(n),m(n,!0)}),C.forEach(n=>{n.addEventListener("click",()=>{const h=Number(n.dataset.musicPreset);s.onChangeMusicVolume(h),m(h,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",n=>{const h=n.currentTarget.checked;s.onToggleMinimap(h);const A=J?Number(J.value)/100:s.minimapScale;N(A,h)}),J?.addEventListener("input",()=>{const n=Number(J.value)/100;s.onChangeMinimapScale(n),N(n,!0)}),O.forEach(n=>{n.addEventListener("click",()=>{const h=Number(n.dataset.minimapPreset);s.onChangeMinimapScale(h),N(h,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",n=>{const h=n.currentTarget.checked;s.onToggleSound(h);const A=v?Number(v.value)/100:s.sfxVolume;P(A,h)}),v?.addEventListener("input",()=>{const n=Number(v.value)/100;s.onChangeSfxVolume(n),P(n,!0)}),E.forEach(n=>{n.addEventListener("click",()=>{const h=Number(n.dataset.sfxPreset);s.onChangeSfxVolume(h),P(h,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",n=>{s.onToggleWeather(n.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",n=>{s.onToggleDayNightCycle(n.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",n=>{s.send({type:"set_loot_settings",autoGoldPickup:n.currentTarget.checked})});const g=Array.from(e.querySelectorAll("[data-loot-filter]"));g.forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.lootFilter;h&&(g.forEach(A=>A.classList.toggle("active",A===n)),s.send({type:"set_loot_settings",minLootRarity:h}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.hudLayout;h&&s.onChangeHudLayout(h)})});const I=Array.from(e.querySelectorAll("[data-ui-font-scale]"));I.forEach(n=>{n.addEventListener("click",()=>{const h=Number(n.dataset.uiFontScale),A=h===1.3?1.3:h===1.15?1.15:1;I.forEach(G=>G.classList.toggle("active",G===n)),s.onChangeUiFontScale(A)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",n=>{s.onToggleReducedShake(n.currentTarget.checked)});const k=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));k.forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.dmgTextScale;h&&(k.forEach(A=>A.classList.toggle("active",A===n)),s.onChangeDamageTextScale(h))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",n=>{s.onToggleColorblindMode(n.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",n=>{s.onToggleLeftHandedHud(n.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",n=>{s.onToggleCombatMeter(n.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",n=>{s.onToggleTapGroundToWalk(n.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.damageSkin;h&&s.send({type:"set_damage_skin",skinId:h})})}),e.querySelectorAll("[data-rebind-action]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.rebindAction;h&&(b.capturingKeybindAction=b.capturingKeybindAction===h?null:h,Is(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{b.capturingKeybindAction=null,s.onResetKeybinds()})}function Fa(e,s){const{player:t,questsTab:a,miniEvent:r,serverNow:c}=s,p=aa(t),d=p.totalCount>0?Math.round(p.completedCount/p.totalCount*100):0,S=oa(t.dailyBounties,c),q=la(S),y=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${a==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${p.completedCount}/${p.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${a==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${q>0?` <span class="tab-badge tab-badge-gold">${q}</span>`:""}
      </button>
    </div>`;if(a==="bounties"){const f=S.tasks.every(i=>i.progress>=i.target),$=S.tasks.filter(i=>i.progress>=i.target).length,C={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let m="";if(r){const i=r.state==="active"?Math.max(0,Math.ceil((r.endsAt-c)/1e3)):Math.max(0,Math.ceil((r.nextStartsAt-c)/1e3)),v=Math.floor(i/60),E=String(i%60).padStart(2,"0");m=`
        <div class="mini-event-card${r.state==="active"?" is-live":""}" style="--event-accent:${r.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${r.accentColor};">
              ${H(qa(r.skill),"px-icon-sm")} ${l(r.name)}
            </strong>
            <span class="mini-event-timer">${r.state==="active"?`LIVE • ${v}:${E}`:`Next in ${v}:${E}`}</span>
          </div>
          <div class="mini-event-desc">${l(r.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${H("pin","px-icon-xs")} ${l(r.zoneName)} • +${r.bonusXpPct}% ${l(r.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const o=S.tasks.map(i=>{const v=C[i.category]??{name:"BOUNTY",color:"#facc15"},E=Math.min(100,Math.round(i.progress/Math.max(1,i.target)*100)),P=i.progress>=i.target&&!i.claimed;return`
          <div class="bounty-card${i.claimed?" is-claimed":P?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${v.color}; border-color:${v.color}66;">${v.name}</span>
              <strong class="bounty-title">${l(i.title)}</strong>
              <span class="bounty-reward-pill">+${i.rewardGold}g • +${i.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${l(i.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${E}%; background:${i.claimed||P?"#4ade80":v.color};"></div>
                </div>
                <span class="bounty-prog-text">${i.progress} / ${i.target}</span>
              </div>
              <button
                type="button"
                class="${P?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${l(i.id)}"
                ${P?"":"disabled"}
              >
                ${i.claimed?"Claimed ✓":P?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${y}
      ${m}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${$}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${l(S.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${H("node_fire","px-icon-xs")} Streak: ${S.streak}d</span>
      </div>
      <div class="bounty-list">${o}</div>
      <div class="bounty-bonus-chest${f&&!S.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${H("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${dt.gold}g • +${dt.xp} XP • ${dt.starlightStones}× Starlight Stone • ${dt.wardingCharms}× Warding Charm</span>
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
    `,e.querySelectorAll("[data-quests-tab]").forEach(i=>{i.addEventListener("click",()=>s.onSetQuestsTab(i.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{r&&(b.selectedWorldMapZoneId=r.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(i=>{i.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:i.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&Zt[s.selectedQuestId]){const f=Zt[s.selectedQuestId],$=es(t,f.id),C=$.status,m=ts(t,f),o=C==="completed"?"Completed":C==="in_progress"?"In Progress":"Not Started";let i="";if(C==="not_started")i=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${l(f.startHint)}</p>
          <p class="quest-journal-sub">${l(f.shortSummary)}</p>
        </div>`;else{const k=f.stages.map((h,A)=>{if(C==="completed"||A<$.stage)return`<li class="quest-log-done"><s>${l(h.journalEntry)}</s></li>`;if(A===$.stage){const G=ss(t,f,A),B=G?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(G.current/Math.max(1,G.target)*100)}%"></div>
                   </div>
                   <span>${G.current} / ${G.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${l(h.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${l(h.journalEntry)}</div>
                ${B}
              </li>`}return""}).join(""),n=C==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${l(f.completionSummary)}</p>
             </div>`:"";i=`<ul class="quest-journal-list">${k}</ul>${n}`}const v=m.checks.length>0?m.checks.map(k=>`<span class="quest-req-chip${k.met?" met":" unmet"}">${k.met?"✓":"✗"} ${l(k.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',E=(f.rewards.items??[]).map(k=>{const n=le[k.templateId];if(!n)return"";const h=k.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${ce(n.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${h>1?`${h}× `:""}${l(n.name)}
          </span>`}).join(""),P=(f.rewards.unlocks??[]).map(k=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} ${l(as(k))}</div>`).join(""),g=t.pinnedQuestId===f.id,I=C==="in_progress"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${g?" is-pinned":""}" data-pin-quest="${f.id}">${g?`${H("pin","px-icon-xs")} Pinned ✓`:`${H("pin","px-icon-xs")} Pin to HUD`}</button>`:"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${I}
          <span class="quest-qp-pill">${f.questPoints} QP • ${hs[f.difficulty]??f.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${C}">
        <div class="quest-detail-title-row">
          <h3 class="quest-title-${C}">${l(f.name)}</h3>
          <span class="quest-status-badge status-${C}">${o}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${l(f.startNpcName)}</strong></span>
          <span>•</span>
          <span>${l(f.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${v}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${i}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${f.rewards.summaryLines.map(k=>`<li>${l(k)}</li>`).join("")}
        </ul>
        ${E?`<div class="quest-reward-items-row">${E}</div>`:""}
        ${P?`<div class="quest-unlocks-col">${P}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",k=>{const h=k.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:h})});return}const w=s.questSearch.trim().toLowerCase(),M=qt.filter(f=>{const $=ia(t,f.id);return s.questFilter!=="all"&&$!==s.questFilter?!1:w?f.name.toLowerCase().includes(w)||f.startNpcName.toLowerCase().includes(w)||f.startLocationHint.toLowerCase().includes(w)||f.shortSummary.toLowerCase().includes(w)||f.rewards.summaryLines.some(C=>C.toLowerCase().includes(w)):!0}),J=qt.length-p.completedCount-p.inProgressCount,O=[{id:"all",label:`All (${qt.length})`},{id:"not_started",label:`Unstarted (${J})`,dotClass:"dot-red"},{id:"in_progress",label:`In Progress (${p.inProgressCount})`,dotClass:"dot-yellow"},{id:"completed",label:`Completed (${p.completedCount})`,dotClass:"dot-green"}],N=M.length>0?M.map(f=>{const $=es(t,f.id),C=$.status,m=ts(t,f),o=C==="in_progress"?f.stages[$.stage]:null,i=o?ss(t,f,$.stage):null,v=C==="in_progress"&&t.pinnedQuestId===f.id;let E="";if(C==="in_progress"&&o){const g=i?` (${i.current}/${i.target})`:"";E=`➤ ${l(o.objectiveLabel)}${l(g)}`}else if(C==="completed"){const g=(f.rewards.unlocks??[]).map(I=>as(I)).join(", ");E=g?`✓ Unlocked: ${l(g)}`:`✓ ${l(f.shortSummary)}`}else if(m.met)E=`Speak to ${l(f.startNpcName)} • ${l(f.startLocationHint)}`;else{const g=m.checks.filter(I=>!I.met).map(I=>I.label).join(", ");E=`${H("lock","px-icon-xs")} Requires ${l(g)}`}const P=C==="in_progress"?`<button type="button" class="quest-row-pin-btn${v?" is-pinned":""}" data-pin-quest="${f.id}" title="${v?"Unpin from HUD":"Pin to HUD"}">${H("pin","px-icon-xs")}</button>`:"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${C}" data-quest-id="${f.id}">
                  <span class="quest-status-dot status-${C}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${C}">${l(f.name)}</span>
                      <span class="quest-row-badges">
                        <span class="quest-diff-tag">${hs[f.difficulty]??f.difficulty}</span>
                        <span class="quest-qp-tag">${f.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${E}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${P}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${y}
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
        value="${l(s.questSearch)}"
        autocomplete="off"
      />
      <div class="quest-filter-row">
        ${O.map(f=>`
          <button type="button" class="quest-filter-pill${s.questFilter===f.id?" active":""}" data-quest-filter="${f.id}">
            ${f.dotClass?`<span class="qf-dot ${f.dotClass}"></span>`:""}${l(f.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${N}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(f=>{f.addEventListener("click",()=>s.onSetQuestsTab(f.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(f=>{f.addEventListener("click",()=>s.onSelectQuest(f.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(f=>{f.addEventListener("click",$=>{$.stopPropagation(),s.send({type:"pin_quest",questId:f.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(f=>{f.addEventListener("click",()=>s.onSetQuestFilter(f.dataset.questFilter))});const F=e.querySelector("#quest-search-input");F?.addEventListener("input",()=>{s.onSetQuestSearch(F.value)})}function Da(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const a=s.getNpcSpriteUrl(t.npc.sprite),r=t.choices.map(c=>`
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
          ${a?`<img src="${a}" alt="${l(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:H(Os(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${l(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${l(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${l(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${r}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(c=>{c.addEventListener("click",()=>{const p=c.dataset.dlgAction,d=c.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,p,d)})})}function Qa(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const a=(t.items??[]).map(p=>{const S=le[p.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${he(p.templateId,S,{compact:!0,quantity:p.quantity>1?p.quantity:void 0})}
          <span>${p.quantity>1?`${p.quantity}× `:""}${l(p.name)}</span>
        </div>`}).join(""),r=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&r.push(`+${t.gold} Gold`),t.xp&&r.push(`+${t.xp} Combat XP`);for(const p of t.skillXp??[]){const d=p.skill.charAt(0).toUpperCase()+p.skill.slice(1);r.push(`+${p.xp} ${d} XP`)}const c=t.unlockLabels.map(p=>`<div class="quest-unlock-pill">${H("unlock","px-icon-xs")} Unlocked: ${l(p)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${l(t.questName)}!</h3>
      <p class="qc-summary">${l(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${r.map(p=>`<span class="qc-stat-pill">${l(p)}</span>`).join("")}
      </div>

      ${a?`<div class="qc-items-grid">${a}</div>`:""}
      ${c?`<div class="quest-unlocks-col">${c}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function Ua(e,s){const{player:t}=s,a=Ls(t),r=Cs(t),c=Math.max(0,Math.floor(t.unspentAp??0)),p=t.inventory.find(S=>S.templateId==="ap_reset_scroll"),d=ut.map(S=>{const q=gt[S],y=r[S];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${q.color}66; color:${q.color}">${q.label}</span>
          <div class="ap-stat-info">
            <strong>${q.fullName}</strong>
            <span>${q.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${q.color}">${y}</strong>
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
  `,e.querySelectorAll("[data-alloc-ap]").forEach(S=>{S.addEventListener("click",()=>{const[q,y]=(S.dataset.allocAp??"").split(":");q&&s.send({type:"allocate_ap",stat:q,amount:Number(y)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{p&&s.send({type:"use_item",itemId:p.id})})}function Va(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function Ga(e,s){const{player:t,activeJobInstructor:a}=s,r=Va(a,t.classId),c=r===t.classId,p=et[r],d=et[t.classId],S=vt[t.classId],q=vt[r],y=rt(t),w=t.subClass?ke[t.subClass]:null,M=c&&y<1&&t.level>=fe,J=c&&y>=1&&t.level>=ue&&!t.subClass,O=c&&y>=1,N=c&&O&&t.level>=ue,F=a?.sprite??q.npcId,f=s.getNpcSpriteUrl(F),$=a?.name??q.name,C=a?.dialogue??`Train hard to unlock your Level ${fe} 1st Job and Level ${ue} 2nd Job specialization!`,m=`
    <div class="job-instructor-hero" style="border-color:${p.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${p.accentColor}88;">
        ${f?`<img src="${f}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${p.accentColor}">${l($)}</div>
        <div class="job-instructor-quote">${l(C)}</div>
      </div>
    </div>
  `,o=c?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${l(p.name)}</strong> job paths. To advance your <strong>${l(d.name)}</strong>, visit <strong>${l(S.shortName)}</strong> inside Valenhold's ${l(S.hall)}.
       </div>`,i=na(r),v=le[p.starterWeaponId],E=le[p.beginnerWeaponId],P=qs(r).filter(B=>B.unlockLevel<=fe),g=Nt(r).find(B=>B.jobTier===1),I=r==="knight"?`${v?.name??"Iron Runeblade"} + Oak Buckler`:v?.name??"Class Weapon",k=g?(()=>{const B=De(g.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${B.bg2}, ${B.bg} 82%); border-color:${B.rim}; color:${B.fg};">${B.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${B.rim}">${l(g.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${g.range}t)</span></strong>
              <span>${l(g.description)}</span>
            </div>
          </div>`})():"",n=P.map(B=>{const Q=Re(B.id);return`
        <div class="subclass-spell-row">
          ${Q?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${Q.bg2}, ${Q.bg} 82%); border-color:${Q.rim}; color:${Q.fg};">${Q.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${B.color}">${l(B.name)} <span style="color:var(--ink-muted); font-weight:500;">(${B.mpCost} MP • ${(B.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${l(B.description)}</span>
          </div>
        </div>`}).join(""),h=`
    <div class="first-job-card${O?" is-chosen":M?" is-ready":""}" style="border-color:${O?p.accentColor:M?"#fde047":`${p.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${p.accentColor}88;">
          <img src="${ce(p.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${p.accentColor}; margin:0;">1st Job — ${l(p.name)} (Lv.${fe})</h4>
          <span class="subclass-title">${l(p.title)} • Upgrades from Beginner (${l(E?.name??"Training Gear")})</span>
        </div>
        ${O?'<span class="skill-node-state state-active">COMPLETED ✓</span>':M?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${l(p.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${l(p.name)} weapons &amp; shields</strong> (grants <strong>${l(I)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${l(g?.name??`${p.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${l(p.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${fe})</div>
        ${k}${n}
      </div>
      <div class="subclass-footer">
        ${c?O?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${l(p.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${M?"":"disabled"}>${M?`Advance to 1st Job: ${l(p.name)} (+2 Pts)`:`Unlocks at Lv.${fe} (${t.level}/${fe})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${l(p.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,A=i.map(B=>{const Q=c&&t.subClass===B.id,j=!N||!!t.subClass,Y=ra(B.id),z=Nt(r,B.id).find(W=>W.jobTier===2),ee=z?(()=>{const W=De(z.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${W.bg2}, ${W.bg} 82%); border-color:${W.rim}; color:${W.fg};">${W.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${W.rim}">${l(z.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${z.range}t)</span></strong>
                  <span>${l(z.description)}</span>
                </div>
              </div>`})():"",se=Y.length>0||ee?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${ee}
              ${Y.map(W=>{const Z=Re(W.id);return`
                    <div class="subclass-spell-row">
                      ${Z?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${Z.bg2}, ${Z.bg} 82%); border-color:${Z.rim}; color:${Z.fg};">${Z.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${W.color}">${l(W.name)} <span style="color:var(--ink-muted); font-weight:500;">(${W.mpCost} MP • ${(W.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${l(W.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${Q?" is-chosen":""}" style="border-color:${Q?B.color:`${B.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${B.color}; color:${B.color}">${l(B.badge)}</span>
            <div>
              <h4 style="color:${B.color}; margin:0;">${l(B.name)}</h4>
              <span class="subclass-title">${l(B.title)}</span>
            </div>
            ${Q?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${l(B.description)}</p>
          <ul class="subclass-perks">
            ${B.perks.map(W=>`<li>${l(W)}</li>`).join("")}
          </ul>
          ${se}
          <div class="subclass-footer">
            ${c?Q?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${B.id}">Switch to ${l(B.name)} (${t.inventory.some(W=>W.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${B.id}" ${j?"disabled":""}>${O?N?`Advance to ${l(B.name)} (+2 Pts)`:`Unlocks at Lv.${ue}`:`Requires 1st Job (Lv.${fe}) &amp; Lv.${ue}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${l(p.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),G=c?`
      <div class="job-roadmap-strip">
        <div class="job-step${y===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${y===1?" is-current":y>=2?" is-done":M?" is-ready":""}">
          <span class="job-step-lvl">Lv.${fe}</span>
          <strong>1st Job: ${l(p.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${y>=2?" is-current":J?" is-ready":""}">
          <span class="job-step-lvl">Lv.${ue}</span>
          <strong>2nd Job: ${w?l(w.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${w?w.color:y===0?"#d6cbb5":p.accentColor}">${l(ca(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${w?`You have mastered the 2nd Job path of the ${w.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:M?`You reached Level ${fe}! Advance to ${p.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:y===0?`Train as a Beginner until Level ${fe} to advance into your 1st Job (${p.name}), then specialize at Level ${ue}!`:N?`Choose your Level ${ue} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${ue} to specialize your ${p.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${m}
      ${o}
      ${G}
      ${h}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${ue})</h3>
      <div class="subclass-grid">${A}</div>
    </div>
  `,c&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(B=>{B.addEventListener("click",()=>{const Q=B.dataset.chooseSubclass;Q&&s.send({type:"choose_subclass",subClass:Q})})}),e.querySelectorAll("[data-respec-subclass]").forEach(B=>{B.addEventListener("click",()=>{const Q=B.dataset.respecSubclass;Q&&s.send({type:"respec_subclass",subClass:Q})})}))}function Xe(e,s){const{player:t,bankFilter:a,bankVaultTab:r}=s,c=t.bank??[],p=t.sharedBank??[],d=r==="shared",S=d?p:c,q=d?Lt:os(t);if(d)be.clear();else{const o=new Set(c.map(i=>i.id));for(const i of Array.from(be))o.has(i)||be.delete(i)}const y=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${d?"":" active"}" data-bank-vault-tab="personal">
        ${H("npc_banker","px-icon-xs")} Personal (${c.length}/${os(t)})
      </button>
      <button type="button" class="talents-tab-btn${d?" active":""}" data-bank-vault-tab="shared">
        ${H("crate","px-icon-xs")} Shared Account (${p.length}/${Lt})
      </button>
    </div>`,w=b.bankSearchQuery.trim().toLowerCase(),M=o=>{if(w&&!(o.name.toLowerCase().includes(w)||o.description.toLowerCase().includes(w)||o.rarity.toLowerCase().includes(w)))return!1;if(a==="all")return!0;const i=le[o.templateId];return a==="scroll"?!!(i?.scrollSpec||o.templateId.includes("reset_scroll")):a==="equipment"?o.kind==="equipment"||o.kind==="tool":a==="consumable"?o.kind==="consumable":o.kind==="material"&&!i?.scrollSpec},J=S.filter(M),N=[{id:"all",label:`All (${S.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(o=>`<button type="button" class="talents-tab-btn${a===o.id?" active":""}" data-bank-filter="${o.id}">${o.label}</button>`).join(""),F=(o,i)=>{const v=re[o.rarity],E=o.kind==="equipment"?Be(o):{},P=o.kind==="equipment"?ye(E):l(o.description),g=o.upgradeLevel>0?` +${o.upgradeLevel}`:"",I=o.quantity>1?` ×${o.quantity}`:"",k=o.kind==="equipment"&&o.slot?Qe(t,E,o.slot,!0):"",n=Math.max(1,Math.min(o.quantity,Se.get(`vault:${o.id}`)??o.quantity));Se.set(`vault:${o.id}`,n);const h=d?Ze(o,n):0,A=!d||t.gold>=h,G=`
      <div class="equip-tooltip-head">
        ${he(o.templateId,o.rarity,{upgradeLevel:o.upgradeLevel,quantity:o.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${v.color}">${o.locked?`${H("lock","px-icon-xs")} `:""}${l(o.name)}${g}${I}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${qe(o,t)}
            <span class="item-rarity-pill" style="color:${v.color}">${v.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${P}</div>
      ${k}
      ${Ue(o,!0)}
      ${Bs(o.quantity,n)}
      ${d?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${A?"#fde68a":"#fca5a5"}; margin-top:4px;">${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${h}g</strong>${A?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${o.id}" ${A?"":"disabled"}>
                 Withdraw${o.quantity>1?` ×${n}`:""} to Bag (-${h}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${o.id}">
                 Withdraw${o.quantity>1?` ×${n}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Le({owner:"bank",key:`bank-vault:${o.id}`,anchorEl:i,html:G,borderColor:v.color,preferredSide:"vertical",ariaLabel:o.name,highlightAnchor:d,bindEvents:B=>{let Q=n;const j=Y=>{if(Q=Math.max(1,Math.min(o.quantity,Y)),Se.set(`vault:${o.id}`,Q),B.querySelectorAll("[data-split-qty]").forEach(z=>{z.classList.toggle("active",Number(z.dataset.splitQty)===Q)}),d){const z=Ze(o,Q),ee=t.gold>=z,se=B.querySelector("[data-tt-fee-line]");se&&(se.style.color=ee?"#fde68a":"#fca5a5",se.innerHTML=`${H("coin","px-icon-xs")} Royal Transfer Fee: <strong>${z}g</strong>${ee?"":` (Have ${t.gold}g)`}`);const W=B.querySelector("[data-tt-shared-withdraw]");W&&(W.disabled=!ee,W.textContent=`Withdraw${o.quantity>1?` ×${Q}`:""} to Bag (-${z}g)`)}else{const z=B.querySelector("[data-tt-withdraw]");z&&(z.textContent=`Withdraw${o.quantity>1?` ×${Q}`:""}`)}};B.querySelectorAll("[data-split-qty]").forEach(Y=>{Y.addEventListener("click",()=>{j(Number(Y.dataset.splitQty))})}),B.querySelector("[data-close-tt]")?.addEventListener("click",()=>{be.delete(o.id),x("bank"),Xe(e,s)}),B.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{be.delete(o.id),Se.delete(`vault:${o.id}`),x("bank"),s.send({type:"bank_withdraw",itemId:o.id,quantity:Q})}),B.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{Se.delete(`vault:${o.id}`),x("bank"),s.send({type:"shared_bank_withdraw",itemId:o.id,quantity:Q})})}})},f=J.length===0?w?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${l(b.bankSearchQuery)}".</p>`:d?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${J.map(o=>{const i=re[o.rarity],v=Ve(o),E=!d&&be.has(o.id),P=d?` • Withdraw Fee ${Ze(o,o.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${E?" is-bank-picked":""}${o.locked?" is-item-locked":""}"
                data-bank-vault-tile="${o.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${i.color}"
                style="border-color:${E?"#4ade80":i.color};"
                title="${l(o.name)} • ${l(v.label)}${P}${o.locked?" (Locked)":""}"
                aria-label="${l(o.name)} (${l(v.label)})"
              >
                <img src="${ce(o.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${E?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${o.locked?`<span class="compact-tile-lock" aria-hidden="true">${H("lock","px-icon-xs")}</span>`:""}
                ${o.upgradeLevel>0?`<span class="compact-tile-upg">+${o.upgradeLevel}</span>`:""}
                ${o.quantity>1?`<span class="compact-tile-qty">×${o.quantity}</span>`:ze(o,t.classId,"is-br")}
              </button>`}).join("")}</div>`,$=be.size,C=da;e.innerHTML=`
    ${y}
    ${d?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${H("coin","px-icon-xs")} Account Shared Vault (${p.length}/${Lt})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${C.common}g · Uncommon ${C.uncommon}g · Rare ${C.rare}g · Epic ${C.epic}g · Mythic ${C.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${H("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${S.length}/${q}</strong>${q>ls?` <span style="color:#86efac;">(+${q-ls} Guild)</span>`:""}</span>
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
        value="${l(b.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${b.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${N}</div>
    ${f}
    ${d?`<div class="bank-batch-bar">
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
  `,Te(e,"bank");const m=e.querySelector("#bank-search-input");if(m?.addEventListener("input",()=>{const o=m.selectionStart??m.value.length;b.bankSearchQuery=m.value,x("bank"),Xe(e,s);const i=e.querySelector("#bank-search-input");i&&(i.focus(),i.setSelectionRange(o,o))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{b.bankSearchQuery="",x("bank"),Xe(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.bankVaultTab==="shared"?"shared":"personal";i!==r&&(La(),s.onSetBankVaultTab(i))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.bankVaultTile,v=S.find(g=>g.id===i);if(!v)return;if(d){b.activeEquipTooltipOwner==="bank"&&b.activeEquipTooltipKey===`bank-vault:${i}`?x("bank"):F(v,o);return}be.has(i)?be.delete(i):be.add(i);const E=e.closest(".rpg-window-scroll"),P=E?.scrollTop??0;if(Xe(e,s),E&&(E.scrollTop=P),be.size===1){const[g]=Array.from(be),I=S.find(n=>n.id===g),k=e.querySelector(`[data-bank-vault-tile="${g}"]`);I&&k&&F(I,k)}else x("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{be.clear(),x("bank"),Xe(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const o=Array.from(be);o.length!==0&&(be.clear(),x("bank"),o.length===1?s.send({type:"bank_withdraw",itemId:o[0]}):s.send({type:"bank_withdraw_batch",itemIds:o}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{x("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(o=>{o.addEventListener("click",()=>{x("bank");const i=o.dataset.bankFilter;i&&s.onSetBankFilter(i)})}),b.activeEquipTooltipOwner==="bank"&&b.activeEquipTooltipKey?.startsWith("bank-vault:")){const o=b.activeEquipTooltipKey.slice(11),i=S.find(E=>E.id===o),v=i?e.querySelector(`[data-bank-vault-tile="${o}"]`):null;i&&v&&(d||be.size===1)?F(i,v):x("bank")}}export{qe as A,Ve as B,ze as C,Ea as D,Aa as E,Te as F,Pa as G,Le as H,qa as I,ft as J,Ue as K,Ot as L,gs as R,u as S,Qt as _,za as a,Xa as b,La as c,x as d,Ya as e,oo as f,_a as g,Re as h,ao as i,Za as j,De as k,so as l,b as m,ka as n,l as o,lo as p,eo as q,io as r,bs as s,to as t,Ca as u,he as v,Ms as w,we as x,ye as y,Qe as z};
