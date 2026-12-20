const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel--WvMn_rP.js","./sprites-BvpRoS1q.js","./shared-Bw7hanAa.js","./skillingPanel-DkcP_kiy.js","./atlasPanel-_r9QN3rC.js"])))=>i.map(i=>d[i]);
import{t as pe,u as R,e as zs,f as js,C as Ns,r as Os,d as Fs}from"./sprites-BvpRoS1q.js";import{I as le,R as ce,f as qs,J as Ls,d as Ds,K as Dt,s as Qt,L as Qs,N as Jt,O as Vs,C as it,U as Us,V as Gs,y as ft,X as ve,Y as ye,_ as Js,$ as Cs,a0 as ze,a1 as He,a2 as Ws,a3 as Ms,a4 as qt,a5 as Xt,a6 as Zt,a7 as Ce,a8 as Ks,a9 as Es,aa as Ys,ab as Xs,ac as Zs,ad as Vt,ae as ea,af as es,ag as Lt,ah as Ct,ai as nt,aj as ts,ak as ta,al as sa,am as Mt,an as aa,ao as oa,ap as Et,aq as ss,ar as la,as as ia,at as na,au as mt,Q as as,e as os,av as ls,aw as is,ax as ns,ay as Bt,az as ra,aA as ca,aB as da,aC as pa,l as Bs,aD as Ts,aE as yt,aF as $t,aG as Tt,aH as rs,aI as lt,aJ as ua,aK as cs,aL as It,aM as ds,aN as tt,aO as rt,aP as ba,aQ as ga,aR as At,aS as fa,aT as va,aU as ma,aV as ha,aW as xt,aX as ya,aY as Pt,aZ as Rt,a_ as Ht,a$ as ps,b0 as $a,A as Fe,b1 as us,b2 as bs}from"./shared-Bw7hanAa.js";const ka="modulepreload",Sa=function(e,s){return new URL(e,s).href},gs={},Wt=function(s,t,a){let r=Promise.resolve();if(t&&t.length>0){let b=function(y){return Promise.all(y.map(q=>Promise.resolve(q).then(B=>({status:"fulfilled",value:B}),B=>({status:"rejected",reason:B}))))};const d=document.getElementsByTagName("link"),S=document.querySelector("meta[property=csp-nonce]"),L=S?.nonce||S?.getAttribute("nonce");r=b(t.map(y=>{if(y=Sa(y,a),y in gs)return;gs[y]=!0;const q=y.endsWith(".css"),B=q?'[rel="stylesheet"]':"";if(!!a)for(let F=d.length-1;F>=0;F--){const V=d[F];if(V.href===y&&(!q||V.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${y}"]${B}`))return;const Q=document.createElement("link");if(Q.rel=q?"stylesheet":ka,q||(Q.as="script"),Q.crossOrigin="",Q.href=y,L&&Q.setAttribute("nonce",L),document.head.appendChild(Q),q)return new Promise((F,V)=>{Q.addEventListener("load",F),Q.addEventListener("error",()=>V(new Error(`Unable to preload CSS for ${y}`)))})}))}function c(b){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=b,window.dispatchEvent(d),!d.defaultPrevented)throw b}return r.then(b=>{for(const d of b||[])d.status==="rejected"&&c(d.reason);return s().catch(c)})},u={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>'},Is={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:u.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:u.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:u.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:u.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:u.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:u.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:u.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:u.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:u.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:u.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.leaf}};function Za(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${pe(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:u.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:u.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:u.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:u.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:u.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:u.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:u.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:u.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const a=Is[e.id];if(a)return{svgHtml:a.iconSvg,color:a.rim,bg:a.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:u.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:u.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:u.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:u.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:u.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:u.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:u.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:u.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:u.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:u.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:u.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:u.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:u.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:u.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:u.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:u.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:u.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:u.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:u.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:u.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:u.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const r=u[t];return r?{svgHtml:r,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:u.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function fs(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function eo(e,s){return[...e].sort((t,a)=>{const r=fs(t)-fs(a);return r!==0?r:t.id.localeCompare(a.id)})}function _a(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=le[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function wa(){const e=[];for(const s of Object.values(le)){if(s.kind!=="consumable")continue;const t=xe(`item:${s.id}`);t&&e.push(t)}return e}function to(e){return e==="knight"?u.sword:e==="wizard"?u.fireball:u.bow}function xe(e){if(!e)return null;if(e.startsWith("item:")){const a=e.slice(5),r=le[a];if(!r||r.kind!=="consumable")return null;const c=_a(a),b=pe(a),d=r.name.split(" "),S=a==="health_potion"?"HP Pot":a==="mana_potion"?"MP Pot":d[d.length-1].slice(0,7),L=r.defaultRarity?ce[r.defaultRarity].color:c.rim;return{id:e,name:r.name,short:S,bg:c.bg,bg2:c.bg2,rim:a==="health_potion"||a==="mana_potion"?c.rim:L,fg:c.fg,iconSvg:`<img src="${b}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:a}}const s=qs[e];if(!s)return null;const t=Is[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:u.bolt}}function qa(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function zt(e,s){let t=0;for(const a of e.inventory)a.templateId===s&&(t+=a.quantity);return t}const C={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},La={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:u.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:u.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:C.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:u.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:u.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:C.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:C.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:C.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:C.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:C.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:u.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:C.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:C.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:C.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:C.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:C.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:C.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:C.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:C.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:C.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:C.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:C.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:C.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:C.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:C.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:C.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:C.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:C.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:u.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:C.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:C.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:C.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:C.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:C.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:C.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:u.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:C.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:C.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:C.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:C.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:C.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:C.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:C.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:u.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:C.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:C.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:C.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:C.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:u.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:u.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:C.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:C.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:C.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:C.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:u.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:C.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:C.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:C.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:C.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:C.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:C.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:C.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:u.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:C.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:C.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:u.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:C.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:C.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:u.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:C.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:C.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:C.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:C.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:C.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:u.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:u.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:C.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:C.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:C.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:C.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:C.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:C.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:C.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:C.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:u.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:u.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:u.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:C.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:C.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:C.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:u.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:C.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:C.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:C.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:u.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:C.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:C.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:C.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:C.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:C.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:C.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:C.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:C.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:C.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:C.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:C.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:u.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:C.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:C.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:u.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:C.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:u.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:C.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:u.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:C.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:u.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:u.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:u.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:C.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:u.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:u.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:u.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:C.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:u.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:C.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:u.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:C.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:u.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:C.quicksilver_draw}};function Ke(e){const s=Ls[e],t={stick:u.stick,wand:u.wand,slingshot:u.slingshot,sword:u.sword,fireball:u.fireball,bow:u.bow,cleave:u.cleave,meteor:u.meteor,frost:u.frost,arrow:u.arrow,volley:u.volley},r={basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...r,iconSvg:t[s?.icon??"sword"]??u.sword}}function vs(e,s="#f2c15a"){const t=La[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:u.arcane_brilliance}}function Ca(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function so(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function ao(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function oo(e){return e.replace(/👑/g,R("crown","px-icon-xs")).replace(/🔥/g,R("flame","px-icon-xs")).replace(/🚩/g,R("flag","px-icon-xs")).replace(/🏆/g,R("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,R("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,R("sword_cross","px-icon-xs")).replace(/🪙|💰/g,R("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,R("hammer","px-icon-xs")).replace(/🍀/g,R("clover","px-icon-xs")).replace(/🧭/g,R("compass","px-icon-xs")).replace(/🍃/g,R("leaf","px-icon-xs")).replace(/📜/g,R("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,R("biome_skull","px-icon-xs")).replace(/✨/g,R("sparkle","px-icon-xs")).replace(/⭐|🌟/g,R("star","px-icon-xs")).replace(/🐾|🐶/g,R("paw","px-icon-xs")).replace(/🔔/g,R("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,R("node_pickaxe","px-icon-xs")).replace(/🐟/g,R("node_fish","px-icon-xs")).replace(/🌿/g,R("node_herb","px-icon-xs")).replace(/🪵|🌲/g,R("node_axe","px-icon-xs")).replace(/💎|🔮/g,R("node_rune","px-icon-xs")).replace(/📦/g,R("crate","px-icon-xs")).replace(/🏦/g,R("npc_banker","px-icon-xs"))}const ge=new Set,he=new Set;function Ma(){ge.clear(),he.clear(),I("bank"),I("inventory")}const Ea={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},Ba={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},Ta=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function o(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function we(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const Be={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},As={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},Ut=["helm","armor","gloves","boots"],ms=["weapon","offhand","cape","amulet","ring"];function Ye(e,s,t,a=!1){if(!t||!s)return"";const r=e.equipment[t],c=Vs(s,r);if(!r){const q=c.map(B=>`<span class="cmp-chip cmp-up">${o(B.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${a?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${Be[t]}:</span>
        ${q||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const b=`${r.name}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}`,d=c.filter(q=>q.delta>0).length,S=c.filter(q=>q.delta<0).length,L=d>0&&S===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':S>0&&d===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':d>0&&S>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",y=c.length>0?c.map(q=>`<span class="cmp-chip ${q.delta>0?"cmp-up":"cmp-down"}">${o(q.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${a?" is-compact":""}">
      ${L}
      <span class="compare-label">vs ${o(b)}:</span>
      ${y}
    </div>`}let Le=0,ut=null;function Ue(){ut!==null&&(window.clearTimeout(ut),ut=null)}function bt(e,s=!1){const t=Qs(e),a=Jt(e),r=a.count>0&&Date.now()<Le,c=s?t.count>0?`Sell Junk (${t.totalGold}g)`:"No Junk":t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",b=r?`Confirm Sell All? (${a.totalGold}g)`:s?a.count>0?`Sell All (${a.totalGold}g)`:"Sell All":a.count>0?`Sell All (${a.count} • ${a.totalGold}g)`:"Sell All";return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class (your class gear first, then off-class gear grouped by class) and compact stacks">⇅ Sort</button>
      <button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${c}</button>
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${a.count>0?" has-items":""}${r?" is-confirming":""}" ${a.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${b}</button>
    </div>`}function gt(e){const s=Jt(e);if(!(s.count>0&&Date.now()<Le)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const r=[];s.toolCount>0&&r.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&r.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&r.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const c=s.notableNames.length>0?` (${s.notableNames.map(b=>o(b)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${R("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${r.join(" &amp; ")}${c}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${R("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function kt(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Le=0,Ue(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Le=0,Ue(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Le=0,Ue(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Le=0,Ue(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Le=0,Ue(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const a=Date.now();if(a<Le)Le=0,Ue(),s.send({type:"sell_all_bag"});else{const r=Jt(s.player),b=r.toolCount>0||r.rareOrHigherCount>0||r.upgradedCount>0?9e3:4500;Le=a+b,Ue(),ut=window.setTimeout(()=>{ut=null,e.isConnected&&t()},b+60),t()}})}function Ze(e){let s;return typeof e=="string"?s=le[e]?.classRestriction:"templateId"in e?s=e.classRestriction??le[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function Te(e,s,t={}){const a=typeof s=="string"?s:s?.classId,r=typeof s=="object"&&s?s:void 0,c=Ze(e),b=!!(a&&c.classId&&c.classId!==a),d=b&&a?`${c.label} only (your hero is ${it[a]?.name??a})`:c.title,S=t.mini?c.short:c.label,L=`<span class="item-class-pill ${c.cssMod}${b?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${c.classId??"all"}" title="${o(d)}">${o(S)}</span>`,y=typeof e=="string"?le[e]:"templateId"in e?le[e.templateId]:le[e.id],q=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,B=typeof e=="string"?y?.kind:e.kind??y?.kind,J=typeof e=="string"?y?.slot:e.slot??y?.slot;if(!J||B!=="equipment"&&B!=="tool")return L;const Q=typeof e=="string"?y?.requiredJobTier:e.requiredJobTier??y?.requiredJobTier,F=Us({templateId:q,kind:B,slot:J,classRestriction:c.classId??void 0,requiredJobTier:Q}),V=Math.max(1,typeof e=="string"?y?.minLevel??1:e.minLevel??y?.minLevel??1);if(B==="tool"){const _=y?.toolKind,$=_?Gs[_]:null,n=Math.max(1,y?.reqSkillLevel??1),h=$?$[0].toUpperCase()+$.slice(1):"Skill",P=r&&$?r.skills[$]?.level??1:null,G=P!==null&&P<n,T=G?" is-req-unmet":P!==null?" is-req-met":"";if(t.mini)return`${L}<span class="item-req-pill is-lvl is-mini${T}" title="${o(`${h} Lv.${n} required`)}">Lv.${n}</span>`;const D='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',N=`<span class="item-req-pill is-lvl${T}" title="${o(G?`Requires ${h} Lv.${n} (you are Lv.${P})`:`Requires ${h} Lv.${n}`)}">${o(`${h} Lv.${n}`)}</span>`;return`${L}${D}${N}`}const f=r?ft(r):null,k=f!==null&&f<F,M=r!==void 0&&r.level<V,m=k?" is-req-unmet":"",l=M?" is-req-unmet":r?" is-req-met":"";if(t.mini){const _=F>0?`<span class="item-req-pill is-job is-job-${F} is-mini${m}" title="${F===1?"1st Job required":"2nd Job required"}">${F===1?"1st":"2nd"}</span>`:"",$=`<span class="item-req-pill is-lvl is-mini${l}" title="Character Level ${V} required">Lv.${V}</span>`;return`${L}${_}${$}`}const i=F===2?"2nd Job":F===1?"1st Job":"Beginner+",v=F===2?`Requires 2nd Job (Lv.${ve}+)`:F===1?`Requires 1st Job (${c.classId?c.label:"Class"}, Lv.${ye}+)`:"Usable by Beginner (Lv.1+) and higher jobs",E=M?`Requires Character Level ${V} (you are Level ${r?.level??1})`:`Requires Character Level ${V}`,x=`<span class="item-req-pill is-job is-job-${F}${m}" title="${o(v)}">${i}</span>`,p=`<span class="item-req-pill is-lvl${l}" title="${o(E)}">Lv.${V}</span>`;return`${L}${x}${p}`}function Ia(){document.getElementById("equip-error-popup")?.remove()}function hs(e,s){Ia();const t=s.filter(L=>L.trim().length>0);if(t.length===0)return;const a=document.createElement("div");a.id="equip-error-popup",a.className="equip-error-overlay",a.setAttribute("role","alertdialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Cannot Equip Item");const r=e?ce[e.rarity].color:"#fca5a5",c=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",b=e?`
      <div class="equip-error-item-row">
        ${_e(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
        <div class="equip-error-item-meta">
          <strong style="color:${r}">${o(e.name)}${c}</strong>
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
        ${t.map(L=>`<li>${o(L)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const d=()=>{window.removeEventListener("keydown",S),a.remove()},S=L=>{(L.key==="Escape"||L.key==="Enter")&&(L.preventDefault(),d())};a.addEventListener("click",L=>{L.target===a&&d()}),a.querySelectorAll("[data-close-equip-err]").forEach(L=>{L.addEventListener("click",d)}),window.addEventListener("keydown",S),document.body.appendChild(a)}function Ve(e,s,t=""){const a=Ze(e);if(!a.classId)return"";const r=!!(s&&a.classId!==s);return`<span class="item-tile-cls-pip ${a.cssMod}${r?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${a.short}</span>`}function _e(e,s,t={}){const a=ce[s].color,r=pe(e),c=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",b=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",d=Ve(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${a}88; box-shadow: inset 0 0 12px ${a}24;">
      <img src="${r}" alt="" class="item-sprite-img" draggable="false" />
      ${d}
      ${c}
      ${b}
    </div>`}function ht(e,s){const t=e.getContext("2d");if(!t)return;const a=e.width,r=e.height;t.clearRect(0,0,a,r);const c=s.equipment.weapon?.upgradeLevel??0,b=c>=8?"rgba(255, 213, 79, 0.34)":c>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",d=t.createRadialGradient(a*.5,r*.48,8,a*.5,r*.48,a*.46);d.addColorStop(0,b),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.fillRect(0,0,a,r),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(a*.5,r*.87,a*.31,r*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(a*.5,r*.86,a*.29,r*.075,0,0,Math.PI*2),t.stroke();const S=zs(s.equipment),L=js(s.classId,De.pose,S,s.cosmetics),y=Math.round(a*.78),q=Math.round(y*(Ns/Os)),B=y+q*2,J=Math.round((a-y)/2),Q=Math.round(r*.86-y+4);t.save(),t.imageSmoothingEnabled=!1,De.flip&&(t.translate(a,0),t.scale(-1,1)),t.drawImage(L,J-q,Q-q,B,B),t.restore()}const De={pose:"idle",flip:!1};function Aa(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function ys(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const g={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,inspectedForgeScrollId:null,inspectedTreeNodeId:null,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:Ws[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function St(e){if(e.kind!=="equipment")return"";const s=le[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?Cs(s):5,a=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${a>0?` • +${a} Scrolled`:""}</span>`}function Xe(e,s=!1){if(!e.legendaryAspect)return"";const t=Js[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${o(t.description)}"><strong>★ ${o(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${o(t.name)}</strong>
      <span>${o(t.description)}</span>
    </div>`:""}function $s(e,s){const t=e.equipment[s];if(!t){const d=pe(As[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${d}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${Be[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${Be[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const a=ce[t.rarity],r=ze(t),c=t.setId??le[t.templateId]?.setId,b=c?`<span class="set-tag-pill" style="color:${He[c].color}">${o(He[c].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${a.color}66">
      ${_e(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${a.color}">${o(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${Be[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?o(t.description):we(r)}</div>
        ${Xe(t,!0)}
        <div class="item-meta-pills">${Te(t,e)}${St(t)}${b}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let Ee=null,ks=!1;function lo(){return!!(Ee&&Ee.isConnected)}function I(e){if(e&&g.activeEquipTooltipOwner&&g.activeEquipTooltipOwner!==e)return;const s=e??g.activeEquipTooltipOwner;Ee&&(Ee.remove(),Ee=null),(!e||e==="character")&&(g.inspectedEquipSlot=null,g.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(g.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(g.inspectedBagItemId=null,g.inspectedQuestPouchId=null),(!e||e==="spells")&&(g.inspectedSpellEntryId=null),(!e||e==="skills")&&(g.inspectedSkillKey=null,g.inspectedCollectionEntryId=null),(!e||e==="forge")&&(g.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(g.inspectedShopOfferId=null),(!e||e==="codex")&&(g.selectedBestiaryId=null),(!e||e==="world_map")&&(g.selectedWorldMapZoneId=null,g.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(g.selectedSellItemId=null,g.inspectedMarketListingId=null),(!e||e==="talents")&&(g.inspectedTreeNodeId=null),g.activeEquipTooltipOwner=null,g.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(a=>{a.classList.remove("is-selected");const r=a.dataset.baseBorderColor;r?a.style.borderColor=r:(a.classList.contains("equip-icon-btn")||a.classList.contains("compact-slot-tile"))&&a.style.removeProperty("border-color")})}function xa(){ks||(ks=!0,document.addEventListener("pointerdown",e=>{if(!Ee)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||I()}),window.addEventListener("resize",()=>I()))}function Pa(e,s,t){const a=s.getBoundingClientRect(),r=window.innerWidth,c=window.innerHeight,b=8,d=8,S=s.closest(".rpg-window");let L=b;S&&S.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(m=>{const l=m.getBoundingClientRect();l.width>0&&l.height>0&&l.bottom>L&&l.bottom<c*.68&&(L=Math.max(L,l.bottom+4))});const y=Math.max(160,c-b*2);e.style.maxHeight=`${y}px`,e.classList.toggle("is-scrollable",e.scrollHeight>y+2);const q=e.offsetWidth,B=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const J=a.right+d+q<=r-b,Q=a.left-d-q>=b,F=S?.getBoundingClientRect()??null;let V=t;if(t==="right"){const M=F?a.right+d<F.right-8:!1,m=F?a.left-d-q<=F.left+8:!1,l=L>b+20&&a.top-4<L;Q&&l&&M&&m?V="left":V=J?"right":Q?"left":"vertical"}else t==="left"&&(V=Q?"left":J?"right":"vertical");let f=b,k=b;if(V==="right"||V==="left"){f=V==="right"?a.right+d:a.left-d-q,f=Math.max(b,Math.min(r-q-b,f));const m=(F?f<F.right-4&&f+q>F.left+4:!1)&&c-B-b>=L?L:b;k=Math.max(m,Math.min(c-B-b,a.top-4));const l=Math.max(14,Math.min(B-14,a.top+a.height/2-k));e.classList.add(V==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(l)}px`)}else{const M=a.bottom+d+B<=c-b,m=a.top-d-B>=L,l=M||!m;k=l?a.bottom+d:a.top-d-B;const i=c-B-b>=L?L:b;k=Math.max(i,Math.min(c-B-b,k)),f=Math.max(b,Math.min(r-q-b,a.left+a.width/2-q/2));const v=Math.max(14,Math.min(q-14,a.left+a.width/2-f));e.classList.add(l?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(v)}px`)}e.style.left=`${Math.round(f)}px`,e.style.top=`${Math.round(k)}px`}function Ie(e){xa();const s=new Set([e.owner]);g.activeEquipTooltipOwner&&s.add(g.activeEquipTooltipOwner),s.forEach(d=>{document.querySelectorAll(`[data-tt-owner="${d}"].is-selected`).forEach(S=>{S.classList.remove("is-selected"),S.dataset.baseBorderColor&&(S.style.borderColor=S.dataset.baseBorderColor)})}),Ee&&(Ee.remove(),Ee=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,a=document.createElement("div");a.id="equip-stat-tooltip",a.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,a.setAttribute("role","dialog"),a.setAttribute("aria-label",e.ariaLabel??"Details"),a.dataset.tooltipOwner=e.owner,a.style.borderColor=e.borderColor,a.innerHTML=e.html;const r=e.anchorEl.closest(".rpg-window"),c=Array.from(document.querySelectorAll(".rpg-window")).reduce((d,S)=>Math.max(d,parseInt(S.style.zIndex||"50",10)||50),50),b=r&&parseInt(r.style.zIndex||"50",10)||50;a.style.zIndex=String(Math.max(c,b)+25),a.style.visibility="hidden",a.style.left="8px",a.style.top="8px",t.appendChild(a),Pa(a,e.anchorEl,e.preferredSide??"right"),a.style.visibility="visible",e.bindEvents?.(a),Ee=a,g.activeEquipTooltipOwner=e.owner,g.activeEquipTooltipKey=e.key}function Ra(e,s,t,a,r,c){Ie({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:a,preferredSide:r,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:c})}function je(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{g.activeEquipTooltipOwner===s&&I(s)},{passive:!0}))}function Ha(e,s,t,a,r,c,b=!1){const{player:d}=s,S=(y,q)=>{const B=le[y.templateId];if(!B)return;g.inspectedShopOfferId=y.templateId;const J=B.defaultRarity??(y.templateId==="safe_charm"?"rare":y.templateId==="starlight_stone"?"uncommon":"common"),Q=ce[J],F=b&&d.inventory.some(l=>l.templateId===y.templateId),V=Dt(y.templateId),f=!!(V&&!Qt(d,V)),k=V?Ms[V]:null,M=B.kind==="equipment"&&B.slot&&B.baseStats?Ye(d,B.baseStats,B.slot,!0):"",m=`
      <div class="equip-tooltip-head">
        ${_e(y.templateId,J,{compact:!0,viewerClassId:d.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${Q.color}">${o(B.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Te(B,d)}
            <span class="gold-pill">${y.price}g</span>
            ${F?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${o(B.description)}</div>
      ${M}
      ${f&&k?`<div class="quest-lock-note">${R("lock","px-icon-xs")} Complete <strong>${o(k.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${y.templateId}" ${f||d.gold<y.price?"disabled":""}>
          ${f?`${R("lock","px-icon-xs")} Quest Locked`:`Buy (${y.price}g)`}
        </button>
      </div>`;Ie({owner:t,key:`shop:${y.templateId}`,anchorEl:q,html:m,borderColor:Q.color,preferredSide:"right",ariaLabel:B.name,bindEvents:l=>{l.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I(t)}),l.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:y.templateId})})}})},L=a.map(y=>{const q=le[y.templateId];if(!q)return"";const B=q.defaultRarity??(y.templateId==="safe_charm"?"rare":y.templateId==="starlight_stone"?"uncommon":"common"),J=ce[B],Q=Dt(y.templateId),F=!!(Q&&!Qt(d,Q)),V=b&&d.inventory.some(M=>M.templateId===y.templateId),f=g.activeEquipTooltipOwner===t&&g.inspectedShopOfferId===y.templateId,k=Ze(q);return`
        <button
          type="button"
          class="compact-shop-tile${f?" is-selected":""}${F?" is-dimmed":""}"
          data-inspect-shop="${y.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${J.color}"
          style="border-color:${f?"#ffe07d":J.color};"
          title="${o(q.name)} • ${o(k.label)} (${y.price}g)"
        >
          <img src="${pe(y.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${F?`<span class="compact-tile-warn">${R("lock","px-icon-xs")}</span>`:V?'<span class="compact-tile-key">✓</span>':""}
          ${Ve(q,d.classId,"is-tr")}
          <span class="compact-shop-price">${y.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${r}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${L}</div>
  `,je(e,t),kt(e,s,c),e.querySelectorAll("[data-inspect-shop]").forEach(y=>{y.addEventListener("click",()=>{const q=y.dataset.inspectShop,B=a.find(J=>J.templateId===q);B&&(g.activeEquipTooltipOwner===t&&g.activeEquipTooltipKey===`shop:${q}`?I(t):S(B,y))})}),g.activeEquipTooltipOwner===t&&g.inspectedShopOfferId){const y=a.find(B=>B.templateId===g.inspectedShopOfferId),q=y?e.querySelector(`[data-inspect-shop="${g.inspectedShopOfferId}"]`):null;y&&q?S(y,q):I(t)}}function io(e){Ds[e]&&(g.selectedWorldMapZoneId=e,g.pendingFocusWorldMapTooltip=!0)}const Me=new Map;function za(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(a=>a.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function xs(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${za(e).map(a=>`<button type="button" class="bank-split-chip${s===a.qty?" active":""}" data-split-qty="${a.qty}">${a.label}</button>`).join("")}
    </div>`}function ja(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const Ss={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let ct="stock",Ge=null,st=null,_s=null,Pe=null,Re=null,Qe=null,jt=null,Nt=null,Ot=null;const Gt=new WeakMap;function Je(){return Pe?Promise.resolve(Pe):(jt||(jt=Wt(()=>import("./socialPanel--WvMn_rP.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(Pe=e,e))),jt)}function We(){return Re?Promise.resolve(Re):(Nt||(Nt=Wt(()=>import("./skillingPanel-DkcP_kiy.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(Re=e,e))),Nt)}function at(){return Qe?Promise.resolve(Qe):(Ot||(Ot=Wt(()=>import("./atlasPanel-_r9QN3rC.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(Qe=e,e))),Ot)}function no(){const e=()=>{at(),We(),Je()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function me(e,s,t,a,r,c){if(Gt.set(e,{modal:s,ctx:t}),a){c(a,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${o(Na(s))}…</div>`),r().then(b=>{delete e.dataset.lazyLoading;const d=Gt.get(e);!e.isConnected||!d||d.modal!==s||c(b,e,d.ctx)})}function Na(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack & Quick Slots";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function ro(e,s,t){switch(Gt.set(e,{modal:s,ctx:t}),s){case"character":Fa(e,t);break;case"inventory":Se(e,t);break;case"bank":ot(e,t);break;case"market":me(e,s,t,Qe,at,(a,r,c)=>a.renderMarket(r,c));break;case"talents":Ga(e,t);break;case"jobs":Wa(e,t);break;case"quests":Qa(e,t);break;case"dialogue":Va(e,t);break;case"quest_complete":Ua(e,t);break;case"forge":Ps(e,t);break;case"spells":Kt(e,t);break;case"skills":me(e,s,t,Re,We,(a,r,c)=>a.renderSkills(r,c));break;case"slayer":me(e,s,t,Qe,at,(a,r,c)=>a.renderSlayer(r,c));break;case"world_map":me(e,s,t,Qe,at,(a,r,c)=>a.renderWorldMap(r,c));break;case"pets":me(e,s,t,Qe,at,(a,r,c)=>a.renderPets(r,c));break;case"cooking":me(e,s,t,Re,We,(a,r,c)=>a.renderCooking(r,c));break;case"smithing":me(e,s,t,Re,We,(a,r,c)=>a.renderSmithing(r,c));break;case"herblore":me(e,s,t,Re,We,(a,r,c)=>a.renderHerblore(r,c));break;case"runecrafting":me(e,s,t,Re,We,(a,r,c)=>a.renderRunecrafting(r,c));break;case"skilling_vendor":me(e,s,t,Re,We,(a,r,c)=>a.renderSkillingVendor(r,c));break;case"party":me(e,s,t,Pe,Je,(a,r,c)=>a.renderPartyAndPq(r,c));break;case"guild":me(e,s,t,Pe,Je,(a,r,c)=>a.renderGuild(r,c));break;case"friends":me(e,s,t,Pe,Je,(a,r,c)=>a.renderFriends(r,c));break;case"inspect":me(e,s,t,Pe,Je,(a,r,c)=>a.renderInspect(r,c));break;case"trade":me(e,s,t,Pe,Je,(a,r,c)=>a.renderTrade(r,c));break;case"codex":me(e,s,t,Qe,at,(a,r,c)=>a.renderCodex(r,c));break;case"chat":me(e,s,t,Pe,Je,(a,r,c)=>a.renderChat(r,c));break;case"merchant":pt(e,t);break;case"settings":Rs(e,t);break}}function ws(e,s,t){const a=e.equipment[s];if(!a){const b=pe(As[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${Be[s]} (Empty)"
        aria-label="${Be[s]} Empty"
      >
        <img src="${b}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${Ea[s]}</span>
      </button>`}const r=ce[a.rarity],c=Ze(a);return`
    <button
      type="button"
      class="equip-icon-btn${t?" is-selected":""}"
      data-inspect-slot="${s}"
      data-base-border-color="${r.color}"
      style="border-color: ${t?"#ffe07d":r.color};"
      title="${o(a.name)}${a.upgradeLevel>0?` +${a.upgradeLevel}`:""} • ${o(c.label)}"
      aria-label="${o(a.name)} (${o(c.label)})"
    >
      <img src="${pe(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
      ${Ve(a,e.classId)}
      ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
    </button>`}function Oa(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${Be[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${Be[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const a=ce[t.rarity],r=ze(t),c=t.setId??le[t.templateId]?.setId,b=c?`<span class="set-tag-pill" style="color:${He[c].color}">${o(He[c].name)}</span>`:"";return{borderColor:a.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${a.color}99;">
          <img src="${pe(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${Ve(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${a.color}">${o(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${a.color}">${a.label}</span>
            ${Te(t,e)}
            <span class="equip-slot-tag">${Be[s]}</span>
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?o(t.description):we(r)}</div>
      ${Xe(t,!0)}
      <div class="item-meta-pills">${St(t)}${b}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Ft(e,s,t,a){const{html:r,borderColor:c}=Oa(s.player,t),b=Ut.includes(t)?"right":"left";Ra("character",a,r,c,b,d=>{d.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{I("character")}),d.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{I("character"),s.onOpenModal?.("inventory")}),d.querySelector("[data-unequip]")?.addEventListener("click",()=>{I("character"),s.send({type:"unequip_slot",slot:t})})}),je(e,"character")}function Fa(e,s){const{player:t,compactPhone:a,characterSubTab:r}=s,c=Bs(t),b=it[t.classId],d=t.subClass?Ce[t.subClass]:null,S=Ts(t),L=ba(t).length,y=ga(t),q=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${r==="gear"?" active":""}" data-char-subtab="gear">${R("sword_cross","px-icon-xs")} Gear &amp; Stats</button>
      <button type="button" class="talents-tab-btn${r==="style"?" active":""}" data-char-subtab="style">${R("sparkle","px-icon-xs")} Style &amp; Titles (${L}/${At.length})</button>
    </div>
  `;if(r==="style"){g.activeEquipTooltipOwner==="character"&&I("character");const m=t.cosmetics?.hairStyle??"classic",l=t.cosmetics?.hairColor??"",i=t.cosmetics?.cloakTint??null,v=t.cosmetics?.titleId??null,E=fa.map(n=>`<button type="button" class="style-chip-btn${m===n.id?" active":""}" data-cosmetic-hair-style="${n.id}">${o(n.label)}</button>`).join(""),x=va.map(n=>`<button type="button" class="style-swatch-btn${l===n.hex?" active":""}" data-cosmetic-hair-color="${n.hex??""}" style="background:${n.hex??"#666"};" title="Hair: ${o(n.label)}" aria-label="${o(n.label)}"></button>`).join(""),p=ma.map(n=>`<button type="button" class="style-swatch-btn${(i??"")===(n.hex??"")?" active":""}${n.hex?"":" is-reset"}" data-cosmetic-cloak="${n.hex??""}" style="${n.hex?`background:${n.hex};`:""}" title="Cloak Dye: ${o(n.label)}" aria-label="${o(n.label)}">${n.hex?"":"↺"}</button>`).join(""),_=[`<button type="button" class="title-badge-btn${v?"":" active"}" data-cosmetic-title="">No Title</button>`,...At.map(n=>{const h=n.isUnlocked(t),P=v===n.id;return`
          <button
            type="button"
            class="title-badge-btn${P?" active":""}${h?"":" is-locked"}"
            data-cosmetic-title="${n.id}"
            ${h?"":"disabled"}
            style="${h?`border-color:${n.badgeColor}66;`:""}"
            title="${o(h?`${n.label} — Tap to display above your hero`:`Locked: ${n.unlockHint}`)}"
          >
            <span style="color:${h?n.badgeColor:"var(--ink-muted)"}; font-weight:700;">${h?`«${o(n.label)}»`:`${R("lock","px-icon-xs")} ${o(n.label)}`}</span>
            <small>${h?P?"Equipped ✓":"Equip":o(n.unlockHint)}</small>
          </button>`})].join("");e.innerHTML=`
      ${q}
      <div class="wardrobe-hero-strip">
        <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="112" height="112" aria-label="Wardrobe Preview"></canvas>
        <div class="wardrobe-hero-info">
          <strong>${o(t.name)}</strong>
          <div class="item-stats-line">${y?`<span style="color:${y.badgeColor}; font-weight:700;">«${o(y.label)}»</span>`:"No active Title equipped"}</div>
          <div class="item-stats-line">Duels: <strong>${t.duelWins??0}W - ${t.duelLosses??0}L</strong></div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Style</span>
            <div class="style-chip-row">${E}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Hair Color</span>
            <div class="style-swatch-row">${x}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${p}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${L}/${At.length})</h3>
        <div class="titles-grid">${_}</div>
      </div>
    `;const $=e.querySelector("#paper-doll-canvas");$&&ht($,t),e.querySelectorAll("[data-char-subtab]").forEach(n=>{n.addEventListener("click",()=>{s.onSetCharacterSubTab(n.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(n=>{n.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:n.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(n=>{n.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:n.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:h||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:h||null})})});return}!a&&g.activeEquipTooltipOwner==="character"&&I("character");const B=a?Ut.map(m=>ws(t,m,g.inspectedEquipSlot===m)).join(""):Ut.map(m=>$s(t,m)).join(""),J=a?ms.map(m=>ws(t,m,g.inspectedEquipSlot===m)).join(""):ms.map(m=>$s(t,m)).join(""),Q=c.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${c.activeSets.map(m=>{const i=He[m.id].tiers.map(v=>`<span class="set-tier-chip ${m.equippedCount>=v.pieces?"active":"inactive"}">(${v.pieces}pc) ${o(v.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${m.color}">${o(m.name)} (${m.equippedCount}/${m.totalPieces})</strong>
                    <div class="set-tier-chips">${i}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",F=yt.map(m=>`<div class="stat-box"><span>${$t[m].label}</span><strong>${S[m]}</strong></div>`).join(""),V=["Bossing","Farming","Skilling"],f=(m,l)=>{const i=t.loadouts?.[m]??null,v=i?.name??V[m]??`Set ${m+1}`;g.inspectedLoadoutSlot=m;const E=i?.equipmentNames?Object.entries(i.equipmentNames).filter(([,$])=>!!$):[],x=E.length>0?E.map(([$,n])=>`<div class="loadout-tt-row"><span>${o(Be[$]??$)}</span><strong>${o(n)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',p=i?.actionBars?.length??0,_=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${m+1}: ${o(v)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${x}</div>
      ${p>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${p} action bar${p===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${o(v)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${i?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${i?"Save &amp; Rename":"Save Current"}</button>
        ${i?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;Ie({owner:"character",key:`loadout:${m}`,anchorEl:l,html:_,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${m+1}`,bindEvents:$=>{$.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("character")}),$.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{I("character"),s.send({type:"apply_loadout",slot:m})});const n=$.querySelector("#btn-loadout-tt-save");n?.addEventListener("click",()=>{const P=$.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(i&&n.dataset.confirmed!=="1"){n.dataset.confirmed="1",n.textContent="Confirm Overwrite?",n.classList.add("btn-danger");return}I("character"),s.send({type:"save_loadout",slot:m,name:P||void 0})});const h=$.querySelector("#btn-loadout-tt-delete");h?.addEventListener("click",()=>{if(h.dataset.confirmed!=="1"){h.dataset.confirmed="1",h.textContent="Confirm Delete?";return}I("character"),s.send({type:"delete_loadout",slot:m})})}})},k=Array.from({length:ha},(m,l)=>{const i=t.loadouts?.[l]??null,v=i?.name??V[l]??`Set ${l+1}`,E=i?Object.keys(i.equipmentIds??{}).length:0,x=g.activeEquipTooltipOwner==="character"&&g.inspectedLoadoutSlot===l;return`
      <div class="loadout-slot-card${i?" is-saved":""}${x?" is-selected":""}">
        <button
          type="button"
          class="loadout-slot-preview-btn"
          data-inspect-loadout="${l}"
          data-tt-anchor="1"
          data-tt-owner="character"
          title="Tap to preview gear, rename, or delete loadout #${l+1}"
        >
          <div class="loadout-slot-head">
            <span class="loadout-slot-num">${l+1}</span>
            <strong class="loadout-slot-name">${o(v)}</strong>
          </div>
          <div class="loadout-slot-count">${i?`${E} gear pcs • Tap to edit`:"Empty slot • Tap to name"}</div>
        </button>
        <div class="loadout-slot-actions">
          <button type="button" class="btn-primary btn-xs" data-apply-loadout="${l}" ${i?"":"disabled"}>Swap</button>
          <button type="button" class="btn-secondary btn-xs" data-save-loadout="${l}" data-has-preset="${i?"1":"0"}" title="${i?"Overwrite saved gear & action bars in slot "+(l+1):"Save current worn gear & action bars into slot "+(l+1)}">Save</button>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${q}
    <div class="char-landscape-wrap">
      <div class="char-landscape-left">
        <div class="${a?"paperdoll-layout-compact":"paperdoll-layout"}">
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${B}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${o(t.guildTag)}]</span> `:""}${o(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level} ${d?`<span style="color:${d.color}; font-weight:700;">${o(d.name)}</span>`:ft(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${o(b.name)} path)</span>`:o(b.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${ys(De.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${a?"paperdoll-col-compact":"paperdoll-col"}">${J}</div>
        </div>
      </div>
      <div class="char-landscape-right">
        ${Q}
        <div>
          <div class="stats-summary">
            <div class="stat-box"><span>${t.classId==="wizard"?"MAGIC":"ATTACK"}</span><strong>${t.classId==="wizard"?c.magicPower:c.attackPower}</strong></div>
            <div class="stat-box"><span>DEFENSE</span><strong>${c.defense}</strong></div>
            <div class="stat-box"><span>CRIT</span><strong>${c.critChance}%</strong></div>
            <div class="stat-box"><span>${t.classId==="knight"?"MELEE LV":t.classId==="wizard"?"MAGIC LV":"DIST LV"}</span><strong>Lv.${c.primarySkillLevel}</strong></div>
          </div>
        </div>
        <div class="char-core-strip">
          <div class="stats-summary">${F}</div>
          ${(t.unspentAp??0)>0?`<button type="button" class="btn-secondary btn-xs char-ap-cta" data-goto-talents="1">Spend ${t.unspentAp} Stat Pts →</button>`:""}
        </div>
        <div class="loadout-presets-card">
          <div class="loadout-presets-head">
            <strong>Gear Loadout Presets</strong>
            <span>Tap preset to preview, rename, or delete</span>
          </div>
          <div class="loadout-presets-grid">${k}</div>
        </div>
      </div>
    </div>
  `;const M=e.querySelector("#paper-doll-canvas");if(M&&ht(M,t),e.querySelectorAll("[data-char-subtab]").forEach(m=>{m.addEventListener("click",()=>{s.onSetCharacterSubTab(m.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",m=>{const l=Aa(t.classId),i=l.indexOf(De.pose);De.pose=l[(i+1)%l.length],m.currentTarget.textContent=`Pose: ${ys(De.pose)}`,M&&ht(M,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{De.flip=!De.flip,M&&ht(M,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(m=>{m.addEventListener("click",l=>{l.stopPropagation();const i=m.dataset.inspectSlot;if(g.inspectedEquipSlot===i&&g.activeEquipTooltipOwner==="character"){I("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(v=>{const E=v===m;v.classList.toggle("is-selected",E),E?v.style.borderColor="#ffe07d":v.dataset.baseBorderColor?v.style.borderColor=v.dataset.baseBorderColor:v.style.removeProperty("border-color")}),g.inspectedEquipSlot=i,Ft(e,s,i,m)})}),a&&g.inspectedEquipSlot&&g.activeEquipTooltipOwner==="character"){const m=e.querySelector(`[data-inspect-slot="${g.inspectedEquipSlot}"]`);if(m){const l=m.getBoundingClientRect();l.width>0&&l.height>0?Ft(e,s,g.inspectedEquipSlot,m):requestAnimationFrame(()=>{g.inspectedEquipSlot&&m.isConnected&&Ft(e,s,g.inspectedEquipSlot,m)})}else I("character")}e.querySelectorAll("[data-unequip]").forEach(m=>{m.addEventListener("click",()=>s.send({type:"unequip_slot",slot:m.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{I("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(m=>{m.addEventListener("click",()=>{const l=Number(m.dataset.inspectLoadout);Number.isFinite(l)&&(g.activeEquipTooltipOwner==="character"&&g.activeEquipTooltipKey===`loadout:${l}`?I("character"):f(l,m))})}),e.querySelectorAll("[data-save-loadout]").forEach(m=>{m.addEventListener("click",()=>{const l=Number(m.dataset.saveLoadout);if(Number.isFinite(l)){if(m.dataset.hasPreset==="1"&&m.dataset.confirmed!=="1"){m.dataset.confirmed="1",m.textContent="Overwrite?",m.classList.add("btn-danger");return}I("character"),s.send({type:"save_loadout",slot:l})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(m=>{m.addEventListener("click",()=>{const l=Number(m.dataset.applyLoadout);Number.isFinite(l)&&(I("character"),s.send({type:"apply_loadout",slot:l}))})})}function Se(e,s){const{player:t,compactPhone:a,isBankOpen:r}=s,[c,b]=It(t),d=le[c],S=le[b],L=ds(t,c),y=ds(t,b),q=t.questItems??[],B=g.bagSearchQuery.trim().toLowerCase(),J=g.bagSubTab,Q=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${J==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${J==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Backpack</span>
        <span class="bag-inv-tab-pill">${t.inventory.length}/${tt}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${J==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${J==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${R("scroll","px-icon-xs")} Quest Items</span>
        ${q.length>0?`<span class="bag-inv-tab-pill">${q.length}</span>`:""}
      </button>
    </div>
  `,F=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(k=>{k.addEventListener("click",()=>{const M=k.dataset.bagSubtab;!M||M===g.bagSubTab||(g.bagSubTab=M,I("inventory"),Se(e,s))})})};if(J==="quest"){const k=q.filter(i=>B?i.name.toLowerCase().includes(B)||i.description.toLowerCase().includes(B):!0),M=(i,v)=>{const E=i.quantity>1?` ×${i.quantity}`:"",x=`
        <div class="equip-tooltip-head">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
            <img src="${pe(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright)">${o(i.name)}${E}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
              <span class="item-rarity-pill" style="color:#fca5a5;">Cannot Be Banked</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${o(i.description)}</div>
      `;g.inspectedBagItemId=null,g.inspectedQuestPouchId=i.id,Ie({owner:"inventory",key:`qp:${i.id}`,anchorEl:v,html:x,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:i.name,bindEvents:p=>{p.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{I("inventory")})}})},m=q.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:k.length===0?`<div class="quest-inv-empty">No quest items match "${o(g.bagSearchQuery)}".</div>`:a||r?`<div class="compact-icon-grid">${k.map(i=>{const v=g.inspectedQuestPouchId===i.id&&g.activeEquipTooltipOwner==="inventory";return`
                    <button
                      type="button"
                      class="compact-icon-tile${v?" is-selected":""}"
                      data-inspect-qp="${i.id}"
                      data-tt-anchor="1"
                      data-tt-owner="inventory"
                      data-base-border-color="#d6a84c"
                      style="border-color:${v?"#ffe07d":"#d6a84c"};"
                      title="${o(i.name)} • Quest Item (Cannot be banked)"
                      aria-label="${o(i.name)} (Quest Item)"
                    >
                      <img src="${pe(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:""}
                    </button>`}).join("")}</div>`:`<div class="quest-inv-list">${k.map(i=>`
                    <div class="quest-inv-card" title="${o(i.description)}">
                      <div class="item-icon-tile item-icon-tile-sm" style="border-color:#d6a84c;">
                        <img src="${pe(i.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      </div>
                      <div class="quest-inv-card-body">
                        <div class="quest-inv-card-head">
                          <strong>${o(i.name)}${i.quantity>1?` ×${i.quantity}`:""}</strong>
                          <span class="item-rarity-pill" style="color:#fde68a;">Quest Item</span>
                        </div>
                        <div class="quest-inv-card-desc">${o(i.description)}</div>
                      </div>
                    </div>`).join("")}</div>`;e.innerHTML=`
      ${Q}
      ${r?`<div class="quest-inv-nonbank-banner" role="status">
               ${R("lock","px-icon-xs")}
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
          value="${o(g.bagSearchQuery)}"
          aria-label="Search Quest Items"
        />
        ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${m}
    `,F(),je(e,"inventory");const l=e.querySelector("#bag-search-input");if(l?.addEventListener("input",()=>{const i=l.selectionStart??l.value.length;g.bagSearchQuery=l.value,I("inventory"),Se(e,s);const v=e.querySelector("#bag-search-input");v&&(v.focus(),v.setSelectionRange(i,i))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{g.bagSearchQuery="",I("inventory"),Se(e,s)}),e.querySelectorAll("[data-inspect-qp]").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.inspectQp;if(g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey===`qp:${v}`){I("inventory");return}const E=q.find(x=>x.id===v);E&&M(E,i)})}),g.activeEquipTooltipOwner==="inventory"&&g.inspectedQuestPouchId){const i=q.find(E=>E.id===g.inspectedQuestPouchId),v=i?e.querySelector(`[data-inspect-qp="${i.id}"]`):null;i&&v?M(i,v):I("inventory")}return}const V=(k,M)=>{if(k.kind==="quest")return!1;if(M&&g.bagRarityFilter!=="all"){const m=us.indexOf(g.bagRarityFilter);if(us.indexOf(k.rarity)<m)return!1}return B?k.name.toLowerCase().includes(B)||k.description.toLowerCase().includes(B)||k.rarity.toLowerCase().includes(B):!0};if(r){const k=s.bankVaultTab==="shared",M=new Set(t.inventory.filter(p=>!p.locked&&p.kind!=="quest").map(p=>p.id));for(const p of Array.from(ge))M.has(p)||ge.delete(p);const m=(p,_)=>{const $=ce[p.rarity],n=p.kind==="equipment"?ze(p):{},h=p.kind==="equipment"?we(n):o(p.description),P=p.quantity>1?` ×${p.quantity}`:"",G=p.upgradeLevel>0?` +${p.upgradeLevel}`:"",T=p.kind==="equipment"&&p.slot?Ye(t,n,p.slot,!0):"",D=Math.max(1,Math.min(p.quantity,Me.get(`bag:${p.id}`)??p.quantity));Me.set(`bag:${p.id}`,D);const N=k?lt(p,D):0,Y=!k||t.gold>=N,j=`
        <div class="equip-tooltip-head">
          ${_e(p.templateId,p.rarity,{upgradeLevel:p.upgradeLevel,quantity:p.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${$.color}">${p.locked?`${R("lock","px-icon-xs")} `:""}${o(p.name)}${G}${P}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Te(p,t)}
              <span class="item-rarity-pill" style="color:${$.color}">${$.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${h}</div>
        ${T}
        ${Xe(p,!0)}
        ${p.locked?"":xs(p.quantity,D)}
        ${k&&!p.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${Y?"#fde68a":"#fca5a5"}; margin-top:4px;">${R("coin","px-icon-xs")} Account Transfer Fee: <strong>${N}g</strong>${Y?"":` (Have ${t.gold}g)`}</div>`:""}
        ${p.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${p.id}">${R("unlock","px-icon-xs")} Unlock</button>
               </div>`:k?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${p.id}" ${Y?"":"disabled"}>
                     Send${p.quantity>1?` ×${D}`:""} to Shared Vault (-${N}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${p.id}">Deposit${p.quantity>1?` ×${D}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${p.id}" title="Lock item so Deposit All keeps it safe">${R("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;Ie({owner:"inventory",key:`bank-bag:${p.id}`,anchorEl:_,html:j,borderColor:$.color,preferredSide:"vertical",ariaLabel:p.name,highlightAnchor:!!(p.locked||k),bindEvents:Z=>{let ae=D;const X=se=>{if(ae=Math.max(1,Math.min(p.quantity,se)),Me.set(`bag:${p.id}`,ae),Z.querySelectorAll("[data-split-qty]").forEach(de=>{de.classList.toggle("active",Number(de.dataset.splitQty)===ae)}),k){const de=lt(p,ae),$e=t.gold>=de,ie=Z.querySelector("[data-tt-fee-line]");ie&&(ie.style.color=$e?"#fde68a":"#fca5a5",ie.innerHTML=`${R("coin","px-icon-xs")} Account Transfer Fee: <strong>${de}g</strong>${$e?"":` (Have ${t.gold}g)`}`);const be=Z.querySelector("[data-tt-shared-deposit]");be&&(be.disabled=!$e,be.textContent=`Send${p.quantity>1?` ×${ae}`:""} to Shared Vault (-${de}g)`)}else{const de=Z.querySelector("[data-tt-deposit]");de&&(de.textContent=`Deposit${p.quantity>1?` ×${ae}`:""}`)}};Z.querySelectorAll("[data-split-qty]").forEach(se=>{se.addEventListener("click",()=>{X(Number(se.dataset.splitQty))})}),Z.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ge.delete(p.id),I("inventory"),Se(e,s)}),Z.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{ge.delete(p.id),Me.delete(`bag:${p.id}`),I("inventory"),s.send({type:"bank_deposit",itemId:p.id,quantity:ae})}),Z.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{ge.delete(p.id),Me.delete(`bag:${p.id}`),I("inventory"),s.send({type:"shared_bank_deposit",itemId:p.id,quantity:ae})}),Z.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{ge.delete(p.id),I("inventory"),s.send({type:"toggle_lock_item",itemId:p.id})})}})},l=t.inventory.filter(p=>V(p,!1)),i=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':l.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${o(g.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${l.map(p=>{const _=ce[p.rarity],$=Ze(p),n=!k&&ge.has(p.id),h=k?` • Transfer Fee ${lt(p,p.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${n?" is-bank-picked":""}${p.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${p.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${_.color}"
                    style="border-color:${n?"#4ade80":_.color};"
                    title="${o(p.name)} • ${o($.label)}${h}${p.locked?" (Locked)":""}"
                    aria-label="${o(p.name)} (${o($.label)})"
                  >
                    <img src="${pe(p.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${n?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${p.locked?`<span class="compact-tile-lock" aria-hidden="true">${R("lock","px-icon-xs")}</span>`:""}
                    ${p.upgradeLevel>0?`<span class="compact-tile-upg">+${p.upgradeLevel}</span>`:""}
                    ${p.quantity>1?`<span class="compact-tile-qty">×${p.quantity}</span>`:Ve(p,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,v=ge.size,E=M.size;e.innerHTML=`
      ${Q}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${k?"Shared Vault Transfer":"Banking Mode"}</span>
        <span class="bank-mode-meta">${t.inventory.length}/${tt} • ${k?`${R("coin","px-icon-xs")} ${t.gold}g (Fee per item)`:`${R("lock","px-icon-xs")} Locked kept safe`}</span>
      </div>
      <div class="bag-search-bar">
        <input
          id="bag-search-input"
          class="bag-search-input"
          type="text"
          placeholder="Search backpack..."
          value="${o(g.bagSearchQuery)}"
          aria-label="Search Backpack"
        />
        ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${i}
      ${k?`<div class="bank-batch-bar">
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
    `,F(),je(e,"inventory");const x=e.querySelector("#bag-search-input");if(x?.addEventListener("input",()=>{const p=x.selectionStart??x.value.length;g.bagSearchQuery=x.value,I("inventory"),Se(e,s);const _=e.querySelector("#bag-search-input");_&&(_.focus(),_.setSelectionRange(p,p))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{g.bagSearchQuery="",I("inventory"),Se(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(p=>{p.addEventListener("click",()=>{const _=p.dataset.bankBagTile,$=t.inventory.find(P=>P.id===_);if(!$)return;if(k||$.locked){g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey===`bank-bag:${_}`?I("inventory"):m($,p);return}ge.has(_)?ge.delete(_):ge.add(_);const n=e.closest(".rpg-window-scroll"),h=n?.scrollTop??0;if(Se(e,s),n&&(n.scrollTop=h),ge.size===1){const[P]=Array.from(ge),G=t.inventory.find(D=>D.id===P),T=e.querySelector(`[data-bank-bag-tile="${P}"]`);G&&T&&m(G,T)}else I("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{ge.clear(),I("inventory"),Se(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const p=Array.from(ge);p.length!==0&&(ge.clear(),I("inventory"),p.length===1?s.send({type:"bank_deposit",itemId:p[0]}):s.send({type:"bank_deposit_batch",itemIds:p}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{ge.clear(),I("inventory"),s.send({type:"bank_deposit_all"})}),g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey?.startsWith("bank-bag:")){const p=g.activeEquipTooltipKey.slice(9),_=t.inventory.find(n=>n.id===p),$=_?e.querySelector(`[data-bank-bag-tile="${p}"]`):null;_&&$&&(k||_.locked||ge.size===1)?m(_,$):I("inventory")}return}if(a){const k=(i,v)=>{const E=ce[i.rarity],x=i.kind==="equipment"?ze(i):{},p=i.kind==="equipment"?we(x):o(i.description),_=i.quantity>1?` ×${i.quantity}`:"",$=i.upgradeLevel>0?` +${i.upgradeLevel}`:"",n=i.kind==="tool"?"Tool • Weapon":E.label,h=le[i.templateId],P=i.kind==="consumable"&&!!(h?.healHp||h?.healMp||h?.foodBuff),G=P&&c===i.templateId,T=P&&b===i.templateId,D=i.reqStats??h?.reqStats,N=rt(t,i),Y=N.ok&&i.kind==="equipment"&&D?`<div class="item-req-line met">Req: ${yt.filter(ie=>(D[ie]??0)>0).map(ie=>`${D[ie]} ${$t[ie].label}`).join(" • ")} ✓</div>`:"",j=N.ok?Y:N.reasons.map(ie=>`<div class="item-req-line unmet">! ${o(ie)}</div>`).join(""),Z=i.setId??h?.setId,ae=Z?`<span class="set-tag-pill" style="color:${He[Z].color}">${o(He[Z].name)} Set</span>`:"",X=St(i),se=i.kind==="equipment"&&i.slot?Ye(t,x,i.slot,!0):"",de=N.isEquippable,$e=`
        <div class="equip-tooltip-head">
          ${_e(i.templateId,i.rarity,{upgradeLevel:i.upgradeLevel,quantity:i.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${E.color}">${i.locked?`${R("lock","px-icon-xs")} `:""}${o(i.name)}${$}${_}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Te(i,t)}
              <span class="item-rarity-pill" style="color:${E.color}">${n}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${p}</div>
        ${se}
        ${Xe(i,!1)}
        ${j}
        ${X||ae?`<div class="item-meta-pills">${X}${ae}</div>`:""}
        <div class="equip-tooltip-actions">
          ${de?`<button type="button" class="btn-primary btn-xs${N.ok?"":" is-equip-blocked"}" data-equip="${i.id}">Equip</button>`:""}
          ${i.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${i.id}">Use</button>`:""}
          ${P?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${G?" is-bound":""}" data-bind-quick="0:${i.templateId}">${G?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${P?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${T?" is-bound":""}" data-bind-quick="1:${i.templateId}">${T?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${i.locked?" is-locked":""}" data-toggle-lock="${i.id}" title="${i.locked?"Unlock item":"Lock item to prevent selling or trading"}">${i.locked?`${R("lock","px-icon-xs")} Locked`:`${R("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${i.id}" ${i.locked?'disabled title="Unlock item first"':""}>Sell (${i.sellValue+i.upgradeLevel*15}g)</button>
        </div>
      `;g.inspectedQuestPouchId=null,g.inspectedBagItemId=i.id,Ie({owner:"inventory",key:`bag:${i.id}`,anchorEl:v,html:$e,borderColor:E.color,preferredSide:"left",ariaLabel:i.name,bindEvents:ie=>{ie.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{I("inventory")}),ie.querySelector("[data-equip]")?.addEventListener("click",()=>{const be=rt(t,i);if(!be.ok){hs(i,be.reasons);return}I("inventory"),s.send({type:"equip_item",itemId:i.id})}),ie.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:i.id})}),ie.querySelectorAll("[data-bind-quick]").forEach(be=>{be.addEventListener("click",()=>{const[w,U]=be.dataset.bindQuick.split(":"),A=Number(w),z=[...It(t)];(A===0||A===1)&&(z[A]=U,s.send({type:"set_quick_consumables",slots:z}))})}),ie.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:i.id})}),ie.querySelector("[data-sell]")?.addEventListener("click",()=>{I("inventory"),s.send({type:"sell_item",itemId:i.id})})}})},M=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${o(g.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(i=>{const v=i==="all"?"All":`${ce[i].label}+`;return`<button type="button" class="bag-rarity-pill${g.bagRarityFilter===i?" active":""}" data-bag-rarity-filter="${i}">${v}</button>`}).join("")}
        </div>
      </div>
    `,m=t.inventory.filter(i=>V(i,!0)),l=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':m.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No backpack items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${m.map(i=>{const v=ce[i.rarity],E=le[i.templateId],x=Ze(i),p=i.kind==="consumable"&&!!(E?.healHp||E?.healMp||E?.foodBuff),_=p&&c===i.templateId?"Q":p&&b===i.templateId?"E":"",$=rt(t,i),n=$.isEquippable&&!$.ok,h=g.inspectedBagItemId===i.id&&g.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${h?" is-selected":""}${i.locked?" is-item-locked":""}"
                    data-inspect-bag="${i.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${v.color}"
                    style="border-color:${h?"#ffe07d":v.color};"
                    title="${o(i.name)} • ${o(x.label)}${i.locked?" (Locked)":""}"
                    aria-label="${o(i.name)} (${o(x.label)})"
                  >
                    <img src="${pe(i.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${_?`<span class="compact-tile-key">${_}</span>`:n?'<span class="compact-tile-warn">!</span>':""}
                    ${i.locked?`<span class="compact-tile-lock" aria-hidden="true">${R("lock","px-icon-xs")}</span>`:""}
                    ${i.upgradeLevel>0?`<span class="compact-tile-upg">+${i.upgradeLevel}</span>`:""}
                    ${i.quantity>1?`<span class="compact-tile-qty">×${i.quantity}</span>`:Ve(i,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${Q}
      <div class="compact-quick-bar">
        <div class="compact-quick-pill" title="${o(d?.name??c)}">
          <span class="quick-slot-key">Q</span>
          <img src="${pe(c)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${L}</strong>
        </div>
        <div class="compact-quick-pill" title="${o(S?.name??b)}">
          <span class="quick-slot-key">E</span>
          <img src="${pe(b)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${y}</strong>
        </div>
        <span class="gold-pill" style="margin-left:auto;">${t.gold}g</span>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length}/${tt})${t.inventory.length>=tt?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${bt(t,!0)}
        </div>
        ${M}
        ${gt(t)}
        ${l}
      </div>
    `,je(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(i=>{i.addEventListener("click",()=>{const v=i.dataset.inspectBag;if(g.activeEquipTooltipOwner==="inventory"&&g.activeEquipTooltipKey===`bag:${v}`){I("inventory");return}const E=t.inventory.find(x=>x.id===v);E&&k(E,i)})}),g.activeEquipTooltipOwner==="inventory"&&g.inspectedBagItemId){const i=t.inventory.find(E=>E.id===g.inspectedBagItemId),v=i?e.querySelector(`[data-inspect-bag="${i.id}"]`):null;i&&v?k(i,v):I("inventory")}}else{const k=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${o(g.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${g.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(l=>{const i=l==="all"?"All":`${ce[l].label}+`;return`<button type="button" class="bag-rarity-pill${g.bagRarityFilter===l?" active":""}" data-bag-rarity-filter="${l}">${i}</button>`}).join("")}
        </div>
      </div>
    `,M=t.inventory.filter(l=>V(l,!0)),m=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':M.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':M.map(l=>{const i=ce[l.rarity],v=l.kind==="equipment"?ze(l):{},E=l.kind==="equipment"?we(v):o(l.description),x=l.quantity>1?` ×${l.quantity}`:"",p=l.upgradeLevel>0?` +${l.upgradeLevel}`:"",_=l.kind==="tool"?"Tool • Weapon":i.label,$=le[l.templateId],n=l.kind==="consumable"&&!!($?.healHp||$?.healMp||$?.foodBuff),h=n&&c===l.templateId,P=n&&b===l.templateId,G=l.reqStats??$?.reqStats,T=rt(t,l),D=T.ok&&l.kind==="equipment"&&G?`<div class="item-req-line met">Req: ${yt.filter(se=>(G[se]??0)>0).map(se=>`${G[se]} ${$t[se].label}`).join(" • ")} ✓</div>`:"",N=T.ok?D:T.reasons.map(se=>`<div class="item-req-line unmet">! ${o(se)}</div>`).join(""),Y=l.setId??$?.setId,j=Y?`<span class="set-tag-pill" style="color:${He[Y].color}">${o(He[Y].name)} Set</span>`:"",Z=St(l),ae=l.kind==="equipment"&&l.slot?Ye(t,v,l.slot,!1):"",X=T.isEquippable;return`
                  <div class="item-card item-card-with-sprite${l.locked?" item-card-locked":""}" style="border-color: ${i.color}44">
                    ${_e(l.templateId,l.rarity,{upgradeLevel:l.upgradeLevel,quantity:l.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${i.color}">${l.locked?`${R("lock","px-icon-xs")} `:""}${o(l.name)}${p}${x}</span>
                        <span class="item-card-pills">
                          ${Te(l,t)}
                          <span class="item-rarity-pill" style="color: ${i.color}">${_}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${E}</div>
                      ${ae}
                      ${Xe(l)}
                      ${N}
                      ${Z||j?`<div class="item-meta-pills">${Z}${j}</div>`:""}
                      <div class="item-actions">
                        ${X?`<button type="button" class="btn-secondary${T.ok?"":" is-equip-blocked"}" data-equip="${l.id}">Equip</button>`:""}
                        ${l.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${l.id}">Use</button>`:""}
                        ${n?`<button type="button" class="btn-secondary btn-bind-slot${h?" is-bound":""}" data-bind-quick="0:${l.templateId}">${h?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${n?`<button type="button" class="btn-secondary btn-bind-slot${P?" is-bound":""}" data-bind-quick="1:${l.templateId}">${P?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${l.locked?" is-locked":""}" data-toggle-lock="${l.id}" title="${l.locked?"Unlock item":"Lock item to protect from selling & trading"}">${l.locked?`${R("lock","px-icon-xs")} Locked`:`${R("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${l.id}" ${l.locked?'disabled title="Unlock item first"':""}>Sell (${l.sellValue+l.upgradeLevel*15}g)</button>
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
            <img src="${pe(c)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${o(d?.name??c)}</strong>
              <span>Owned: ×${L}</span>
            </div>
          </div>
          <div class="quick-slot-chip">
            <span class="quick-slot-key">E</span>
            <img src="${pe(b)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${o(S?.name??b)}</strong>
              <span>Owned: ×${y}</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">
            Backpack (${t.inventory.length} / ${tt})${t.inventory.length>=tt?' <span style="color:var(--warning)">— FULL</span>':""}
          </h3>
          ${bt(t,!1)}
        </div>
        ${k}
        ${gt(t)}
        <div style="display:flex; flex-direction:column; gap:7px;">${m}</div>
      </div>
    `}F();const f=e.querySelector("#bag-search-input");f?.addEventListener("input",()=>{const k=f.selectionStart??f.value.length;g.bagSearchQuery=f.value,I("inventory"),Se(e,s);const M=e.querySelector("#bag-search-input");M&&(M.focus(),M.setSelectionRange(k,k))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{g.bagSearchQuery="",I("inventory"),Se(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(k=>{k.addEventListener("click",()=>{const M=k.dataset.bagRarityFilter;M&&(g.bagRarityFilter=M,I("inventory"),Se(e,s))})}),kt(e,s,()=>Se(e,s)),e.querySelectorAll("[data-toggle-lock]").forEach(k=>{k.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:k.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(k=>{k.addEventListener("click",()=>{const M=k.dataset.equip,m=t.inventory.find(l=>l.id===M);if(m){const l=rt(t,m);if(!l.ok){hs(m,l.reasons);return}}s.send({type:"equip_item",itemId:M})})}),e.querySelectorAll("[data-use]").forEach(k=>{k.addEventListener("click",()=>s.send({type:"use_item",itemId:k.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(k=>{k.addEventListener("click",()=>{const[M,m]=k.dataset.bindQuick.split(":"),l=Number(M),i=[...It(t)];(l===0||l===1)&&(i[l]=m,s.send({type:"set_quick_consumables",slots:i}))})}),e.querySelectorAll("[data-sell]").forEach(k=>{k.addEventListener("click",()=>s.send({type:"sell_item",itemId:k.dataset.sell}))})}function Ps(e,s){const{player:t,compactPhone:a}=s,r=[];for(const f of Object.values(t.equipment))f&&r.push({item:f,equipped:!0});for(const f of t.inventory)f.kind==="equipment"&&r.push({item:f,equipped:!1});const c=t.inventory.find(f=>f.templateId==="starlight_stone")?.quantity??0,b=t.inventory.find(f=>f.templateId==="safe_charm")?.quantity??0,d=r.find(f=>f.item.id===s.selectedForgeItemId)?.item??r[0]?.item??null,S=d?ta(d.upgradeLevel):null,L=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${o(s.lastUpgradeResult.message)}</div>`:"",y=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${o(s.lastScrollResult.message)}</div>`:"";let q='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',B="";if(d){const f=ce[d.rarity],k=ze(d),M=S?ze({...d,upgradeLevel:d.upgradeLevel+1}):k,m=le[d.templateId],l=typeof d.scrollSlotsRemaining=="number"?d.scrollSlotsRemaining:m?Cs(m):5,i=d.scrollSuccesses??0,v=S!==null&&t.gold>=S.goldCost&&c>=S.stoneCost;q=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${_e(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,compact:a,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${f.color}; font-size:${a?"0.84rem":"0.95rem"};">
                ${o(d.name)} +${d.upgradeLevel} ${S?`→ +${S.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${Te(d,t)}
                <span class="item-rarity-pill" style="color:${f.color}">${f.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${we(k)}</div>
            ${S?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${S.targetLevel}):</strong> ${we(M)}</div>`:""}
            ${d.slot&&t.equipment[d.slot]?.id!==d.id?Ye(t,k,d.slot,a):""}
            ${Xe(d,a)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${l}${i>0?` • Passed ×${i}`:""}</span>
              ${d.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${d.imbuedRune.color}; color:${d.imbuedRune.color};">◆ ${o(d.imbuedRune.name)} (${we(d.imbuedRune.stats)})</span>`:""}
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
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${v?"":"disabled"}>
            Temper to +${S.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${sa}) Achieved!</div>`}
        ${(()=>{const x=d.slot?t.equipment[d.slot]?.id===d.id:!1,p=d.rarity==="rare"||d.rarity==="epic"||d.rarity==="mythic",_=p&&t.gold>=Mt&&c>=1,$=x?null:aa(d),n=!!($&&!d.locked),h=Ge===d.id,P=t.skills?.runecrafting?.level??1,G=Object.values(oa).map(D=>{const N=t.inventory.find(j=>j.templateId===D.templateId)?.quantity??0,Y=N>0&&P>=D.reqRunecraftingLevel&&t.gold>=Et;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${D.templateId}" ${Y?"":"disabled"} title="${o(D.summary)} • Requires Runecrafting Lv.${D.reqRunecraftingLevel} & ${Et}g">
                ◆ ${o(D.name)} (×${N})
              </button>`}).join(""),T=$?`+${$.stones} Stone${$.stones===1?"":"s"}, +${$.essence} Essence, +${$.gold}g`:x?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${_?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${Mt}g (+35 Smithing XP)">
                  ${R("hammer","px-icon-xs")} Reforge (${Mt}g + 1 Stone)
                </button>
                <button type="button" class="${h?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${n?"":"disabled"} title="${o(T)}${d.locked?" (Unlock item first)":""}">
                  ${R("sparkle","px-icon-xs")} ${d.locked?"Locked (Salvage)":h&&$?`Confirm Salvage (${$.stones}S / ${$.essence}E / ${$.gold}g)`:$?`Salvage (+${$.stones} Stone, +${$.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${G}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${p?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${o(T)}. Rune Imbues cost ${Et}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const E=(x,p)=>{const _=le[x],$=_?.scrollSpec;if(!_||!$)return;const n=t.inventory.find(D=>D.templateId===x)?.quantity??0,h=!$.targetSlots||(d.slot?$.targetSlots.includes(d.slot):!1),P=h&&l>0&&n>0,G=ce[_.defaultRarity??"common"];g.inspectedForgeScrollId=x;const T=`
        <div class="equip-tooltip-head">
          ${_e(_.id,_.defaultRarity??"common",{quantity:n>0?n:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${G.color}">${o(_.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round($.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${n}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${we($.stats)}${$.destroyOnFailChance?` • ${R("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${h?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${$.targetSlots?.join("/")}</div>`}
        ${l<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${_.id}" ${P?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Ie({owner:"forge",key:`forge-scroll:${x}`,anchorEl:p,html:T,borderColor:G.color,preferredSide:"right",ariaLabel:_.name,bindEvents:D=>{D.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("forge")}),D.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const N=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:x,useSafeCharm:!!(N?.checked??s.useSafeCharm)})})}})};if(a){const x=ss.map(p=>{const _=le[p],$=_?.scrollSpec;if(!_||!$)return"";const n=t.inventory.find(T=>T.templateId===p)?.quantity??0,h=!$.targetSlots||(d.slot?$.targetSlots.includes(d.slot):!1),P=ce[_.defaultRarity??"common"],G=g.activeEquipTooltipOwner==="forge"&&g.inspectedForgeScrollId===p;return`
          <button
            type="button"
            class="compact-icon-tile${G?" is-selected":""}${!h||n===0?" is-dimmed":""}"
            data-inspect-scroll="${p}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${P.color}"
            style="border-color:${G?"#ffe07d":P.color};"
            title="${o(_.name)}"
          >
            <img src="${pe(_.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round($.successRate*100)}%</span>
            <span class="compact-tile-qty">×${n}</span>
          </button>`}).join("");B=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${l} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${b>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${b})
                </label>`:""}
          <div class="compact-icon-grid">${x}</div>
        </div>`}else{const x=ss.map(p=>{const _=le[p],$=_?.scrollSpec;if(!_||!$)return"";const n=t.inventory.find(T=>T.templateId===p)?.quantity??0,h=!$.targetSlots||(d.slot?$.targetSlots.includes(d.slot):!1),P=h&&l>0&&n>0,G=ce[_.defaultRarity??"common"];return`
          <div class="scroll-apply-card${h?"":" scroll-incompatible"}" style="border-color:${G.color}44;">
            ${_e(_.id,_.defaultRarity??"common",{quantity:n>0?n:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${G.color}; font-size:0.77rem;">${o(_.name)}</strong>
                <span class="item-rarity-pill">${Math.round($.successRate*100)}% • ×${n}</span>
              </div>
              <div class="item-stats-line">${we($.stats)}${$.destroyOnFailChance?` • ${R("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${h?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${$.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${p}" ${P?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");B=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${l} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${b>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${b} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${x}</div>
        </div>`}e.__openForgeScrollTooltip=E}const J=`
    <div>
      <h3 class="section-heading">${a?`Pick Gear (${r.length})`:`Select Equipment (${r.length})`}</h3>
      <div class="compact-icon-grid">
        ${r.map(({item:f,equipped:k})=>{const M=ce[f.rarity],m=d?.id===f.id;return`
              <button
                type="button"
                class="compact-icon-tile${m?" is-selected":""}"
                data-pick-forge="${f.id}"
                style="border-color:${m?"#ffe07d":M.color};"
                title="${o(f.name)}${f.upgradeLevel>0?` +${f.upgradeLevel}`:""}${k?" (Equipped)":" (Bag)"}"
              >
                <img src="${pe(f.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${k?'<span class="compact-tile-key">EQ</span>':""}
                ${f.upgradeLevel>0?`<span class="compact-tile-upg">+${f.upgradeLevel}</span>`:""}
                ${Ve(f,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${c}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${b}</strong></span>
    </div>
    ${L}
    ${y}
    ${J}
    ${q}
    ${B}
  `,je(e,"forge");const Q=e.querySelector("#forge-charm-toggle"),F=e.querySelector("#scroll-charm-toggle");Q?.addEventListener("change",()=>s.onToggleSafeCharm(Q.checked)),F?.addEventListener("change",()=>s.onToggleSafeCharm(F.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{d&&s.send({type:"upgrade_item",itemId:d.id,useSafeCharm:!!(Q?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{d&&(Ge=null,s.send({type:"forge_reforge_item",itemId:d.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(d){if(Ge!==d.id){Ge=d.id,Ps(e,s);return}Ge=null,s.send({type:"forge_salvage_item",itemId:d.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(f=>{f.addEventListener("click",()=>{if(!d)return;Ge=null;const k=f.dataset.forgeImbue;k&&s.send({type:"forge_imbue_rune",itemId:d.id,runeTemplateId:k})})});const V=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(f=>{f.addEventListener("click",()=>{const k=f.dataset.inspectScroll;g.activeEquipTooltipOwner==="forge"&&g.activeEquipTooltipKey===`forge-scroll:${k}`?I("forge"):V?.(k,f)})}),e.querySelectorAll("[data-apply-scroll]").forEach(f=>{f.addEventListener("click",()=>{if(!d)return;const k=f.dataset.applyScroll;k&&s.send({type:"apply_scroll",itemId:d.id,scrollTemplateId:k,useSafeCharm:!!(F?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(f=>{f.addEventListener("click",()=>{Ge=null,I("forge"),s.onSelectForgeItem(f.dataset.pickForge)})}),a&&g.activeEquipTooltipOwner==="forge"&&g.inspectedForgeScrollId&&V){const f=e.querySelector(`[data-inspect-scroll="${g.inspectedForgeScrollId}"]`);f?V(g.inspectedForgeScrollId,f):I("forge")}}const _t={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},dt='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Kt(e,s){const{player:t,compactPhone:a,abilitiesTab:r}=s,c=it[t.classId],b=_t[t.classId],d=ft(t),S=t.subClass?Ce[t.subClass]:null,L=Math.max(0,Math.floor(t.unspentSp??0)),y=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${r==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Abilities &amp; Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${r==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Ability Tree${L>0?` <span class="tab-badge">${L}</span>`:""}
      </button>
    </div>
  `;if(r==="tree"){Da(e,s,y);return}g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey?.startsWith("tree-node:")&&I("spells");const q=Ks(),B=Es(t.classId),J=Ys(t.classId,t.subClass),Q=[...q,...B,...J],F=Xs(t),V=Zs(t),f=V?V.id:F.id,k=V?xe(V.id)??Ke(F.id):Ke(F.id),M=V?V.name:F.name,m=Vt(t.classId,t.subClass),l=qa(t),i=Math.max(0,Math.min(l.length-1,t.activeActionBar??0)),v=Math.max(0,Math.min(l.length-1,s.selectedActionBarIdx)),E=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),x=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:ea(t.classId,t.level,t.subClass,d),p=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,_=p!==null,$=!_&&!!g.selectingMainAttackSlot,n=_?x[p]:l[v]?.[E]??"",h=w=>{const U=w.jobTier??(w.classId==="beginner"?0:w.requiredSubClass?2:1);return U===1&&d<1?`1st Job (${c.name}) • Lv.${w.unlockLevel}`:U===2&&!t.subClass?`2nd Job • Lv.${ve}`:w.requiredSubClass&&w.requiredSubClass!==t.subClass?`${Ce[w.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${w.unlockLevel}`},P=w=>w.jobTier===1&&d<1?`1st Job (${c.name}) • Lv.${w.unlockLevel}`:w.jobTier===2&&!t.subClass?`2nd Job • Lv.${ve}`:w.requiredSubClass&&w.requiredSubClass!==t.subClass?`${Ce[w.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${w.unlockLevel}`,G=w=>w===0?"Starter":w===1?"1st Job":"2nd Job",T=w=>nt(w)?'<span class="spell-role-tag tag-move">Move Slot</span>':w.isSpammable?'<span class="spell-role-tag tag-spam">SPAM</span>':w.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':w.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':w.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",D=w=>w.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${Ce[w.requiredSubClass].color}88; color:${Ce[w.requiredSubClass].color}">${o(Ce[w.requiredSubClass].name)}</span>`:"",N=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:m.filter(w=>w.jobTier===0),spells:q},{key:"job1",title:`1st Job — ${c.name}`,subtitle:`Lv.${ye}–29`,accent:c.accentColor,statusHtml:d>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=ye?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(b.name)} inside Valenhold's ${o(b.hall)} to advance!">Visit ${o(b.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${ye} Required</span>`,basicAttacks:m.filter(w=>w.jobTier===1),spells:B},{key:"job2",title:`2nd Job — ${S?S.name:"Specialization"}`,subtitle:`Lv.${ve}+`,accent:S?S.color:"#facc15",statusHtml:S?'<span class="ab-job-pill is-unlocked">Mastered</span>':d>=1&&t.level>=ve?`<span class="ab-job-pill is-ready-instructor" title="Visit ${o(b.name)} inside Valenhold's ${o(b.hall)} to choose your 2nd Job!">Visit ${o(b.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${ve} Required</span>`,basicAttacks:m.filter(w=>w.jobTier===2),spells:J}],Y=(E+1)%3,j=l.map((w,U)=>{const A=!_&&U===v,z=U===i,K=(s.actionBarNames?.[U]??"").trim(),H=K?`${U+1}·${K}`:`Bar ${U+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${A?" is-selected":""}"
          data-select-bar-tab="${U}"
          title="${z?"Currently active in combat":`Edit Bar ${U+1}`}"
        >
          ${z?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${o(H)}</span>
        </button>`}).join(""),Z=l[v]??["","",""],ae=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${$?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to slot any Basic Attack or Attack Ability!"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${k.bg2}, ${k.bg} 82%); border-color:${k.rim}; color:${k.fg};">${k.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${o(k.short)}</strong>
      </span>
    </button>
  `,X=[0,1,2].map(w=>{const U=Z[w]??"",A=xe(U),z=!$&&!_&&w===E,K=A?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${A.bg2}, ${A.bg} 82%); border-color:${A.rim}; color:${A.fg};">${A.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${u.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${z?" selected":""}"
          data-select-slot="${v}:${w}"
        >
          ${K}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">S${w+1}</span>
            <strong class="ab-dock-slot-name">${A?o(A.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),se=[0,1].map(w=>{const U=x[w]??"",A=xe(U),z=p===w,K=A?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${A.bg2}, ${A.bg} 82%); border-color:${A.rim}; color:${A.fg};">${A.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${u.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${z?" selected":""}"
          data-select-move-slot="${w}"
          title="Dedicated Right-Side Movement Slot ${w+1} (stays active across all bars!)"
        >
          ${K}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">M${w+1}</span>
            <strong class="ab-dock-slot-name">${A?o(A.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),de=(s.actionBarNames?.[v]??"").trim(),$e=`
    <div class="ab-bars-sticky">
      <div class="ab-dock-bar-tabs">
        ${j}
        ${l.length<es?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Add Action Bar">+</button>':""}
        <span class="ab-dock-tab-actions">
          ${!_&&v!==i?`<button type="button" class="ab-mini-btn" data-activate-bar="${v}">Use</button>`:""}
          ${!$&&!_?`<button type="button" class="ab-mini-btn" id="btn-swap-action-slot" title="Swap Slot ${E+1} with Slot ${Y+1}">⇄</button>`:""}
          ${_&&n?`<button type="button" class="ab-remove-btn" data-clear-move-slot="${p}" title="Clear Movement Slot ${p+1}">Clear</button>`:!$&&!_&&n?'<button type="button" class="ab-remove-btn" data-bind-entry="" title="Clear selected slot">Clear</button>':""}
          ${!_&&l.length>1?`<button type="button" class="ab-remove-btn" data-remove-bar="${v}" title="Remove Bar ${v+1}">✕</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row">
        ${ae}
        ${X}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Right-Side Movement Slots">
        <span class="ab-dock-move-label" title="Always stays to the right of Main Attack when swapping bars">MOVE</span>
        ${se}
      </div>
    </div>
  `,ie=wa();if(a){const w=(z,K)=>{const H=z.startsWith("basic:")?Ls[z.slice(6)]??null:null,O=H?null:Q.find(ne=>ne.id===z)??null,W=!H&&!O?ie.find(ne=>ne.id===z)??null:null;if(!H&&!O&&!W)return;g.inspectedSpellEntryId=z;let oe="",ue="#e5b864",fe="Ability Details";if(H){const ne=Lt(t,H),ee=Ke(H.id),re=f===H.id;ue=re?"#4ade80":ee.rim,fe=H.name,oe=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${ne?ee.rim:"var(--ink-muted)"}">${o(H.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">Range ${H.range}t • ${Math.round(H.powerMultiplier*100)}%</span>
                ${D(H)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(H.description)}</div>
          <div class="equip-tooltip-actions">
            ${re?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':ne?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${H.id}">Set on Main Button</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(P(H))}</span>`}
          </div>`}else if(O){const ne=Ct(t,O),ee=xe(O.id),re=!$&&!_&&n===O.id,ke=ts(O),te=nt(O),Ae=f===O.id,Ne=p??0,qe=x[Ne]===O.id;ue=Ae?"#4ade80":qe?"#5eead4":ee.rim,fe=O.name;const Oe=O.cooldownMs<1e3?`${(O.cooldownMs/1e3).toFixed(2)}s`:`${(O.cooldownMs/1e3).toFixed(1)}s`;oe=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${ne?ee.rim:"var(--ink-muted)"}">${o(O.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${O.mpCost} MP • ${Oe}</span>
                ${D(O)}${T(O)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(O.description)}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${ne?`${te?`<button type="button" class="${_?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${Ne}:${O.id}">
                           ${qe?`On Move ${Ne+1} ✓`:`Bind Move ${Ne+1}`}
                         </button>`:_?'<span class="item-rarity-pill" style="color:#99f6e4;">Movement abilities only for M1/M2</span>':""}${ke?Ae?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${O.id}">Set as Main</button>`:""}
                   <button type="button" class="${ke&&$||te&&_?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${O.id}">
                     ${re?`On Bar ${v+1} · S${E+1} ✓`:`Bind Bar ${v+1} · S${E+1}`}
                   </button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${o(h(O))}</span>`}
          </div>`}else if(W){const ne=W.itemId?zt(t,W.itemId):0,ee=W.itemId?le[W.itemId]:void 0,re=!_&&n===W.id;ue=W.rim,fe=W.name,oe=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${W.bg2}, ${W.bg} 82%); border-color:${W.rim}; color:${W.fg};">${W.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${W.rim}">${o(W.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${ne}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${o(ee?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${W.id}">
              ${re?"Bound Here ✓":`Bind to Bar ${v+1} · Slot ${E+1}`}
            </button>
          </div>`}Ie({owner:"spells",key:`spell:${z}`,anchorEl:K,html:oe,borderColor:ue,preferredSide:"right",ariaLabel:fe,bindEvents:ne=>{ne.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("spells")}),ne.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const ee=ne.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;ee&&(s.send({type:"set_basic_attack",attackId:ee}),I("spells"))}),ne.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const ee=ne.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[re,ke]=ee.split(":"),te=Number(re)===1?1:0;if(ke){const Ae=[x[0],x[1]];Ae[te]=ke,s.send({type:"set_movement_slots",movementSlots:Ae}),I("spells")}}),ne.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{g.selectingMainAttackSlot=!1,s.onSelectMovementSlot?.(null);const ee=l.map(re=>[...re]);if(ee[v][E]=z,s.send({type:"set_action_bars",actionBars:ee,activeActionBar:i}),I("spells"),z){const re=ee[v].findIndex((ke,te)=>!ke&&te!==E);re!==-1&&s.onSelectActionSlot(v,re)}})}})},U=N.map(z=>{const K=z.basicAttacks.map(O=>{const W=Lt(t,O),oe=Ke(O.id),ue=f===O.id,fe=`basic:${O.id}`;return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId===fe?" is-selected":""}${ue?" is-bound":""}${!W||_?" is-dimmed":""}"
                data-inspect-spell="${fe}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${o(O.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">MAIN</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${oe.bg2}, ${oe.bg} 82%); border-color:${oe.rim}; color:${oe.fg};">${oe.iconSvg}</span>
                <span class="compact-orb-label">${o(oe.short)}</span>
                <span class="compact-orb-sub">${ue?"Active":W?`${O.range}t`:`Lv${O.unlockLevel}`}</span>
              </button>`}).join(""),H=z.spells.map(O=>{const W=Ct(t,O),oe=xe(O.id),ue=f===O.id,fe=x.indexOf(O.id),ne=!$&&n===O.id,ee=g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId===O.id,re=!W||_&&!nt(O);return`
              <button
                type="button"
                class="compact-orb-tile${ee?" is-selected":""}${ne||ue||fe!==-1?" is-bound":""}${re?" is-dimmed":""}"
                data-inspect-spell="${O.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${o(O.name)}"
              >
                ${ue?'<span class="compact-orb-main-tag">MAIN</span>':fe!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">M${fe+1}</span>`:nt(O)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">MOVE</span>':O.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">SPAM</span>':""}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${oe.bg2}, ${oe.bg} 82%); border-color:${oe.rim}; color:${oe.fg};">${oe.iconSvg}</span>
                <span class="compact-orb-label">${o(oe.short)}</span>
                <span class="compact-orb-sub">${ue?"Main":fe!==-1?`Move ${fe+1}`:W?`${O.mpCost}m`:`Lv${O.unlockLevel}`}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${z.key}">
            <div class="ab-job-section-head" style="border-left-color:${z.accent};">
              <div>
                <strong style="color:${z.accent}">${o(z.title)}</strong>
                <span class="ab-job-section-sub">${o(z.subtitle)}</span>
              </div>
              ${z.statusHtml}
            </div>
            <div class="compact-orb-grid">${K}${H}</div>
          </div>`}).join(""),A=ie.map(z=>{const K=z.itemId?zt(t,z.itemId):0,H=!$&&!_&&n===z.id;return`
          <button
            type="button"
            class="compact-orb-tile${g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId===z.id?" is-selected":""}${H?" is-bound":""}${K===0||_?" is-dimmed":""}"
            data-inspect-spell="${z.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${o(z.name)}"
          >
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${z.bg2}, ${z.bg} 82%); border-color:${z.rim}; color:${z.fg};">${z.iconSvg}</span>
            <span class="compact-orb-label">${o(z.short)}</span>
            <span class="compact-orb-sub">×${K}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${y}
      ${$e}
      <div class="compact-inspector-hint">
        ${_?`Editing <strong>MOVE SLOT ${p+1}</strong> (movement abilities only) — tap a teal <strong>MOVE</strong> ability below to bind.`:$?`Editing <strong>MAIN BUTTON</strong> (${o(M)}) — tap any Main Attack or offensive ability below to swap.`:`Editing <strong>Bar ${v+1} · Slot ${E+1}</strong> — tap any orb to inspect, set as Main, or bind.`}
      </div>
      ${U}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Action Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${A}</div>
      </div>
    `,je(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(z=>{z.addEventListener("click",()=>{const K=z.dataset.inspectSpell;g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey===`spell:${K}`?I("spells"):w(K,z)})}),g.activeEquipTooltipOwner==="spells"&&g.inspectedSpellEntryId){const z=e.querySelector(`[data-inspect-spell="${g.inspectedSpellEntryId}"]`);z?w(g.inspectedSpellEntryId,z):I("spells")}}else{const w=N.map(A=>{const z=A.basicAttacks.map(H=>{const O=Lt(t,H),W=Ke(H.id),oe=f===H.id,ue=O?oe?"Active Main Button ✓":`Set Main • Range ${H.range}t`:P(H);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${oe?" bound-here":""}${!O||_?" locked":""}"
                data-set-basic-attack="${H.id}"
                ${O&&!oe&&!_?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${W.bg2}, ${W.bg} 82%); border-color:${W.rim}; color:${W.fg};">${W.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${O?W.rim:"var(--ink-muted)"}">${o(H.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${D(H)}</strong>
                    <span class="item-rarity-pill">${o(ue)}</span>
                  </span>
                  <span class="ab-palette-desc">${o(H.description)}</span>
                </span>
              </button>
            `}).join(""),K=A.spells.map(H=>{const O=Ct(t,H),W=xe(H.id),oe=!$&&!_&&n===H.id,ue=f===H.id,fe=ts(H),ne=nt(H),ee=x.indexOf(H.id),re=p??0,ke=_&&x[p]===H.id,te=!oe&&l.some(vt=>vt.includes(H.id)),Ae=H.cooldownMs<1e3?`${(H.cooldownMs/1e3).toFixed(2)}s`:`${(H.cooldownMs/1e3).toFixed(1)}s`,Ne=O?ue?"On Main Button ✓":ee!==-1?`On Move ${ee+1} ✓`:oe?"Bound Here":te?"Bound":`${H.mpCost} MP • ${Ae}`:h(H),qe=_&&ne?`data-bind-move-entry="${p}:${H.id}"`:$&&fe?`data-set-basic-attack="${H.id}"`:`data-bind-entry="${H.id}"`,Oe=!O||_&&!ne;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${oe||ke||$&&ue?" bound-here":""}${Oe?" locked":""}"
                  ${qe}
                  ${Oe?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${W.bg2}, ${W.bg} 82%); border-color:${W.rim}; color:${W.fg};">${W.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${O?W.rim:"var(--ink-muted)"}">${o(H.name)} ${D(H)}${T(H)}</strong>
                      <span class="item-rarity-pill">${o(Ne)}</span>
                    </span>
                    <span class="ab-palette-desc">${o(H.description)}</span>
                  </span>
                </button>
                ${O&&ne?`<button type="button" class="ab-set-main-mini${x[re]===H.id?" is-active":""}" data-bind-move-entry="${re}:${H.id}" ${x[re]===H.id?"disabled":""}>${x[re]===H.id?`M${re+1} ✓`:`Set M${re+1}`}</button>`:O&&fe?`<button type="button" class="ab-set-main-mini${ue?" is-active":""}" data-set-basic-attack="${H.id}" ${ue?"disabled":""}>${ue?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${A.key}">
            <div class="ab-job-section-head" style="border-left-color:${A.accent};">
              <div>
                <strong style="color:${A.accent}">${o(A.title)}</strong>
                <span class="ab-job-section-sub">${o(A.subtitle)}</span>
              </div>
              ${A.statusHtml}
            </div>
            <div class="ab-palette-list">${z}${K}</div>
          </div>`}).join(""),U=ie.map(A=>{const z=A.itemId?zt(t,A.itemId):0,K=A.itemId?le[A.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!$&&!_&&n===A.id?" bound-here":""}${_?" locked":""}"
            data-bind-entry="${A.id}"
            ${_?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${A.bg2}, ${A.bg} 82%); border-color:${A.rim}; color:${A.fg};">${A.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${A.rim}">${o(A.name)}</strong>
                <span class="item-rarity-pill">×${z}</span>
              </span>
              <span class="ab-palette-desc">${o(K?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${y}
      ${$e}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${_?`Bind Movement Slot M${p+1} (Movement Abilities Only)`:$?`Set Main Attack Button (Active: ${o(M)} • ${G(F.jobTier)})`:`Bind to Bar ${v+1} · Slot ${E+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${v}"
              maxlength="12"
              placeholder="Name Bar ${v+1}..."
              value="${o(de)}"
              aria-label="Label for Action Bar ${v+1}"
            />
          </div>
        </div>
        ${w}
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
    `}e.querySelectorAll("[data-abilities-tab]").forEach(w=>{w.addEventListener("click",()=>{I("spells");const U=w.dataset.abilitiesTab;U&&s.onSetAbilitiesTab(U)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(w=>{w.addEventListener("click",()=>{const U=Number(w.dataset.selectBarTab);g.selectingMainAttackSlot=!1,s.onSelectActionSlot(U,E)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{g.selectingMainAttackSlot=!0,s.onSelectMovementSlot?.(null),I("spells"),Kt(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(w=>{w.addEventListener("click",()=>{g.selectingMainAttackSlot=!1;const[U,A]=w.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(U,A)})}),e.querySelectorAll("[data-select-move-slot]").forEach(w=>{w.addEventListener("click",()=>{g.selectingMainAttackSlot=!1,I("spells");const U=Number(w.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(U)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(w=>{w.addEventListener("click",()=>{const U=Number(w.dataset.clearMoveSlot)===1?1:0,A=[x[0],x[1]];A[U]="",s.send({type:"set_movement_slots",movementSlots:A})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(w=>{w.addEventListener("click",()=>{const U=w.dataset.bindMoveEntry??"",[A,z]=U.split(":"),K=Number(A)===1?1:0;if(z){const H=[x[0],x[1]];H[K]=z,s.send({type:"set_movement_slots",movementSlots:H})}})}),e.querySelectorAll("[data-activate-bar]").forEach(w=>{w.addEventListener("click",()=>{const U=Number(w.dataset.activateBar);g.selectingMainAttackSlot=!1,s.onSelectActionSlot(U,0),s.send({type:"set_active_action_bar",index:U})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(l.length>=es)return;g.selectingMainAttackSlot=!1;const w=[...l.map(A=>[...A]),["","",""]],U=w.length-1;s.onSelectActionSlot(U,0),s.send({type:"set_action_bars",actionBars:w,activeActionBar:i})}),e.querySelector("#btn-swap-action-slot")?.addEventListener("click",()=>{const w=(E+1)%3,U=l.map(z=>[...z]),A=U[v][E];U[v][E]=U[v][w],U[v][w]=A,s.onSelectActionSlot(v,w),s.send({type:"set_action_bars",actionBars:U,activeActionBar:i})}),e.querySelectorAll("[data-remove-bar]").forEach(w=>{w.addEventListener("click",()=>{if(l.length<=1)return;const U=Number(w.dataset.removeBar),A=l.map(K=>[...K]).filter((K,H)=>H!==U),z=Math.min(i,A.length-1);s.onSelectActionSlot(Math.min(v,A.length-1),E),s.send({type:"set_action_bars",actionBars:A,activeActionBar:z})})}),e.querySelectorAll("[data-bind-entry]").forEach(w=>{w.addEventListener("click",()=>{g.selectingMainAttackSlot=!1,s.onSelectMovementSlot?.(null);const U=w.dataset.bindEntry??"",A=l.map(z=>[...z]);if(A[v][E]=U,s.send({type:"set_action_bars",actionBars:A,activeActionBar:i}),U){const z=A[v].findIndex((K,H)=>!K&&H!==E);z!==-1&&s.onSelectActionSlot(v,z)}})});const be=new Map;e.querySelectorAll("[data-bar-name]").forEach(w=>{const U=()=>{const A=Number(w.dataset.barName);Number.isFinite(A)&&s.onRenameActionBar(A,w.value.trim().slice(0,12))};w.addEventListener("input",()=>{const A=Number(w.dataset.barName);if(!Number.isFinite(A))return;const z=be.get(A);z&&window.clearTimeout(z),be.set(A,window.setTimeout(()=>{be.delete(A),U()},350))}),w.addEventListener("change",()=>{const A=Number(w.dataset.barName),z=be.get(A);z&&(window.clearTimeout(z),be.delete(A)),U()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(w=>{w.addEventListener("click",()=>{const U=w.dataset.setBasicAttack;U&&s.send({type:"set_basic_attack",attackId:U})})})}function Da(e,s,t){const{player:a}=s,r=it[a.classId],c=_t[a.classId],b=Math.max(0,Math.floor(a.unspentSp??0)),d=ft(a),S=a.subClass?Ce[a.subClass]:null,L=a.inventory.find(N=>N.templateId==="sp_reset_scroll");_s!==a.id&&(_s=a.id,st=null);const y=d<1,q=d<2||!S,B=q?y?0:1:2,J=st??B,Q=J>B?B:J;st!==null&&st>B&&(st=B),g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey&&!g.activeEquipTooltipKey.startsWith("tree-node:")&&I("spells");const F=xt(a.classId,0),V=xt(a.classId,1),f=xt(a.classId,2,a.subClass),k=[...F,...V,...f],M=Q===0?F:Q===1?V:f,m=ya(a.classId,a.subClass),l=Pt(a,0),i=Rt(a.classId,0),v=Pt(a,1),E=Rt(a.classId,1),x=Pt(a,2),p=S?Rt(a.classId,2,S.id):14,_=y?{blocked:!1}:Ht(a,1),$=q?{blocked:!1}:Ht(a,2),n=Ht(a,Q),h=(N,Y)=>{const j=m.find(W=>W.id===N);if(!j)return;const Z=k.find(W=>W.id===j.branchId),ae=Z?.accent??"#f2c15a",X=vs(j.id,ae),se=Fe(a,j.id),de=bs(a,j.id),$e=se>=j.maxRank,ie=j.exclusiveGroup?m.find(W=>W.id!==j.id&&W.exclusiveGroup===j.exclusiveGroup):void 0,be=!!(ie&&se===0&&Fe(a,ie.id)>0),w=ps(a,j.branchId),U=j.kind==="mutator"?"MUTATOR RUNE":j.kind==="passive"?"PASSIVE":"MASTERY",A=Array.from({length:j.maxRank},(W,oe)=>`<span class="rank-pip${oe<se?" filled":""}"></span>`).join(""),K=j.kind==="mastery"||j.reqBranchPoints===0?qs[j.spellId??Z?.spellId??""]??null:null,H=K?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${K.mpCost>0?`${K.mpCost} MP`:"0 MP"} • ${(K.cooldownMs/1e3).toFixed(1)}s CD${K.range>0?` • ${K.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${o(K.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";g.inspectedTreeNodeId=N;const O=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${j.kind}" style="--node-bg:${X.bg}; --node-bg2:${X.bg2}; --node-rim:${X.rim}; --node-fg:${X.fg};">
          ${X.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${ae}">${o(j.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${j.kind==="mutator"?"#f4b860":j.kind==="passive"?"#7dd3fc":"#fde68a"};">${U}</span>
            <span class="item-rarity-pill">Rank ${se}/${j.maxRank}</span>
            ${Z?`<span class="item-rarity-pill">${o(Z.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${A}</div>
        <span class="tree-tt-req${w>=j.reqBranchPoints?" is-met":""}">${j.reqBranchPoints>0?`1 pt/rank • Req ${j.reqBranchPoints} pt${j.reqBranchPoints===1?"":"s"} (${w}/${j.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${H}
      <div class="equip-tooltip-stats">${o(j.description)}</div>
      ${ie?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${o(ie.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${$e?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':be?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':de.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${j.id}">${j.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${b} left)`}</button>`:`<span class="tree-tt-lock-reason">${o(de.reason??"Requirements not met")}</span>`}
      </div>`;Ie({owner:"spells",key:`tree-node:${N}`,anchorEl:Y,html:O,borderColor:$e?"#4ade80":ae,preferredSide:"right",ariaLabel:j.name,bindEvents:W=>{W.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("spells")}),W.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:j.id})})}})},P=M.map(N=>{const Y=ps(a,N.id),j=$a(N.id),Z=m.filter(te=>te.branchId===N.id),ae=Z.find(te=>te.kind==="mastery"),X=Z.filter(te=>te.kind==="mutator"),se=X[0],de=X[1],$e=Z.find(te=>te.kind==="passive"),ie=N.jobTier>d,be=!!(N.requiredSubClass&&N.requiredSubClass!==a.subClass),w=(N.unlockLevel??1)>a.level,U=ie||be||w||n.blocked,A=ie?`<span class="branch-pts-pill is-locked">${N.jobTier===1?"1st Job":"2nd Job"}</span>`:be&&N.requiredSubClass?`<span class="branch-pts-pill is-locked">${o(Ce[N.requiredSubClass].badge)}</span>`:w?`<span class="branch-pts-pill is-locked">Lv.${N.unlockLevel}</span>`:`<span class="branch-pts-pill${Y>=j?" is-maxed":""}">${Y}/${j}</span>`,z=ae?Fe(a,ae.id):0,K=se?Fe(a,se.id):0,H=de?Fe(a,de.id):0,O=$e?Fe(a,$e.id):0,W=z>0?"is-active":"is-locked",oe=K>0?"is-active":H>0?"is-rival":Y>=1?"is-ready":"is-locked",ue=H>0?"is-active":K>0?"is-rival":Y>=1?"is-ready":"is-locked",fe=K>0&&O>0?"is-active":K>0&&Y>=2?"is-ready":H>0?"is-rival":"is-locked",ne=H>0&&O>0?"is-active":H>0&&Y>=2?"is-ready":K>0?"is-rival":"is-locked",ee=Y>=2&&K===0&&H===0?O>0?"is-active":"is-ready":"is-hidden",re=O>0?"is-active":Y>=2?"is-ready":"is-locked",ke=(te,Ae,Ne)=>{const qe=Fe(a,te.id),Oe=bs(a,te.id),vt=qe>=te.maxRank,Yt=!!te.exclusiveGroup&&qe===0&&m.some(wt=>wt.id!==te.id&&wt.exclusiveGroup===te.exclusiveGroup&&Fe(a,wt.id)>0),et=vs(te.id,N.accent),Hs=g.activeEquipTooltipOwner==="spells"&&g.inspectedTreeNodeId===te.id;return`
          <button
            type="button"
            class="tree-node-btn ${vt?"is-maxed":Yt?"is-rival-locked":qe>0?Oe.ok?"is-invested is-available":"is-invested":Oe.ok?"is-available":"is-locked"}${Hs?" is-selected":""}"
            data-tree-node="${te.id}"
            data-node-kind="${te.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${Ae}%; top:${Ne}%; --node-bg:${et.bg}; --node-bg2:${et.bg2}; --node-rim:${et.rim}; --node-fg:${et.fg}; --branch-accent:${N.accent};"
            title="${o(te.name)} (${qe}/${te.maxRank})"
            aria-label="${o(te.name)} (${qe}/${te.maxRank})"
            ${n.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${te.kind}">
              ${et.iconSvg}
              ${Oe.ok&&!vt?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${Yt?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${qe}/${te.maxRank}</span>
            </span>
            <span class="tree-node-label">${o(et.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${U?" is-branch-locked":""}" style="--branch-accent:${N.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${N.accent}">${o(N.name)}</strong>
            ${A}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${W}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${oe}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${ue}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${ee}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${fe}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${ne}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${re}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${ae?ke(ae,50,16.5):""}
            ${se?ke(se,25,49):""}
            ${de?ke(de,75,49):""}
            ${$e?ke($e,50,81):""}
          </div>
        </div>`}).join(""),G=M.length<=2||M.length===4?" is-cols-2":"",T=Q===0?"Starter Trees (Lv.1–9) • 20 pts max":Q===1?`${r.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${S?S.name:"2nd Job"} Trees (Lv.30+) • ${p} pts max`,D=n.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${dt}</div>
          <div class="ability-tree-gate-title">${o(n.targetTierLabel??"Job")} Ability Tree Locked</div>
          <p class="ability-tree-gate-msg">${o(n.message??"")}</p>
          <button type="button" class="btn-primary btn-xs" data-goto-tree-tier="${n.requiredTier??0}">
            Go to ${o(n.requiredTierLabel??"Beginner")} Abilities (${n.remaining} left)
          </button>
        </div>
      </div>`:"";if(e.innerHTML=`
    ${t}
    <div class="talents-body">
      <div class="talents-banner ability-tree-top-bar">
        <div>
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${b}</strong></div>
          <div class="talents-banner-sub">${o(T)} • +2 pts every level</div>
        </div>
        <div class="talents-banner-actions">
          ${L?`<button type="button" class="btn-secondary btn-xs" id="btn-use-sp-reset">Reset (×${L.quantity})</button>`:'<span class="talents-hint-pill">Reset Scroll at Quartermaster</span>'}
        </div>
      </div>
      <div class="ability-tree-tier-tabs" role="tablist" aria-label="Ability Tree Job Tier">
        <button type="button" role="tab" class="ability-tree-tier-btn${Q===0?" active":""}" data-tree-tier="0">
          <span>Beginner</span>
          <span class="ability-tree-tier-count">${l}/${i}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${Q===1?" active":""}${y?" is-tier-locked":_.blocked?" is-tier-point-gated":""}"
          data-tree-tier="1"
          ${y?`disabled aria-disabled="true" title="Unlock 1st Job (${o(r.name)}) at Lv.${ye} via ${o(c.shortName)} in ${o(c.hall)}"`:_.blocked?`title="${o(_.message??"")}"`:""}
        >
          <span>1st Job</span>
          <span class="ability-tree-tier-count">${y?`${dt}Lv.${ye}`:_.blocked?`${dt}${v}/${E}`:`${v}/${E}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${Q===2?" active":""}${q?" is-tier-locked":$.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${q?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${ve} via ${o(c.shortName)} in ${o(c.hall)}"`:$.blocked?`title="${o($.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${q?`${dt}Lv.${ve}`:$.blocked?`${dt}${x}/${p}`:`${x}/${p}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${n.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${G}"${n.blocked?' aria-hidden="true"':""}>${P}</div>
        ${D}
      </div>
    </div>
  `,je(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(N=>{N.addEventListener("click",()=>{I("spells");const Y=N.dataset.abilitiesTab;Y&&s.onSetAbilitiesTab(Y)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(N=>{N.addEventListener("click",()=>{if(N.disabled)return;const Y=N.dataset.treeTier??N.dataset.gotoTreeTier,j=Number(Y);j>B||(I("spells"),(j===0||j===1||j===2)&&(st=j,Kt(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{L&&(I("spells"),s.send({type:"use_item",itemId:L.id}))}),n.blocked){I("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(N=>{N.addEventListener("click",()=>{const Y=N.dataset.treeNode;Y&&(g.activeEquipTooltipOwner==="spells"&&g.activeEquipTooltipKey===`tree-node:${Y}`?I("spells"):h(Y,N))})}),g.activeEquipTooltipOwner==="spells"&&g.inspectedTreeNodeId){const N=e.querySelector(`[data-tree-node="${g.inspectedTreeNodeId}"]`);N?h(g.inspectedTreeNodeId,N):I("spells")}}function pt(e,s){const{player:t,compactPhone:a}=s,r=t.buybackItems??[],c=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${ct==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${ct==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${r.length})</button>
    </div>`,b=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(S=>{S.addEventListener("click",()=>{const L=S.dataset.merchantTab==="buyback"?"buyback":"stock";L!==ct&&(ct=L,I("merchant"),pt(e,s))})})};if(ct==="buyback"){const S=r.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:r.map(L=>{const y=L.item,q=ce[y.rarity],B=t.gold>=L.soldPrice,J=y.kind==="equipment"?ze(y):{},Q=y.kind==="equipment"?we(J):o(y.description),F=y.upgradeLevel>0?` +${y.upgradeLevel}`:"",V=y.quantity>1?` ×${y.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${q.color}66;">
                  ${_e(y.templateId,y.rarity,{upgradeLevel:y.upgradeLevel,quantity:y.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${q.color};">${o(y.name)}${F}${V}</span>
                      <span class="item-card-pills">
                        ${Te(y,t)}
                        <span class="gold-pill">${L.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${Q}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${y.id}" ${B?"":"disabled"}>
                        Buy Back (${L.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${c}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${bt(t,a)}
      </div>
      ${gt(t)}
      <div class="shop-grid">${S}</div>
    `,b(),kt(e,s,()=>pt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(L=>{L.addEventListener("click",()=>{const y=L.dataset.buybackId;y&&s.send({type:"buyback_item",itemId:y})})});return}if(a){Ha(e,s,"merchant",Zt,`${c}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${bt(t,!0)}
      </div>${gt(t)}`,()=>pt(e,s),!1),b();return}const d=Zt.map(S=>{const L=le[S.templateId],y=S.templateId==="safe_charm"?"rare":S.templateId==="starlight_stone"?"uncommon":"common",q=Dt(S.templateId),B=!!(q&&!Qt(t,q)),J=q?Ms[q]:null,Q=L.kind==="equipment"&&L.slot&&L.baseStats?Ye(t,L.baseStats,L.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${B?" shop-item-locked":""}">
        ${_e(S.templateId,y,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${o(L.name)}</span>
            <span class="item-card-pills">
              ${Te(L,t)}
              <span class="gold-pill">${S.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${o(L.description)}</div>
          ${Q}
          ${B&&J?`<div class="quest-lock-note">${R("lock","px-icon-xs")} Quest Required: <strong>${o(J.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${S.templateId}" ${B||t.gold<S.price?"disabled":""}>
              ${B?`${R("lock","px-icon-xs")} Quest Locked`:`Buy (${S.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");e.innerHTML=`
    ${c}
    <div class="bag-section-bar">
      <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
      ${bt(t,!1)}
    </div>
    ${gt(t)}
    <div class="shop-grid">${d}</div>
  `,b(),kt(e,s,()=>pt(e,s)),e.querySelectorAll("[data-buy]").forEach(S=>{S.addEventListener("click",()=>s.send({type:"buy_item",templateId:S.dataset.buy}))})}function Rs(e,s){const t=Math.round(s.minimapScale*100),a=Math.round(s.musicVolume*100),r=Math.round(s.sfxVolume*100),b=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(n=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-n.scale)<.03?" active":""}" data-minimap-preset="${n.scale}" ${s.showMinimap?"":"disabled"}>${n.label}</button>`).join(""),S=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(n=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-n.vol)<.04?" active":""}" data-music-preset="${n.vol}" ${s.musicEnabled?"":"disabled"}>${n.label}</button>`).join(""),y=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(n=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-n.vol)<.04?" active":""}" data-sfx-preset="${n.vol}" ${s.soundEnabled?"":"disabled"}>${n.label}</button>`).join("");e.innerHTML=`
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
          ${["common","uncommon","rare","epic"].map(n=>{const h=s.player.lootSettings?.minLootRarity??"common",P=n==="common"?"All":`${ce[n].label}+`;return`<button type="button" class="settings-preset-btn${h===n?" active":""}" data-loot-filter="${n}">${P}</button>`}).join("")}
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
          ${qt.filter(n=>Xt(s.player,n.id)).length} / ${qt.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${qt.map(n=>{const h=Xt(s.player,n.id),P=(s.player.damageSkin??"classic")===n.id;return`
            <button
              type="button"
              class="damage-skin-tile${P?" is-active":""}${h?"":" is-locked"}"
              data-damage-skin="${n.id}"
              ${h?"":"disabled"}
              title="${o(h?n.tagline:`Locked: ${n.unlockLabel}`)}"
            >
              <div class="damage-skin-preview">
                <span class="dmg-sample-hit" style="color:${n.hitColor}; font-family:${n.fontFamily}; text-shadow: 0 1px 0 ${n.critOutline}, 1px 0 0 ${n.critOutline}, -1px 0 0 ${n.critOutline}, 0 -1px 0 ${n.critOutline};">84</span>
                <span class="dmg-sample-crit" style="color:${n.critColor}; font-family:${n.fontFamily}; text-shadow: 0 2px 0 ${n.critOutline}, 1px 0 0 ${n.critOutline}, -1px 0 0 ${n.critOutline}, 0 -1px 0 ${n.critOutline};">${o(n.sampleText)}</span>
              </div>
              <div class="damage-skin-meta">
                <strong>${o(n.name)}</strong>
                <span>${h?P?"Equipped ✓":"Tap to Equip":`${R("lock","px-icon-xs")} ${o(n.unlockLabel)}`}</span>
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
        ${Ta.map(n=>{const h=g.capturingKeybindAction===n.id,P=s.keybinds[n.id]??Ba[n.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${o(n.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${h?" is-capturing":""}"
                data-rebind-action="${n.id}"
                aria-label="Rebind ${o(n.label)}"
              >${h?"Press key...":o(ja(P))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const q=e.querySelector("#modal-minimap-size-row"),B=e.querySelector("#modal-minimap-size-value"),J=e.querySelector("#modal-minimap-size-slider"),Q=Array.from(e.querySelectorAll("[data-minimap-preset]")),F=(n,h)=>{const P=Math.round(n*100);B&&(B.textContent=`${P}%`),J&&(J.value=String(P),J.disabled=!h),q&&q.classList.toggle("settings-row-disabled",!h),Q.forEach(G=>{const T=Number(G.dataset.minimapPreset);G.classList.toggle("active",Math.abs(n-T)<.03),G.disabled=!h})},V=e.querySelector("#modal-music-vol-row"),f=e.querySelector("#modal-music-vol-value"),k=e.querySelector("#modal-music-vol-slider"),M=Array.from(e.querySelectorAll("[data-music-preset]")),m=(n,h)=>{const P=Math.round(n*100);f&&(f.textContent=`${P}%`),k&&(k.value=String(P),k.disabled=!h),V&&V.classList.toggle("settings-row-disabled",!h),M.forEach(G=>{const T=Number(G.dataset.musicPreset);G.classList.toggle("active",Math.abs(n-T)<.04),G.disabled=!h})},l=e.querySelector("#modal-sfx-vol-row"),i=e.querySelector("#modal-sfx-vol-value"),v=e.querySelector("#modal-sfx-vol-slider"),E=Array.from(e.querySelectorAll("[data-sfx-preset]")),x=(n,h)=>{const P=Math.round(n*100);i&&(i.textContent=`${P}%`),v&&(v.value=String(P),v.disabled=!h),l&&l.classList.toggle("settings-row-disabled",!h),E.forEach(G=>{const T=Number(G.dataset.sfxPreset);G.classList.toggle("active",Math.abs(n-T)<.04),G.disabled=!h})};e.querySelector("#modal-toggle-music")?.addEventListener("change",n=>{const h=n.currentTarget.checked;s.onToggleMusic(h);const P=k?Number(k.value)/100:s.musicVolume;m(P,h)}),k?.addEventListener("input",()=>{const n=Number(k.value)/100;s.onChangeMusicVolume(n),m(n,!0)}),M.forEach(n=>{n.addEventListener("click",()=>{const h=Number(n.dataset.musicPreset);s.onChangeMusicVolume(h),m(h,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",n=>{const h=n.currentTarget.checked;s.onToggleMinimap(h);const P=J?Number(J.value)/100:s.minimapScale;F(P,h)}),J?.addEventListener("input",()=>{const n=Number(J.value)/100;s.onChangeMinimapScale(n),F(n,!0)}),Q.forEach(n=>{n.addEventListener("click",()=>{const h=Number(n.dataset.minimapPreset);s.onChangeMinimapScale(h),F(h,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",n=>{const h=n.currentTarget.checked;s.onToggleSound(h);const P=v?Number(v.value)/100:s.sfxVolume;x(P,h)}),v?.addEventListener("input",()=>{const n=Number(v.value)/100;s.onChangeSfxVolume(n),x(n,!0)}),E.forEach(n=>{n.addEventListener("click",()=>{const h=Number(n.dataset.sfxPreset);s.onChangeSfxVolume(h),x(h,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",n=>{s.onToggleWeather(n.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",n=>{s.onToggleDayNightCycle(n.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",n=>{s.send({type:"set_loot_settings",autoGoldPickup:n.currentTarget.checked})});const p=Array.from(e.querySelectorAll("[data-loot-filter]"));p.forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.lootFilter;h&&(p.forEach(P=>P.classList.toggle("active",P===n)),s.send({type:"set_loot_settings",minLootRarity:h}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.hudLayout;h&&s.onChangeHudLayout(h)})});const _=Array.from(e.querySelectorAll("[data-ui-font-scale]"));_.forEach(n=>{n.addEventListener("click",()=>{const h=Number(n.dataset.uiFontScale),P=h===1.3?1.3:h===1.15?1.15:1;_.forEach(G=>G.classList.toggle("active",G===n)),s.onChangeUiFontScale(P)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",n=>{s.onToggleReducedShake(n.currentTarget.checked)});const $=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));$.forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.dmgTextScale;h&&($.forEach(P=>P.classList.toggle("active",P===n)),s.onChangeDamageTextScale(h))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",n=>{s.onToggleColorblindMode(n.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",n=>{s.onToggleLeftHandedHud(n.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",n=>{s.onToggleCombatMeter(n.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",n=>{s.onToggleTapGroundToWalk(n.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.damageSkin;h&&s.send({type:"set_damage_skin",skinId:h})})}),e.querySelectorAll("[data-rebind-action]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.rebindAction;h&&(g.capturingKeybindAction=g.capturingKeybindAction===h?null:h,Rs(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{g.capturingKeybindAction=null,s.onResetKeybinds()})}function Qa(e,s){const{player:t,questsTab:a,miniEvent:r,serverNow:c}=s,b=la(t),d=b.totalCount>0?Math.round(b.completedCount/b.totalCount*100):0,S=ia(t.dailyBounties,c),L=na(S),y=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${a==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${b.completedCount}/${b.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${a==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${L>0?` <span class="tab-badge tab-badge-gold">${L}</span>`:""}
      </button>
    </div>`;if(a==="bounties"){const f=S.tasks.every(i=>i.progress>=i.target),k=S.tasks.filter(i=>i.progress>=i.target).length,M={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let m="";if(r){const i=r.state==="active"?Math.max(0,Math.ceil((r.endsAt-c)/1e3)):Math.max(0,Math.ceil((r.nextStartsAt-c)/1e3)),v=Math.floor(i/60),E=String(i%60).padStart(2,"0");m=`
        <div class="mini-event-card${r.state==="active"?" is-live":""}" style="--event-accent:${r.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${r.accentColor};">
              ${R(Ca(r.skill),"px-icon-sm")} ${o(r.name)}
            </strong>
            <span class="mini-event-timer">${r.state==="active"?`LIVE • ${v}:${E}`:`Next in ${v}:${E}`}</span>
          </div>
          <div class="mini-event-desc">${o(r.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${R("pin","px-icon-xs")} ${o(r.zoneName)} • +${r.bonusXpPct}% ${o(r.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const l=S.tasks.map(i=>{const v=M[i.category]??{name:"BOUNTY",color:"#facc15"},E=Math.min(100,Math.round(i.progress/Math.max(1,i.target)*100)),x=i.progress>=i.target&&!i.claimed;return`
          <div class="bounty-card${i.claimed?" is-claimed":x?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${v.color}; border-color:${v.color}66;">${v.name}</span>
              <strong class="bounty-title">${o(i.title)}</strong>
              <span class="bounty-reward-pill">+${i.rewardGold}g • +${i.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${o(i.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${E}%; background:${i.claimed||x?"#4ade80":v.color};"></div>
                </div>
                <span class="bounty-prog-text">${i.progress} / ${i.target}</span>
              </div>
              <button
                type="button"
                class="${x?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${o(i.id)}"
                ${x?"":"disabled"}
              >
                ${i.claimed?"Claimed ✓":x?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${y}
      ${m}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${k}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${o(S.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${R("node_fire","px-icon-xs")} Streak: ${S.streak}d</span>
      </div>
      <div class="bounty-list">${l}</div>
      <div class="bounty-bonus-chest${f&&!S.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${R("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${mt.gold}g • +${mt.xp} XP • ${mt.starlightStones}× Starlight Stone • ${mt.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${f&&!S.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${f&&!S.bonusClaimed?"":"disabled"}
        >
          ${S.bonusClaimed?"Bonus Claimed ✓":f?"Claim Bonus Chest!":`${k}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(i=>{i.addEventListener("click",()=>s.onSetQuestsTab(i.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{r&&(g.selectedWorldMapZoneId=r.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(i=>{i.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:i.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&as[s.selectedQuestId]){const f=as[s.selectedQuestId],k=os(t,f.id),M=k.status,m=ls(t,f),l=M==="completed"?"Completed":M==="in_progress"?"In Progress":"Not Started";let i="";if(M==="not_started")i=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${o(f.startHint)}</p>
          <p class="quest-journal-sub">${o(f.shortSummary)}</p>
        </div>`;else{const $=f.stages.map((h,P)=>{if(M==="completed"||P<k.stage)return`<li class="quest-log-done"><s>${o(h.journalEntry)}</s></li>`;if(P===k.stage){const G=is(t,f,P),T=G?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(G.current/Math.max(1,G.target)*100)}%"></div>
                   </div>
                   <span>${G.current} / ${G.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${o(h.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${o(h.journalEntry)}</div>
                ${T}
              </li>`}return""}).join(""),n=M==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${o(f.completionSummary)}</p>
             </div>`:"";i=`<ul class="quest-journal-list">${$}</ul>${n}`}const v=m.checks.length>0?m.checks.map($=>`<span class="quest-req-chip${$.met?" met":" unmet"}">${$.met?"✓":"✗"} ${o($.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',E=(f.rewards.items??[]).map($=>{const n=le[$.templateId];if(!n)return"";const h=$.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${pe(n.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${h>1?`${h}× `:""}${o(n.name)}
          </span>`}).join(""),x=(f.rewards.unlocks??[]).map($=>`<div class="quest-unlock-pill">${R("unlock","px-icon-xs")} ${o(ns($))}</div>`).join(""),p=t.pinnedQuestId===f.id,_=M==="in_progress"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${p?" is-pinned":""}" data-pin-quest="${f.id}">${p?`${R("pin","px-icon-xs")} Pinned ✓`:`${R("pin","px-icon-xs")} Pin to HUD`}</button>`:"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${_}
          <span class="quest-qp-pill">${f.questPoints} QP • ${Ss[f.difficulty]??f.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${M}">
        <div class="quest-detail-title-row">
          <h3 class="quest-title-${M}">${o(f.name)}</h3>
          <span class="quest-status-badge status-${M}">${l}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${o(f.startNpcName)}</strong></span>
          <span>•</span>
          <span>${o(f.startLocationHint)}</span>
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
          ${f.rewards.summaryLines.map($=>`<li>${o($)}</li>`).join("")}
        </ul>
        ${E?`<div class="quest-reward-items-row">${E}</div>`:""}
        ${x?`<div class="quest-unlocks-col">${x}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",$=>{const h=$.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:h})});return}const q=s.questSearch.trim().toLowerCase(),B=Bt.filter(f=>{const k=ra(t,f.id);return s.questFilter!=="all"&&k!==s.questFilter?!1:q?f.name.toLowerCase().includes(q)||f.startNpcName.toLowerCase().includes(q)||f.startLocationHint.toLowerCase().includes(q)||f.shortSummary.toLowerCase().includes(q)||f.rewards.summaryLines.some(M=>M.toLowerCase().includes(q)):!0}),J=Bt.length-b.completedCount-b.inProgressCount,Q=[{id:"all",label:`All (${Bt.length})`},{id:"not_started",label:`Unstarted (${J})`,dotClass:"dot-red"},{id:"in_progress",label:`In Progress (${b.inProgressCount})`,dotClass:"dot-yellow"},{id:"completed",label:`Completed (${b.completedCount})`,dotClass:"dot-green"}],F=B.length>0?B.map(f=>{const k=os(t,f.id),M=k.status,m=ls(t,f),l=M==="in_progress"?f.stages[k.stage]:null,i=l?is(t,f,k.stage):null,v=M==="in_progress"&&t.pinnedQuestId===f.id;let E="";if(M==="in_progress"&&l){const p=i?` (${i.current}/${i.target})`:"";E=`➤ ${o(l.objectiveLabel)}${o(p)}`}else if(M==="completed"){const p=(f.rewards.unlocks??[]).map(_=>ns(_)).join(", ");E=p?`✓ Unlocked: ${o(p)}`:`✓ ${o(f.shortSummary)}`}else if(m.met)E=`Speak to ${o(f.startNpcName)} • ${o(f.startLocationHint)}`;else{const p=m.checks.filter(_=>!_.met).map(_=>_.label).join(", ");E=`${R("lock","px-icon-xs")} Requires ${o(p)}`}const x=M==="in_progress"?`<button type="button" class="quest-row-pin-btn${v?" is-pinned":""}" data-pin-quest="${f.id}" title="${v?"Unpin from HUD":"Pin to HUD"}">${R("pin","px-icon-xs")}</button>`:"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${M}" data-quest-id="${f.id}">
                  <span class="quest-status-dot status-${M}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${M}">${o(f.name)}</span>
                      <span class="quest-row-badges">
                        <span class="quest-diff-tag">${Ss[f.difficulty]??f.difficulty}</span>
                        <span class="quest-qp-tag">${f.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${E}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${x}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${y}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${b.earned} / ${b.total}</span></strong>
          <div class="quest-overview-sub">Completed ${b.completedCount} of ${b.totalCount} Quests (${d}%) • Red = Unstarted • Yellow = In Progress • Green = Complete</div>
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
        value="${o(s.questSearch)}"
        autocomplete="off"
      />
      <div class="quest-filter-row">
        ${Q.map(f=>`
          <button type="button" class="quest-filter-pill${s.questFilter===f.id?" active":""}" data-quest-filter="${f.id}">
            ${f.dotClass?`<span class="qf-dot ${f.dotClass}"></span>`:""}${o(f.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${F}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(f=>{f.addEventListener("click",()=>s.onSetQuestsTab(f.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(f=>{f.addEventListener("click",()=>s.onSelectQuest(f.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(f=>{f.addEventListener("click",k=>{k.stopPropagation(),s.send({type:"pin_quest",questId:f.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(f=>{f.addEventListener("click",()=>s.onSetQuestFilter(f.dataset.questFilter))});const V=e.querySelector("#quest-search-input");V?.addEventListener("input",()=>{s.onSetQuestSearch(V.value)})}function Va(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const a=s.getNpcSpriteUrl(t.npc.sprite),r=t.choices.map(c=>`
        <button
          type="button"
          class="${c.tone==="turnin"?"btn-dialogue-choice tone-turnin":c.tone==="quest"?"btn-dialogue-choice tone-quest":c.tone==="primary"?"btn-dialogue-choice tone-primary":"btn-dialogue-choice tone-secondary"}"
          data-dlg-action="${c.action}"
          data-dlg-quest="${c.questId??""}"
          ${c.disabled?"disabled":""}
        >
          <span class="dlg-choice-label">${o(c.label)}</span>
          ${c.hint?`<span class="dlg-choice-hint">${o(c.hint)}</span>`:""}
        </button>`).join("");e.innerHTML=`
    <div class="npc-dialogue-card">
      <div class="npc-dialogue-header">
        <div class="npc-portrait-frame">
          ${a?`<img src="${a}" alt="${o(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:R(Fs(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${o(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${o(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${o(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${r}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(c=>{c.addEventListener("click",()=>{const b=c.dataset.dlgAction,d=c.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,b,d)})})}function Ua(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const a=(t.items??[]).map(b=>{const S=le[b.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${_e(b.templateId,S,{compact:!0,quantity:b.quantity>1?b.quantity:void 0})}
          <span>${b.quantity>1?`${b.quantity}× `:""}${o(b.name)}</span>
        </div>`}).join(""),r=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&r.push(`+${t.gold} Gold`),t.xp&&r.push(`+${t.xp} Combat XP`);for(const b of t.skillXp??[]){const d=b.skill.charAt(0).toUpperCase()+b.skill.slice(1);r.push(`+${b.xp} ${d} XP`)}const c=t.unlockLabels.map(b=>`<div class="quest-unlock-pill">${R("unlock","px-icon-xs")} Unlocked: ${o(b)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${o(t.questName)}!</h3>
      <p class="qc-summary">${o(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${r.map(b=>`<span class="qc-stat-pill">${o(b)}</span>`).join("")}
      </div>

      ${a?`<div class="qc-items-grid">${a}</div>`:""}
      ${c?`<div class="quest-unlocks-col">${c}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function Ga(e,s){const{player:t}=s,a=Bs(t),r=Ts(t),c=Math.max(0,Math.floor(t.unspentAp??0)),b=t.inventory.find(S=>S.templateId==="ap_reset_scroll"),d=yt.map(S=>{const L=$t[S],y=r[S];return`
      <div class="ap-stat-row">
        <div class="ap-stat-left">
          <span class="ap-stat-tag" style="border-color:${L.color}66; color:${L.color}">${L.label}</span>
          <div class="ap-stat-info">
            <strong>${L.fullName}</strong>
            <span>${L.summary}</span>
          </div>
        </div>
        <div class="ap-stat-right">
          <strong class="ap-stat-val" style="color:${L.color}">${y}</strong>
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
  `,e.querySelectorAll("[data-alloc-ap]").forEach(S=>{S.addEventListener("click",()=>{const[L,y]=(S.dataset.allocAp??"").split(":");L&&s.send({type:"allocate_ap",stat:L,amount:Number(y)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{b&&s.send({type:"use_item",itemId:b.id})})}function Ja(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function Wa(e,s){const{player:t,activeJobInstructor:a}=s,r=Ja(a,t.classId),c=r===t.classId,b=it[r],d=it[t.classId],S=_t[t.classId],L=_t[r],y=ft(t),q=t.subClass?Ce[t.subClass]:null,B=c&&y<1&&t.level>=ye,J=c&&y>=1&&t.level>=ve&&!t.subClass,Q=c&&y>=1,F=c&&Q&&t.level>=ve,V=a?.sprite??L.npcId,f=s.getNpcSpriteUrl(V),k=a?.name??L.name,M=a?.dialogue??`Train hard to unlock your Level ${ye} 1st Job and Level ${ve} 2nd Job specialization!`,m=`
    <div class="job-instructor-hero" style="border-color:${b.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${b.accentColor}88;">
        ${f?`<img src="${f}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${b.accentColor}">${o(k)}</div>
        <div class="job-instructor-quote">${o(M)}</div>
      </div>
    </div>
  `,l=c?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${o(b.name)}</strong> job paths. To advance your <strong>${o(d.name)}</strong>, visit <strong>${o(S.shortName)}</strong> inside Valenhold's ${o(S.hall)}.
       </div>`,i=ca(r),v=le[b.starterWeaponId],E=le[b.beginnerWeaponId],x=Es(r).filter(T=>T.unlockLevel<=ye),p=Vt(r).find(T=>T.jobTier===1),_=r==="knight"?`${v?.name??"Iron Runeblade"} + Oak Buckler`:v?.name??"Class Weapon",$=p?(()=>{const T=Ke(p.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${T.bg2}, ${T.bg} 82%); border-color:${T.rim}; color:${T.fg};">${T.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${T.rim}">${o(p.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${p.range}t)</span></strong>
              <span>${o(p.description)}</span>
            </div>
          </div>`})():"",n=x.map(T=>{const D=xe(T.id);return`
        <div class="subclass-spell-row">
          ${D?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${D.bg2}, ${D.bg} 82%); border-color:${D.rim}; color:${D.fg};">${D.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${T.color}">${o(T.name)} <span style="color:var(--ink-muted); font-weight:500;">(${T.mpCost} MP • ${(T.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${o(T.description)}</span>
          </div>
        </div>`}).join(""),h=`
    <div class="first-job-card${Q?" is-chosen":B?" is-ready":""}" style="border-color:${Q?b.accentColor:B?"#fde047":`${b.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${b.accentColor}88;">
          <img src="${pe(b.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${b.accentColor}; margin:0;">1st Job — ${o(b.name)} (Lv.${ye})</h4>
          <span class="subclass-title">${o(b.title)} • Upgrades from Beginner (${o(E?.name??"Training Gear")})</span>
        </div>
        ${Q?'<span class="skill-node-state state-active">COMPLETED ✓</span>':B?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${o(b.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${o(b.name)} weapons &amp; shields</strong> (grants <strong>${o(_)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${o(p?.name??`${b.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${o(b.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${ye})</div>
        ${$}${n}
      </div>
      <div class="subclass-footer">
        ${c?Q?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${o(b.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${B?"":"disabled"}>${B?`Advance to 1st Job: ${o(b.name)} (+2 Pts)`:`Unlocks at Lv.${ye} (${t.level}/${ye})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${o(b.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,P=i.map(T=>{const D=c&&t.subClass===T.id,N=!F||!!t.subClass,Y=da(T.id),j=Vt(r,T.id).find(X=>X.jobTier===2),Z=j?(()=>{const X=Ke(j.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${X.rim}">${o(j.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${j.range}t)</span></strong>
                  <span>${o(j.description)}</span>
                </div>
              </div>`})():"",ae=Y.length>0||Z?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${Z}
              ${Y.map(X=>{const se=xe(X.id);return`
                    <div class="subclass-spell-row">
                      ${se?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${se.bg2}, ${se.bg} 82%); border-color:${se.rim}; color:${se.fg};">${se.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${X.color}">${o(X.name)} <span style="color:var(--ink-muted); font-weight:500;">(${X.mpCost} MP • ${(X.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${o(X.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${D?" is-chosen":""}" style="border-color:${D?T.color:`${T.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${T.color}; color:${T.color}">${o(T.badge)}</span>
            <div>
              <h4 style="color:${T.color}; margin:0;">${o(T.name)}</h4>
              <span class="subclass-title">${o(T.title)}</span>
            </div>
            ${D?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${o(T.description)}</p>
          <ul class="subclass-perks">
            ${T.perks.map(X=>`<li>${o(X)}</li>`).join("")}
          </ul>
          ${ae}
          <div class="subclass-footer">
            ${c?D?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${T.id}">Switch to ${o(T.name)} (${t.inventory.some(X=>X.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${T.id}" ${N?"disabled":""}>${Q?F?`Advance to ${o(T.name)} (+2 Pts)`:`Unlocks at Lv.${ve}`:`Requires 1st Job (Lv.${ye}) &amp; Lv.${ve}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${o(b.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),G=c?`
      <div class="job-roadmap-strip">
        <div class="job-step${y===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${y===1?" is-current":y>=2?" is-done":B?" is-ready":""}">
          <span class="job-step-lvl">Lv.${ye}</span>
          <strong>1st Job: ${o(b.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${y>=2?" is-current":J?" is-ready":""}">
          <span class="job-step-lvl">Lv.${ve}</span>
          <strong>2nd Job: ${q?o(q.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${q?q.color:y===0?"#d6cbb5":b.accentColor}">${o(pa(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${q?`You have mastered the 2nd Job path of the ${q.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:B?`You reached Level ${ye}! Advance to ${b.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:y===0?`Train as a Beginner until Level ${ye} to advance into your 1st Job (${b.name}), then specialize at Level ${ve}!`:F?`Choose your Level ${ve} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${ve} to specialize your ${b.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${m}
      ${l}
      ${G}
      ${h}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${ve})</h3>
      <div class="subclass-grid">${P}</div>
    </div>
  `,c&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(T=>{T.addEventListener("click",()=>{const D=T.dataset.chooseSubclass;D&&s.send({type:"choose_subclass",subClass:D})})}),e.querySelectorAll("[data-respec-subclass]").forEach(T=>{T.addEventListener("click",()=>{const D=T.dataset.respecSubclass;D&&s.send({type:"respec_subclass",subClass:D})})}))}function ot(e,s){const{player:t,bankFilter:a,bankVaultTab:r}=s,c=t.bank??[],b=t.sharedBank??[],d=r==="shared",S=d?b:c,L=d?Tt:rs(t);if(d)he.clear();else{const l=new Set(c.map(i=>i.id));for(const i of Array.from(he))l.has(i)||he.delete(i)}const y=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${d?"":" active"}" data-bank-vault-tab="personal">
        ${R("npc_banker","px-icon-xs")} Personal (${c.length}/${rs(t)})
      </button>
      <button type="button" class="talents-tab-btn${d?" active":""}" data-bank-vault-tab="shared">
        ${R("crate","px-icon-xs")} Shared Account (${b.length}/${Tt})
      </button>
    </div>`,q=g.bankSearchQuery.trim().toLowerCase(),B=l=>{if(q&&!(l.name.toLowerCase().includes(q)||l.description.toLowerCase().includes(q)||l.rarity.toLowerCase().includes(q)))return!1;if(a==="all")return!0;const i=le[l.templateId];return a==="scroll"?!!(i?.scrollSpec||l.templateId.includes("reset_scroll")):a==="equipment"?l.kind==="equipment"||l.kind==="tool":a==="consumable"?l.kind==="consumable":l.kind==="material"&&!i?.scrollSpec},J=S.filter(B),F=[{id:"all",label:`All (${S.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(l=>`<button type="button" class="talents-tab-btn${a===l.id?" active":""}" data-bank-filter="${l.id}">${l.label}</button>`).join(""),V=(l,i)=>{const v=ce[l.rarity],E=l.kind==="equipment"?ze(l):{},x=l.kind==="equipment"?we(E):o(l.description),p=l.upgradeLevel>0?` +${l.upgradeLevel}`:"",_=l.quantity>1?` ×${l.quantity}`:"",$=l.kind==="equipment"&&l.slot?Ye(t,E,l.slot,!0):"",n=Math.max(1,Math.min(l.quantity,Me.get(`vault:${l.id}`)??l.quantity));Me.set(`vault:${l.id}`,n);const h=d?lt(l,n):0,P=!d||t.gold>=h,G=`
      <div class="equip-tooltip-head">
        ${_e(l.templateId,l.rarity,{upgradeLevel:l.upgradeLevel,quantity:l.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${v.color}">${l.locked?`${R("lock","px-icon-xs")} `:""}${o(l.name)}${p}${_}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Te(l,t)}
            <span class="item-rarity-pill" style="color:${v.color}">${v.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${x}</div>
      ${$}
      ${Xe(l,!0)}
      ${xs(l.quantity,n)}
      ${d?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${P?"#fde68a":"#fca5a5"}; margin-top:4px;">${R("coin","px-icon-xs")} Royal Transfer Fee: <strong>${h}g</strong>${P?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${l.id}" ${P?"":"disabled"}>
                 Withdraw${l.quantity>1?` ×${n}`:""} to Bag (-${h}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${l.id}">
                 Withdraw${l.quantity>1?` ×${n}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Ie({owner:"bank",key:`bank-vault:${l.id}`,anchorEl:i,html:G,borderColor:v.color,preferredSide:"vertical",ariaLabel:l.name,highlightAnchor:d,bindEvents:T=>{let D=n;const N=Y=>{if(D=Math.max(1,Math.min(l.quantity,Y)),Me.set(`vault:${l.id}`,D),T.querySelectorAll("[data-split-qty]").forEach(j=>{j.classList.toggle("active",Number(j.dataset.splitQty)===D)}),d){const j=lt(l,D),Z=t.gold>=j,ae=T.querySelector("[data-tt-fee-line]");ae&&(ae.style.color=Z?"#fde68a":"#fca5a5",ae.innerHTML=`${R("coin","px-icon-xs")} Royal Transfer Fee: <strong>${j}g</strong>${Z?"":` (Have ${t.gold}g)`}`);const X=T.querySelector("[data-tt-shared-withdraw]");X&&(X.disabled=!Z,X.textContent=`Withdraw${l.quantity>1?` ×${D}`:""} to Bag (-${j}g)`)}else{const j=T.querySelector("[data-tt-withdraw]");j&&(j.textContent=`Withdraw${l.quantity>1?` ×${D}`:""}`)}};T.querySelectorAll("[data-split-qty]").forEach(Y=>{Y.addEventListener("click",()=>{N(Number(Y.dataset.splitQty))})}),T.querySelector("[data-close-tt]")?.addEventListener("click",()=>{he.delete(l.id),I("bank"),ot(e,s)}),T.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{he.delete(l.id),Me.delete(`vault:${l.id}`),I("bank"),s.send({type:"bank_withdraw",itemId:l.id,quantity:D})}),T.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{Me.delete(`vault:${l.id}`),I("bank"),s.send({type:"shared_bank_withdraw",itemId:l.id,quantity:D})})}})},f=J.length===0?q?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${o(g.bankSearchQuery)}".</p>`:d?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${J.map(l=>{const i=ce[l.rarity],v=Ze(l),E=!d&&he.has(l.id),x=d?` • Withdraw Fee ${lt(l,l.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${E?" is-bank-picked":""}${l.locked?" is-item-locked":""}"
                data-bank-vault-tile="${l.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${i.color}"
                style="border-color:${E?"#4ade80":i.color};"
                title="${o(l.name)} • ${o(v.label)}${x}${l.locked?" (Locked)":""}"
                aria-label="${o(l.name)} (${o(v.label)})"
              >
                <img src="${pe(l.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${E?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${l.locked?`<span class="compact-tile-lock" aria-hidden="true">${R("lock","px-icon-xs")}</span>`:""}
                ${l.upgradeLevel>0?`<span class="compact-tile-upg">+${l.upgradeLevel}</span>`:""}
                ${l.quantity>1?`<span class="compact-tile-qty">×${l.quantity}</span>`:Ve(l,t.classId,"is-br")}
              </button>`}).join("")}</div>`,k=he.size,M=ua;e.innerHTML=`
    ${y}
    ${d?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${R("coin","px-icon-xs")} Account Shared Vault (${b.length}/${Tt})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${M.common}g · Uncommon ${M.uncommon}g · Rare ${M.rare}g · Epic ${M.epic}g · Mythic ${M.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${R("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${S.length}/${L}</strong>${L>cs?` <span style="color:#86efac;">(+${L-cs} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${R("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-deposit-resources" title="Deposit all unlocked gathering materials">Deposit Mats</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${o(g.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${g.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${F}</div>
    ${f}
    ${d?`<div class="bank-batch-bar">
             <span class="bank-batch-status">Tap any item to withdraw (-Transfer Fee) • Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
           </div>`:`<div class="bank-batch-bar">
             <span class="bank-batch-status">${k>0?`<strong>${k}</strong> selected`:"Tap 1 or multiple items"}</span>
             <div class="bank-batch-actions">
               ${k>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-vault-clear">Clear</button>':""}
               <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bank-withdraw-selected" ${k===0?"disabled":""}>
                 ${k>0?`Withdraw (${k})`:"Withdraw Selected"}
               </button>
             </div>
           </div>`}
  `,je(e,"bank");const m=e.querySelector("#bank-search-input");if(m?.addEventListener("input",()=>{const l=m.selectionStart??m.value.length;g.bankSearchQuery=m.value,I("bank"),ot(e,s);const i=e.querySelector("#bank-search-input");i&&(i.focus(),i.setSelectionRange(l,l))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{g.bankSearchQuery="",I("bank"),ot(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.bankVaultTab==="shared"?"shared":"personal";i!==r&&(Ma(),s.onSetBankVaultTab(i))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(l=>{l.addEventListener("click",()=>{const i=l.dataset.bankVaultTile,v=S.find(p=>p.id===i);if(!v)return;if(d){g.activeEquipTooltipOwner==="bank"&&g.activeEquipTooltipKey===`bank-vault:${i}`?I("bank"):V(v,l);return}he.has(i)?he.delete(i):he.add(i);const E=e.closest(".rpg-window-scroll"),x=E?.scrollTop??0;if(ot(e,s),E&&(E.scrollTop=x),he.size===1){const[p]=Array.from(he),_=S.find(n=>n.id===p),$=e.querySelector(`[data-bank-vault-tile="${p}"]`);_&&$&&V(_,$)}else I("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{he.clear(),I("bank"),ot(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const l=Array.from(he);l.length!==0&&(he.clear(),I("bank"),l.length===1?s.send({type:"bank_withdraw",itemId:l[0]}):s.send({type:"bank_withdraw_batch",itemIds:l}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{I("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{I("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{I("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(l=>{l.addEventListener("click",()=>{I("bank");const i=l.dataset.bankFilter;i&&s.onSetBankFilter(i)})}),g.activeEquipTooltipOwner==="bank"&&g.activeEquipTooltipKey?.startsWith("bank-vault:")){const l=g.activeEquipTooltipKey.slice(11),i=S.find(E=>E.id===l),v=i?e.querySelector(`[data-bank-vault-tile="${l}"]`):null;i&&v&&(d||he.size===1)?V(i,v):I("bank")}}export{Te as A,Ze as B,Ve as C,Ba as D,Ra as E,je as F,Ha as G,Ie as H,Ca as I,St as J,Xe as K,Ut as L,ms as R,u as S,Wt as _,Na as a,eo as b,Ma as c,I as d,Za as e,io as f,qa as g,xe as h,lo as i,to as j,Ke as k,oo as l,g as m,_a as n,o,no as p,so as q,ro as r,hs as s,ao as t,Ea as u,_e as v,As as w,Be as x,we as y,Ye as z};
