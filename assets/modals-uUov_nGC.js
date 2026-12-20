const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./socialPanel-QjL5z_Bi.js","./sprites-BGUX-PbJ.js","./shared-xkh90k2I.js","./skillingPanel-Dl9L7SIg.js","./atlasPanel-De9B05e3.js"])))=>i.map(i=>d[i]);
import{t as de,u as R,e as Ns,f as Os,C as Ds,r as Fs,d as Qs}from"./sprites-BGUX-PbJ.js";import{I as se,R as ne,f as Cs,J as Ms,d as Us,K as Ut,s as Vt,L as Vs,N as Kt,O as Gs,C as rt,U as Js,V as Ws,y as mt,X as me,Y as $e,_ as Ks,$ as Es,a0 as Oe,a1 as Ne,a2 as Ys,a3 as Bs,a4 as Ct,a5 as Zt,a6 as es,a7 as Be,a8 as Xs,a9 as Ts,aa as Zs,ab as ea,ac as ta,ad as sa,ae as aa,af as Gt,ag as oa,ah as ts,ai as Mt,aj as Et,ak as ct,al as ss,am as la,an as ia,ao as Bt,ap as na,aq as ra,ar as Tt,as,at as ca,au as da,av as pa,aw as ht,Q as os,e as ls,ax as is,ay as ns,az as rs,aA as xt,aB as ua,aC as ba,aD as ga,aE as fa,l as xs,aF as Is,aG as $t,aH as kt,aI as It,aJ as cs,aK as nt,aL as As,aM as va,aN as ds,aO as At,aP as ps,aQ as ma,aR as at,aS as dt,aT as us,aU as ha,aV as ya,aW as Pt,aX as $a,aY as ka,aZ as Sa,a_ as _a,a$ as Rt,b0 as wa,b1 as Ht,b2 as zt,b3 as jt,b4 as bs,b5 as qa,A as Qe,b6 as La,b7 as gs,b8 as fs,b9 as Ca,ba as Ma,bb as Ea,bc as Ba,bd as Ta,be as xa}from"./shared-xkh90k2I.js";const Ia="modulepreload",Aa=function(e,s){return new URL(e,s).href},vs={},Yt=function(s,t,o){let r=Promise.resolve();if(t&&t.length>0){let g=function($){return Promise.all($.map(L=>Promise.resolve(L).then(T=>({status:"fulfilled",value:T}),T=>({status:"rejected",reason:T}))))};const p=document.getElementsByTagName("link"),k=document.querySelector("meta[property=csp-nonce]"),C=k?.nonce||k?.getAttribute("nonce");r=g(t.map($=>{if($=Aa($,o),$ in vs)return;vs[$]=!0;const L=$.endsWith(".css"),T=L?'[rel="stylesheet"]':"";if(!!o)for(let U=p.length-1;U>=0;U--){const Q=p[U];if(Q.href===$&&(!L||Q.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${$}"]${T}`))return;const F=document.createElement("link");if(F.rel=L?"stylesheet":Ia,L||(F.as="script"),F.crossOrigin="",F.href=$,C&&F.setAttribute("nonce",C),document.head.appendChild(F),L)return new Promise((U,Q)=>{F.addEventListener("load",U),F.addEventListener("error",()=>Q(new Error(`Unable to preload CSS for ${$}`)))})}))}function c(g){const p=new Event("vite:preloadError",{cancelable:!0});if(p.payload=g,window.dispatchEvent(p),!p.defaultPrevented)throw g}return r.then(g=>{for(const p of g||[])p.status==="rejected"&&c(p.reason);return s().catch(c)})},b={sword:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>',fireball:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12.5 2.2c.6 2.8-.6 4.7-2 6.3-1.4 1.6-2.4 3.1-2.4 5.1 0 2.5 1.8 4.4 4.1 4.4 2.5 0 4.5-2 4.5-4.7 0-2-.9-3.9-2.2-5.4.1 1.6-.6 2.8-1.8 3.4.9-2.4.6-5.9-.2-9.1z"/><circle cx="12.2" cy="14.2" r="2.2" fill="#fff3c4"/></svg>',bow:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5"/><path d="M13 5h6v6"/><path d="M4.5 9.5A9 9 0 0 1 14.5 19.5"/><path d="M5 19l2-6 4 4-6 2z" fill="currentColor"/></svg>',shield:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2zm0 3.2l5 2.2v3.8c0 3.5-2.2 6.7-5 7.7V5.2z"/></svg>',shield_circle:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.2" stroke-dasharray="3.5 2.2"/><path d="M12 5.2L7.2 7.3v3.8c0 3.2 2 6.1 4.8 7 2.8-.9 4.8-3.8 4.8-7V7.3L12 5.2z" fill="currentColor" stroke="none"/></svg>',war_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 3h2v18H5V3zm3 1h11l-2.6 4.5L19 13H8V4z"/><path d="M11 6.5l1.5 1.8 1.5-1.8 1 2.5h-5l1-2.5z" fill="#fff7d6"/></svg>',arcane_brilliance:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2l2.3 6.2L20.5 10.5l-6.2 2.3L12 19l-2.3-6.2L3.5 10.5l6.2-2.3L12 2z"/><circle cx="18.5" cy="5.5" r="1.6" opacity="0.85"/><circle cx="5.5" cy="18.5" r="1.4" opacity="0.75"/></svg>',wind_haste:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 8h11a3 3 0 1 0-2.6-4.4"/><path d="M2 13h16a2.8 2.8 0 1 1-2.4 4.2"/><path d="M5 18h7"/></svg>',hawk_eye:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 3v2M12 19v2"/></svg>',flame_aura:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2c1.2 3.1-.4 5.2-2 6.8-1.6 1.6-3 3.4-3 5.8A5 5 0 0 0 12 20a5 5 0 0 0 5-5.2c0-2.7-1.5-5-3.2-6.8.1 1.8-.6 3.1-1.9 3.7.8-2.4.9-6.2.1-9.7z"/><circle cx="12" cy="15" r="2.2" fill="#fffbeb"/></svg>',frost_armor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L5 6v6c0 4.6 3 8.7 7 10 4-1.3 7-5.4 7-10V6l-7-4z" opacity="0.38"/><path d="M12 5v14M6.5 9l11 6M17.5 9l-11 6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4"/></svg>',poison:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.4C12 2.4 5.8 9.6 5.8 14.2a6.2 6.2 0 1 0 12.4 0C18.2 9.6 12 2.4 12 2.4z"/><circle cx="9.8" cy="14.2" r="1.4" fill="#052e16"/><circle cx="14.2" cy="14.2" r="1.4" fill="#052e16"/><path d="M9.6 17.5h4.8" stroke="#052e16" stroke-width="1.6" stroke-linecap="round"/></svg>',burn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.4 2.2c.8 3.2-1 5.2-2.5 6.8-1.6 1.7-2.7 3.3-2.7 5.5 0 3 2.2 5.3 5.1 5.3 3 0 5.3-2.4 5.3-5.6 0-2.6-1.3-4.8-3-6.5.2 1.8-.6 3.1-2 3.8.9-2.6.8-6.3-.2-9.3z"/><path d="M12.2 13.5c1.2 1.1 1.8 2.2 1.8 3.3a2 2 0 1 1-4 0c0-1.1.7-2.2 2.2-3.3z" fill="#fef08a"/></svg>',chill:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/></svg>',guild_banner:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 2h14v13l-7 7-7-7V2z"/><path d="M12 5.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L12 14.2 8.6 16l.7-3.8-2.8-2.7 3.8-.5L12 5.5z" fill="#fffbeb"/></svg>',shrine_frenzy:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 13.5h6L9 22l11-12h-6l-1-8z"/></svg>',shrine_fortune:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6L12 6.5z" fill="#78350f"/></svg>',shrine_aegis:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2L4 5.5v5.7c0 5 3.4 9.6 8 10.8 4.6-1.2 8-5.8 8-10.8V5.5L12 2z"/><path d="M11 7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z" fill="#ecfeff"/></svg>',wave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 17c3-7 9-11 16-12"/><path d="M7 20c3-5 7-8 13-9" opacity="0.65"/><path d="M16 5h4l-1 4"/></svg>',cross:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z"/></svg>',cleave:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 19A15 15 0 0 1 19 4"/><path d="M8 20A12 12 0 0 1 20 8" opacity="0.6"/><path d="M15 4h5v5"/></svg>',bolt:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z"/></svg>',blink:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7" stroke-dasharray="4 3"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>',frost:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',barrier:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',meteor:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3l-6 6M21 7l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="9.5" cy="14.5" r="5.5"/><circle cx="8.2" cy="13.2" r="2" fill="#fff7d6"/></svg>',arrow:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20L20 4"/><path d="M12 4h8v8"/><path d="M4 16l4 4"/></svg>',roll:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 1 2.4 5.7"/><path d="M4 17v-5h5"/><path d="M10 12h6" opacity="0.65"/></svg>',volley:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18L19 5M14 5h5v5"/><path d="M3 13l12-8"/><path d="M8 20l12-8"/></svg>',leaf:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19.5 4.5C13 4.5 7 8 5.5 14.5c-.4 1.6-.2 3.2.5 4.5 1.3.7 2.9.9 4.5.5C17 18 20.5 12 19.5 4.5zM8 16l7-7" stroke="#16331e" stroke-width="1.6" stroke-linecap="round"/></svg>',hp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#ffc9c9" opacity="0.65"/></svg>',mp_pot:'<svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><rect x="9.5" y="2.5" width="5" height="2.6" rx="1" fill="#e6cfa0"/><path d="M10 5h4v3l4.2 5.4A4.6 4.6 0 0 1 14.6 21H9.4a4.6 4.6 0 0 1-3.6-7.6L10 8V5z"/><ellipse cx="10.2" cy="14" rx="1.6" ry="2.4" fill="#cceeff" opacity="0.7"/></svg>',swap:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h14l-3.5-3.5"/><path d="M20 15H6l3.5 3.5"/></svg>',plus:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',pebble:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M14.5 5.5c3 0 5.5 2.4 5.5 5.4 0 3.6-2.9 6.6-6.9 6.6-3.3 0-6.1-2-6.1-5.1 0-3.8 3.6-6.9 7.5-6.9z"/><path d="M12.5 8.5c1.5-.4 3.2.2 4 1.3" stroke="#fff7e6" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M3 16l3.5-2M2.5 11.5l3-1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',bash:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L16 8"/><path d="M13 6l5 5"/><path d="M16 4l4 4-2 2-4-4 2-2z" fill="currentColor"/><path d="M18 14l3 1M15 18l1 3" opacity="0.8"/></svg>',stick:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L17 7"/><path d="M12.5 11.5l2.5-5"/><path d="M16.5 6.5c1.8-1.5 3.6-1.4 4-1-.4 1.8-1 3.3-2.6 4.2" fill="currentColor" fill-opacity="0.35"/><path d="M5.5 16.5l2 2"/></svg>',wand:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5L14 10"/><path d="M15.5 4l1.1 2.7 2.9.3-2.2 1.9.7 2.8-2.5-1.5-2.5 1.5.7-2.8-2.2-1.9 2.9-.3L15.5 4z" fill="currentColor"/></svg>',slingshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-7"/><path d="M12 13L6.5 5.5"/><path d="M12 13l5.5-7.5"/><path d="M7.5 6.5c2 2.4 7 2.4 9 0" stroke-width="1.8"/><circle cx="12" cy="8.2" r="2.2" fill="currentColor" stroke="none"/></svg>',fist:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="4" y="6" width="3.4" height="6.2" rx="1.5"/><rect x="7.8" y="4.8" width="3.6" height="7.4" rx="1.6"/><rect x="11.8" y="5.1" width="3.6" height="7.1" rx="1.6"/><rect x="15.8" y="6.2" width="3.4" height="6.0" rx="1.5"/><path d="M4.2 11.4h14.8v4.1c0 2.7-2.2 4.7-5 4.7H9.6c-2.6 0-4.6-1.7-5.1-4.1l-.3-4.7z"/><path d="M5.4 13.6h8.2a1.7 1.7 0 0 1 0 3.4H8.6" fill="none" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 6.2v5.4M11.6 5.4v6.2M15.6 6.2v5.4" stroke="#451a03" stroke-width="1.25" stroke-linecap="round"/></svg>'},Ps={beginner_pebble_toss:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:b.pebble},beginner_nimble_step:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.roll},beginner_quick_patch:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:b.leaf},beginner_wild_swing:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:b.bash},knight_shield_block:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:b.shield},knight_aegis_strike:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:b.wave},knight_sanctuary_mend:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:b.cross},knight_radiant_cleave:{short:"Cleave",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:b.cleave},knight_mystic_taunt:{short:"Taunt",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:b.shield},knight_circle_of_protection:{short:"Circle",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:b.shield_circle},knight_war_cry:{short:"War Cry",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:b.war_banner},knight_lance_flurry:{short:"Flurry",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:b.sword},knight_crushing_breaker:{short:"Breaker",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:b.bash},paladin_holy_smite:{short:"Smite",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:b.cross},paladin_divine_aegis:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:b.shield_circle},paladin_aegis_consecration:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:b.shrine_aegis},berserker_bloodlust:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:b.flame_aura},berserker_whirlwind:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:b.cleave},berserker_crimson_rend:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:b.sword},wizard_arcane_bolt:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:b.bolt},wizard_blink:{short:"Blink",bg:"#164e63",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:b.blink},wizard_frost_nova:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:b.frost},wizard_mana_barrier:{short:"Barrier",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:b.barrier},wizard_arcane_brilliance:{short:"Brilliance",bg:"#312e81",bg2:"#818cf8",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:b.arcane_brilliance},wizard_starfall:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:b.meteor},wizard_mana_well:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:b.arcane_brilliance},pyro_inferno_meteor:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:b.meteor},pyro_flame_aura:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:b.flame_aura},pyro_cinder_nova:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:b.fireball},cryo_glacial_blizzard:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:b.frost},cryo_frost_armor:{short:"Glacier",bg:"#164e63",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:b.frost_armor},cryo_shatter_lance:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:b.bolt},ranger_piercing_shot:{short:"Pierce",bg:"#14532d",bg2:"#16a34a",rim:"#86efac",fg:"#f0fdf4",iconSvg:b.arrow},ranger_dodge_roll:{short:"Roll",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.roll},ranger_volley:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:b.volley},ranger_natures_mend:{short:"Mend",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:b.leaf},ranger_wind_haste:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:b.wind_haste},ranger_shadowstep:{short:"Focus",bg:"#164e63",bg2:"#0ea5e9",rim:"#7dd3fc",fg:"#f0f9ff",iconSvg:b.hawk_eye},sniper_deadeye_shot:{short:"Snipe",bg:"#365314",bg2:"#65a30d",rim:"#d9f99d",fg:"#f7fee7",iconSvg:b.arrow},sniper_eagle_eye:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:b.hawk_eye},sniper_marked_barrage:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:b.hawk_eye},warden_venom_barrage:{short:"Barrage",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:b.volley},warden_shadow_veil:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.wind_haste},warden_eclipse_snare:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:b.leaf}};function uo(e){const s=e.kind==="debuff";if(e.icon)return{svgHtml:`<img src="${de(e.icon)}" alt="" class="status-sprite-img" draggable="false" />`,color:s?"#f87171":"#fcd34d",bg:s?"rgba(127, 29, 29, 0.85)":"rgba(66, 44, 18, 0.88)",isDebuff:s};const t=e.iconKey??"";if(e.id==="perfect_counter")return t==="shield"?{svgHtml:b.shield_circle,color:"#fde047",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:{svgHtml:b.wind_haste,color:"#38bdf8",bg:"rgba(12, 54, 78, 0.94)",isDebuff:!1};if(t==="poison"||e.id.includes("poison"))return{svgHtml:b.poison,color:"#4ade80",bg:"rgba(12, 46, 24, 0.9)",isDebuff:!0};if(t==="burn"||e.id.includes("burn"))return{svgHtml:b.burn,color:"#fb923c",bg:"rgba(68, 22, 12, 0.9)",isDebuff:!0};if(t==="chill"||e.id.includes("chill"))return{svgHtml:b.chill,color:"#38bdf8",bg:"rgba(12, 42, 66, 0.9)",isDebuff:!0};if(e.id==="knight_shield_block_active")return t==="shield_riposte"?{svgHtml:b.shield,color:"#facc15",bg:"rgba(84, 58, 12, 0.94)",isDebuff:!1}:t==="shield_ward"?{svgHtml:b.shield,color:"#6ee7b7",bg:"rgba(10, 56, 42, 0.94)",isDebuff:!1}:{svgHtml:b.shield,color:"#6bb8ff",bg:"rgba(14, 44, 78, 0.94)",isDebuff:!1};const o=Ps[e.id];if(o)return{svgHtml:o.iconSvg,color:o.rim,bg:o.bg,isDebuff:s};if(e.id==="fleet_footwork")return{svgHtml:b.roll,color:"#5eead4",bg:"rgba(15, 62, 58, 0.92)",isDebuff:!1};if(e.id==="ambush_reload")return{svgHtml:b.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.92)",isDebuff:!1};if(e.id==="phase_surge")return{svgHtml:b.blink,color:"#d8b4fe",bg:"rgba(59, 18, 92, 0.92)",isDebuff:!1};if(e.id==="purity_ward"||e.id==="buff_purity_ward")return{svgHtml:b.shield_circle,color:"#fef08a",bg:"rgba(72, 54, 14, 0.92)",isDebuff:!1};if(e.id==="slayer_rush")return{svgHtml:b.sword,color:"#fb7185",bg:"rgba(84, 18, 32, 0.92)",isDebuff:!1};if(e.id==="sanctuary_grace"||e.id.includes("sanctuary"))return{svgHtml:b.shrine_aegis,color:"#fef08a",bg:"rgba(72, 52, 16, 0.92)",isDebuff:!1};if(e.id==="tank_taunt_resolve")return{svgHtml:b.shield,color:"#fb923c",bg:"rgba(88, 34, 14, 0.92)",isDebuff:!1};if(t==="shield_circle")return{svgHtml:b.shield_circle,color:"#fde047",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="war_banner")return{svgHtml:b.war_banner,color:"#fb923c",bg:"rgba(78, 34, 14, 0.9)",isDebuff:!1};if(t==="arcane_brilliance")return{svgHtml:b.arcane_brilliance,color:"#a5b4fc",bg:"rgba(38, 32, 86, 0.9)",isDebuff:!1};if(t==="wind_haste"||t==="wind"||t==="dash")return{svgHtml:b.wind_haste,color:"#34d399",bg:"rgba(10, 56, 42, 0.9)",isDebuff:!1};if(t==="hawk_eye")return{svgHtml:b.hawk_eye,color:"#bef264",bg:"rgba(42, 60, 16, 0.9)",isDebuff:!1};if(t==="flame_aura")return{svgHtml:b.flame_aura,color:"#fb923c",bg:"rgba(84, 24, 14, 0.9)",isDebuff:!1};if(t==="frost_armor")return{svgHtml:b.frost_armor,color:"#7dd3fc",bg:"rgba(14, 48, 72, 0.9)",isDebuff:!1};if(t==="guild_banner")return{svgHtml:b.guild_banner,color:"#f59e0b",bg:"rgba(68, 42, 12, 0.9)",isDebuff:!1};if(t==="shrine_frenzy")return{svgHtml:b.shrine_frenzy,color:"#f87171",bg:"rgba(76, 20, 20, 0.9)",isDebuff:!1};if(t==="shrine_fortune")return{svgHtml:b.shrine_fortune,color:"#facc15",bg:"rgba(72, 50, 12, 0.9)",isDebuff:!1};if(t==="shrine_aegis")return{svgHtml:b.shrine_aegis,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.9)",isDebuff:!1};if(t==="heal"||t==="bandage"||t==="leaf")return{svgHtml:b.leaf,color:"#4ade80",bg:"rgba(16, 62, 34, 0.92)",isDebuff:!1};if(t==="cross"||t==="mend")return{svgHtml:b.cross,color:"#86efac",bg:"rgba(16, 62, 38, 0.92)",isDebuff:!1};if(t==="shield"||t==="shield_wall")return{svgHtml:b.shield,color:"#60a5fa",bg:"rgba(18, 44, 82, 0.92)",isDebuff:!1};const r=b[t];return r?{svgHtml:r,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(34, 46, 72, 0.9)",isDebuff:s}:{svgHtml:b.arcane_brilliance,color:s?"#f87171":"#fcd34d",bg:s?"rgba(92, 22, 22, 0.9)":"rgba(42, 46, 72, 0.9)",isDebuff:s}}function ms(e){return e.kind==="debuff"?3:e.id==="knight_shield_block_active"?2:e.icon||e.id.startsWith("aura_")||e.id.startsWith("party_")||e.id.startsWith("self_")||e.id.startsWith("shrine_")||e.id.startsWith("guild_")?0:1}function bo(e,s){return[...e].sort((t,o)=>{const r=ms(t)-ms(o);return r!==0?r:t.id.localeCompare(o.id)})}function Pa(e){if(e==="health_potion")return{bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#ffe4e6"};if(e==="mana_potion")return{bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#e0f2fe"};const t=se[e]?.defaultRarity??"common";return t==="epic"?{bg:"#5e230d",bg2:"#c95e1a",rim:"#f5b041",fg:"#fff3d6"}:t==="rare"?{bg:"#213463",bg2:"#3b6fc2",rim:"#93c5fd",fg:"#e8f4ff"}:t==="uncommon"?{bg:"#194a2d",bg2:"#2d8c52",rim:"#86efac",fg:"#ecfdf5"}:{bg:"#5c3818",bg2:"#b8732e",rim:"#f5cb78",fg:"#fff8e6"}}function Ra(){const e=[];for(const s of Object.values(se)){if(s.kind!=="consumable")continue;const t=He(`item:${s.id}`);t&&e.push(t)}return e}function go(e){return e==="knight"?b.sword:e==="wizard"?b.fireball:b.bow}function He(e){if(!e)return null;if(e.startsWith("item:")){const o=e.slice(5),r=se[o];if(!r||r.kind!=="consumable")return null;const c=Pa(o),g=de(o),p=r.name.split(" "),k=o==="health_potion"?"HP Pot":o==="mana_potion"?"MP Pot":p[p.length-1].slice(0,7),C=r.defaultRarity?ne[r.defaultRarity].color:c.rim;return{id:e,name:r.name,short:k,bg:c.bg,bg2:c.bg2,rim:o==="health_potion"||o==="mana_potion"?c.rim:C,fg:c.fg,iconSvg:`<img src="${g}" alt="" class="hud-item-sprite" draggable="false" />`,isPotion:!0,itemId:o}}const s=Cs[e];if(!s)return null;const t=Ps[s.id];return t?{id:s.id,name:s.name,...t}:{id:s.id,name:s.name,short:s.name.split(" ")[0],bg:"#2a221b",bg2:s.color,rim:s.color,fg:"#fff8ec",iconSvg:b.bolt}}function Ha(e){return Array.isArray(e.actionBars)&&e.actionBars.length>0?e.actionBars.map(s=>[s[0]??"",s[1]??"",s[2]??""]):[[e.equippedSpells[0]??"",e.equippedSpells[1]??"",e.equippedSpells[2]??""],["","",""]]}function Nt(e,s){let t=0;for(const o of e.inventory)o.templateId===s&&(t+=o.quantity);return t}const M={sovereign_cleaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h16"/><path d="M14 7l6 5-6 5"/><path d="M6 8l3 4-3 4" opacity="0.72"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',solar_slam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="12" r="4.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="#fff7d6"/></svg>',titans_might:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 4l6-1.8L18 4l2 4.5-2.6 2.4L16.8 20H7.2L6.6 10.9 4 8.5 6 4z"/><path d="M9.5 8h5l-.8 7.5h-3.4L9.5 8z" fill="#451a03" opacity="0.48"/><path d="M12 6.5v10" stroke="#fef3c7" stroke-width="1.5" stroke-linecap="round"/></svg>',thorn_riposte:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3L4.5 5.8v4.8c0 4.2 2.7 7.9 6.5 9.1 3.8-1.2 6.5-4.9 6.5-9.1V5.8L11 3z" fill="currentColor" fill-opacity="0.28"/><path d="M11 13l9-8"/><path d="M15.5 5H20v4.5"/><path d="M8.5 10.5l5 5"/></svg>',sanctuary_ward:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" opacity="0.32"/><path d="M12 2.5L4.5 5.8v5.4c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.7 7.5h2.6v3.2h3.2v2.6h-3.2v3.2h-2.6v-3.2H7.5v-2.6h3.2V7.5z"/></svg>',ironwall_discipline:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 5h3v3h3V5h4v3h3V5h3v15H4V5z"/><rect x="9.5" y="13" width="5" height="7" rx="2.5" fill="#172554"/><path d="M4 11h16" stroke="#1e3a8a" stroke-width="1.5"/></svg>',tempest_360:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8"/><path d="M5.5 4.5l.5 3.3 3.2-.5"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2"/><path d="M18.5 19.5l-.5-3.3-3.2.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',bloodletter:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5C12 2.5 5.8 9.8 5.8 14.3a6.2 6.2 0 1 0 12.4 0C18.2 9.8 12 2.5 12 2.5z"/><path d="M9.6 15.2c0-1.6.9-3.2 2.4-4.7 1.5 1.5 2.4 3.1 2.4 4.7a2.4 2.4 0 1 1-4.8 0z" fill="#fef2f2" opacity="0.45"/><path d="M15.8 6.2l4-3.2-2.6 4.6" fill="none" stroke="#fecaca" stroke-width="1.8" stroke-linecap="round"/></svg>',crusaders_zeal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 16l2-8 4 3.5L12 5l2 6.5L18 8l2 8H4z"/><rect x="5" y="17.5" width="14" height="2.6" rx="1"/><circle cx="12" cy="12.5" r="1.4" fill="#78350f"/></svg>',arcane_twinbolt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9.5 2L3.5 12.5H8L7 21l7-10.5H9.5V2z"/><path d="M17.5 3l-5.5 9.5h4.2L15.2 22 21.5 12h-4.2l.2-9z" opacity="0.82"/></svg>',inferno_lance:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5L17 7"/><path d="M12 5.5c2.2-.3 5-.2 7.5-1.5-1.3 2.5-1.2 5.3-1.5 7.5l-6-6z" fill="currentColor"/><path d="M5 13.5l5.5 5.5" opacity="0.7"/><circle cx="16.2" cy="7.8" r="1.5" fill="#fffbeb" stroke="none"/></svg>',spellweaver:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 2.5 14.8 9.2 21.5 12 14.8 14.8 12 21.5 9.2 14.8 2.5 12 9.2 9.2" fill="currentColor" fill-opacity="0.28"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',glacial_barrage:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 2 14.8 10 12 14.5 9.2 10"/><polygon points="6 6.5 8.5 14 6 18 3.5 14" opacity="0.82"/><polygon points="18 6.5 20.5 14 18 18 15.5 14" opacity="0.82"/><path d="M12 16v6M6 19.5v2.5M18 19.5v2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',rime_aegis:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 20 6.8 20 17.2 12 22 4 17.2 4 6.8" fill="currentColor" fill-opacity="0.25"/><path d="M12 6.5v11M7.5 9.5l9 5M16.5 9.5l-9 5" stroke-width="1.8" stroke-linecap="round"/></svg>',astral_manafont:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 11h12l-1.5 6.5a3.5 3.5 0 0 1-3.4 2.7h-2.2a3.5 3.5 0 0 1-3.4-2.7L6 11z"/><path d="M12 3c1.6 2 2.4 3.5 2.4 4.8a2.4 2.4 0 1 1-4.8 0C9.6 6.5 10.4 5 12 3z"/><path d="M7.5 8.5c-.8-1.2-.5-2.6.8-3.5M16.5 8.5c.8-1.2.5-2.6-.8-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',frost_decoy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="6.5" r="2.8"/><path d="M7 18.5c.4-4 2.3-6.5 5-6.5s4.6 2.5 5 6.5H7z" opacity="0.45"/><path d="M12 11.5v9M8 15.5l8 3M16 15.5l-8 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',phase_surge:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2l2 6.5L20.5 7 15.8 12l4.7 5-6.5-1.5L12 22l-2-6.5L3.5 17l4.7-5L3.5 7 10 8.5 12 2z"/><circle cx="12" cy="12" r="2.6" fill="#faf5ff"/></svg>',astral_focus:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 12s3.8-5.5 9.5-5.5 9.5 5.5 9.5 5.5-3.8 5.5-9.5 5.5-9.5-5.5-9.5-5.5z" fill="currentColor" fill-opacity="0.22"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M4.5 5.5l1.6 1.6M19.5 5.5l-1.6 1.6"/></svg>',railshot:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',splinterburst:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l1.6 5.4L19 6l-3.8 4.8L21 13l-5.6 1.2L17 20l-5-3.8L7 20l1.6-5.8L3 13l5.8-2.2L5 6l5.4 2.4L12 3z" fill="currentColor" fill-opacity="0.3"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',seven_arrow_storm:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4M9.5 6.5L12 4l2.5 2.5"/><path d="M12 20L5 6.5M4.5 9.5L5 6.5l3 .6"/><path d="M12 20l7-13.5M16 7.1l3-.6.5 3"/><path d="M12 20L3 13M12 20l9-7" opacity="0.68"/></svg>',focused_hail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4M13.5 4H19v5.5"/><path d="M3 13.5L12.5 4" opacity="0.72"/><path d="M10.5 21L20 11.5" opacity="0.72"/></svg>',quicksilver_draw:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M3 8h10a3 3 0 1 0-2.5-4.5"/><path d="M2 13h15a2.8 2.8 0 1 1-2.4 4.2"/><path d="M15 9l5 3-5 3" fill="currentColor" stroke="none"/></svg>',ambush_reload:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a8 8 0 1 0 7.4 11"/><path d="M19.5 9.5V15H14"/><path d="M9.5 14.5l5.5-5.5M11.5 9H15v3.5"/></svg>',thorn_caltrops:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="12 3 14.2 9.5 20.5 11.5 14.2 13.5 12 20 9.8 13.5 3.5 11.5 9.8 9.5"/><circle cx="12" cy="11.5" r="2.2" fill="#052e16"/><path d="M6 5l2.5 2.5M18 5l-2.5 2.5M6 18l2.5-2.5M18 18l-2.5-2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',predators_vigor:'<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 20.5S4 15.2 4 9.5A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 5.7-8 11-8 11z"/><path d="M8.5 10.5l2 3.5 1.5-2.2 1.5 2.2 2-3.5" fill="none" stroke="#052e16" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'},za={bg_pebble_mastery:{short:"Pebble",bg:"#44403c",bg2:"#78716c",rim:"#e7e5e4",fg:"#fafaf9",iconSvg:b.pebble},bg_mut_pebble_skip:{short:"Skip",bg:"#292524",bg2:"#a8a29e",rim:"#f5f5f4",fg:"#ffffff",iconSvg:b.arrow},bg_mut_pebble_heavy:{short:"Cobble",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:M.solar_slam},bg_pass_pebble:{short:"Aim",bg:"#3f3f46",bg2:"#a1a1aa",rim:"#e4e4e7",fg:"#fafafa",iconSvg:b.hawk_eye},bg_step_mastery:{short:"Step",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.roll},bg_mut_step_swift:{short:"Fleet",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:b.wind_haste},bg_mut_step_guard:{short:"Guard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:b.shield},bg_pass_step:{short:"Runner",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:M.quicksilver_draw},bg_patch_mastery:{short:"Patch",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:b.cross},bg_mut_patch_shield:{short:"Bandage",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},bg_mut_patch_mana:{short:"Breath",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:b.mp_pot},bg_pass_patch:{short:"Spirit",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.predators_vigor},bg_bash_mastery:{short:"Bash",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:b.bash},bg_mut_bash_wide:{short:"Spin",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.tempest_360},bg_mut_bash_crushing:{short:"Bonk",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:b.cleave},bg_pass_bash:{short:"Grit",bg:"#5c3409",bg2:"#b45309",rim:"#fcd34d",fg:"#fffbeb",iconSvg:M.titans_might},kn_aegis_mastery:{short:"Aegis",bg:"#78350f",bg2:"#d97706",rim:"#fcd34d",fg:"#fffbeb",iconSvg:b.wave},kn_mut_wave_pierce:{short:"Cleaver",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:M.sovereign_cleaver},kn_mut_wave_nova:{short:"Solar",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.solar_slam},kn_pass_titan:{short:"Titan",bg:"#5c3409",bg2:"#ca8a04",rim:"#fde68a",fg:"#fffbeb",iconSvg:M.titans_might},kn_block_mastery:{short:"Block",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:b.shield},kn_mut_block_riposte:{short:"Riposte",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.thorn_riposte},kn_mut_block_ward:{short:"Ward",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},kn_pass_ironwall:{short:"Ironwall",bg:"#1e3a5f",bg2:"#2563eb",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:M.ironwall_discipline},kn_taunt_mastery:{short:"Taunt",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:b.shield_circle},kn_mut_taunt_bulwark:{short:"Bulwark",bg:"#1e3a8a",bg2:"#2563eb",rim:"#93c5fd",fg:"#eff6ff",iconSvg:M.ironwall_discipline},kn_mut_taunt_shock:{short:"Shout",bg:"#9a3412",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.solar_slam},kn_pass_stalwart:{short:"Stalwart",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:M.titans_might},kn_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:b.cross},kn_mut_mend_aegis:{short:"Aegis",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},kn_mut_mend_beacon:{short:"Beacon",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:b.shrine_aegis},kn_pass_devotion:{short:"Devote",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.predators_vigor},kn_cleave_mastery:{short:"Cleave",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:b.cleave},kn_mut_cleave_whirl:{short:"Whirl",bg:"#9a3412",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:M.tempest_360},kn_mut_cleave_leech:{short:"Blood",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:M.bloodletter},kn_pass_crusader:{short:"Zeal",bg:"#78350f",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:M.crusaders_zeal},kn_circle_mastery:{short:"Circle",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:b.shield_circle},kn_mut_circle_wide:{short:"Sanctify",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:M.sanctuary_ward},kn_mut_circle_pulse:{short:"Pulse",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.solar_slam},kn_pass_guardian:{short:"Oath",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:b.shield},kn_warcry_mastery:{short:"War Cry",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:b.war_banner},kn_mut_warcry_valor:{short:"Valor",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:b.guild_banner},kn_mut_warcry_rally:{short:"Rally",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:b.shrine_aegis},kn_pass_commander:{short:"Might",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:M.crusaders_zeal},wz_bolt_mastery:{short:"Bolt",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:b.bolt},wz_mut_bolt_twin:{short:"Twinbolt",bg:"#075985",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.arcane_twinbolt},wz_mut_bolt_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.inferno_lance},wz_pass_spellweave:{short:"Weave",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:M.spellweaver},wz_frost_mastery:{short:"Frost",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:b.frost},wz_mut_frost_pierce:{short:"Glacial",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:M.glacial_barrage},wz_mut_frost_aegis:{short:"Aegis",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:M.rime_aegis},wz_pass_manafont:{short:"Manafont",bg:"#3730a3",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:M.astral_manafont},wz_blink_mastery:{short:"Blink",bg:"#4c1d95",bg2:"#9333ea",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:b.blink},wz_mut_blink_decoy:{short:"Decoy",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:M.frost_decoy},wz_mut_blink_surge:{short:"Surge",bg:"#581c87",bg2:"#a855f7",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:M.phase_surge},wz_pass_astral:{short:"Astral",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:M.astral_focus},wz_barrier_mastery:{short:"Barrier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:b.barrier},wz_mut_barrier_mirror:{short:"Mirror",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:M.rime_aegis},wz_mut_barrier_burst:{short:"Pulse",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:M.phase_surge},wz_pass_aether:{short:"Aether",bg:"#1e40af",bg2:"#60a5fa",rim:"#dbeafe",fg:"#eff6ff",iconSvg:M.astral_manafont},wz_brilliance_mastery:{short:"Brilliance",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:b.arcane_brilliance},wz_mut_brilliance_surge:{short:"Lumen",bg:"#4c1d95",bg2:"#a855f7",rim:"#e9d5ff",fg:"#faf5ff",iconSvg:M.phase_surge},wz_mut_brilliance_clarity:{short:"Clarity",bg:"#0c4a6e",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:b.mp_pot},wz_pass_insight:{short:"Insight",bg:"#3730a3",bg2:"#818cf8",rim:"#e0e7ff",fg:"#eef2ff",iconSvg:M.spellweaver},wz_starfall_mastery:{short:"Starfall",bg:"#7c2d12",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:b.meteor},wz_mut_starfall_shower:{short:"Shower",bg:"#9a3412",bg2:"#fb923c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.inferno_lance},wz_mut_starfall_nova:{short:"Nova",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:M.solar_slam},wz_pass_celestial:{short:"Cosmos",bg:"#581c87",bg2:"#c084fc",rim:"#f3e8ff",fg:"#faf5ff",iconSvg:M.astral_focus},wz_well_mastery:{short:"Well",bg:"#4c1d95",bg2:"#8b5cf6",rim:"#ddd6fe",fg:"#f5f3ff",iconSvg:b.arcane_brilliance},wz_mut_well_wide:{short:"Sanctum",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:b.barrier},wz_mut_well_nova:{short:"Cosmic",bg:"#701a75",bg2:"#d946ef",rim:"#f5d0fe",fg:"#fdf4ff",iconSvg:M.phase_surge},wz_pass_conduit:{short:"Conduit",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.astral_manafont},rg_pierce_mastery:{short:"Pierce",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:b.arrow},rg_mut_pierce_sniper:{short:"Railshot",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.railshot},rg_mut_pierce_ricochet:{short:"Splinter",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:M.splinterburst},rg_pass_deadeye:{short:"Deadeye",bg:"#3f6212",bg2:"#65a30d",rim:"#fef08a",fg:"#fefce8",iconSvg:b.hawk_eye},rg_volley_mastery:{short:"Volley",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:b.volley},rg_mut_volley_seven:{short:"7-Storm",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:M.seven_arrow_storm},rg_mut_volley_pierce:{short:"Hail",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.focused_hail},rg_pass_quiver:{short:"Quiver",bg:"#064e3b",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:M.quicksilver_draw},rg_roll_mastery:{short:"Roll",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.roll},rg_mut_roll_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.ambush_reload},rg_mut_roll_caltrops:{short:"Caltrops",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:M.thorn_caltrops},rg_pass_predator:{short:"Predator",bg:"#166534",bg2:"#4ade80",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:M.predators_vigor},rg_mend_mastery:{short:"Mend",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:b.leaf},rg_mut_mend_ward:{short:"Bloom",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},rg_mut_mend_spring:{short:"Spring",bg:"#0c4a6e",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:b.mp_pot},rg_pass_verdant:{short:"Verdant",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.predators_vigor},rg_haste_mastery:{short:"Haste",bg:"#065f46",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:b.wind_haste},rg_mut_haste_gale:{short:"Gale",bg:"#047857",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:M.quicksilver_draw},rg_mut_haste_zephyr:{short:"Zephyr",bg:"#134e4a",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:b.shrine_frenzy},rg_pass_windborn:{short:"Wind",bg:"#064e3b",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.wind_haste},rg_focus_mastery:{short:"Focus",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.hawk_eye},rg_mut_focus_eagle:{short:"Eagle",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:M.railshot},rg_mut_focus_tempo:{short:"Tempo",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.ambush_reload},rg_pass_hawkeye:{short:"Sight",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:b.bow},pld_smite_mastery:{short:"Smite",bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:b.cross},pld_mut_smite_pillar:{short:"Pillar",bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006",iconSvg:M.solar_slam},pld_mut_smite_grace:{short:"Grace",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.sanctuary_ward},pld_pass_light:{short:"Templar",bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb",iconSvg:M.crusaders_zeal},pld_aegis_mastery:{short:"Sanctuary",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:b.shield_circle},pld_mut_aegis_bastion:{short:"Bastion",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:M.ironwall_discipline},pld_mut_aegis_wrath:{short:"Wrath",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.sovereign_cleaver},pld_pass_bulwark:{short:"Bulwark",bg:"#713f12",bg2:"#ca8a04",rim:"#fef08a",fg:"#fefce8",iconSvg:b.shield},bsk_bloodlust_mastery:{short:"Frenzy",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:b.flame_aura},bsk_mut_bloodlust_fury:{short:"Fury",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:b.burn},bsk_mut_bloodlust_siphon:{short:"Surge",bg:"#881337",bg2:"#e11d48",rim:"#fecdd3",fg:"#fff1f2",iconSvg:M.bloodletter},bsk_pass_rage:{short:"Warborn",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:M.titans_might},bsk_whirl_mastery:{short:"Whirl",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:b.cleave},bsk_mut_whirl_vortex:{short:"Vortex",bg:"#7f1d1d",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.tempest_360},bsk_mut_whirl_reave:{short:"Reaver",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:M.bloodletter},bsk_pass_carnage:{short:"Cleaver",bg:"#7c2d12",bg2:"#dc2626",rim:"#fca5a5",fg:"#fef2f2",iconSvg:M.crusaders_zeal},pyro_meteor_mastery:{short:"Meteor",bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:b.meteor},pyro_mut_meteor_cataclysm:{short:"Cataclysm",bg:"#991b1b",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed",iconSvg:M.solar_slam},pyro_mut_meteor_refund:{short:"Conduit",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:M.inferno_lance},pyro_pass_cinder:{short:"Cinder",bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:M.spellweaver},pyro_mantle_mastery:{short:"Mantle",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:b.flame_aura},pyro_mut_mantle_flare:{short:"Sunfire",bg:"#7c2d12",bg2:"#fb923c",rim:"#ffedd5",fg:"#fff7ed",iconSvg:b.fireball},pyro_mut_mantle_ward:{short:"Barrier",bg:"#78350f",bg2:"#f59e0b",rim:"#fde68a",fg:"#fffbeb",iconSvg:b.barrier},pyro_pass_ignite:{short:"Solar",bg:"#991b1b",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed",iconSvg:b.burn},cryo_blizzard_mastery:{short:"Blizzard",bg:"#0c4a6e",bg2:"#0284c7",rim:"#7dd3fc",fg:"#e0f2fe",iconSvg:b.frost},cryo_mut_blizzard_whiteout:{short:"Storm",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:M.glacial_barrage},cryo_mut_blizzard_chill:{short:"Surge",bg:"#1e3a8a",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.rime_aegis},cryo_pass_winter:{short:"Winter",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:M.frost_decoy},cryo_armor_mastery:{short:"Glacier",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#93c5fd",fg:"#eff6ff",iconSvg:b.frost_armor},cryo_mut_armor_shatter:{short:"Shatter",bg:"#075985",bg2:"#0ea5e9",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.glacial_barrage},cryo_mut_armor_crystal:{short:"Crystal",bg:"#312e81",bg2:"#6366f1",rim:"#c7d2fe",fg:"#eef2ff",iconSvg:M.astral_manafont},cryo_pass_glacier:{short:"Shell",bg:"#1e3a5f",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff",iconSvg:M.rime_aegis},snp_deadeye_mastery:{short:"Snipe",bg:"#365314",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:b.arrow},snp_mut_deadeye_rail:{short:"Horizon",bg:"#3f6212",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:M.railshot},snp_mut_deadeye_burst:{short:"Shock",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.splinterburst},snp_pass_precision:{short:"Lethal",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:b.bow},snp_eyes_mastery:{short:"Sharp Eye",bg:"#3f6212",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7",iconSvg:b.hawk_eye},snp_mut_eyes_apex:{short:"Apex",bg:"#365314",bg2:"#bef264",rim:"#f7fee7",fg:"#1a2e05",iconSvg:M.astral_focus},snp_mut_eyes_refresh:{short:"Tempo",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.ambush_reload},snp_pass_reach:{short:"Reach",bg:"#14532d",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.railshot},wrd_barrage_mastery:{short:"Barrage",bg:"#115e59",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.volley},wrd_mut_barrage_fan:{short:"9-Storm",bg:"#0f766e",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.seven_arrow_storm},wrd_mut_barrage_pierce:{short:"Fangs",bg:"#065f46",bg2:"#10b981",rim:"#a7f3d0",fg:"#ecfdf5",iconSvg:M.focused_hail},wrd_pass_venom:{short:"Fletch",bg:"#134e4a",bg2:"#34d399",rim:"#d1fae5",fg:"#ecfdf5",iconSvg:M.quicksilver_draw},wrd_veil_mastery:{short:"Veil",bg:"#134e4a",bg2:"#0d9488",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.wind_haste},wrd_mut_veil_ambush:{short:"Ambush",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.ambush_reload},wrd_mut_veil_bloom:{short:"Briar",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:M.thorn_caltrops},wrd_pass_stalker:{short:"Strider",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.predators_vigor},pld_purify_mastery:{short:"Purify",bg:"#713f12",bg2:"#facc15",rim:"#fef9c3",fg:"#fffbeb",iconSvg:b.shrine_aegis},pld_mut_purify_radiance:{short:"Radiance",bg:"#854d0e",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8",iconSvg:M.sanctuary_ward},pld_mut_purify_rebuke:{short:"Rebuke",bg:"#9a3412",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:M.solar_slam},pld_pass_vanguard:{short:"Vanguard",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:b.shield},bsk_rend_mastery:{short:"Rend",bg:"#7f1d1d",bg2:"#dc2626",rim:"#fecaca",fg:"#fef2f2",iconSvg:b.sword},bsk_mut_rend_artery:{short:"Artery",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:M.bloodletter},bsk_mut_rend_siphon:{short:"Reave",bg:"#881337",bg2:"#f43f5e",rim:"#fecdd3",fg:"#fff1f2",iconSvg:b.cleave},bsk_pass_butcher:{short:"Butcher",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:M.titans_might},pyro_nova_mastery:{short:"Nova",bg:"#7c2d12",bg2:"#f97316",rim:"#fed7aa",fg:"#fff7ed",iconSvg:b.fireball},pyro_mut_nova_sunburst:{short:"Sunburst",bg:"#991b1b",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2",iconSvg:M.solar_slam},pyro_mut_nova_wildfire:{short:"Wildfire",bg:"#9a3412",bg2:"#f59e0b",rim:"#fef08a",fg:"#fffbeb",iconSvg:b.flame_aura},pyro_pass_inferno:{short:"Inferno",bg:"#7c2d12",bg2:"#ea580c",rim:"#fdba74",fg:"#fff7ed",iconSvg:b.meteor},cryo_lance_mastery:{short:"Lance",bg:"#075985",bg2:"#38bdf8",rim:"#e0f2fe",fg:"#f0f9ff",iconSvg:b.bolt},cryo_mut_lance_split:{short:"Splinter",bg:"#155e75",bg2:"#06b6d4",rim:"#a5f3fc",fg:"#ecfeff",iconSvg:M.glacial_barrage},cryo_mut_lance_permafrost:{short:"Rime",bg:"#1e3a8a",bg2:"#3b82f6",rim:"#bfdbfe",fg:"#eff6ff",iconSvg:b.frost_armor},cryo_pass_permafrost:{short:"Rimecore",bg:"#164e63",bg2:"#22d3ee",rim:"#cffafe",fg:"#ecfeff",iconSvg:b.frost},snp_mark_mastery:{short:"Mark",bg:"#365314",bg2:"#a3e635",rim:"#ecfccb",fg:"#f7fee7",iconSvg:b.hawk_eye},snp_mut_mark_pierce:{short:"Lineup",bg:"#3f6212",bg2:"#84cc16",rim:"#d9f99d",fg:"#f7fee7",iconSvg:M.railshot},snp_mut_mark_execute:{short:"Finisher",bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4",iconSvg:b.bow},snp_pass_bulls:{short:"Bullseye",bg:"#166534",bg2:"#4ade80",rim:"#dcfce7",fg:"#f0fdf4",iconSvg:M.astral_focus},wrd_snare_mastery:{short:"Snare",bg:"#064e3b",bg2:"#10b981",rim:"#6ee7b7",fg:"#ecfdf5",iconSvg:b.leaf},wrd_mut_snare_bloom:{short:"Bramble",bg:"#14532d",bg2:"#22c55e",rim:"#bbf7d0",fg:"#f0fdf4",iconSvg:M.thorn_caltrops},wrd_mut_snare_night:{short:"Nightfall",bg:"#134e4a",bg2:"#14b8a6",rim:"#99f6e4",fg:"#f0fdfa",iconSvg:b.volley},wrd_pass_eclipse:{short:"Eclipse",bg:"#115e59",bg2:"#2dd4bf",rim:"#ccfbf1",fg:"#f0fdfa",iconSvg:M.quicksilver_draw}};function Ze(e){const s=Ms[e],t={fist:b.fist,stick:b.stick,wand:b.wand,slingshot:b.slingshot,sword:b.sword,fireball:b.fireball,bow:b.bow,cleave:b.cleave,meteor:b.meteor,frost:b.frost,arrow:b.arrow,volley:b.volley},r={basic_unarmed_punch:{bg:"#7c2d12",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_knight_stick:{bg:"#543318",bg2:"#9a6738",rim:"#e7d5b8",fg:"#fffbeb"},basic_wizard_wand:{bg:"#713f12",bg2:"#eab308",rim:"#fef08a",fg:"#fefce8"},basic_ranger_slingshot:{bg:"#44403c",bg2:"#8c6b48",rim:"#e7e5e4",fg:"#fafaf9"},basic_knight_blade:{bg:"#78350f",bg2:"#d97706",rim:"#fde68a",fg:"#fffbeb"},basic_wizard_firebolt:{bg:"#7c2d12",bg2:"#ea580c",rim:"#fed7aa",fg:"#fff7ed"},basic_ranger_arrow:{bg:"#14532d",bg2:"#22c55e",rim:"#86efac",fg:"#f0fdf4"},basic_paladin_smite:{bg:"#854d0e",bg2:"#facc15",rim:"#fef9c3",fg:"#422006"},basic_berserker_cleave:{bg:"#7f1d1d",bg2:"#ef4444",rim:"#fecaca",fg:"#fef2f2"},basic_pyro_flare:{bg:"#9a3412",bg2:"#f97316",rim:"#ffedd5",fg:"#fff7ed"},basic_cryo_lance:{bg:"#0c4a6e",bg2:"#38bdf8",rim:"#bae6fd",fg:"#f0f9ff"},basic_sniper_deadeye:{bg:"#365314",bg2:"#84cc16",rim:"#ecfccb",fg:"#f7fee7"},basic_warden_twinshot:{bg:"#115e59",bg2:"#14b8a6",rim:"#ccfbf1",fg:"#f0fdfa"}}[e]??{bg:"#3b2f24",bg2:"#8a6b48",rim:"#f5d269",fg:"#fff8ec"};return{id:e,name:s?.name??"Main Attack",short:s?.shortName??"ATK",...r,iconSvg:t[s?.icon??"sword"]??b.sword}}function hs(e,s="#f2c15a"){const t=za[e];return t||{short:"Node",bg:"#2a221b",bg2:s,rim:s,fg:"#fff8ec",iconSvg:b.arcane_brilliance}}function ja(e){switch(e){case"mining":return"node_pickaxe";case"fishing":return"node_fish";case"herblore":return"node_herb";case"woodcutting":return"node_axe";case"runecrafting":return"node_rune";default:return"sparkle"}}function fo(e){switch(e){case"sword":return"sword_cross";case"flame":return"flame";case"crown":return"crown";case"star":return"star";case"leaf":return"leaf";case"shield":default:return"shield"}}function vo(e){return e.includes("⚔")?"sword_cross":e.includes("💀")||e.includes("☠")?"biome_skull":e.includes("⛏")?"node_pickaxe":e.includes("🌲")?"node_axe":e.includes("📜")?"scroll":e.includes("🪙")||e.includes("💰")?"coin":e.includes("🏦")?"npc_banker":e.includes("🧭")?"compass":e.includes("🍀")?"clover":e.includes("🛡")?"shield":e.includes("⚒")?"hammer":e.includes("🔥")?"flame":e.includes("🍃")?"leaf":e.includes("🚩")||e.includes("⚑")?"flag":"star"}function mo(e){return e.replace(/👑/g,R("crown","px-icon-xs")).replace(/🔥/g,R("flame","px-icon-xs")).replace(/🚩/g,R("flag","px-icon-xs")).replace(/🏆/g,R("trophy","px-icon-xs")).replace(/🛡\uFE0F?/g,R("shield","px-icon-xs")).replace(/⚔\uFE0F?/g,R("sword_cross","px-icon-xs")).replace(/🪙|💰/g,R("coin","px-icon-xs")).replace(/⚒\uFE0F?|🔨/g,R("hammer","px-icon-xs")).replace(/🍀/g,R("clover","px-icon-xs")).replace(/🧭/g,R("compass","px-icon-xs")).replace(/🍃/g,R("leaf","px-icon-xs")).replace(/📜/g,R("scroll","px-icon-xs")).replace(/💀|☠\uFE0F?/g,R("biome_skull","px-icon-xs")).replace(/✨/g,R("sparkle","px-icon-xs")).replace(/⭐|🌟/g,R("star","px-icon-xs")).replace(/🐾|🐶/g,R("paw","px-icon-xs")).replace(/🔔/g,R("bell","px-icon-xs")).replace(/⛏\uFE0F?|☄\uFE0F?/g,R("node_pickaxe","px-icon-xs")).replace(/🐟/g,R("node_fish","px-icon-xs")).replace(/🌿/g,R("node_herb","px-icon-xs")).replace(/🪵|🌲/g,R("node_axe","px-icon-xs")).replace(/💎|🔮/g,R("node_rune","px-icon-xs")).replace(/📦/g,R("crate","px-icon-xs")).replace(/🏦/g,R("npc_banker","px-icon-xs"))}const fe=new Set,ye=new Set;function Na(){fe.clear(),ye.clear(),I("bank"),I("inventory")}const Oa={weapon:"WPN",offhand:"OFF",helm:"HLM",armor:"ARM",gloves:"GLV",boots:"BTS",cape:"CPE",amulet:"AML",ring:"RNG"},Da={world_map:"m",skills:"k",abilities:"b",pets:"p",inventory:"i",character:"c",quests:"j",talents:"n",menu:"u",mount:"v",target:"r",loot:"f",interact_node:"g",interact_npc:"t"},Fa=[{id:"world_map",label:"World Map"},{id:"skills",label:"Skills & Guides"},{id:"abilities",label:"Abilities & Tree"},{id:"pets",label:"Pets & Mounts"},{id:"inventory",label:"Backpack"},{id:"character",label:"Character & Gear"},{id:"quests",label:"Quests & Bounties"},{id:"talents",label:"Core Stats"},{id:"menu",label:"Menu Dock"},{id:"mount",label:"Mount / Dismount"},{id:"target",label:"Cycle Target"},{id:"loot",label:"Pickup Loot"},{id:"interact_node",label:"Gather / Skill Node"},{id:"interact_npc",label:"Talk to NPC"}];function i(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function qe(e){const s=[];return e.attack&&s.push(`ATK +${e.attack}`),e.magic&&s.push(`MAG +${e.magic}`),e.defense&&s.push(`DEF +${e.defense}`),e.maxHp&&s.push(`HP +${e.maxHp}`),e.maxMp&&s.push(`MP +${e.maxMp}`),e.critChance&&s.push(`CRIT +${e.critChance}%`),e.speed&&s.push(`SPD +${e.speed}%`),s.join(" • ")||"Utility item"}const Ie={helm:"Helm",armor:"Armor",gloves:"Gloves",boots:"Boots",weapon:"Weapon",offhand:"Offhand",cape:"Cape",amulet:"Amulet",ring:"Ring"},Rs={helm:"iron_coif",armor:"squire_hauberk",gloves:"leather_bracers",boots:"strider_boots",weapon:"iron_runeblade",offhand:"oak_buckler",cape:"traveler_cloak",amulet:"bronze_talisman",ring:"signet_of_lutik"},Jt=["helm","armor","gloves","boots"],ys=["weapon","offhand","cape","amulet","ring"];function et(e,s,t,o=!1){if(!t||!s)return"";const r=e.equipment[t],c=Gs(s,r);if(!r){const L=c.map(T=>`<span class="cmp-chip cmp-up">${i(T.formatted)}</span>`).join("");return`
      <div class="equip-compare-row${o?" is-compact":""}">
        <span class="cmp-net-badge is-up">▲ Upgrade</span>
        <span class="compare-label">Empty ${Ie[t]}:</span>
        ${L||'<span class="cmp-chip cmp-up">New Slot</span>'}
      </div>`}const g=`${r.name}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}`,p=c.filter(L=>L.delta>0).length,k=c.filter(L=>L.delta<0).length,C=p>0&&k===0?'<span class="cmp-net-badge is-up">▲ Upgrade</span>':k>0&&p===0?'<span class="cmp-net-badge is-down">▼ Lower</span>':p>0&&k>0?'<span class="cmp-net-badge is-mixed">≈ Tradeoff</span>':"",$=c.length>0?c.map(L=>`<span class="cmp-chip ${L.delta>0?"cmp-up":"cmp-down"}">${i(L.formatted)}</span>`).join(""):'<span class="cmp-chip cmp-same">= Same Stats</span>';return`
    <div class="equip-compare-row${o?" is-compact":""}">
      ${C}
      <span class="compare-label">vs ${i(g)}:</span>
      ${$}
    </div>`}let Ee=0,gt=null;function We(){gt!==null&&(window.clearTimeout(gt),gt=null)}function ft(e,s=!1){const t=Vs(e),o=Kt(e),r=o.count>0&&Date.now()<Ee,c=s?t.count>0?`Sell Junk (${t.totalGold}g)`:"No Junk":t.count>0?`Sell Junk (${t.count} • ${t.totalGold}g)`:"No Junk",g=r?`Confirm Sell All? (${o.totalGold}g)`:s?o.count>0?`Sell All (${o.totalGold}g)`:"Sell All":o.count>0?`Sell All (${o.count} • ${o.totalGold}g)`:"Sell All";return`
    <div class="bag-sell-btns">
      <button type="button" id="btn-sort-bag" class="btn-secondary btn-xs sort-bag-btn" ${e.inventory.length<=1?"disabled":""} title="Sort Bag by category & class (your class gear first, then off-class gear grouped by class) and compact stacks">⇅ Sort</button>
      <button type="button" id="btn-sell-all-junk" class="btn-secondary btn-xs sell-junk-btn${t.count>0?" has-junk":""}" ${t.count===0?"disabled":""} title="Sells unlocked Common (+0, un-scrolled) gear only. Never touches Rare+, upgraded, or locked items.">${c}</button>
      <button type="button" id="btn-sell-all-bag" class="btn-secondary btn-xs sell-all-bag-btn${o.count>0?" has-items":""}${r?" is-confirming":""}" ${o.count===0?"disabled":""} title="Sells ALL unlocked items in your Bag (gear, materials, potions, tools). Locked items are always kept safe.">${g}</button>
    </div>`}function vt(e){const s=Kt(e);if(!(s.count>0&&Date.now()<Ee)||!(s.toolCount>0||s.rareOrHigherCount>0||s.upgradedCount>0))return"";const r=[];s.toolCount>0&&r.push(`${s.toolCount} skilling tool${s.toolCount===1?"":"s"}`),s.rareOrHigherCount>0&&r.push(`${s.rareOrHigherCount} Rare+ item${s.rareOrHigherCount===1?"":"s"}`),s.upgradedCount>0&&r.push(`${s.upgradedCount} upgraded/scrolled item${s.upgradedCount===1?"":"s"}`);const c=s.notableNames.length>0?` (${s.notableNames.map(g=>i(g)).join(", ")})`:"";return`
    <div class="sell-all-safety-banner" role="alert">
      <div class="sell-all-safety-text">
        <strong>${R("warning","px-icon-xs")} Safety Check:</strong> Sell All includes ${r.join(" &amp; ")}${c}.
      </div>
      <div class="sell-all-safety-actions">
        <button type="button" id="btn-lock-valuables" class="btn-secondary btn-xs">${R("lock","px-icon-xs")} Lock Tools &amp; Rare+</button>
        <button type="button" id="btn-confirm-sell-all-now" class="btn-danger btn-xs">Sell All (${s.totalGold}g)</button>
        <button type="button" id="btn-cancel-sell-all" class="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>`}function St(e,s,t){e.querySelector("#btn-sort-bag")?.addEventListener("click",()=>{Ee=0,We(),s.send({type:"sort_inventory"})}),e.querySelector("#btn-sell-all-junk")?.addEventListener("click",()=>{Ee=0,We(),s.send({type:"sell_all_junk"})}),e.querySelector("#btn-lock-valuables")?.addEventListener("click",()=>{Ee=0,We(),s.send({type:"lock_valuables"})}),e.querySelector("#btn-confirm-sell-all-now")?.addEventListener("click",()=>{Ee=0,We(),s.send({type:"sell_all_bag"})}),e.querySelector("#btn-cancel-sell-all")?.addEventListener("click",()=>{Ee=0,We(),t()}),e.querySelector("#btn-sell-all-bag")?.addEventListener("click",()=>{const o=Date.now();if(o<Ee)Ee=0,We(),s.send({type:"sell_all_bag"});else{const r=Kt(s.player),g=r.toolCount>0||r.rareOrHigherCount>0||r.upgradedCount>0?9e3:4500;Ee=o+g,We(),gt=window.setTimeout(()=>{gt=null,e.isConnected&&t()},g+60),t()}})}function st(e){let s;return typeof e=="string"?s=se[e]?.classRestriction:"templateId"in e?s=e.classRestriction??se[e.templateId]?.classRestriction:s=e.classRestriction,s==="knight"?{classId:"knight",label:"Knight",short:"KN",cssMod:"is-knight",title:"Class: Knight only"}:s==="wizard"?{classId:"wizard",label:"Wizard",short:"WZ",cssMod:"is-wizard",title:"Class: Wizard only"}:s==="ranger"?{classId:"ranger",label:"Bowman",short:"BW",cssMod:"is-ranger",title:"Class: Bowman only"}:{classId:null,label:"All Classes",short:"ALL",cssMod:"is-all",title:"Class: Usable by all classes"}}function Ae(e,s,t={}){const o=typeof s=="string"?s:s?.classId,r=typeof s=="object"&&s?s:void 0,c=st(e),g=!!(o&&c.classId&&c.classId!==o),p=g&&o?`${c.label} only (your hero is ${rt[o]?.name??o})`:c.title,k=t.mini?c.short:c.label,C=`<span class="item-class-pill ${c.cssMod}${g?" is-other-class":""}${t.mini?" is-mini":""}" data-item-class="${c.classId??"all"}" title="${i(p)}">${i(k)}</span>`,$=typeof e=="string"?se[e]:"templateId"in e?se[e.templateId]:se[e.id],L=typeof e=="string"?e:"templateId"in e?e.templateId:e.id,T=typeof e=="string"?$?.kind:e.kind??$?.kind,J=typeof e=="string"?$?.slot:e.slot??$?.slot;if(!J||T!=="equipment"&&T!=="tool")return C;const F=typeof e=="string"?$?.requiredJobTier:e.requiredJobTier??$?.requiredJobTier,U=Js({templateId:L,kind:T,slot:J,classRestriction:c.classId??void 0,requiredJobTier:F}),Q=Math.max(1,typeof e=="string"?$?.minLevel??1:e.minLevel??$?.minLevel??1);if(T==="tool"){const q=$?.toolKind,n=q?Ws[q]:null,l=Math.max(1,$?.reqSkillLevel??1),v=n?n[0].toUpperCase()+n.slice(1):"Skill",E=r&&n?r.skills[n]?.level??1:null,z=E!==null&&E<l,x=z?" is-req-unmet":E!==null?" is-req-met":"";if(t.mini)return`${C}<span class="item-req-pill is-lvl is-mini${x}" title="${i(`${v} Lv.${l} required`)}">Lv.${l}</span>`;const W='<span class="item-req-pill is-job is-job-0" title="Job: Any job can equip skilling tools">Any Job</span>',O=`<span class="item-req-pill is-lvl${x}" title="${i(z?`Requires ${v} Lv.${l} (you are Lv.${E})`:`Requires ${v} Lv.${l}`)}">${i(`${v} Lv.${l}`)}</span>`;return`${C}${W}${O}`}const h=r?mt(r):null,H=h!==null&&h<U,j=r!==void 0&&r.level<Q,d=H?" is-req-unmet":"",S=j?" is-req-unmet":r?" is-req-met":"";if(t.mini){const q=U>0?`<span class="item-req-pill is-job is-job-${U} is-mini${d}" title="${U===1?"1st Job required":"2nd Job required"}">${U===1?"1st":"2nd"}</span>`:"",n=`<span class="item-req-pill is-lvl is-mini${S}" title="Character Level ${Q} required">Lv.${Q}</span>`;return`${C}${q}${n}`}const y=U===2?"2nd Job":U===1?"1st Job":"Beginner+",u=U===2?`Requires 2nd Job (Lv.${me}+)`:U===1?`Requires 1st Job (${c.classId?c.label:"Class"}, Lv.${$e}+)`:"Usable by Beginner (Lv.1+) and higher jobs",a=j?`Requires Character Level ${Q} (you are Level ${r?.level??1})`:`Requires Character Level ${Q}`,m=`<span class="item-req-pill is-job is-job-${U}${d}" title="${i(u)}">${y}</span>`,_=`<span class="item-req-pill is-lvl${S}" title="${i(a)}">Lv.${Q}</span>`;return`${C}${m}${_}`}function Qa(){document.getElementById("equip-error-popup")?.remove()}function $s(e,s){Qa();const t=s.filter(C=>C.trim().length>0);if(t.length===0)return;const o=document.createElement("div");o.id="equip-error-popup",o.className="equip-error-overlay",o.setAttribute("role","alertdialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-label","Cannot Equip Item");const r=e?ne[e.rarity].color:"#fca5a5",c=e&&e.upgradeLevel>0?` +${e.upgradeLevel}`:"",g=e?`
      <div class="equip-error-item-row">
        ${we(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,compact:!0})}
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
      ${g}
      <ul class="equip-error-reasons">
        ${t.map(C=>`<li>${i(C)}</li>`).join("")}
      </ul>
      <div class="equip-error-actions">
        <button type="button" class="btn-primary btn-xs" data-close-equip-err="1">Got It</button>
      </div>
    </div>
  `;const p=()=>{window.removeEventListener("keydown",k),o.remove()},k=C=>{(C.key==="Escape"||C.key==="Enter")&&(C.preventDefault(),p())};o.addEventListener("click",C=>{C.target===o&&p()}),o.querySelectorAll("[data-close-equip-err]").forEach(C=>{C.addEventListener("click",p)}),window.addEventListener("keydown",k),document.body.appendChild(o)}function Ge(e,s,t=""){const o=st(e);if(!o.classId)return"";const r=!!(s&&o.classId!==s);return`<span class="item-tile-cls-pip ${o.cssMod}${r?" is-other-class":""}${t?` ${t}`:""}" aria-hidden="true">${o.short}</span>`}function we(e,s,t={}){const o=ne[s].color,r=de(e),c=t.upgradeLevel&&t.upgradeLevel>0?`<span class="item-icon-upg">+${t.upgradeLevel}</span>`:"",g=t.quantity&&t.quantity>1?`<span class="item-icon-qty">×${t.quantity}</span>`:"",p=Ge(e,t.viewerClassId);return`
    <div class="item-icon-tile${t.compact?" item-icon-tile-sm":""}" style="border-color:${o}88; box-shadow: inset 0 0 12px ${o}24;">
      <img src="${r}" alt="" class="item-sprite-img" draggable="false" />
      ${p}
      ${c}
      ${g}
    </div>`}function yt(e,s){const t=e.getContext("2d");if(!t)return;const o=e.width,r=e.height;t.clearRect(0,0,o,r);const c=s.equipment.weapon?.upgradeLevel??0,g=c>=8?"rgba(255, 213, 79, 0.34)":c>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.16)",p=t.createRadialGradient(o*.5,r*.48,8,o*.5,r*.48,o*.46);p.addColorStop(0,g),p.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=p,t.fillRect(0,0,o,r),t.fillStyle="rgba(0, 0, 0, 0.46)",t.beginPath(),t.ellipse(o*.5,r*.87,o*.31,r*.085,0,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(201, 157, 75, 0.38)",t.lineWidth=1.5,t.beginPath(),t.ellipse(o*.5,r*.86,o*.29,r*.075,0,0,Math.PI*2),t.stroke();const k=Ns(s.equipment),C=Os(s.classId,Ue.pose,k,s.cosmetics),$=Math.round(o*.78),L=Math.round($*(Ds/Fs)),T=$+L*2,J=Math.round((o-$)/2),F=Math.round(r*.86-$+4);t.save(),t.imageSmoothingEnabled=!1,Ue.flip&&(t.translate(o,0),t.scale(-1,1)),t.drawImage(C,J-L,F-L,T,T),t.restore()}const Ue={pose:"idle",flip:!1};function Ua(e){return e==="ranger"?["idle","bow_draw","bow_release","focus_stance"]:e==="wizard"?["idle","mage_cast_l","mage_cast_r","mage_burst_cast","mage_channel"]:["idle","slash_fore","slash_back","poke_thrust","bonk_slam","circle_plunge"]}function ks(e){switch(e){case"slash_fore":return"Forehand";case"slash_back":return"Backhand";case"poke_thrust":return"Poke";case"bonk_slam":return"Bonk";case"circle_plunge":return"Circle";case"bow_draw":return"Draw";case"bow_release":return"Release";case"focus_stance":return"Focus";case"mage_gather":return"Gather";case"mage_cast_l":return"Cast";case"mage_cast_r":return"Weave";case"mage_burst_cast":return"Burst";case"mage_channel":return"Channel";case"attack":return"Attack";default:return"Idle"}}const f={activeEquipTooltipOwner:null,activeEquipTooltipKey:null,inspectedEquipSlot:null,inspectedTargetEquipSlot:null,inspectedBagItemId:null,inspectedQuestPouchId:null,inspectedShopOfferId:null,inspectedSkillKey:null,inspectedSkillGuideCategory:"all",inspectedSpellEntryId:null,selectingMainAttackSlot:!1,inspectedForgeScrollId:null,inspectedTreeNodeId:null,selectedBestiaryId:null,selectedWorldMapZoneId:null,pendingFocusWorldMapTooltip:!1,selectedSellItemId:null,selectedSellPrice:"",selectedSellQty:1,marketTab:"browse",marketCategoryFilter:"all",marketSearchQuery:"",marketBuyOrderTemplateId:"iron_bar",marketBuyOrderQty:1,marketBuyOrderPrice:"50",marketBuyOrderSearch:"",guildTab:"overview",friendsTab:"friends",mailComposeTo:"",duelRuleNoPotions:!1,duelRuleEqualized:!1,duelRuleWager:"",bankSearchQuery:"",bagSubTab:"backpack",bagSearchQuery:"",bagRarityFilter:"all",chatModalTab:"chat",combatLogFilter:"all",capturingKeybindAction:null,codexTab:"bestiary",guildCreateEmblem:"shield",guildCreateColor:Ys[0].hex,collectionSearch:"",collectionFilter:"all",inspectedCollectionEntryId:null,bestiarySearch:"",bestiaryZoneFilter:"all",craftingOnlyCraftable:!1,marketSort:"newest",marketClassOnly:!1,inspectedMarketListingId:null,selectedSellUnitPrice:0,inspectedLoadoutSlot:null};function _t(e){if(e.kind!=="equipment")return"";const s=se[e.templateId],t=typeof e.scrollSlotsRemaining=="number"?e.scrollSlotsRemaining:s?Es(s):5,o=e.scrollSuccesses??0;return`<span class="scroll-slot-pill">Slots: ${t}${o>0?` • +${o} Scrolled`:""}</span>`}function tt(e,s=!1){if(!e.legendaryAspect)return"";const t=Ks[e.legendaryAspect];return t?s?`<div class="aspect-callout aspect-callout-sm" title="${i(t.description)}"><strong>★ ${i(t.name)}</strong></div>`:`
    <div class="aspect-callout">
      <strong>★ ${i(t.name)}</strong>
      <span>${i(t.description)}</span>
    </div>`:""}function Ss(e,s){const t=e.equipment[s];if(!t){const p=de(Rs[s]);return`
      <div class="equip-slot-card equip-slot-empty" data-slot="${s}">
        <div class="item-icon-tile item-icon-tile-sm item-icon-ghost">
          <img src="${p}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div class="equip-slot-body">
          <div class="equip-slot-head">
            <span class="equip-slot-tag">${Ie[s]}</span>
            <span class="item-rarity-pill">Empty</span>
          </div>
          <div class="item-stats-line" style="color:var(--ink-muted)">No ${Ie[s].toLowerCase()} equipped</div>
        </div>
      </div>`}const o=ne[t.rarity],r=Oe(t),c=t.setId??se[t.templateId]?.setId,g=c?`<span class="set-tag-pill" style="color:${Ne[c].color}">${i(Ne[c].name)}</span>`:"";return`
    <div class="equip-slot-card" data-slot="${s}" style="border-color: ${o.color}66">
      ${we(t.templateId,t.rarity,{upgradeLevel:t.upgradeLevel,compact:!0,viewerClassId:e.classId})}
      <div class="equip-slot-body">
        <div class="equip-slot-head">
          <span class="item-name" style="color: ${o.color}">${i(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</span>
          <span class="equip-slot-tag">${Ie[s]}</span>
        </div>
        <div class="item-stats-line">${t.kind==="tool"?i(t.description):qe(r)}</div>
        ${tt(t,!0)}
        <div class="item-meta-pills">${Ae(t,e)}${_t(t)}${g}</div>
        <div class="item-actions">
          <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
        </div>
      </div>
    </div>`}let xe=null,_s=!1;function ho(){return!!(xe&&xe.isConnected)}function I(e){if(e&&f.activeEquipTooltipOwner&&f.activeEquipTooltipOwner!==e)return;const s=e??f.activeEquipTooltipOwner;xe&&(xe.remove(),xe=null),(!e||e==="character")&&(f.inspectedEquipSlot=null,f.inspectedLoadoutSlot=null),(!e||e==="inspect")&&(f.inspectedTargetEquipSlot=null),(!e||e==="inventory")&&(f.inspectedBagItemId=null,f.inspectedQuestPouchId=null),(!e||e==="spells")&&(f.inspectedSpellEntryId=null),(!e||e==="skills")&&(f.inspectedSkillKey=null,f.inspectedCollectionEntryId=null),(!e||e==="forge")&&(f.inspectedForgeScrollId=null),(!e||e==="merchant"||e==="skilling_vendor")&&(f.inspectedShopOfferId=null),(!e||e==="codex")&&(f.selectedBestiaryId=null),(!e||e==="world_map")&&(f.selectedWorldMapZoneId=null,f.pendingFocusWorldMapTooltip=!1),(!e||e==="market")&&(f.selectedSellItemId=null,f.inspectedMarketListingId=null),(!e||e==="talents")&&(f.inspectedTreeNodeId=null),f.activeEquipTooltipOwner=null,f.activeEquipTooltipKey=null;const t=s&&s!=="character"&&s!=="inspect"?`[data-tt-owner="${s}"].is-selected`:".equip-icon-btn.is-selected, .compact-slot-tile.is-selected, [data-tt-anchor].is-selected";document.querySelectorAll(t).forEach(o=>{o.classList.remove("is-selected");const r=o.dataset.baseBorderColor;r?o.style.borderColor=r:(o.classList.contains("equip-icon-btn")||o.classList.contains("compact-slot-tile"))&&o.style.removeProperty("border-color")})}function Va(){_s||(_s=!0,document.addEventListener("pointerdown",e=>{if(!xe)return;const s=e.target;s?.closest("#equip-stat-tooltip")||s?.closest("[data-inspect-slot], [data-inspect-target-slot], [data-tt-anchor]")||I()}),window.addEventListener("resize",()=>I()))}function Ga(e,s,t){const o=s.getBoundingClientRect(),r=window.innerWidth,c=window.innerHeight,g=8,p=8,k=s.closest(".rpg-window");let C=g;k&&k.querySelectorAll(".rpg-window-titlebar, .talents-tabs, .ability-tree-tier-tabs").forEach(d=>{const S=d.getBoundingClientRect();S.width>0&&S.height>0&&S.bottom>C&&S.bottom<c*.68&&(C=Math.max(C,S.bottom+4))});const $=Math.max(160,c-g*2);e.style.maxHeight=`${$}px`,e.classList.toggle("is-scrollable",e.scrollHeight>$+2);const L=e.offsetWidth,T=e.offsetHeight;e.classList.remove("arrow-left","arrow-right","arrow-top","arrow-bottom");const J=o.right+p+L<=r-g,F=o.left-p-L>=g,U=k?.getBoundingClientRect()??null;let Q=t;if(t==="right"){const j=U?o.right+p<U.right-8:!1,d=U?o.left-p-L<=U.left+8:!1,S=C>g+20&&o.top-4<C;F&&S&&j&&d?Q="left":Q=J?"right":F?"left":"vertical"}else t==="left"&&(Q=F?"left":J?"right":"vertical");let h=g,H=g;if(Q==="right"||Q==="left"){h=Q==="right"?o.right+p:o.left-p-L,h=Math.max(g,Math.min(r-L-g,h));const d=(U?h<U.right-4&&h+L>U.left+4:!1)&&c-T-g>=C?C:g;H=Math.max(d,Math.min(c-T-g,o.top-4));const S=Math.max(14,Math.min(T-14,o.top+o.height/2-H));e.classList.add(Q==="right"?"arrow-left":"arrow-right"),e.style.setProperty("--arrow-pos",`${Math.round(S)}px`)}else{const j=o.bottom+p+T<=c-g,d=o.top-p-T>=C,S=j||!d;H=S?o.bottom+p:o.top-p-T;const y=c-T-g>=C?C:g;H=Math.max(y,Math.min(c-T-g,H)),h=Math.max(g,Math.min(r-L-g,o.left+o.width/2-L/2));const u=Math.max(14,Math.min(L-14,o.left+o.width/2-h));e.classList.add(S?"arrow-top":"arrow-bottom"),e.style.setProperty("--arrow-pos",`${Math.round(u)}px`)}e.style.left=`${Math.round(h)}px`,e.style.top=`${Math.round(H)}px`}function Pe(e){Va();const s=new Set([e.owner]);f.activeEquipTooltipOwner&&s.add(f.activeEquipTooltipOwner),s.forEach(p=>{document.querySelectorAll(`[data-tt-owner="${p}"].is-selected`).forEach(k=>{k.classList.remove("is-selected"),k.dataset.baseBorderColor&&(k.style.borderColor=k.dataset.baseBorderColor)})}),xe&&(xe.remove(),xe=null),e.highlightAnchor!==!1&&e.anchorEl.classList.add("is-selected");const t=document.getElementById("window-layer")??document.body,o=document.createElement("div");o.id="equip-stat-tooltip",o.className=`equip-stat-tooltip${e.wide?" is-wide":""}`,o.setAttribute("role","dialog"),o.setAttribute("aria-label",e.ariaLabel??"Details"),o.dataset.tooltipOwner=e.owner,o.style.borderColor=e.borderColor,o.innerHTML=e.html;const r=e.anchorEl.closest(".rpg-window"),c=Array.from(document.querySelectorAll(".rpg-window")).reduce((p,k)=>Math.max(p,parseInt(k.style.zIndex||"50",10)||50),50),g=r&&parseInt(r.style.zIndex||"50",10)||50;o.style.zIndex=String(Math.max(c,g)+25),o.style.visibility="hidden",o.style.left="8px",o.style.top="8px",t.appendChild(o),Ga(o,e.anchorEl,e.preferredSide??"right"),o.style.visibility="visible",e.bindEvents?.(o),xe=o,f.activeEquipTooltipOwner=e.owner,f.activeEquipTooltipKey=e.key}function Ja(e,s,t,o,r,c){Pe({owner:e,key:`${e}:${s.dataset.inspectSlot??s.dataset.inspectTargetSlot??""}`,anchorEl:s,html:t,borderColor:o,preferredSide:r,ariaLabel:"Equipment Stats",highlightAnchor:!1,bindEvents:c})}function De(e,s){const t=e.closest(".rpg-window-scroll")??e;t.dataset.equipScrollBound!==s&&(t.dataset.equipScrollBound=s,t.addEventListener("scroll",()=>{f.activeEquipTooltipOwner===s&&I(s)},{passive:!0}))}function Wa(e,s,t,o,r,c,g=!1){const{player:p}=s,k=($,L)=>{const T=se[$.templateId];if(!T)return;f.inspectedShopOfferId=$.templateId;const J=T.defaultRarity??($.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common"),F=ne[J],U=g&&p.inventory.some(S=>S.templateId===$.templateId),Q=Ut($.templateId),h=!!(Q&&!Vt(p,Q)),H=Q?Bs[Q]:null,j=T.kind==="equipment"&&T.slot&&T.baseStats?et(p,T.baseStats,T.slot,!0):"",d=`
      <div class="equip-tooltip-head">
        ${we($.templateId,J,{compact:!0,viewerClassId:p.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${F.color}">${i(T.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Ae(T,p)}
            <span class="gold-pill">${$.price}g</span>
            ${U?'<span class="item-rarity-pill" style="color:#6ee787;">Owned</span>':""}
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${i(T.description)}</div>
      ${j}
      ${h&&H?`<div class="quest-lock-note">${R("lock","px-icon-xs")} Complete <strong>${i(H.questName)}</strong> to unlock</div>`:""}
      <div class="equip-tooltip-actions">
        <button type="button" class="btn-primary btn-xs" data-tt-buy="${$.templateId}" ${h||p.gold<$.price?"disabled":""}>
          ${h?`${R("lock","px-icon-xs")} Quest Locked`:`Buy (${$.price}g)`}
        </button>
      </div>`;Pe({owner:t,key:`shop:${$.templateId}`,anchorEl:L,html:d,borderColor:F.color,preferredSide:"right",ariaLabel:T.name,bindEvents:S=>{S.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I(t)}),S.querySelector("[data-tt-buy]")?.addEventListener("click",()=>{s.send({type:"buy_item",templateId:$.templateId})})}})},C=o.map($=>{const L=se[$.templateId];if(!L)return"";const T=L.defaultRarity??($.templateId==="safe_charm"?"rare":$.templateId==="starlight_stone"?"uncommon":"common"),J=ne[T],F=Ut($.templateId),U=!!(F&&!Vt(p,F)),Q=g&&p.inventory.some(j=>j.templateId===$.templateId),h=f.activeEquipTooltipOwner===t&&f.inspectedShopOfferId===$.templateId,H=st(L);return`
        <button
          type="button"
          class="compact-shop-tile${h?" is-selected":""}${U?" is-dimmed":""}"
          data-inspect-shop="${$.templateId}"
          data-tt-anchor="1"
          data-tt-owner="${t}"
          data-base-border-color="${J.color}"
          style="border-color:${h?"#ffe07d":J.color};"
          title="${i(L.name)} • ${i(H.label)} (${$.price}g)"
        >
          <img src="${de($.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${U?`<span class="compact-tile-warn">${R("lock","px-icon-xs")}</span>`:Q?'<span class="compact-tile-key">✓</span>':""}
          ${Ge(L,p.classId,"is-tr")}
          <span class="compact-shop-price">${$.price}g</span>
        </button>`}).join("");if(e.innerHTML=`
    ${r}
    <div class="compact-inspector-hint">Tap any shop item icon below to inspect &amp; buy.</div>
    <div class="compact-shop-grid">${C}</div>
  `,De(e,t),St(e,s,c),e.querySelectorAll("[data-inspect-shop]").forEach($=>{$.addEventListener("click",()=>{const L=$.dataset.inspectShop,T=o.find(J=>J.templateId===L);T&&(f.activeEquipTooltipOwner===t&&f.activeEquipTooltipKey===`shop:${L}`?I(t):k(T,$))})}),f.activeEquipTooltipOwner===t&&f.inspectedShopOfferId){const $=o.find(T=>T.templateId===f.inspectedShopOfferId),L=$?e.querySelector(`[data-inspect-shop="${f.inspectedShopOfferId}"]`):null;$&&L?k($,L):I(t)}}function yo(e){Us[e]&&(f.selectedWorldMapZoneId=e,f.pendingFocusWorldMapTooltip=!0)}const Te=new Map;function Ka(e){const s=[{label:"×1",qty:1}];e>5&&s.push({label:"×5",qty:5}),e>10&&s.push({label:"×10",qty:10});const t=Math.floor(e/2);return e>=3&&!s.some(o=>o.qty===t)&&s.push({label:`Half (${t})`,qty:t}),s.push({label:`All (${e})`,qty:e}),s}function Hs(e,s){return e<=1?"":`
    <div class="bank-split-row" role="group" aria-label="Split Stack Quantity">
      <span class="bank-split-label">Qty:</span>
      ${Ka(e).map(o=>`<button type="button" class="bank-split-chip${s===o.qty?" active":""}" data-split-qty="${o.qty}">${o.label}</button>`).join("")}
    </div>`}function Ya(e){return e?e===" "?"SPACE":(e.length===1,e.toUpperCase()):"—"}const ws={novice:"Novice",intermediate:"Intermediate",experienced:"Experienced",master:"Master"};let pt="stock",Ke=null,ot=null,qs=null,ze=null,je=null,Ve=null,Ot=null,Dt=null,Ft=null;const Wt=new WeakMap;function Ye(){return ze?Promise.resolve(ze):(Ot||(Ot=Yt(()=>import("./socialPanel-QjL5z_Bi.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>(ze=e,e))),Ot)}function Xe(){return je?Promise.resolve(je):(Dt||(Dt=Yt(()=>import("./skillingPanel-Dl9L7SIg.js"),__vite__mapDeps([3,1,2]),import.meta.url).then(e=>(je=e,e))),Dt)}function lt(){return Ve?Promise.resolve(Ve):(Ft||(Ft=Yt(()=>import("./atlasPanel-De9B05e3.js"),__vite__mapDeps([4,1,2]),import.meta.url).then(e=>(Ve=e,e))),Ft)}function $o(){const e=()=>{lt(),Xe(),Ye()};typeof window<"u"&&"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,1800)}function he(e,s,t,o,r,c){if(Wt.set(e,{modal:s,ctx:t}),o){c(o,e,t);return}e.dataset.lazyLoading||(e.dataset.lazyLoading=s,e.innerHTML=`<div class="panel-card" style="padding:18px; text-align:center; color:var(--ink-muted); font-size:0.8rem;">Loading ${i(Xa(s))}…</div>`),r().then(g=>{delete e.dataset.lazyLoading;const p=Wt.get(e);!e.isConnected||!p||p.modal!==s||c(g,e,p.ctx)})}function Xa(e){switch(e){case"character":return"Character & Worn Equipment";case"inventory":return"Backpack & Quick Slots";case"bank":return"Valenhold Royal Bank";case"market":return"Valenhold Grand Exchange";case"talents":return"Character Stats";case"jobs":return"Job Instructor — Job Paths";case"quests":return"Quest List & Journal";case"dialogue":return"Conversation";case"quest_complete":return"Quest Complete!";case"forge":return"Orin's Starlight Forge (+10 & Scrolls)";case"spells":return"Abilities";case"skills":return"Skills, Collection, Diaries & Hiscores";case"slayer":return"Slayer Contracts & Rewards";case"world_map":return"Realm Atlas & Fast Travel";case"pets":return"Valenhold Pet Sanctuary";case"cooking":return"Campfire Cooking";case"smithing":return"Furnace & Anvil Smithing";case"herblore":return"Herblore Alchemy Cauldron";case"runecrafting":return"Runic Altar Attunement";case"skilling_vendor":return"Gathering Tools Outfitter";case"party":return"Parties, Rifts & Dungeon PQs";case"guild":return"Guild Hall & Perks";case"friends":return"Friends & Nearby Heroes";case"inspect":return"Inspect Hero";case"trade":return"Safe Player Trade";case"codex":return"Grand Library — Bestiary & Drops";case"chat":return"Realm Chat & Emotes";case"merchant":return"Quartermaster Shop";case"settings":return"Game Settings"}}function ko(e,s,t){switch(Wt.set(e,{modal:s,ctx:t}),s){case"character":eo(e,t);break;case"inventory":_e(e,t);break;case"bank":it(e,t);break;case"market":he(e,s,t,Ve,lt,(o,r,c)=>o.renderMarket(r,c));break;case"talents":lo(e,t);break;case"jobs":no(e,t);break;case"quests":so(e,t);break;case"dialogue":ao(e,t);break;case"quest_complete":oo(e,t);break;case"forge":zs(e,t);break;case"spells":Xt(e,t);break;case"skills":he(e,s,t,je,Xe,(o,r,c)=>o.renderSkills(r,c));break;case"slayer":he(e,s,t,Ve,lt,(o,r,c)=>o.renderSlayer(r,c));break;case"world_map":he(e,s,t,Ve,lt,(o,r,c)=>o.renderWorldMap(r,c));break;case"pets":he(e,s,t,Ve,lt,(o,r,c)=>o.renderPets(r,c));break;case"cooking":he(e,s,t,je,Xe,(o,r,c)=>o.renderCooking(r,c));break;case"smithing":he(e,s,t,je,Xe,(o,r,c)=>o.renderSmithing(r,c));break;case"herblore":he(e,s,t,je,Xe,(o,r,c)=>o.renderHerblore(r,c));break;case"runecrafting":he(e,s,t,je,Xe,(o,r,c)=>o.renderRunecrafting(r,c));break;case"skilling_vendor":he(e,s,t,je,Xe,(o,r,c)=>o.renderSkillingVendor(r,c));break;case"party":he(e,s,t,ze,Ye,(o,r,c)=>o.renderPartyAndPq(r,c));break;case"guild":he(e,s,t,ze,Ye,(o,r,c)=>o.renderGuild(r,c));break;case"friends":he(e,s,t,ze,Ye,(o,r,c)=>o.renderFriends(r,c));break;case"inspect":he(e,s,t,ze,Ye,(o,r,c)=>o.renderInspect(r,c));break;case"trade":he(e,s,t,ze,Ye,(o,r,c)=>o.renderTrade(r,c));break;case"codex":he(e,s,t,Ve,lt,(o,r,c)=>o.renderCodex(r,c));break;case"chat":he(e,s,t,ze,Ye,(o,r,c)=>o.renderChat(r,c));break;case"merchant":bt(e,t);break;case"settings":js(e,t);break}}function Ls(e,s,t){const o=e.equipment[s];if(!o){const g=de(Rs[s]);return`
      <button
        type="button"
        class="equip-icon-btn is-empty${t?" is-selected":""}"
        data-inspect-slot="${s}"
        title="${Ie[s]} (Empty)"
        aria-label="${Ie[s]} Empty"
      >
        <img src="${g}" alt="" class="item-sprite-img equip-icon-ghost" draggable="false" />
        <span class="equip-icon-tag">${Oa[s]}</span>
      </button>`}const r=ne[o.rarity],c=st(o);return`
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
      ${Ge(o,e.classId)}
      ${o.upgradeLevel>0?`<span class="compact-tile-upg">+${o.upgradeLevel}</span>`:""}
    </button>`}function Za(e,s){const t=e.equipment[s];if(!t)return{borderColor:"#7a6852",html:`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${Ie[s]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${Ie[s].toLowerCase()} equipped.</div>
        <div class="equip-tip-actions">
          <button type="button" class="btn-secondary btn-xs" data-open-bag-from-char="1">Open Bag</button>
        </div>`};const o=ne[t.rarity],r=Oe(t),c=t.setId??se[t.templateId]?.setId,g=c?`<span class="set-tag-pill" style="color:${Ne[c].color}">${i(Ne[c].name)}</span>`:"";return{borderColor:o.color,html:`
      <div class="equip-tip-top">
        <div class="equip-tip-icon" style="border-color:${o.color}99;">
          <img src="${de(t.templateId)}" alt="" class="item-sprite-img" draggable="false" />
          ${Ge(t,e.classId)}
          ${t.upgradeLevel>0?`<span class="compact-tile-upg">+${t.upgradeLevel}</span>`:""}
        </div>
        <div class="equip-tip-meta">
          <div class="equip-tip-head">
            <strong class="equip-tip-title" style="color:${o.color}">${i(t.name)}${t.upgradeLevel>0?` +${t.upgradeLevel}`:""}</strong>
            <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tip-sub">
            <span class="item-rarity-pill" style="color:${o.color}">${o.label}</span>
            ${Ae(t,e)}
            <span class="equip-slot-tag">${Ie[s]}</span>
          </div>
        </div>
      </div>
      <div class="equip-tip-stats">${t.kind==="tool"?i(t.description):qe(r)}</div>
      ${tt(t,!0)}
      <div class="item-meta-pills">${_t(t)}${g}</div>
      <div class="equip-tip-actions">
        <button type="button" class="btn-secondary btn-xs" data-unequip="${s}">Unequip</button>
      </div>`}}function Qt(e,s,t,o){const{html:r,borderColor:c}=Za(s.player,t),g=Jt.includes(t)?"right":"left";Ja("character",o,r,c,g,p=>{p.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{I("character")}),p.querySelector("[data-open-bag-from-char]")?.addEventListener("click",()=>{I("character"),s.onOpenModal?.("inventory")}),p.querySelector("[data-unequip]")?.addEventListener("click",()=>{I("character"),s.send({type:"unequip_slot",slot:t})})}),De(e,"character")}function eo(e,s){const{player:t,compactPhone:o,characterSubTab:r}=s,c=xs(t),g=rt[t.classId],p=t.subClass?Be[t.subClass]:null,k=Is(t),C=ha(t).length,$=ya(t),L=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${r==="gear"?" active":""}" data-char-subtab="gear">${R("sword_cross","px-icon-xs")} Gear &amp; Stats</button>
      <button type="button" class="talents-tab-btn${r==="style"?" active":""}" data-char-subtab="style">${R("sparkle","px-icon-xs")} Style &amp; Titles (${C}/${Pt.length})</button>
    </div>
  `;if(r==="style"){f.activeEquipTooltipOwner==="character"&&I("character");const d=t.cosmetics?.hairStyle??"classic",S=t.cosmetics?.hairColor??"",y=t.cosmetics?.cloakTint??null,u=t.cosmetics?.titleId??null,a=$a.map(l=>`<button type="button" class="style-chip-btn${d===l.id?" active":""}" data-cosmetic-hair-style="${l.id}">${i(l.label)}</button>`).join(""),m=ka.map(l=>`<button type="button" class="style-swatch-btn${S===l.hex?" active":""}" data-cosmetic-hair-color="${l.hex??""}" style="background:${l.hex??"#666"};" title="Hair: ${i(l.label)}" aria-label="${i(l.label)}"></button>`).join(""),_=Sa.map(l=>`<button type="button" class="style-swatch-btn${(y??"")===(l.hex??"")?" active":""}${l.hex?"":" is-reset"}" data-cosmetic-cloak="${l.hex??""}" style="${l.hex?`background:${l.hex};`:""}" title="Cloak Dye: ${i(l.label)}" aria-label="${i(l.label)}">${l.hex?"":"↺"}</button>`).join(""),q=[`<button type="button" class="title-badge-btn${u?"":" active"}" data-cosmetic-title="">No Title</button>`,...Pt.map(l=>{const v=l.isUnlocked(t),E=u===l.id;return`
          <button
            type="button"
            class="title-badge-btn${E?" active":""}${v?"":" is-locked"}"
            data-cosmetic-title="${l.id}"
            ${v?"":"disabled"}
            style="${v?`border-color:${l.badgeColor}66;`:""}"
            title="${i(v?`${l.label} — Tap to display above your hero`:`Locked: ${l.unlockHint}`)}"
          >
            <span style="color:${v?l.badgeColor:"var(--ink-muted)"}; font-weight:700;">${v?`«${i(l.label)}»`:`${R("lock","px-icon-xs")} ${i(l.label)}`}</span>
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
            <div class="style-swatch-row">${m}</div>
          </div>
          <div class="wardrobe-control-group">
            <span class="wardrobe-label">Cloak Dye</span>
            <div class="style-swatch-row">${_}</div>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Earned Titles (${C}/${Pt.length})</h3>
        <div class="titles-grid">${q}</div>
      </div>
    `;const n=e.querySelector("#paper-doll-canvas");n&&yt(n,t),e.querySelectorAll("[data-char-subtab]").forEach(l=>{l.addEventListener("click",()=>{s.onSetCharacterSubTab(l.dataset.charSubtab)})}),e.querySelectorAll("[data-cosmetic-hair-style]").forEach(l=>{l.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairStyle:l.dataset.cosmeticHairStyle})})}),e.querySelectorAll("[data-cosmetic-hair-color]").forEach(l=>{l.addEventListener("click",()=>{s.send({type:"set_cosmetics",hairColor:l.dataset.cosmeticHairColor})})}),e.querySelectorAll("[data-cosmetic-cloak]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.cosmeticCloak;s.send({type:"set_cosmetics",cloakTint:v||null})})}),e.querySelectorAll("[data-cosmetic-title]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.cosmeticTitle;s.send({type:"set_cosmetics",titleId:v||null})})});return}!o&&f.activeEquipTooltipOwner==="character"&&I("character");const T=o?Jt.map(d=>Ls(t,d,f.inspectedEquipSlot===d)).join(""):Jt.map(d=>Ss(t,d)).join(""),J=o?ys.map(d=>Ls(t,d,f.inspectedEquipSlot===d)).join(""):ys.map(d=>Ss(t,d)).join(""),F=c.activeSets.length>0?`
        <div class="active-sets-card">
          <div class="section-heading" style="margin:0 0 6px 0;">Equipment Set Bonuses</div>
          <div class="active-sets-list">
            ${c.activeSets.map(d=>{const y=Ne[d.id].tiers.map(u=>`<span class="set-tier-chip ${d.equippedCount>=u.pieces?"active":"inactive"}">(${u.pieces}pc) ${i(u.label)}</span>`).join("");return`
                  <div class="active-set-row">
                    <strong style="color:${d.color}">${i(d.name)} (${d.equippedCount}/${d.totalPieces})</strong>
                    <div class="set-tier-chips">${y}</div>
                  </div>`}).join("")}
          </div>
        </div>`:"",U=$t.map(d=>`<div class="stat-box"><span>${kt[d].label}</span><strong>${k[d]}</strong></div>`).join(""),Q=["Bossing","Farming","Skilling"],h=(d,S)=>{const y=t.loadouts?.[d]??null,u=y?.name??Q[d]??`Set ${d+1}`;f.inspectedLoadoutSlot=d;const a=y?.equipmentNames?Object.entries(y.equipmentNames).filter(([,n])=>!!n):[],m=a.length>0?a.map(([n,l])=>`<div class="loadout-tt-row"><span>${i(Ie[n]??n)}</span><strong>${i(l)}</strong></div>`).join(""):'<div style="font-size:0.7rem; color:var(--ink-muted);">No gear saved in this slot yet. Save to snapshot your worn gear &amp; action bars.</div>',_=y?.actionBars?.length??0,q=`
      <div class="equip-tooltip-title-row">
        <strong style="color:var(--gold-bright);">Loadout #${d+1}: ${i(u)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="loadout-tt-gear-list">${m}</div>
      ${_>0?`<div style="font-size:0.66rem; color:#93c5fd; margin-top:2px;">Includes ${_} action bar${_===1?"":"s"} &amp; Q/E slots</div>`:""}
      <div class="loadout-tt-rename">
        <input id="loadout-tt-name-input" type="text" maxlength="18" value="${i(u)}" placeholder="Loadout name..." />
      </div>
      <div class="equip-tooltip-actions">
        ${y?'<button type="button" class="btn-primary btn-xs" id="btn-loadout-tt-swap">Swap</button>':""}
        <button type="button" class="btn-secondary btn-xs" id="btn-loadout-tt-save">${y?"Save &amp; Rename":"Save Current"}</button>
        ${y?'<button type="button" class="btn-danger btn-xs" id="btn-loadout-tt-delete">Delete</button>':""}
      </div>`;Pe({owner:"character",key:`loadout:${d}`,anchorEl:S,html:q,borderColor:"#e5b864",preferredSide:"vertical",wide:!0,ariaLabel:`Loadout ${d+1}`,bindEvents:n=>{n.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("character")}),n.querySelector("#btn-loadout-tt-swap")?.addEventListener("click",()=>{I("character"),s.send({type:"apply_loadout",slot:d})});const l=n.querySelector("#btn-loadout-tt-save");l?.addEventListener("click",()=>{const E=n.querySelector("#loadout-tt-name-input")?.value.trim().slice(0,18);if(y&&l.dataset.confirmed!=="1"){l.dataset.confirmed="1",l.textContent="Confirm Overwrite?",l.classList.add("btn-danger");return}I("character"),s.send({type:"save_loadout",slot:d,name:E||void 0})});const v=n.querySelector("#btn-loadout-tt-delete");v?.addEventListener("click",()=>{if(v.dataset.confirmed!=="1"){v.dataset.confirmed="1",v.textContent="Confirm Delete?";return}I("character"),s.send({type:"delete_loadout",slot:d})})}})},H=Array.from({length:_a},(d,S)=>{const y=t.loadouts?.[S]??null,u=y?.name??Q[S]??`Set ${S+1}`,a=y?Object.keys(y.equipmentIds??{}).length:0,m=f.activeEquipTooltipOwner==="character"&&f.inspectedLoadoutSlot===S;return`
      <div class="loadout-slot-card${y?" is-saved":""}${m?" is-selected":""}">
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
            <strong class="loadout-slot-name">${i(u)}</strong>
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
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${T}</div>
          <div class="paperdoll-stage">
            <div class="paperdoll-stage-head">
              <strong class="paperdoll-hero-name">${t.guildTag?`<span style="color:var(--gold-bright)">[${i(t.guildTag)}]</span> `:""}${i(t.name)}</strong>
              <span class="paperdoll-hero-sub">Lv.${t.level} ${p?`<span style="color:${p.color}; font-weight:700;">${i(p.name)}</span>`:mt(t)===0?`<span style="color:#d6cbb5; font-weight:700;">Beginner</span> <span style="color:var(--ink-muted)">(${i(g.name)} path)</span>`:i(g.name)} • <span style="color:var(--gold-bright)">${t.gold}g</span></span>
            </div>
            <canvas id="paper-doll-canvas" class="paperdoll-canvas" width="128" height="128" aria-label="Character Equipment Preview"></canvas>
            <div class="paperdoll-controls">
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-pose">Pose: ${ks(Ue.pose)}</button>
              <button type="button" class="btn-secondary btn-xs" id="btn-paperdoll-flip">Flip</button>
            </div>
          </div>
          <div class="${o?"paperdoll-col-compact":"paperdoll-col"}">${J}</div>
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
          <div class="loadout-presets-grid">${H}</div>
        </div>
      </div>
    </div>
  `;const j=e.querySelector("#paper-doll-canvas");if(j&&yt(j,t),e.querySelectorAll("[data-char-subtab]").forEach(d=>{d.addEventListener("click",()=>{s.onSetCharacterSubTab(d.dataset.charSubtab)})}),e.querySelector("#btn-paperdoll-pose")?.addEventListener("click",d=>{const S=Ua(t.classId),y=S.indexOf(Ue.pose);Ue.pose=S[(y+1)%S.length],d.currentTarget.textContent=`Pose: ${ks(Ue.pose)}`,j&&yt(j,t)}),e.querySelector("#btn-paperdoll-flip")?.addEventListener("click",()=>{Ue.flip=!Ue.flip,j&&yt(j,t)}),e.querySelectorAll("[data-inspect-slot]").forEach(d=>{d.addEventListener("click",S=>{S.stopPropagation();const y=d.dataset.inspectSlot;if(f.inspectedEquipSlot===y&&f.activeEquipTooltipOwner==="character"){I("character");return}e.querySelectorAll("[data-inspect-slot]").forEach(u=>{const a=u===d;u.classList.toggle("is-selected",a),a?u.style.borderColor="#ffe07d":u.dataset.baseBorderColor?u.style.borderColor=u.dataset.baseBorderColor:u.style.removeProperty("border-color")}),f.inspectedEquipSlot=y,Qt(e,s,y,d)})}),o&&f.inspectedEquipSlot&&f.activeEquipTooltipOwner==="character"){const d=e.querySelector(`[data-inspect-slot="${f.inspectedEquipSlot}"]`);if(d){const S=d.getBoundingClientRect();S.width>0&&S.height>0?Qt(e,s,f.inspectedEquipSlot,d):requestAnimationFrame(()=>{f.inspectedEquipSlot&&d.isConnected&&Qt(e,s,f.inspectedEquipSlot,d)})}else I("character")}e.querySelectorAll("[data-unequip]").forEach(d=>{d.addEventListener("click",()=>s.send({type:"unequip_slot",slot:d.dataset.unequip}))}),e.querySelector("[data-goto-talents]")?.addEventListener("click",()=>{I("character"),s.onOpenModal?.("talents")}),e.querySelectorAll("[data-inspect-loadout]").forEach(d=>{d.addEventListener("click",()=>{const S=Number(d.dataset.inspectLoadout);Number.isFinite(S)&&(f.activeEquipTooltipOwner==="character"&&f.activeEquipTooltipKey===`loadout:${S}`?I("character"):h(S,d))})}),e.querySelectorAll("[data-save-loadout]").forEach(d=>{d.addEventListener("click",()=>{const S=Number(d.dataset.saveLoadout);if(Number.isFinite(S)){if(d.dataset.hasPreset==="1"&&d.dataset.confirmed!=="1"){d.dataset.confirmed="1",d.textContent="Overwrite?",d.classList.add("btn-danger");return}I("character"),s.send({type:"save_loadout",slot:S})}})}),e.querySelectorAll("[data-apply-loadout]").forEach(d=>{d.addEventListener("click",()=>{const S=Number(d.dataset.applyLoadout);Number.isFinite(S)&&(I("character"),s.send({type:"apply_loadout",slot:S}))})})}function _e(e,s){const{player:t,compactPhone:o,isBankOpen:r}=s,[c,g]=At(t),p=se[c],k=se[g],C=ps(t,c),$=ps(t,g),L=t.questItems??[],T=f.bagSearchQuery.trim().toLowerCase(),J=f.bagSubTab,F=ma(t.toolBelt).length,U=As(t.resourcePouches),Q=`
    <div class="bag-inventory-tabs" role="tablist" aria-label="Inventory Sections">
      <button
        type="button"
        role="tab"
        aria-selected="${J==="backpack"?"true":"false"}"
        class="bag-inv-tab-btn${J==="backpack"?" active":""}"
        data-bag-subtab="backpack"
      >
        <span>Backpack</span>
        <span class="bag-inv-tab-pill">${t.inventory.length}/${at}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${J==="skilling"?"true":"false"}"
        class="bag-inv-tab-btn${J==="skilling"?" active":""}"
        data-bag-subtab="skilling"
      >
        <span>${R("node_anvil","px-icon-xs")} Tools &amp; Pouches</span>
        <span class="bag-inv-tab-pill">${F}/7${U>0?` · ${U}`:""}</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${J==="quest"?"true":"false"}"
        class="bag-inv-tab-btn${J==="quest"?" active":""}"
        data-bag-subtab="quest"
      >
        <span>${R("scroll","px-icon-xs")} Quest</span>
        ${L.length>0?`<span class="bag-inv-tab-pill">${L.length}</span>`:""}
      </button>
    </div>
  `,h=()=>{e.querySelectorAll("[data-bag-subtab]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.bagSubtab;!S||S===f.bagSubTab||(f.bagSubTab=S,I("inventory"),_e(e,s))})})};if(J==="skilling"){const d=Ca.map(y=>{const u=Ma[y],a=t.toolBelt?.[y],m=a?ne[a.rarity]:null,_=a?se[a.templateId]?.toolTier??1:0;return`
        <div class="panel-card" style="padding:6px 7px; display:flex; align-items:center; gap:7px; border-color:${a?`${m.color}66`:"rgba(255,255,255,0.12)"}; background:${a?"rgba(26,20,16,0.88)":"rgba(18,14,12,0.52)"};">
          <div class="item-icon-tile item-icon-tile-sm" style="border-color:${a?m.color:"#475569"}; opacity:${a?1:.42}; flex-shrink:0;">
            <img src="${de(a?a.templateId:u.placeholderIcon)}" alt="" class="item-sprite-img" draggable="false" />
          </div>
          <div style="min-width:0; flex:1;">
            <div style="font-size:0.7rem; font-weight:700; color:${a?m.color:"var(--ink-muted)"}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${a?`${i(a.name)} <span style="color:#fde68a; font-size:0.62rem;">T${_}</span>`:i(u.shortLabel)}
            </div>
            <div style="font-size:0.62rem; color:var(--ink-muted);">${a?`${u.skillName} • Auto-drawn ✓`:`Empty ${u.shortLabel} slot`}</div>
          </div>
          ${a?`<button type="button" class="btn-secondary btn-xs" data-belt-remove="${y}" title="Move back to Backpack">To Bag</button>`:""}
        </div>`}).join(""),S=Ea.map(y=>{const u=Ba[y],a=t.skills?.[u.skillKey]?.level??1,{capacity:m,nextTierLevel:_,nextCapacity:q}=Ta(a),n=xa(t.resourcePouches,y),l=Math.min(100,Math.round(n/Math.max(1,m)*100)),v=Object.entries(t.resourcePouches?.[y]??{}).filter(([,z])=>z>0),E=v.length>0?v.map(([z,x])=>{const W=se[z],O=W?ne[W.defaultRarity??"common"].color:"#e2e8f0";return`
                  <span class="cook-ing-chip ok" style="border-color:${O}66; color:${O};">
                    <img src="${de(z)}" alt="" class="cook-ing-icon" draggable="false" />
                    ${i(W?.name??z)} ×${x}
                  </span>`}).join(""):`<span style="font-size:0.66rem; color:var(--ink-muted);">Empty — auto-fills when ${u.skillLabel.toLowerCase()}!</span>`;return`
        <div class="panel-card" style="padding:7px 9px; border-color:${u.color}55; display:flex; flex-direction:column; gap:5px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap;">
            <strong style="color:${u.color}; font-size:0.78rem;">${i(u.name)} <span style="color:#f8fafc;">(${n}/${m})</span></strong>
            <span style="font-size:0.64rem; color:var(--ink-muted);">${u.skillLabel} Lv.${a}${_?` · Lv.${_} → ${q} cap`:" · MAX cap"}</span>
          </div>
          <div class="skill-xp-track" style="height:5px;">
            <div class="skill-xp-fill" style="width:${l}%; background:${u.color};"></div>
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
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(156px, 1fr)); gap:5px;">${d}</div>
        </div>
        <div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:5px;">
            <h3 class="section-heading" style="margin:0;">Skill Resource Pouches</h3>
            ${r?'<button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-skilling-deposit-raw">Deposit All Raw</button>':'<span style="font-size:0.64rem; color:var(--ink-muted);">Feeds Cooking &amp; Smithing automatically</span>'}
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">${S}</div>
        </div>
      </div>
    `,h(),e.querySelectorAll("[data-belt-remove]").forEach(y=>{y.addEventListener("click",()=>{const u=y.dataset.beltRemove;u&&s.send({type:"tool_belt_remove",slot:u})})}),e.querySelectorAll("[data-pouch-empty]").forEach(y=>{y.addEventListener("click",()=>{const u=y.dataset.pouchEmpty;u&&s.send({type:"pouch_empty_to_bag",pouch:u})})}),e.querySelectorAll("[data-pouch-bank]").forEach(y=>{y.addEventListener("click",()=>{const u=y.dataset.pouchBank;u&&s.send({type:"pouch_deposit_bank",pouch:u})})}),e.querySelector("#btn-skilling-deposit-raw")?.addEventListener("click",()=>{s.send({type:"bank_deposit_resources"})});return}if(J==="quest"){const d=L.filter(a=>T?a.name.toLowerCase().includes(T)||a.description.toLowerCase().includes(T):!0),S=(a,m)=>{const _=a.quantity>1?` ×${a.quantity}`:"",q=`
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
      `;f.inspectedBagItemId=null,f.inspectedQuestPouchId=a.id,Pe({owner:"inventory",key:`qp:${a.id}`,anchorEl:m,html:q,borderColor:"#d6a84c",preferredSide:"left",ariaLabel:a.name,bindEvents:n=>{n.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{I("inventory")})}})},y=L.length===0?`<div class="quest-inv-empty">
             No quest items yet.<br />
             Items collected during quests and completed quest seals are kept safely here without taking up Backpack space.
           </div>`:d.length===0?`<div class="quest-inv-empty">No quest items match "${i(f.bagSearchQuery)}".</div>`:o||r?`<div class="compact-icon-grid">${d.map(a=>{const m=f.inspectedQuestPouchId===a.id&&f.activeEquipTooltipOwner==="inventory";return`
                    <button
                      type="button"
                      class="compact-icon-tile${m?" is-selected":""}"
                      data-inspect-qp="${a.id}"
                      data-tt-anchor="1"
                      data-tt-owner="inventory"
                      data-base-border-color="#d6a84c"
                      style="border-color:${m?"#ffe07d":"#d6a84c"};"
                      title="${i(a.name)} • Quest Item (Cannot be banked)"
                      aria-label="${i(a.name)} (Quest Item)"
                    >
                      <img src="${de(a.icon)}" alt="" class="item-sprite-img" draggable="false" />
                      ${a.quantity>1?`<span class="compact-tile-qty">×${a.quantity}</span>`:""}
                    </button>`}).join("")}</div>`:`<div class="quest-inv-list">${d.map(a=>`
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
          value="${i(f.bagSearchQuery)}"
          aria-label="Search Quest Items"
        />
        ${f.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${y}
    `,h(),De(e,"inventory");const u=e.querySelector("#bag-search-input");if(u?.addEventListener("input",()=>{const a=u.selectionStart??u.value.length;f.bagSearchQuery=u.value,I("inventory"),_e(e,s);const m=e.querySelector("#bag-search-input");m&&(m.focus(),m.setSelectionRange(a,a))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{f.bagSearchQuery="",I("inventory"),_e(e,s)}),e.querySelectorAll("[data-inspect-qp]").forEach(a=>{a.addEventListener("click",()=>{const m=a.dataset.inspectQp;if(f.activeEquipTooltipOwner==="inventory"&&f.activeEquipTooltipKey===`qp:${m}`){I("inventory");return}const _=L.find(q=>q.id===m);_&&S(_,a)})}),f.activeEquipTooltipOwner==="inventory"&&f.inspectedQuestPouchId){const a=L.find(_=>_.id===f.inspectedQuestPouchId),m=a?e.querySelector(`[data-inspect-qp="${a.id}"]`):null;a&&m?S(a,m):I("inventory")}return}const H=(d,S)=>{if(d.kind==="quest")return!1;if(S&&f.bagRarityFilter!=="all"){const y=gs.indexOf(f.bagRarityFilter);if(gs.indexOf(d.rarity)<y)return!1}return T?d.name.toLowerCase().includes(T)||d.description.toLowerCase().includes(T)||d.rarity.toLowerCase().includes(T):!0};if(r){const d=s.bankVaultTab==="shared",S=new Set(t.inventory.filter(n=>!n.locked&&n.kind!=="quest").map(n=>n.id));for(const n of Array.from(fe))S.has(n)||fe.delete(n);const y=(n,l)=>{const v=ne[n.rarity],E=n.kind==="equipment"?Oe(n):{},z=n.kind==="equipment"?qe(E):i(n.description),x=n.quantity>1?` ×${n.quantity}`:"",W=n.upgradeLevel>0?` +${n.upgradeLevel}`:"",O=n.kind==="equipment"&&n.slot?et(t,E,n.slot,!0):"",Y=Math.max(1,Math.min(n.quantity,Te.get(`bag:${n.id}`)??n.quantity));Te.set(`bag:${n.id}`,Y);const N=d?nt(n,Y):0,re=!d||t.gold>=N,ce=`
        <div class="equip-tooltip-head">
          ${we(n.templateId,n.rarity,{upgradeLevel:n.upgradeLevel,quantity:n.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${v.color}">${n.locked?`${R("lock","px-icon-xs")} `:""}${i(n.name)}${W}${x}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Ae(n,t)}
              <span class="item-rarity-pill" style="color:${v.color}">${v.label}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${z}</div>
        ${O}
        ${tt(n,!0)}
        ${n.locked?"":Hs(n.quantity,Y)}
        ${d&&!n.locked?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${re?"#fde68a":"#fca5a5"}; margin-top:4px;">${R("coin","px-icon-xs")} Account Transfer Fee: <strong>${N}g</strong>${re?"":` (Have ${t.gold}g)`}</div>`:""}
        ${n.locked?`<div class="bank-tt-lock-note">Locked in Bag — unlock to deposit.</div>
               <div class="equip-tooltip-actions">
                 <button type="button" class="btn-secondary btn-xs" data-tt-unlock="${n.id}">${R("unlock","px-icon-xs")} Unlock</button>
               </div>`:d?`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <button type="button" class="btn-primary btn-xs" data-tt-shared-deposit="${n.id}" ${re?"":"disabled"}>
                     Send${n.quantity>1?` ×${Y}`:""} to Shared Vault (-${N}g)
                   </button>
                 </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
                   <div style="display:flex; gap:4px; align-items:center;">
                     <button type="button" class="btn-primary btn-xs" data-tt-deposit="${n.id}">Deposit${n.quantity>1?` ×${Y}`:""}</button>
                     <button type="button" class="btn-secondary btn-xs" data-tt-lock="${n.id}" title="Lock item so Deposit All keeps it safe">${R("lock","px-icon-xs")}</button>
                   </div>
                   <span class="bank-tt-batch-hint">Tap more to batch</span>
                 </div>`}
      `;Pe({owner:"inventory",key:`bank-bag:${n.id}`,anchorEl:l,html:ce,borderColor:v.color,preferredSide:"vertical",ariaLabel:n.name,highlightAnchor:!!(n.locked||d),bindEvents:G=>{let Z=Y;const pe=le=>{if(Z=Math.max(1,Math.min(n.quantity,le)),Te.set(`bag:${n.id}`,Z),G.querySelectorAll("[data-split-qty]").forEach(ue=>{ue.classList.toggle("active",Number(ue.dataset.splitQty)===Z)}),d){const ue=nt(n,Z),Se=t.gold>=ue,ae=G.querySelector("[data-tt-fee-line]");ae&&(ae.style.color=Se?"#fde68a":"#fca5a5",ae.innerHTML=`${R("coin","px-icon-xs")} Account Transfer Fee: <strong>${ue}g</strong>${Se?"":` (Have ${t.gold}g)`}`);const ge=G.querySelector("[data-tt-shared-deposit]");ge&&(ge.disabled=!Se,ge.textContent=`Send${n.quantity>1?` ×${Z}`:""} to Shared Vault (-${ue}g)`)}else{const ue=G.querySelector("[data-tt-deposit]");ue&&(ue.textContent=`Deposit${n.quantity>1?` ×${Z}`:""}`)}};G.querySelectorAll("[data-split-qty]").forEach(le=>{le.addEventListener("click",()=>{pe(Number(le.dataset.splitQty))})}),G.querySelector("[data-close-tt]")?.addEventListener("click",()=>{fe.delete(n.id),I("inventory"),_e(e,s)}),G.querySelector("[data-tt-deposit]")?.addEventListener("click",()=>{fe.delete(n.id),Te.delete(`bag:${n.id}`),I("inventory"),s.send({type:"bank_deposit",itemId:n.id,quantity:Z})}),G.querySelector("[data-tt-shared-deposit]")?.addEventListener("click",()=>{fe.delete(n.id),Te.delete(`bag:${n.id}`),I("inventory"),s.send({type:"shared_bank_deposit",itemId:n.id,quantity:Z})}),G.querySelector("[data-tt-unlock], [data-tt-lock]")?.addEventListener("click",()=>{fe.delete(n.id),I("inventory"),s.send({type:"toggle_lock_item",itemId:n.id})})}})},u=t.inventory.filter(n=>H(n,!1)),a=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Your Backpack is empty.</p>':u.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No items match "${i(f.bagSearchQuery)}".</p>`:`<div class="compact-icon-grid bank-dual-grid">${u.map(n=>{const l=ne[n.rarity],v=st(n),E=!d&&fe.has(n.id),z=d?` • Transfer Fee ${nt(n,n.quantity)}g`:"";return`
                  <button
                    type="button"
                    class="compact-icon-tile${E?" is-bank-picked":""}${n.locked?" is-item-locked":""}"
                    data-bank-bag-tile="${n.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${l.color}"
                    style="border-color:${E?"#4ade80":l.color};"
                    title="${i(n.name)} • ${i(v.label)}${z}${n.locked?" (Locked)":""}"
                    aria-label="${i(n.name)} (${i(v.label)})"
                  >
                    <img src="${de(n.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${E?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                    ${n.locked?`<span class="compact-tile-lock" aria-hidden="true">${R("lock","px-icon-xs")}</span>`:""}
                    ${n.upgradeLevel>0?`<span class="compact-tile-upg">+${n.upgradeLevel}</span>`:""}
                    ${n.quantity>1?`<span class="compact-tile-qty">×${n.quantity}</span>`:Ge(n,t.classId,"is-br")}
                  </button>`}).join("")}</div>`,m=fe.size,_=S.size;e.innerHTML=`
      ${Q}
      <div class="bank-mode-strip">
        <span class="bank-mode-pill">${d?"Shared Vault Transfer":"Banking Mode"}</span>
        <span class="bank-mode-meta">${t.inventory.length}/${at} • ${d?`${R("coin","px-icon-xs")} ${t.gold}g (Fee per item)`:`${R("lock","px-icon-xs")} Locked kept safe`}</span>
      </div>
      <div class="bag-search-bar">
        <input
          id="bag-search-input"
          class="bag-search-input"
          type="text"
          placeholder="Search backpack..."
          value="${i(f.bagSearchQuery)}"
          aria-label="Search Backpack"
        />
        ${f.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
      </div>
      ${a}
      ${d?`<div class="bank-batch-bar">
               <span class="bank-batch-status">Tap any unlocked item to send to Account Shared Vault</span>
             </div>`:`<div class="bank-batch-bar">
               <span class="bank-batch-status">${m>0?`<strong>${m}</strong> selected`:"Tap 1 or multiple items"}</span>
               <div class="bank-batch-actions">
                 ${m>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-bank-clear">Clear</button>':""}
                 <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bag-deposit-selected" ${m===0?"disabled":""}>
                   ${m>0?`Deposit (${m})`:"Deposit Selected"}
                 </button>
                 <button type="button" class="btn-primary btn-xs" id="btn-bag-deposit-all" ${_===0?"disabled":""} title="Deposit all unlocked items from Backpack into Bank Vault">
                   Deposit All (${_})
                 </button>
               </div>
             </div>`}
    `,h(),De(e,"inventory");const q=e.querySelector("#bag-search-input");if(q?.addEventListener("input",()=>{const n=q.selectionStart??q.value.length;f.bagSearchQuery=q.value,I("inventory"),_e(e,s);const l=e.querySelector("#bag-search-input");l&&(l.focus(),l.setSelectionRange(n,n))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{f.bagSearchQuery="",I("inventory"),_e(e,s)}),e.querySelectorAll("[data-bank-bag-tile]").forEach(n=>{n.addEventListener("click",()=>{const l=n.dataset.bankBagTile,v=t.inventory.find(x=>x.id===l);if(!v)return;if(d||v.locked){f.activeEquipTooltipOwner==="inventory"&&f.activeEquipTooltipKey===`bank-bag:${l}`?I("inventory"):y(v,n);return}fe.has(l)?fe.delete(l):fe.add(l);const E=e.closest(".rpg-window-scroll"),z=E?.scrollTop??0;if(_e(e,s),E&&(E.scrollTop=z),fe.size===1){const[x]=Array.from(fe),W=t.inventory.find(Y=>Y.id===x),O=e.querySelector(`[data-bank-bag-tile="${x}"]`);W&&O&&y(W,O)}else I("inventory")})}),e.querySelector("#btn-bag-bank-clear")?.addEventListener("click",()=>{fe.clear(),I("inventory"),_e(e,s)}),e.querySelector("#btn-bag-deposit-selected")?.addEventListener("click",()=>{const n=Array.from(fe);n.length!==0&&(fe.clear(),I("inventory"),n.length===1?s.send({type:"bank_deposit",itemId:n[0]}):s.send({type:"bank_deposit_batch",itemIds:n}))}),e.querySelector("#btn-bag-deposit-all")?.addEventListener("click",()=>{fe.clear(),I("inventory"),s.send({type:"bank_deposit_all"})}),f.activeEquipTooltipOwner==="inventory"&&f.activeEquipTooltipKey?.startsWith("bank-bag:")){const n=f.activeEquipTooltipKey.slice(9),l=t.inventory.find(E=>E.id===n),v=l?e.querySelector(`[data-bank-bag-tile="${n}"]`):null;l&&v&&(d||l.locked||fe.size===1)?y(l,v):I("inventory")}return}if(o){const d=(a,m)=>{const _=ne[a.rarity],q=a.kind==="equipment"?Oe(a):{},n=a.kind==="equipment"?qe(q):i(a.description),l=a.quantity>1?` ×${a.quantity}`:"",v=a.upgradeLevel>0?` +${a.upgradeLevel}`:"",E=a.kind==="tool"?"Tool • Weapon":_.label,z=se[a.templateId],x=a.kind==="consumable"&&!!(z?.healHp||z?.healMp||z?.foodBuff),W=x&&c===a.templateId,O=x&&g===a.templateId,Y=a.reqStats??z?.reqStats,N=dt(t,a),re=N.ok&&a.kind==="equipment"&&Y?`<div class="item-req-line met">Req: ${$t.filter(ae=>(Y[ae]??0)>0).map(ae=>`${Y[ae]} ${kt[ae].label}`).join(" • ")} ✓</div>`:"",ce=N.ok?re:N.reasons.map(ae=>`<div class="item-req-line unmet">! ${i(ae)}</div>`).join(""),G=a.setId??z?.setId,Z=G?`<span class="set-tag-pill" style="color:${Ne[G].color}">${i(Ne[G].name)} Set</span>`:"",pe=_t(a),le=a.kind==="equipment"&&a.slot?et(t,q,a.slot,!0):"",ue=N.isEquippable,Se=`
        <div class="equip-tooltip-head">
          ${we(a.templateId,a.rarity,{upgradeLevel:a.upgradeLevel,quantity:a.quantity,compact:!0,viewerClassId:t.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${_.color}">${a.locked?`${R("lock","px-icon-xs")} `:""}${i(a.name)}${v}${l}</strong>
              <button type="button" class="equip-tooltip-close" data-close-bag-inspect="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${Ae(a,t)}
              <span class="item-rarity-pill" style="color:${_.color}">${E}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${n}</div>
        ${le}
        ${tt(a,!1)}
        ${ce}
        ${pe||Z?`<div class="item-meta-pills">${pe}${Z}</div>`:""}
        <div class="equip-tooltip-actions">
          ${us(a.templateId)?`<button type="button" class="btn-primary btn-xs bank-btn-emerald" data-stow-tool="${a.id}">To Tool Belt</button>`:""}
          ${ue?`<button type="button" class="btn-primary btn-xs${N.ok?"":" is-equip-blocked"}" data-equip="${a.id}">Equip</button>`:""}
          ${a.kind==="consumable"?`<button type="button" class="btn-primary btn-xs" data-use="${a.id}">Use</button>`:""}
          ${x?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${W?" is-bound":""}" data-bind-quick="0:${a.templateId}">${W?"Slot Q ✓":"Bind Q"}</button>`:""}
          ${x?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${O?" is-bound":""}" data-bind-quick="1:${a.templateId}">${O?"Slot E ✓":"Bind E"}</button>`:""}
          <button type="button" class="btn-secondary btn-xs btn-lock-item${a.locked?" is-locked":""}" data-toggle-lock="${a.id}" title="${a.locked?"Unlock item":"Lock item to prevent selling or trading"}">${a.locked?`${R("lock","px-icon-xs")} Locked`:`${R("unlock","px-icon-xs")} Lock`}</button>
          <button type="button" class="btn-danger btn-xs" data-sell="${a.id}" ${a.locked?'disabled title="Unlock item first"':""}>Sell (${a.sellValue+a.upgradeLevel*15}g)</button>
        </div>
      `;f.inspectedQuestPouchId=null,f.inspectedBagItemId=a.id,Pe({owner:"inventory",key:`bag:${a.id}`,anchorEl:m,html:Se,borderColor:_.color,preferredSide:"left",ariaLabel:a.name,bindEvents:ae=>{ae.querySelector("[data-close-bag-inspect]")?.addEventListener("click",()=>{I("inventory")}),ae.querySelector("[data-stow-tool]")?.addEventListener("click",()=>{I("inventory"),s.send({type:"tool_belt_stow",itemId:a.id})}),ae.querySelector("[data-equip]")?.addEventListener("click",()=>{const ge=dt(t,a);if(!ge.ok){$s(a,ge.reasons);return}I("inventory"),s.send({type:"equip_item",itemId:a.id})}),ae.querySelector("[data-use]")?.addEventListener("click",()=>{s.send({type:"use_item",itemId:a.id})}),ae.querySelectorAll("[data-bind-quick]").forEach(ge=>{ge.addEventListener("click",()=>{const[w,V]=ge.dataset.bindQuick.split(":"),B=Number(w),P=[...At(t)];(B===0||B===1)&&(P[B]=V,s.send({type:"set_quick_consumables",slots:P}))})}),ae.querySelector("[data-toggle-lock]")?.addEventListener("click",()=>{s.send({type:"toggle_lock_item",itemId:a.id})}),ae.querySelector("[data-sell]")?.addEventListener("click",()=>{I("inventory"),s.send({type:"sell_item",itemId:a.id})})}})},S=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${i(f.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${f.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(a=>{const m=a==="all"?"All":`${ne[a].label}+`;return`<button type="button" class="bag-rarity-pill${f.bagRarityFilter===a?" active":""}" data-bag-rarity-filter="${a}">${m}</button>`}).join("")}
        </div>
      </div>
    `,y=t.inventory.filter(a=>H(a,!0)),u=t.inventory.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">Your bag is empty.</p>':y.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:4px 0;">No backpack items match the current search or rarity filter.</p>':`<div class="compact-icon-grid">${y.map(a=>{const m=ne[a.rarity],_=se[a.templateId],q=st(a),n=a.kind==="consumable"&&!!(_?.healHp||_?.healMp||_?.foodBuff),l=n&&c===a.templateId?"Q":n&&g===a.templateId?"E":"",v=dt(t,a),E=v.isEquippable&&!v.ok,z=f.inspectedBagItemId===a.id&&f.activeEquipTooltipOwner==="inventory";return`
                  <button
                    type="button"
                    class="compact-icon-tile${z?" is-selected":""}${a.locked?" is-item-locked":""}"
                    data-inspect-bag="${a.id}"
                    data-tt-anchor="1"
                    data-tt-owner="inventory"
                    data-base-border-color="${m.color}"
                    style="border-color:${z?"#ffe07d":m.color};"
                    title="${i(a.name)} • ${i(q.label)}${a.locked?" (Locked)":""}"
                    aria-label="${i(a.name)} (${i(q.label)})"
                  >
                    <img src="${de(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${l?`<span class="compact-tile-key">${l}</span>`:E?'<span class="compact-tile-warn">!</span>':""}
                    ${a.locked?`<span class="compact-tile-lock" aria-hidden="true">${R("lock","px-icon-xs")}</span>`:""}
                    ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
                    ${a.quantity>1?`<span class="compact-tile-qty">×${a.quantity}</span>`:Ge(a,t.classId,"is-br")}
                  </button>`}).join("")}</div>`;if(e.innerHTML=`
      ${Q}
      <div class="compact-quick-bar">
        <div class="compact-quick-pill" title="${i(p?.name??c)}">
          <span class="quick-slot-key">Q</span>
          <img src="${de(c)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${C}</strong>
        </div>
        <div class="compact-quick-pill" title="${i(k?.name??g)}">
          <span class="quick-slot-key">E</span>
          <img src="${de(g)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
          <strong>×${$}</strong>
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
        ${S}
        ${vt(t)}
        ${u}
      </div>
    `,De(e,"inventory"),e.querySelectorAll("[data-inspect-bag]").forEach(a=>{a.addEventListener("click",()=>{const m=a.dataset.inspectBag;if(f.activeEquipTooltipOwner==="inventory"&&f.activeEquipTooltipKey===`bag:${m}`){I("inventory");return}const _=t.inventory.find(q=>q.id===m);_&&d(_,a)})}),f.activeEquipTooltipOwner==="inventory"&&f.inspectedBagItemId){const a=t.inventory.find(_=>_.id===f.inspectedBagItemId),m=a?e.querySelector(`[data-inspect-bag="${a.id}"]`):null;a&&m?d(a,m):I("inventory")}}else{const d=`
      <div class="bag-filter-controls">
        <div class="bag-search-bar">
          <input
            id="bag-search-input"
            class="bag-search-input"
            type="text"
            placeholder="Search backpack..."
            value="${i(f.bagSearchQuery)}"
            aria-label="Search Backpack"
          />
          ${f.bagSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bag-search-clear" aria-label="Clear search">✕</button>':""}
        </div>
        <div class="bag-rarity-pills" role="group" aria-label="Filter Backpack by Rarity">
          ${["all","uncommon","rare","epic"].map(u=>{const a=u==="all"?"All":`${ne[u].label}+`;return`<button type="button" class="bag-rarity-pill${f.bagRarityFilter===u?" active":""}" data-bag-rarity-filter="${u}">${a}</button>`}).join("")}
        </div>
      </div>
    `,S=t.inventory.filter(u=>H(u,!0)),y=t.inventory.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">Your bag is empty. Hunt monsters, fish at Mirrorlake Shores, or chop timber in Whisperwood Grove!</p>':S.length===0?'<p style="color: var(--ink-muted); font-size: 0.82rem;">No backpack items match the current search or rarity filter.</p>':S.map(u=>{const a=ne[u.rarity],m=u.kind==="equipment"?Oe(u):{},_=u.kind==="equipment"?qe(m):i(u.description),q=u.quantity>1?` ×${u.quantity}`:"",n=u.upgradeLevel>0?` +${u.upgradeLevel}`:"",l=u.kind==="tool"?"Tool • Weapon":a.label,v=se[u.templateId],E=u.kind==="consumable"&&!!(v?.healHp||v?.healMp||v?.foodBuff),z=E&&c===u.templateId,x=E&&g===u.templateId,W=u.reqStats??v?.reqStats,O=dt(t,u),Y=O.ok&&u.kind==="equipment"&&W?`<div class="item-req-line met">Req: ${$t.filter(le=>(W[le]??0)>0).map(le=>`${W[le]} ${kt[le].label}`).join(" • ")} ✓</div>`:"",N=O.ok?Y:O.reasons.map(le=>`<div class="item-req-line unmet">! ${i(le)}</div>`).join(""),re=u.setId??v?.setId,ce=re?`<span class="set-tag-pill" style="color:${Ne[re].color}">${i(Ne[re].name)} Set</span>`:"",G=_t(u),Z=u.kind==="equipment"&&u.slot?et(t,m,u.slot,!1):"",pe=O.isEquippable;return`
                  <div class="item-card item-card-with-sprite${u.locked?" item-card-locked":""}" style="border-color: ${a.color}44">
                    ${we(u.templateId,u.rarity,{upgradeLevel:u.upgradeLevel,quantity:u.quantity,viewerClassId:t.classId})}
                    <div class="item-card-content">
                      <div class="item-card-top">
                        <span class="item-name" style="color: ${a.color}">${u.locked?`${R("lock","px-icon-xs")} `:""}${i(u.name)}${n}${q}</span>
                        <span class="item-card-pills">
                          ${Ae(u,t)}
                          <span class="item-rarity-pill" style="color: ${a.color}">${l}</span>
                        </span>
                      </div>
                      <div class="item-stats-line">${_}</div>
                      ${Z}
                      ${tt(u)}
                      ${N}
                      ${G||ce?`<div class="item-meta-pills">${G}${ce}</div>`:""}
                      <div class="item-actions">
                        ${us(u.templateId)?`<button type="button" class="btn-primary bank-btn-emerald" data-stow-tool="${u.id}">To Tool Belt</button>`:""}
                        ${pe?`<button type="button" class="btn-secondary${O.ok?"":" is-equip-blocked"}" data-equip="${u.id}">Equip</button>`:""}
                        ${u.kind==="consumable"?`<button type="button" class="btn-secondary" data-use="${u.id}">Use</button>`:""}
                        ${E?`<button type="button" class="btn-secondary btn-bind-slot${z?" is-bound":""}" data-bind-quick="0:${u.templateId}">${z?"Slot Q ✓":"Bind Q"}</button>`:""}
                        ${E?`<button type="button" class="btn-secondary btn-bind-slot${x?" is-bound":""}" data-bind-quick="1:${u.templateId}">${x?"Slot E ✓":"Bind E"}</button>`:""}
                        <button type="button" class="btn-secondary btn-lock-item${u.locked?" is-locked":""}" data-toggle-lock="${u.id}" title="${u.locked?"Unlock item":"Lock item to protect from selling & trading"}">${u.locked?`${R("lock","px-icon-xs")} Locked`:`${R("unlock","px-icon-xs")} Lock`}</button>
                        <button type="button" class="btn-danger" data-sell="${u.id}" ${u.locked?'disabled title="Unlock item first"':""}>Sell (${u.sellValue+u.upgradeLevel*15}g)</button>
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
              <strong>${i(p?.name??c)}</strong>
              <span>Owned: ×${C}</span>
            </div>
          </div>
          <div class="quick-slot-chip">
            <span class="quick-slot-key">E</span>
            <img src="${de(g)}" alt="" class="item-sprite-img quick-slot-img" draggable="false" />
            <div class="quick-slot-meta">
              <strong>${i(k?.name??g)}</strong>
              <span>Owned: ×${$}</span>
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
        ${d}
        ${vt(t)}
        <div style="display:flex; flex-direction:column; gap:7px;">${y}</div>
      </div>
    `}h();const j=e.querySelector("#bag-search-input");j?.addEventListener("input",()=>{const d=j.selectionStart??j.value.length;f.bagSearchQuery=j.value,I("inventory"),_e(e,s);const S=e.querySelector("#bag-search-input");S&&(S.focus(),S.setSelectionRange(d,d))}),e.querySelector("#btn-bag-search-clear")?.addEventListener("click",()=>{f.bagSearchQuery="",I("inventory"),_e(e,s)}),e.querySelectorAll("[data-bag-rarity-filter]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.bagRarityFilter;S&&(f.bagRarityFilter=S,I("inventory"),_e(e,s))})}),St(e,s,()=>_e(e,s)),e.querySelectorAll("[data-stow-tool]").forEach(d=>{d.addEventListener("click",()=>s.send({type:"tool_belt_stow",itemId:d.dataset.stowTool}))}),e.querySelectorAll("[data-toggle-lock]").forEach(d=>{d.addEventListener("click",()=>s.send({type:"toggle_lock_item",itemId:d.dataset.toggleLock}))}),e.querySelectorAll("[data-equip]").forEach(d=>{d.addEventListener("click",()=>{const S=d.dataset.equip,y=t.inventory.find(u=>u.id===S);if(y){const u=dt(t,y);if(!u.ok){$s(y,u.reasons);return}}s.send({type:"equip_item",itemId:S})})}),e.querySelectorAll("[data-use]").forEach(d=>{d.addEventListener("click",()=>s.send({type:"use_item",itemId:d.dataset.use}))}),e.querySelectorAll("[data-bind-quick]").forEach(d=>{d.addEventListener("click",()=>{const[S,y]=d.dataset.bindQuick.split(":"),u=Number(S),a=[...At(t)];(u===0||u===1)&&(a[u]=y,s.send({type:"set_quick_consumables",slots:a}))})}),e.querySelectorAll("[data-sell]").forEach(d=>{d.addEventListener("click",()=>s.send({type:"sell_item",itemId:d.dataset.sell}))})}function zs(e,s){const{player:t,compactPhone:o}=s,r=[];for(const h of Object.values(t.equipment))h&&r.push({item:h,equipped:!0});for(const h of t.inventory)h.kind==="equipment"&&r.push({item:h,equipped:!1});const c=t.inventory.find(h=>h.templateId==="starlight_stone")?.quantity??0,g=t.inventory.find(h=>h.templateId==="safe_charm")?.quantity??0,p=r.find(h=>h.item.id===s.selectedForgeItemId)?.item??r[0]?.item??null,k=p?la(p.upgradeLevel):null,C=s.lastUpgradeResult?`<div class="forge-result ${s.lastUpgradeResult.success?"ok":"fail"}">${i(s.lastUpgradeResult.message)}</div>`:"",$=s.lastScrollResult?`<div class="forge-result ${s.lastScrollResult.success?"ok":"fail"}">${i(s.lastScrollResult.message)}</div>`:"";let L='<p style="color:var(--ink-muted); font-size:0.84rem;">No equipment found to upgrade.</p>',T="";if(p){const h=ne[p.rarity],H=Oe(p),j=k?Oe({...p,upgradeLevel:p.upgradeLevel+1}):H,d=se[p.templateId],S=typeof p.scrollSlotsRemaining=="number"?p.scrollSlotsRemaining:d?Es(d):5,y=p.scrollSuccesses??0,u=k!==null&&t.gold>=k.goldCost&&c>=k.stoneCost;L=`
      <div class="forge-panel">
        <div class="item-card-with-sprite" style="align-items:center;">
          ${we(p.templateId,p.rarity,{upgradeLevel:p.upgradeLevel,compact:o,viewerClassId:t.classId})}
          <div class="item-card-content">
            <div class="item-card-top">
              <span class="item-name" style="color:${h.color}; font-size:${o?"0.84rem":"0.95rem"};">
                ${i(p.name)} +${p.upgradeLevel} ${k?`→ +${k.targetLevel}`:"(MAX)"}
              </span>
              <span class="item-card-pills">
                ${Ae(p,t)}
                <span class="item-rarity-pill" style="color:${h.color}">${h.label}</span>
              </span>
            </div>
            <div class="item-stats-line"><strong>Current:</strong> ${qe(H)}</div>
            ${k?`<div class="item-stats-line" style="color:#8ae69a;"><strong>Next (+${k.targetLevel}):</strong> ${qe(j)}</div>`:""}
            ${p.slot&&t.equipment[p.slot]?.id!==p.id?et(t,H,p.slot,o):""}
            ${tt(p,o)}
            <div class="item-meta-pills" style="margin-top:3px;">
              <span class="scroll-slot-pill">Scroll Slots Left: ${S}${y>0?` • Passed ×${y}`:""}</span>
              ${p.imbuedRune?`<span class="rune-imbue-pill" style="border-color:${p.imbuedRune.color}; color:${p.imbuedRune.color};">◆ ${i(p.imbuedRune.name)} (${qe(p.imbuedRune.stats)})</span>`:""}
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
                  <input id="forge-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} ${g<1?"disabled":""} />
                  Use Warding Charm (${g} owned)
                </label>`:'<div style="font-size:0.72rem; color:#8ce09b;">Safe tier (+1 to +4): Failure will NOT downgrade.</div>'}
          <button id="btn-forge-upgrade" type="button" class="btn-primary" ${u?"":"disabled"}>
            Temper to +${k.targetLevel}
          </button>`:`<div style="color:var(--gold-bright); font-weight:700;">Max Enhancement (+${ia}) Achieved!</div>`}
        ${(()=>{const m=p.slot?t.equipment[p.slot]?.id===p.id:!1,_=p.rarity==="rare"||p.rarity==="epic"||p.rarity==="mythic",q=_&&t.gold>=Bt&&c>=1,n=m?null:na(p),l=!!(n&&!p.locked),v=Ke===p.id,E=t.skills?.runecrafting?.level??1,z=Object.values(ra).map(W=>{const O=t.inventory.find(N=>N.templateId===W.templateId)?.quantity??0,Y=O>0&&E>=W.reqRunecraftingLevel&&t.gold>=Tt;return`<button type="button" class="btn-secondary btn-xs" data-forge-imbue="${W.templateId}" ${Y?"":"disabled"} title="${i(W.summary)} • Requires Runecrafting Lv.${W.reqRunecraftingLevel} & ${Tt}g">
                ◆ ${i(W.name)} (×${O})
              </button>`}).join(""),x=n?`+${n.stones} Stone${n.stones===1?"":"s"}, +${n.essence} Essence, +${n.gold}g`:m?"Unequip to salvage Rare+ gear":"Requires Rare, Epic, or Mythic gear";return`
            <div style="border-top:1px solid rgba(255,215,130,0.16); padding-top:8px; margin-top:8px;">
              <div style="font-size:0.7rem; font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Skilling Gear Craft — Reforge, Rune Imbue &amp; Salvage</div>
              <div class="forge-endgame-row">
                <button type="button" class="btn-secondary btn-xs" id="btn-forge-reforge" ${q?"":"disabled"} title="Reroll Rare+ bonus affixes safely for 1 Stone + ${Bt}g (+35 Smithing XP)">
                  ${R("hammer","px-icon-xs")} Reforge (${Bt}g + 1 Stone)
                </button>
                <button type="button" class="${v?"btn-danger":"btn-secondary"} btn-xs" id="btn-forge-salvage" ${l?"":"disabled"} title="${i(x)}${p.locked?" (Unlock item first)":""}">
                  ${R("sparkle","px-icon-xs")} ${p.locked?"Locked (Salvage)":v&&n?`Confirm Salvage (${n.stones}S / ${n.essence}E / ${n.gold}g)`:n?`Salvage (+${n.stones} Stone, +${n.essence} Essence)`:"Salvage (Rare+ Bag Gear)"}
                </button>
                ${z}
              </div>
              <div style="font-size:0.65rem; color:var(--ink-muted); margin-top:4px;">
                ${_?"Reforge rerolls bonus stats safely.":"Reforge & Salvage require Rare+ gear."} ${i(x)}. Rune Imbues cost ${Tt}g + 1 Rune (RC Lv.3/5/8).
              </div>
            </div>`})()}
      </div>`;const a=(m,_)=>{const q=se[m],n=q?.scrollSpec;if(!q||!n)return;const l=t.inventory.find(W=>W.templateId===m)?.quantity??0,v=!n.targetSlots||(p.slot?n.targetSlots.includes(p.slot):!1),E=v&&S>0&&l>0,z=ne[q.defaultRarity??"common"];f.inspectedForgeScrollId=m;const x=`
        <div class="equip-tooltip-head">
          ${we(q.id,q.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${z.color}">${i(q.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill">${Math.round(n.successRate*100)}% Success</span>
              <span class="item-rarity-pill">Owned ×${l}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">${qe(n.stats)}${n.destroyOnFailChance?` • ${R("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
        ${v?"":`<div style="font-size:0.68rem; color:#fca5a5;">Only for ${n.targetSlots?.join("/")}</div>`}
        ${S<=0?'<div style="font-size:0.68rem; color:#fca5a5;">No scroll slots left on this item.</div>':""}
        <div class="equip-tooltip-actions">
          <button type="button" class="btn-primary btn-xs" data-tt-apply-scroll="${q.id}" ${E?"":"disabled"}>
            Apply Scroll
          </button>
        </div>`;Pe({owner:"forge",key:`forge-scroll:${m}`,anchorEl:_,html:x,borderColor:z.color,preferredSide:"right",ariaLabel:q.name,bindEvents:W=>{W.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("forge")}),W.querySelector("[data-tt-apply-scroll]")?.addEventListener("click",()=>{const O=e.querySelector("#scroll-charm-toggle");s.send({type:"apply_scroll",itemId:p.id,scrollTemplateId:m,useSafeCharm:!!(O?.checked??s.useSafeCharm)})})}})};if(o){const m=as.map(_=>{const q=se[_],n=q?.scrollSpec;if(!q||!n)return"";const l=t.inventory.find(x=>x.templateId===_)?.quantity??0,v=!n.targetSlots||(p.slot?n.targetSlots.includes(p.slot):!1),E=ne[q.defaultRarity??"common"],z=f.activeEquipTooltipOwner==="forge"&&f.inspectedForgeScrollId===_;return`
          <button
            type="button"
            class="compact-icon-tile${z?" is-selected":""}${!v||l===0?" is-dimmed":""}"
            data-inspect-scroll="${_}"
            data-tt-anchor="1"
            data-tt-owner="forge"
            data-base-border-color="${E.color}"
            style="border-color:${z?"#ffe07d":E.color};"
            title="${i(q.name)}"
          >
            <img src="${de(q.id)}" alt="" class="item-sprite-img" draggable="false" />
            <span class="compact-tile-upg">${Math.round(n.successRate*100)}%</span>
            <span class="compact-tile-qty">×${l}</span>
          </button>`}).join("");T=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${S} Left)</span>
            <span class="quick-slots-hint">Tap scroll to apply</span>
          </div>
          ${g>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Scrolls w/ Charm (${g})
                </label>`:""}
          <div class="compact-icon-grid">${m}</div>
        </div>`}else{const m=as.map(_=>{const q=se[_],n=q?.scrollSpec;if(!q||!n)return"";const l=t.inventory.find(x=>x.templateId===_)?.quantity??0,v=!n.targetSlots||(p.slot?n.targetSlots.includes(p.slot):!1),E=v&&S>0&&l>0,z=ne[q.defaultRarity??"common"];return`
          <div class="scroll-apply-card${v?"":" scroll-incompatible"}" style="border-color:${z.color}44;">
            ${we(q.id,q.defaultRarity??"common",{quantity:l>0?l:void 0,compact:!0})}
            <div class="scroll-apply-body">
              <div class="item-card-top">
                <strong style="color:${z.color}; font-size:0.77rem;">${i(q.name)}</strong>
                <span class="item-rarity-pill">${Math.round(n.successRate*100)}% • ×${l}</span>
              </div>
              <div class="item-stats-line">${qe(n.stats)}${n.destroyOnFailChance?` • ${R("warning","px-icon-xs")} 50% Boom on fail`:""}</div>
              ${v?"":`<div style="font-size:0.67rem; color:#fca5a5;">Only for ${n.targetSlots?.join("/")}</div>`}
            </div>
            <button type="button" class="btn-secondary btn-xs" data-apply-scroll="${_}" ${E?"":"disabled"}>
              Apply
            </button>
          </div>`}).join("");T=`
        <div class="forge-panel scroll-slotting-panel">
          <div class="quick-slots-head">
            <span class="section-heading" style="margin:0;">Scroll Slotting (${S} Slots Remaining)</span>
            <span class="quick-slots-hint">Buy scrolls at Quartermaster or loot bosses</span>
          </div>
          ${g>0?`<label class="forge-checkbox">
                  <input id="scroll-charm-toggle" type="checkbox" ${s.useSafeCharm?"checked":""} />
                  Protect Dark Chaos Scrolls with Warding Charm (${g} owned)
                </label>`:""}
          <div class="scroll-apply-grid">${m}</div>
        </div>`}e.__openForgeScrollTooltip=a}const J=`
    <div>
      <h3 class="section-heading">${o?`Pick Gear (${r.length})`:`Select Equipment (${r.length})`}</h3>
      <div class="compact-icon-grid">
        ${r.map(({item:h,equipped:H})=>{const j=ne[h.rarity],d=p?.id===h.id;return`
              <button
                type="button"
                class="compact-icon-tile${d?" is-selected":""}"
                data-pick-forge="${h.id}"
                style="border-color:${d?"#ffe07d":j.color};"
                title="${i(h.name)}${h.upgradeLevel>0?` +${h.upgradeLevel}`:""}${H?" (Equipped)":" (Bag)"}"
              >
                <img src="${de(h.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${H?'<span class="compact-tile-key">EQ</span>':""}
                ${h.upgradeLevel>0?`<span class="compact-tile-upg">+${h.upgradeLevel}</span>`:""}
                ${Ge(h,t.classId,"is-br")}
              </button>`}).join("")}
      </div>
    </div>`;e.innerHTML=`
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; color:var(--ink-muted);">
      <span>Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
      <span>Stones: <strong style="color:#6fe6ff">${c}</strong></span>
      <span>Charms: <strong style="color:#8ae69a">${g}</strong></span>
    </div>
    ${C}
    ${$}
    ${J}
    ${L}
    ${T}
  `,De(e,"forge");const F=e.querySelector("#forge-charm-toggle"),U=e.querySelector("#scroll-charm-toggle");F?.addEventListener("change",()=>s.onToggleSafeCharm(F.checked)),U?.addEventListener("change",()=>s.onToggleSafeCharm(U.checked)),e.querySelector("#btn-forge-upgrade")?.addEventListener("click",()=>{p&&s.send({type:"upgrade_item",itemId:p.id,useSafeCharm:!!(F?.checked??s.useSafeCharm)})}),e.querySelector("#btn-forge-reforge")?.addEventListener("click",()=>{p&&(Ke=null,s.send({type:"forge_reforge_item",itemId:p.id}))}),e.querySelector("#btn-forge-salvage")?.addEventListener("click",()=>{if(p){if(Ke!==p.id){Ke=p.id,zs(e,s);return}Ke=null,s.send({type:"forge_salvage_item",itemId:p.id})}}),e.querySelectorAll("[data-forge-imbue]").forEach(h=>{h.addEventListener("click",()=>{if(!p)return;Ke=null;const H=h.dataset.forgeImbue;H&&s.send({type:"forge_imbue_rune",itemId:p.id,runeTemplateId:H})})});const Q=e.__openForgeScrollTooltip;if(e.querySelectorAll("[data-inspect-scroll]").forEach(h=>{h.addEventListener("click",()=>{const H=h.dataset.inspectScroll;f.activeEquipTooltipOwner==="forge"&&f.activeEquipTooltipKey===`forge-scroll:${H}`?I("forge"):Q?.(H,h)})}),e.querySelectorAll("[data-apply-scroll]").forEach(h=>{h.addEventListener("click",()=>{if(!p)return;const H=h.dataset.applyScroll;H&&s.send({type:"apply_scroll",itemId:p.id,scrollTemplateId:H,useSafeCharm:!!(U?.checked??s.useSafeCharm)})})}),e.querySelectorAll("[data-pick-forge]").forEach(h=>{h.addEventListener("click",()=>{Ke=null,I("forge"),s.onSelectForgeItem(h.dataset.pickForge)})}),o&&f.activeEquipTooltipOwner==="forge"&&f.inspectedForgeScrollId&&Q){const h=e.querySelector(`[data-inspect-scroll="${f.inspectedForgeScrollId}"]`);h?Q(f.inspectedForgeScrollId,h):I("forge")}}const wt={knight:{npcId:"npc_instructor_knight",name:"Sir Gareth (Knight Master)",shortName:"Sir Gareth",hall:"Knight Fortress"},wizard:{npcId:"npc_instructor_wizard",name:"Archmage Selene (Wizard Master)",shortName:"Archmage Selene",hall:"Arcane Tower"},ranger:{npcId:"npc_instructor_ranger",name:"Huntmaster Cael (Bowman Master)",shortName:"Huntmaster Cael",hall:"Archery Tower"}},ut='<span class="ability-tree-tier-lock-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="7.2" width="9" height="6.8" rx="1.5"/><path d="M5.5 7.2V5.2a2.5 2.5 0 0 1 5 0v2"/></svg></span>';function Xt(e,s){const{player:t,compactPhone:o,abilitiesTab:r}=s,c=rt[t.classId],g=wt[t.classId],p=mt(t),k=t.subClass?Be[t.subClass]:null,C=Math.max(0,Math.floor(t.unspentSp??0)),$=`
    <div class="talents-tabs" role="tablist" aria-label="Abilities Tabs">
      <button type="button" role="tab" class="talents-tab-btn${r==="bars"?" active":""}" data-abilities-tab="bars" id="tab-abilities-bars">
        Abilities &amp; Bars
      </button>
      <button type="button" role="tab" class="talents-tab-btn${r==="tree"?" active":""}" data-abilities-tab="tree" id="tab-abilities-tree">
        Ability Tree${C>0?` <span class="tab-badge">${C}</span>`:""}
      </button>
    </div>
  `;if(r==="tree"){to(e,s,$);return}f.activeEquipTooltipOwner==="spells"&&f.activeEquipTooltipKey?.startsWith("tree-node:")&&I("spells");const L=Xs(),T=Ts(t.classId),J=Zs(t.classId,t.subClass),F=[...L,...T,...J],U=ea(t),Q=ta(t),h=sa(t),H=aa(t),j=Q?Q.id:U.id,d=H?He(H.id)??Ze(h.id):Ze(h.id),S=H?H.name:h.name,y=Gt(t.classId,t.subClass),u=Ha(t),a=Math.max(0,Math.min(u.length-1,t.activeActionBar??0)),m=Math.max(0,Math.min(u.length-1,s.selectedActionBarIdx)),_=Math.max(0,Math.min(2,s.selectedActionSlotIdx)),q=Array.isArray(t.movementSlots)?[t.movementSlots[0]??"",t.movementSlots[1]??""]:oa(t.classId,t.level,t.subClass,p),n=s.selectedMovementSlotIdx===0||s.selectedMovementSlotIdx===1?s.selectedMovementSlotIdx:null,l=n!==null,v=!l&&!!f.selectingMainAttackSlot,E=l?q[n]:u[m]?.[_]??"",z=w=>{const V=w.jobTier??(w.classId==="beginner"?0:w.requiredSubClass?2:1);return V===1&&p<1?`1st Job (${c.name}) • Lv.${w.unlockLevel}`:V===2&&!t.subClass?`2nd Job • Lv.${me}`:w.requiredSubClass&&w.requiredSubClass!==t.subClass?`${Be[w.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${w.unlockLevel}`},x=w=>w.jobTier===1&&p<1?`1st Job (${c.name}) • Lv.${w.unlockLevel}`:w.jobTier===2&&!t.subClass?`2nd Job • Lv.${me}`:w.requiredSubClass&&w.requiredSubClass!==t.subClass?`${Be[w.requiredSubClass].name} 2nd Job`:`Unlocks Lv.${w.unlockLevel}`,W=w=>w===0?"Starter":w===1?"1st Job":"2nd Job",O=w=>ct(w)?'<span class="spell-role-tag tag-move">Move Slot</span>':w.isSpammable?'<span class="spell-role-tag tag-spam">SPAM</span>':w.kind==="party_buff"?'<span class="spell-role-tag tag-party">Party Buff</span>':w.kind==="aura_circle"?'<span class="spell-role-tag tag-circle">Ground Aura</span>':w.kind==="self_buff"?'<span class="spell-role-tag tag-self">Self Buff</span>':"",Y=w=>w.requiredSubClass?`<span class="spell-role-tag tag-job" style="border-color:${Be[w.requiredSubClass].color}88; color:${Be[w.requiredSubClass].color}">${i(Be[w.requiredSubClass].name)}</span>`:"",N=[{key:"starter",title:"Starter Abilities",subtitle:"Beginner • Lv.1–9",accent:"#d6cbb5",statusHtml:'<span class="ab-job-pill is-unlocked">Unlocked</span>',basicAttacks:y.filter(w=>w.jobTier===0),spells:L},{key:"job1",title:`1st Job — ${c.name}`,subtitle:`Lv.${$e}–29`,accent:c.accentColor,statusHtml:p>=1?'<span class="ab-job-pill is-unlocked">Active Job</span>':t.level>=$e?`<span class="ab-job-pill is-ready-instructor" title="Visit ${i(g.name)} inside Valenhold's ${i(g.hall)} to advance!">Visit ${i(g.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${$e} Required</span>`,basicAttacks:y.filter(w=>w.jobTier===1),spells:T},{key:"job2",title:`2nd Job — ${k?k.name:"Specialization"}`,subtitle:`Lv.${me}+`,accent:k?k.color:"#facc15",statusHtml:k?'<span class="ab-job-pill is-unlocked">Mastered</span>':p>=1&&t.level>=me?`<span class="ab-job-pill is-ready-instructor" title="Visit ${i(g.name)} inside Valenhold's ${i(g.hall)} to choose your 2nd Job!">Visit ${i(g.shortName)}</span>`:`<span class="ab-job-pill is-locked">Lv.${me} Required</span>`,basicAttacks:y.filter(w=>w.jobTier===2),spells:J}],re=(_+1)%3,ce=u.map((w,V)=>{const B=!l&&V===m,P=V===a,te=(s.actionBarNames?.[V]??"").trim(),A=te?`${V+1}·${te}`:`Bar ${V+1}`;return`
        <button
          type="button"
          class="ab-dock-tab${B?" is-selected":""}"
          data-select-bar-tab="${V}"
          title="${P?"Currently active in combat":`Edit Bar ${V+1}`}"
        >
          ${P?'<span class="ab-dock-tab-dot" aria-hidden="true"></span>':""}
          <span>${i(A)}</span>
        </button>`}).join(""),G=u[m]??["","",""],Z=`
    <button
      type="button"
      class="ab-dock-slot is-main-slot${v?" selected":""}"
      data-select-main-slot="1"
      title="Big Red Main Attack Button — tap to slot any Basic Attack or Attack Ability!"
    >
      <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${d.bg2}, ${d.bg} 82%); border-color:${d.rim}; color:${d.fg};">${d.iconSvg}</span>
      <span class="ab-dock-slot-meta">
        <span class="ab-dock-slot-tag">MAIN</span>
        <strong class="ab-dock-slot-name">${i(d.short)}</strong>
      </span>
    </button>
  `,pe=[0,1,2].map(w=>{const V=G[w]??"",B=He(V),P=!v&&!l&&w===_,te=B?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${B.bg2}, ${B.bg} 82%); border-color:${B.rim}; color:${B.fg};">${B.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${b.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot${P?" selected":""}"
          data-select-slot="${m}:${w}"
        >
          ${te}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">S${w+1}</span>
            <strong class="ab-dock-slot-name">${B?i(B.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),le=[0,1].map(w=>{const V=q[w]??"",B=He(V),P=n===w,te=B?`<span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${B.bg2}, ${B.bg} 82%); border-color:${B.rim}; color:${B.fg};">${B.iconSvg}</span>`:`<span class="ab-editor-orb ab-editor-orb-empty">${b.plus}</span>`;return`
        <button
          type="button"
          class="ab-dock-slot is-move-slot${P?" selected":""}"
          data-select-move-slot="${w}"
          title="Dedicated Right-Side Movement Slot ${w+1} (stays active across all bars!)"
        >
          ${te}
          <span class="ab-dock-slot-meta">
            <span class="ab-dock-slot-tag">M${w+1}</span>
            <strong class="ab-dock-slot-name">${B?i(B.short):"Empty"}</strong>
          </span>
        </button>`}).join(""),ue=(s.actionBarNames?.[m]??"").trim(),Se=`
    <div class="ab-bars-sticky">
      <div class="ab-dock-bar-tabs">
        ${ce}
        ${u.length<ts?'<button type="button" id="btn-add-action-bar" class="ab-dock-tab ab-dock-tab-add" title="Add Action Bar">+</button>':""}
        <span class="ab-dock-tab-actions">
          ${!l&&m!==a?`<button type="button" class="ab-mini-btn" data-activate-bar="${m}">Use</button>`:""}
          ${!v&&!l?`<button type="button" class="ab-mini-btn" id="btn-swap-action-slot" title="Swap Slot ${_+1} with Slot ${re+1}">⇄</button>`:""}
          ${l&&E?`<button type="button" class="ab-remove-btn" data-clear-move-slot="${n}" title="Clear Movement Slot ${n+1}">Clear</button>`:!v&&!l&&E?'<button type="button" class="ab-remove-btn" data-bind-entry="" title="Clear selected slot">Clear</button>':""}
          ${!l&&u.length>1?`<button type="button" class="ab-remove-btn" data-remove-bar="${m}" title="Remove Bar ${m+1}">✕</button>`:""}
        </span>
      </div>
      <div class="ab-dock-slots-row">
        ${Z}
        ${pe}
      </div>
      <div class="ab-dock-move-row" aria-label="Dedicated Right-Side Movement Slots">
        <span class="ab-dock-move-label" title="Always stays to the right of Main Attack when swapping bars">MOVE</span>
        ${le}
      </div>
    </div>
  `,ae=Ra();if(o){const w=(P,te)=>{const A=P.startsWith("basic:")?Ms[P.slice(6)]??null:null,D=A?null:F.find(ie=>ie.id===P)??null,X=!A&&!D?ae.find(ie=>ie.id===P)??null:null;if(!A&&!D&&!X)return;f.inspectedSpellEntryId=P;let oe="",be="#e5b864",ve="Ability Details";if(A){const ie=Mt(t,A),ee=Ze(A.id),K=j===A.id;be=K?"#4ade80":ee.rim,ve=A.name,oe=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${ie?ee.rim:"var(--ink-muted)"}">${i(A.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="spell-role-tag tag-main-atk">Main Attack</span>
                <span class="item-rarity-pill">Range ${A.range}t • ${Math.round(A.powerMultiplier*100)}%</span>
                ${Y(A)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${i(A.description)}</div>
          <div class="equip-tooltip-actions">
            ${K?'<span class="skill-node-state state-active">ACTIVE ON MAIN BUTTON ✓</span>':ie?`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${A.id}">Set on Main Button</button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${i(x(A))}</span>`}
          </div>`}else if(D){const ie=Et(t,D),ee=He(D.id),K=La(t,D),Ce=K.requirement==="none"?`<span class="spell-role-tag tag-unarmed-ok">${i(K.shortBadge)}</span>`:`<span class="spell-role-tag ${K.ok?"tag-weapon":"tag-weapon-missing"}">${K.ok?i(K.shortBadge):`Needs ${i(K.shortBadge)}`}</span>`,Re=!v&&!l&&E===D.id,ke=ss(D),Fe=ct(D),Je=j===D.id,Me=n??0,Le=q[Me]===D.id;be=Je?"#4ade80":Le?"#5eead4":ee.rim,ve=D.name;const qt=D.cooldownMs<1e3?`${(D.cooldownMs/1e3).toFixed(2)}s`:`${(D.cooldownMs/1e3).toFixed(1)}s`;oe=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${ee.bg2}, ${ee.bg} 82%); border-color:${ee.rim}; color:${ee.fg};">${ee.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${ie?ee.rim:"var(--ink-muted)"}">${i(D.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">${D.mpCost} MP • ${qt}</span>
                ${Ce}${Y(D)}${O(D)}
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${i(D.description)}${!K.ok&&K.missingHint?`<div style="margin-top:4px; color:#fca5a5; font-weight:700;">${i(K.missingHint)}</div>`:""}</div>
          <div class="equip-tooltip-actions" style="display:flex; gap:6px; flex-wrap:wrap;">
            ${ie?`${Fe?`<button type="button" class="${l?"btn-primary":"btn-secondary"} btn-xs" data-tt-bind-move="${Me}:${D.id}">
                           ${Le?`On Move ${Me+1} ✓`:`Bind Move ${Me+1}`}
                         </button>`:l?'<span class="item-rarity-pill" style="color:#99f6e4;">Movement abilities only for M1/M2</span>':""}${ke?Je?'<span class="skill-node-state state-active">ON MAIN ✓</span>':`<button type="button" class="btn-primary btn-xs" data-tt-set-basic="${D.id}">Set as Main</button>`:""}
                   <button type="button" class="${ke&&v||Fe&&l?"btn-secondary":"btn-primary"} btn-xs" data-tt-bind-entry="${D.id}">
                     ${Re?`On Bar ${m+1} · S${_+1} ✓`:`Bind Bar ${m+1} · S${_+1}`}
                   </button>`:`<span class="item-rarity-pill" style="color:#fca5a5;">${i(z(D))}</span>`}
          </div>`}else if(X){const ie=X.itemId?Nt(t,X.itemId):0,ee=X.itemId?se[X.itemId]:void 0,K=!l&&E===X.id;be=X.rim,ve=X.name,oe=`
          <div class="equip-tooltip-head">
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${X.rim}">${i(X.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="item-rarity-pill">Owned ×${ie}</span>
              </div>
            </div>
          </div>
          <div class="equip-tooltip-stats">${i(ee?.description??"Consumable item")}</div>
          <div class="equip-tooltip-actions">
            <button type="button" class="btn-primary btn-xs" data-tt-bind-entry="${X.id}">
              ${K?"Bound Here ✓":`Bind to Bar ${m+1} · Slot ${_+1}`}
            </button>
          </div>`}Pe({owner:"spells",key:`spell:${P}`,anchorEl:te,html:oe,borderColor:be,preferredSide:"right",ariaLabel:ve,bindEvents:ie=>{ie.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("spells")}),ie.querySelector("[data-tt-set-basic]")?.addEventListener("click",()=>{const ee=ie.querySelector("[data-tt-set-basic]")?.dataset.ttSetBasic;ee&&(s.send({type:"set_basic_attack",attackId:ee}),I("spells"))}),ie.querySelector("[data-tt-bind-move]")?.addEventListener("click",()=>{const ee=ie.querySelector("[data-tt-bind-move]")?.dataset.ttBindMove??"",[K,Ce]=ee.split(":"),Re=Number(K)===1?1:0;if(Ce){const ke=[q[0],q[1]];ke[Re]=Ce,s.send({type:"set_movement_slots",movementSlots:ke}),I("spells")}}),ie.querySelector("[data-tt-bind-entry]")?.addEventListener("click",()=>{f.selectingMainAttackSlot=!1,s.onSelectMovementSlot?.(null);const ee=u.map(K=>[...K]);if(ee[m][_]=P,s.send({type:"set_action_bars",actionBars:ee,activeActionBar:a}),I("spells"),P){const K=ee[m].findIndex((Ce,Re)=>!Ce&&Re!==_);K!==-1&&s.onSelectActionSlot(m,K)}})}})},V=N.map(P=>{const te=P.basicAttacks.map(D=>{const X=Mt(t,D),oe=Ze(D.id),be=j===D.id,ve=`basic:${D.id}`;return`
              <button
                type="button"
                class="compact-orb-tile is-basic-attack${f.activeEquipTooltipOwner==="spells"&&f.inspectedSpellEntryId===ve?" is-selected":""}${be?" is-bound":""}${!X||l?" is-dimmed":""}"
                data-inspect-spell="${ve}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${i(D.name)} (Main Attack)"
              >
                <span class="compact-orb-main-tag">MAIN</span>
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${oe.bg2}, ${oe.bg} 82%); border-color:${oe.rim}; color:${oe.fg};">${oe.iconSvg}</span>
                <span class="compact-orb-label">${i(oe.short)}</span>
                <span class="compact-orb-sub">${be?"Active":X?`${D.range}t`:`Lv${D.unlockLevel}`}</span>
              </button>`}).join(""),A=P.spells.map(D=>{const X=Et(t,D),oe=He(D.id),be=j===D.id,ve=q.indexOf(D.id),ie=!v&&E===D.id,ee=f.activeEquipTooltipOwner==="spells"&&f.inspectedSpellEntryId===D.id,K=!X||l&&!ct(D);return`
              <button
                type="button"
                class="compact-orb-tile${ee?" is-selected":""}${ie||be||ve!==-1?" is-bound":""}${K?" is-dimmed":""}"
                data-inspect-spell="${D.id}"
                data-tt-anchor="1"
                data-tt-owner="spells"
                title="${i(D.name)}"
              >
                ${be?'<span class="compact-orb-main-tag">MAIN</span>':ve!==-1?`<span class="compact-orb-main-tag" style="background:#0f766e;color:#ccfbf1;">M${ve+1}</span>`:ct(D)?'<span class="compact-orb-main-tag" style="background:#115e59;color:#99f6e4;">MOVE</span>':D.isSpammable?'<span class="compact-orb-main-tag" style="background:#0369a1;color:#e0f2fe;">SPAM</span>':""}
                <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${oe.bg2}, ${oe.bg} 82%); border-color:${oe.rim}; color:${oe.fg};">${oe.iconSvg}</span>
                <span class="compact-orb-label">${i(oe.short)}</span>
                <span class="compact-orb-sub">${be?"Main":ve!==-1?`Move ${ve+1}`:X?`${D.mpCost}m`:`Lv${D.unlockLevel}`}</span>
              </button>`}).join("");return`
          <div class="ab-job-section" data-job-section="${P.key}">
            <div class="ab-job-section-head" style="border-left-color:${P.accent};">
              <div>
                <strong style="color:${P.accent}">${i(P.title)}</strong>
                <span class="ab-job-section-sub">${i(P.subtitle)}</span>
              </div>
              ${P.statusHtml}
            </div>
            <div class="compact-orb-grid">${te}${A}</div>
          </div>`}).join(""),B=ae.map(P=>{const te=P.itemId?Nt(t,P.itemId):0,A=!v&&!l&&E===P.id;return`
          <button
            type="button"
            class="compact-orb-tile${f.activeEquipTooltipOwner==="spells"&&f.inspectedSpellEntryId===P.id?" is-selected":""}${A?" is-bound":""}${te===0||l?" is-dimmed":""}"
            data-inspect-spell="${P.id}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            title="${i(P.name)}"
          >
            <span class="ab-editor-orb compact-orb-sm" style="background:radial-gradient(circle at 30% 25%, ${P.bg2}, ${P.bg} 82%); border-color:${P.rim}; color:${P.fg};">${P.iconSvg}</span>
            <span class="compact-orb-label">${i(P.short)}</span>
            <span class="compact-orb-sub">×${te}</span>
          </button>`}).join("");if(e.innerHTML=`
      ${$}
      ${Se}
      <div class="compact-inspector-hint">
        ${l?`Editing <strong>MOVE SLOT ${n+1}</strong> (movement abilities only) — tap a teal <strong>MOVE</strong> ability below to bind.`:v?`Editing <strong>MAIN BUTTON</strong> (${i(S)}) — tap any Main Attack or offensive ability below to swap.`:`Editing <strong>Bar ${m+1} · Slot ${_+1}</strong> — tap any orb to inspect, set as Main, or bind.`}
      </div>
      ${V}
      <div class="ab-job-section" data-job-section="consumables">
        <div class="ab-job-section-head" style="border-left-color:#f5b041;">
          <div>
            <strong style="color:#f5b041">Consumables</strong>
            <span class="ab-job-section-sub">Optional Action Bar Bind</span>
          </div>
        </div>
        <div class="compact-orb-grid">${B}</div>
      </div>
    `,De(e,"spells"),e.querySelectorAll("[data-inspect-spell]").forEach(P=>{P.addEventListener("click",()=>{const te=P.dataset.inspectSpell;f.activeEquipTooltipOwner==="spells"&&f.activeEquipTooltipKey===`spell:${te}`?I("spells"):w(te,P)})}),f.activeEquipTooltipOwner==="spells"&&f.inspectedSpellEntryId){const P=e.querySelector(`[data-inspect-spell="${f.inspectedSpellEntryId}"]`);P?w(f.inspectedSpellEntryId,P):I("spells")}}else{const w=N.map(B=>{const P=B.basicAttacks.map(A=>{const D=Mt(t,A),X=Ze(A.id),oe=j===A.id,be=D?oe?"Active Main Button ✓":`Set Main • Range ${A.range}t`:x(A);return`
              <button
                type="button"
                class="ab-palette-card ab-basic-attack-card${oe?" bound-here":""}${!D||l?" locked":""}"
                data-set-basic-attack="${A.id}"
                ${D&&!oe&&!l?"":"disabled"}
              >
                <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                <span class="ab-palette-body">
                  <span class="ab-palette-top">
                    <strong style="color:${D?X.rim:"var(--ink-muted)"}">${i(A.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> ${Y(A)}</strong>
                    <span class="item-rarity-pill">${i(be)}</span>
                  </span>
                  <span class="ab-palette-desc">${i(A.description)}</span>
                </span>
              </button>
            `}).join(""),te=B.spells.map(A=>{const D=Et(t,A),X=He(A.id),oe=!v&&!l&&E===A.id,be=j===A.id,ve=ss(A),ie=ct(A),ee=q.indexOf(A.id),K=n??0,Ce=l&&q[n]===A.id,Re=!oe&&u.some(Le=>Le.includes(A.id)),ke=A.cooldownMs<1e3?`${(A.cooldownMs/1e3).toFixed(2)}s`:`${(A.cooldownMs/1e3).toFixed(1)}s`,Fe=D?be?"On Main Button ✓":ee!==-1?`On Move ${ee+1} ✓`:oe?"Bound Here":Re?"Bound":`${A.mpCost} MP • ${ke}`:z(A),Je=l&&ie?`data-bind-move-entry="${n}:${A.id}"`:v&&ve?`data-set-basic-attack="${A.id}"`:`data-bind-entry="${A.id}"`,Me=!D||l&&!ie;return`
              <div class="ab-palette-card-wrap">
                <button
                  type="button"
                  class="ab-palette-card${oe||Ce||v&&be?" bound-here":""}${Me?" locked":""}"
                  ${Je}
                  ${Me?"disabled":""}
                >
                  <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${X.bg2}, ${X.bg} 82%); border-color:${X.rim}; color:${X.fg};">${X.iconSvg}</span>
                  <span class="ab-palette-body">
                    <span class="ab-palette-top">
                      <strong style="color:${D?X.rim:"var(--ink-muted)"}">${i(A.name)} ${Y(A)}${O(A)}</strong>
                      <span class="item-rarity-pill">${i(Fe)}</span>
                    </span>
                    <span class="ab-palette-desc">${i(A.description)}</span>
                  </span>
                </button>
                ${D&&ie?`<button type="button" class="ab-set-main-mini${q[K]===A.id?" is-active":""}" data-bind-move-entry="${K}:${A.id}" ${q[K]===A.id?"disabled":""}>${q[K]===A.id?`M${K+1} ✓`:`Set M${K+1}`}</button>`:D&&ve?`<button type="button" class="ab-set-main-mini${be?" is-active":""}" data-set-basic-attack="${A.id}" ${be?"disabled":""}>${be?"Main ✓":"Set Main"}</button>`:""}
              </div>
            `}).join("");return`
          <div class="ab-job-section" data-job-section="${B.key}">
            <div class="ab-job-section-head" style="border-left-color:${B.accent};">
              <div>
                <strong style="color:${B.accent}">${i(B.title)}</strong>
                <span class="ab-job-section-sub">${i(B.subtitle)}</span>
              </div>
              ${B.statusHtml}
            </div>
            <div class="ab-palette-list">${P}${te}</div>
          </div>`}).join(""),V=ae.map(B=>{const P=B.itemId?Nt(t,B.itemId):0,te=B.itemId?se[B.itemId]:void 0;return`
          <button
            type="button"
            class="ab-palette-card ab-palette-compact${!v&&!l&&E===B.id?" bound-here":""}${l?" locked":""}"
            data-bind-entry="${B.id}"
            ${l?"disabled":""}
          >
            <span class="ab-editor-orb" style="background:radial-gradient(circle at 30% 25%, ${B.bg2}, ${B.bg} 82%); border-color:${B.rim}; color:${B.fg};">${B.iconSvg}</span>
            <span class="ab-palette-body">
              <span class="ab-palette-top">
                <strong style="color:${B.rim}">${i(B.name)}</strong>
                <span class="item-rarity-pill">×${P}</span>
              </span>
              <span class="ab-palette-desc">${i(te?.description??"Consumable item")}</span>
            </span>
          </button>
        `}).join("");e.innerHTML=`
      ${$}
      ${Se}
      <div class="ab-palette-section">
        <div class="ab-palette-header">
          <h3 class="section-heading">
            ${l?`Bind Movement Slot M${n+1} (Movement Abilities Only)`:v?`Set Main Attack Button (Active: ${i(S)} • ${W(U.jobTier)})`:`Bind to Bar ${m+1} · Slot ${_+1}`}
          </h3>
          <div style="display:flex; gap:6px; align-items:center;">
            <input
              type="text"
              class="ab-bar-name-input"
              data-bar-name="${m}"
              maxlength="12"
              placeholder="Name Bar ${m+1}..."
              value="${i(ue)}"
              aria-label="Label for Action Bar ${m+1}"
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
          <div class="ab-palette-grid">${V}</div>
        </div>
      </div>
    `}e.querySelectorAll("[data-abilities-tab]").forEach(w=>{w.addEventListener("click",()=>{I("spells");const V=w.dataset.abilitiesTab;V&&s.onSetAbilitiesTab(V)})}),e.querySelectorAll("[data-select-bar-tab]").forEach(w=>{w.addEventListener("click",()=>{const V=Number(w.dataset.selectBarTab);f.selectingMainAttackSlot=!1,s.onSelectActionSlot(V,_)})}),e.querySelector("[data-select-main-slot]")?.addEventListener("click",()=>{f.selectingMainAttackSlot=!0,s.onSelectMovementSlot?.(null),I("spells"),Xt(e,s)}),e.querySelectorAll("[data-select-slot]").forEach(w=>{w.addEventListener("click",()=>{f.selectingMainAttackSlot=!1;const[V,B]=w.dataset.selectSlot.split(":").map(Number);s.onSelectActionSlot(V,B)})}),e.querySelectorAll("[data-select-move-slot]").forEach(w=>{w.addEventListener("click",()=>{f.selectingMainAttackSlot=!1,I("spells");const V=Number(w.dataset.selectMoveSlot)===1?1:0;s.onSelectMovementSlot?.(V)})}),e.querySelectorAll("[data-clear-move-slot]").forEach(w=>{w.addEventListener("click",()=>{const V=Number(w.dataset.clearMoveSlot)===1?1:0,B=[q[0],q[1]];B[V]="",s.send({type:"set_movement_slots",movementSlots:B})})}),e.querySelectorAll("[data-bind-move-entry]").forEach(w=>{w.addEventListener("click",()=>{const V=w.dataset.bindMoveEntry??"",[B,P]=V.split(":"),te=Number(B)===1?1:0;if(P){const A=[q[0],q[1]];A[te]=P,s.send({type:"set_movement_slots",movementSlots:A})}})}),e.querySelectorAll("[data-activate-bar]").forEach(w=>{w.addEventListener("click",()=>{const V=Number(w.dataset.activateBar);f.selectingMainAttackSlot=!1,s.onSelectActionSlot(V,0),s.send({type:"set_active_action_bar",index:V})})}),e.querySelector("#btn-add-action-bar")?.addEventListener("click",()=>{if(u.length>=ts)return;f.selectingMainAttackSlot=!1;const w=[...u.map(B=>[...B]),["","",""]],V=w.length-1;s.onSelectActionSlot(V,0),s.send({type:"set_action_bars",actionBars:w,activeActionBar:a})}),e.querySelector("#btn-swap-action-slot")?.addEventListener("click",()=>{const w=(_+1)%3,V=u.map(P=>[...P]),B=V[m][_];V[m][_]=V[m][w],V[m][w]=B,s.onSelectActionSlot(m,w),s.send({type:"set_action_bars",actionBars:V,activeActionBar:a})}),e.querySelectorAll("[data-remove-bar]").forEach(w=>{w.addEventListener("click",()=>{if(u.length<=1)return;const V=Number(w.dataset.removeBar),B=u.map(te=>[...te]).filter((te,A)=>A!==V),P=Math.min(a,B.length-1);s.onSelectActionSlot(Math.min(m,B.length-1),_),s.send({type:"set_action_bars",actionBars:B,activeActionBar:P})})}),e.querySelectorAll("[data-bind-entry]").forEach(w=>{w.addEventListener("click",()=>{f.selectingMainAttackSlot=!1,s.onSelectMovementSlot?.(null);const V=w.dataset.bindEntry??"",B=u.map(P=>[...P]);if(B[m][_]=V,s.send({type:"set_action_bars",actionBars:B,activeActionBar:a}),V){const P=B[m].findIndex((te,A)=>!te&&A!==_);P!==-1&&s.onSelectActionSlot(m,P)}})});const ge=new Map;e.querySelectorAll("[data-bar-name]").forEach(w=>{const V=()=>{const B=Number(w.dataset.barName);Number.isFinite(B)&&s.onRenameActionBar(B,w.value.trim().slice(0,12))};w.addEventListener("input",()=>{const B=Number(w.dataset.barName);if(!Number.isFinite(B))return;const P=ge.get(B);P&&window.clearTimeout(P),ge.set(B,window.setTimeout(()=>{ge.delete(B),V()},350))}),w.addEventListener("change",()=>{const B=Number(w.dataset.barName),P=ge.get(B);P&&(window.clearTimeout(P),ge.delete(B)),V()})}),e.querySelectorAll("[data-set-basic-attack]").forEach(w=>{w.addEventListener("click",()=>{const V=w.dataset.setBasicAttack;V&&s.send({type:"set_basic_attack",attackId:V})})})}function to(e,s,t){const{player:o}=s,r=rt[o.classId],c=wt[o.classId],g=Math.max(0,Math.floor(o.unspentSp??0)),p=mt(o),k=o.subClass?Be[o.subClass]:null,C=o.inventory.find(O=>O.templateId==="sp_reset_scroll");qs!==o.id&&(qs=o.id,ot=null);const $=p<1,L=p<2||!k,T=L?$?0:1:2,J=ot??T,F=J>T?T:J;ot!==null&&ot>T&&(ot=T),f.activeEquipTooltipOwner==="spells"&&f.activeEquipTooltipKey&&!f.activeEquipTooltipKey.startsWith("tree-node:")&&I("spells");const U=Rt(o.classId,0),Q=Rt(o.classId,1),h=Rt(o.classId,2,o.subClass),H=[...U,...Q,...h],j=F===0?U:F===1?Q:h,d=wa(o.classId,o.subClass),S=Ht(o,0),y=zt(o.classId,0),u=Ht(o,1),a=zt(o.classId,1),m=Ht(o,2),_=k?zt(o.classId,2,k.id):14,q=$?{blocked:!1}:jt(o,1),n=L?{blocked:!1}:jt(o,2),l=jt(o,F),v=(O,Y)=>{const N=d.find(A=>A.id===O);if(!N)return;const re=H.find(A=>A.id===N.branchId),ce=re?.accent??"#f2c15a",G=hs(N.id,ce),Z=Qe(o,N.id),pe=fs(o,N.id),le=Z>=N.maxRank,ue=N.exclusiveGroup?d.find(A=>A.id!==N.id&&A.exclusiveGroup===N.exclusiveGroup):void 0,Se=!!(ue&&Z===0&&Qe(o,ue.id)>0),ae=bs(o,N.branchId),ge=N.kind==="mutator"?"MUTATOR RUNE":N.kind==="passive"?"PASSIVE":"MASTERY",w=Array.from({length:N.maxRank},(A,D)=>`<span class="rank-pip${D<Z?" filled":""}"></span>`).join(""),B=N.kind==="mastery"||N.reqBranchPoints===0?Cs[N.spellId??re?.spellId??""]??null:null,P=B?`
        <div class="tree-tt-ability-box">
          <div class="tree-tt-ability-head">
            <span class="tree-tt-ability-tag">ABILITY</span>
            <span class="tree-tt-ability-meta">${B.mpCost>0?`${B.mpCost} MP`:"0 MP"} • ${(B.cooldownMs/1e3).toFixed(1)}s CD${B.range>0?` • ${B.range}t`:""}</span>
          </div>
          <div class="tree-tt-ability-desc">${i(B.description)}</div>
        </div>
        <div class="tree-tt-mastery-label">Mastery Upgrade</div>
      `:"";f.inspectedTreeNodeId=O;const te=`
      <div class="equip-tooltip-head">
        <span class="tree-node-socket tree-tt-socket is-${N.kind}" style="--node-bg:${G.bg}; --node-bg2:${G.bg2}; --node-rim:${G.rim}; --node-fg:${G.fg};">
          ${G.iconSvg}
        </span>
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${ce}">${i(N.name)}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            <span class="item-rarity-pill" style="color:${N.kind==="mutator"?"#f4b860":N.kind==="passive"?"#7dd3fc":"#fde68a"};">${ge}</span>
            <span class="item-rarity-pill">Rank ${Z}/${N.maxRank}</span>
            ${re?`<span class="item-rarity-pill">${i(re.name)}</span>`:""}
          </div>
        </div>
      </div>
      <div class="tree-tt-pips-row">
        <div class="rank-pips">${w}</div>
        <span class="tree-tt-req${ae>=N.reqBranchPoints?" is-met":""}">${N.reqBranchPoints>0?`1 pt/rank • Req ${N.reqBranchPoints} pt${N.reqBranchPoints===1?"":"s"} (${ae}/${N.reqBranchPoints})`:"1 pt/rank • Base Tier"}</span>
      </div>
      ${P}
      <div class="equip-tooltip-stats">${i(N.description)}</div>
      ${ue?`<div class="tree-tt-exclusive-note">Exclusive choice with <strong>${i(ue.name)}</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${le?'<span class="skill-node-state state-active">MAX RANK ACTIVE ✓</span>':Se?'<span class="skill-node-state state-locked">EXCLUSIVE • LOCKED</span>':pe.ok?`<button type="button" class="btn-primary btn-xs" data-alloc-sp="${N.id}">${N.kind==="mutator"?"Unlock Mutator (1 Pt)":`+1 Rank • 1 Pt (${g} left)`}</button>`:`<span class="tree-tt-lock-reason">${i(pe.reason??"Requirements not met")}</span>`}
      </div>`;Pe({owner:"spells",key:`tree-node:${O}`,anchorEl:Y,html:te,borderColor:le?"#4ade80":ce,preferredSide:"right",ariaLabel:N.name,bindEvents:A=>{A.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("spells")}),A.querySelector("[data-alloc-sp]")?.addEventListener("click",()=>{s.send({type:"allocate_sp",nodeId:N.id})})}})},E=j.map(O=>{const Y=bs(o,O.id),N=qa(O.id),re=d.filter(K=>K.branchId===O.id),ce=re.find(K=>K.kind==="mastery"),G=re.filter(K=>K.kind==="mutator"),Z=G[0],pe=G[1],le=re.find(K=>K.kind==="passive"),ue=O.jobTier>p,Se=!!(O.requiredSubClass&&O.requiredSubClass!==o.subClass),ae=(O.unlockLevel??1)>o.level,ge=ue||Se||ae||l.blocked,w=ue?`<span class="branch-pts-pill is-locked">${O.jobTier===1?"1st Job":"2nd Job"}</span>`:Se&&O.requiredSubClass?`<span class="branch-pts-pill is-locked">${i(Be[O.requiredSubClass].badge)}</span>`:ae?`<span class="branch-pts-pill is-locked">Lv.${O.unlockLevel}</span>`:`<span class="branch-pts-pill${Y>=N?" is-maxed":""}">${Y}/${N}</span>`,V=ce?Qe(o,ce.id):0,B=Z?Qe(o,Z.id):0,P=pe?Qe(o,pe.id):0,te=le?Qe(o,le.id):0,A=V>0?"is-active":"is-locked",D=B>0?"is-active":P>0?"is-rival":Y>=1?"is-ready":"is-locked",X=P>0?"is-active":B>0?"is-rival":Y>=1?"is-ready":"is-locked",oe=B>0&&te>0?"is-active":B>0&&Y>=2?"is-ready":P>0?"is-rival":"is-locked",be=P>0&&te>0?"is-active":P>0&&Y>=2?"is-ready":B>0?"is-rival":"is-locked",ve=Y>=2&&B===0&&P===0?te>0?"is-active":"is-ready":"is-hidden",ie=te>0?"is-active":Y>=2?"is-ready":"is-locked",ee=(K,Ce,Re)=>{const ke=Qe(o,K.id),Fe=fs(o,K.id),Je=ke>=K.maxRank,Me=!!K.exclusiveGroup&&ke===0&&d.some(Lt=>Lt.id!==K.id&&Lt.exclusiveGroup===K.exclusiveGroup&&Qe(o,Lt.id)>0),Le=hs(K.id,O.accent),qt=f.activeEquipTooltipOwner==="spells"&&f.inspectedTreeNodeId===K.id;return`
          <button
            type="button"
            class="tree-node-btn ${Je?"is-maxed":Me?"is-rival-locked":ke>0?Fe.ok?"is-invested is-available":"is-invested":Fe.ok?"is-available":"is-locked"}${qt?" is-selected":""}"
            data-tree-node="${K.id}"
            data-node-kind="${K.kind}"
            data-tt-anchor="1"
            data-tt-owner="spells"
            style="left:${Ce}%; top:${Re}%; --node-bg:${Le.bg}; --node-bg2:${Le.bg2}; --node-rim:${Le.rim}; --node-fg:${Le.fg}; --branch-accent:${O.accent};"
            title="${i(K.name)} (${ke}/${K.maxRank})"
            aria-label="${i(K.name)} (${ke}/${K.maxRank})"
            ${l.blocked?'tabindex="-1" aria-disabled="true"':""}
          >
            <span class="tree-node-socket is-${K.kind}">
              ${Le.iconSvg}
              ${Fe.ok&&!Je?'<span class="tree-node-plus" aria-hidden="true">+</span>':""}
              ${Me?'<span class="tree-node-rival-x" aria-hidden="true">✕</span>':""}
              <span class="tree-node-rank-pill">${ke}/${K.maxRank}</span>
            </span>
            <span class="tree-node-label">${i(Le.short)}</span>
          </button>`};return`
        <div class="ability-tree-branch${ge?" is-branch-locked":""}" style="--branch-accent:${O.accent};">
          <div class="ability-tree-branch-head">
            <strong class="ability-tree-branch-title" style="color:${O.accent}">${i(O.name)}</strong>
            ${w}
          </div>
          <div class="ability-tree-stage">
            <svg class="ability-tree-edges" viewBox="0 0 160 220" preserveAspectRatio="none" aria-hidden="true">
              <path class="tree-edge ${A}" d="M 80 29 L 80 72" />
              <path class="tree-edge ${D}" d="M 80 72 C 80 86, 40 78, 40 100" />
              <path class="tree-edge ${X}" d="M 80 72 C 80 86, 120 78, 120 100" />
              <line class="tree-edge-or-line" x1="60" y1="100" x2="100" y2="100" />
              <path class="tree-edge tree-edge-bypass ${ve}" d="M 80 72 L 80 138" />
              <path class="tree-edge ${oe}" d="M 40 100 C 40 126, 80 122, 80 138" />
              <path class="tree-edge ${be}" d="M 120 100 C 120 126, 80 122, 80 138" />
              <path class="tree-edge ${ie}" d="M 80 138 L 80 170" />
            </svg>
            <span class="tree-or-pill" style="left:50%; top:45.5%;">OR</span>
            ${ce?ee(ce,50,16.5):""}
            ${Z?ee(Z,25,49):""}
            ${pe?ee(pe,75,49):""}
            ${le?ee(le,50,81):""}
          </div>
        </div>`}).join(""),z=j.length<=2||j.length===4?" is-cols-2":"",x=F===0?"Starter Trees (Lv.1–9) • 20 pts max":F===1?`${r.name} 1st Job Trees (Lv.10–29) • 42 pts max`:`${k?k.name:"2nd Job"} Trees (Lv.30+) • ${_} pts max`,W=l.blocked?`
      <div class="ability-tree-gate-overlay" role="status" aria-live="polite">
        <div class="ability-tree-gate-card">
          <div class="ability-tree-gate-icon" aria-hidden="true">${ut}</div>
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
          <div class="talents-banner-title">Ability Points: <strong style="color:#c084fc">${g}</strong></div>
          <div class="talents-banner-sub">${i(x)} • +2 pts every level</div>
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
          <span class="ability-tree-tier-count">${$?`${ut}Lv.${$e}`:q.blocked?`${ut}${u}/${a}`:`${u}/${a}`}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ability-tree-tier-btn${F===2?" active":""}${L?" is-tier-locked":n.blocked?" is-tier-point-gated":""}"
          data-tree-tier="2"
          ${L?`disabled aria-disabled="true" title="Unlock 2nd Job at Lv.${me} via ${i(c.shortName)} in ${i(c.hall)}"`:n.blocked?`title="${i(n.message??"")}"`:""}
        >
          <span>2nd Job</span>
          <span class="ability-tree-tier-count">${L?`${ut}Lv.${me}`:n.blocked?`${ut}${m}/${_}`:`${m}/${_}`}</span>
        </button>
      </div>
      <div class="ability-tree-grid-wrap${l.blocked?" is-tier-point-gated":""}">
        <div class="ability-tree-grid${z}"${l.blocked?' aria-hidden="true"':""}>${E}</div>
        ${W}
      </div>
    </div>
  `,De(e,"spells"),e.querySelectorAll("[data-abilities-tab]").forEach(O=>{O.addEventListener("click",()=>{I("spells");const Y=O.dataset.abilitiesTab;Y&&s.onSetAbilitiesTab(Y)})}),e.querySelectorAll("[data-tree-tier], [data-goto-tree-tier]").forEach(O=>{O.addEventListener("click",()=>{if(O.disabled)return;const Y=O.dataset.treeTier??O.dataset.gotoTreeTier,N=Number(Y);N>T||(I("spells"),(N===0||N===1||N===2)&&(ot=N,Xt(e,s)))})}),e.querySelector("#btn-use-sp-reset")?.addEventListener("click",()=>{C&&(I("spells"),s.send({type:"use_item",itemId:C.id}))}),l.blocked){I("spells");return}if(e.querySelectorAll("[data-tree-node]").forEach(O=>{O.addEventListener("click",()=>{const Y=O.dataset.treeNode;Y&&(f.activeEquipTooltipOwner==="spells"&&f.activeEquipTooltipKey===`tree-node:${Y}`?I("spells"):v(Y,O))})}),f.activeEquipTooltipOwner==="spells"&&f.inspectedTreeNodeId){const O=e.querySelector(`[data-tree-node="${f.inspectedTreeNodeId}"]`);O?v(f.inspectedTreeNodeId,O):I("spells")}}function bt(e,s){const{player:t,compactPhone:o}=s,r=t.buybackItems??[],c=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${pt==="stock"?" active":""}" data-merchant-tab="stock">Shop Stock</button>
      <button type="button" class="talents-tab-btn${pt==="buyback"?" active":""}" data-merchant-tab="buyback">Buyback (${r.length})</button>
    </div>`,g=()=>{e.querySelectorAll("[data-merchant-tab]").forEach(k=>{k.addEventListener("click",()=>{const C=k.dataset.merchantTab==="buyback"?"buyback":"stock";C!==pt&&(pt=C,I("merchant"),bt(e,s))})})};if(pt==="buyback"){const k=r.length===0?`<div class="panel-card" style="padding:12px; text-align:center; color:var(--ink-muted); font-size:0.78rem;">
             No recently sold items this session. Up to 10 items sold individually or via Sell All appear here at their exact sale price!
           </div>`:r.map(C=>{const $=C.item,L=ne[$.rarity],T=t.gold>=C.soldPrice,J=$.kind==="equipment"?Oe($):{},F=$.kind==="equipment"?qe(J):i($.description),U=$.upgradeLevel>0?` +${$.upgradeLevel}`:"",Q=$.quantity>1?` ×${$.quantity}`:"";return`
                <div class="item-card item-card-with-sprite" style="border-color:${L.color}66;">
                  ${we($.templateId,$.rarity,{upgradeLevel:$.upgradeLevel,quantity:$.quantity,compact:!0,viewerClassId:t.classId})}
                  <div class="item-card-content">
                    <div class="item-card-top">
                      <span class="item-name" style="color:${L.color};">${i($.name)}${U}${Q}</span>
                      <span class="item-card-pills">
                        ${Ae($,t)}
                        <span class="gold-pill">${C.soldPrice}g</span>
                      </span>
                    </div>
                    <div class="item-stats-line">${F}</div>
                    <div class="item-actions">
                      <button type="button" class="btn-primary btn-xs" data-buyback-id="${$.id}" ${T?"":"disabled"}>
                        Buy Back (${C.soldPrice}g)
                      </button>
                    </div>
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${c}
      <div class="bag-section-bar">
        <div style="font-size:0.8rem; color:var(--ink-muted);">Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong> • Exact sale price refund</div>
        ${ft(t,o)}
      </div>
      ${vt(t)}
      <div class="shop-grid">${k}</div>
    `,g(),St(e,s,()=>bt(e,s)),e.querySelectorAll("[data-buyback-id]").forEach(C=>{C.addEventListener("click",()=>{const $=C.dataset.buybackId;$&&s.send({type:"buyback_item",itemId:$})})});return}if(o){Wa(e,s,"merchant",es,`${c}<div class="bag-section-bar" style="margin-bottom:2px;">
        <div style="font-size:0.76rem; color:var(--ink-muted);">Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></div>
        ${ft(t,!0)}
      </div>${vt(t)}`,()=>bt(e,s),!1),g();return}const p=es.map(k=>{const C=se[k.templateId],$=k.templateId==="safe_charm"?"rare":k.templateId==="starlight_stone"?"uncommon":"common",L=Ut(k.templateId),T=!!(L&&!Vt(t,L)),J=L?Bs[L]:null,F=C.kind==="equipment"&&C.slot&&C.baseStats?et(t,C.baseStats,C.slot,!1):"";return`
      <div class="item-card item-card-with-sprite${T?" shop-item-locked":""}">
        ${we(k.templateId,$,{compact:!0,viewerClassId:t.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name">${i(C.name)}</span>
            <span class="item-card-pills">
              ${Ae(C,t)}
              <span class="gold-pill">${k.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${i(C.description)}</div>
          ${F}
          ${T&&J?`<div class="quest-lock-note">${R("lock","px-icon-xs")} Quest Required: <strong>${i(J.questName)}</strong></div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${k.templateId}" ${T||t.gold<k.price?"disabled":""}>
              ${T?`${R("lock","px-icon-xs")} Quest Locked`:`Buy (${k.price}g)`}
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
  `,g(),St(e,s,()=>bt(e,s)),e.querySelectorAll("[data-buy]").forEach(k=>{k.addEventListener("click",()=>s.send({type:"buy_item",templateId:k.dataset.buy}))})}function js(e,s){const t=Math.round(s.minimapScale*100),o=Math.round(s.musicVolume*100),r=Math.round(s.sfxVolume*100),g=[{label:"S · 75%",scale:.75},{label:"M · 100%",scale:1},{label:"L · 135%",scale:1.35},{label:"XL · 170%",scale:1.7}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.minimapScale-l.scale)<.03?" active":""}" data-minimap-preset="${l.scale}" ${s.showMinimap?"":"disabled"}>${l.label}</button>`).join(""),k=[{label:"Soft · 30%",vol:.3},{label:"Cozy · 55%",vol:.55},{label:"Full · 90%",vol:.9}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.musicVolume-l.vol)<.04?" active":""}" data-music-preset="${l.vol}" ${s.musicEnabled?"":"disabled"}>${l.label}</button>`).join(""),$=[{label:"Soft · 35%",vol:.35},{label:"Cozy · 75%",vol:.75},{label:"Full · 100%",vol:1}].map(l=>`<button type="button" class="settings-preset-btn${Math.abs(s.sfxVolume-l.vol)<.04?" active":""}" data-sfx-preset="${l.vol}" ${s.soundEnabled?"":"disabled"}>${l.label}</button>`).join("");e.innerHTML=`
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
          ${g}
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
          ${["common","uncommon","rare","epic"].map(l=>{const v=s.player.lootSettings?.minLootRarity??"common",E=l==="common"?"All":`${ne[l].label}+`;return`<button type="button" class="settings-preset-btn${v===l?" active":""}" data-loot-filter="${l}">${E}</button>`}).join("")}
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
          ${Ct.filter(l=>Zt(s.player,l.id)).length} / ${Ct.length} Unlocked
        </span>
      </div>
      <div class="damage-skin-grid">
        ${Ct.map(l=>{const v=Zt(s.player,l.id),E=(s.player.damageSkin??"classic")===l.id;return`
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
                <span>${v?E?"Equipped ✓":"Tap to Equip":`${R("lock","px-icon-xs")} ${i(l.unlockLabel)}`}</span>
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
        ${Fa.map(l=>{const v=f.capturingKeybindAction===l.id,E=s.keybinds[l.id]??Da[l.id];return`
            <div class="keybind-row">
              <span class="keybind-label">${i(l.label)}</span>
              <button
                type="button"
                class="keybind-cap-btn${v?" is-capturing":""}"
                data-rebind-action="${l.id}"
                aria-label="Rebind ${i(l.label)}"
              >${v?"Press key...":i(Ya(E))}</button>
            </div>`}).join("")}
      </div>
    </div>
  `;const L=e.querySelector("#modal-minimap-size-row"),T=e.querySelector("#modal-minimap-size-value"),J=e.querySelector("#modal-minimap-size-slider"),F=Array.from(e.querySelectorAll("[data-minimap-preset]")),U=(l,v)=>{const E=Math.round(l*100);T&&(T.textContent=`${E}%`),J&&(J.value=String(E),J.disabled=!v),L&&L.classList.toggle("settings-row-disabled",!v),F.forEach(z=>{const x=Number(z.dataset.minimapPreset);z.classList.toggle("active",Math.abs(l-x)<.03),z.disabled=!v})},Q=e.querySelector("#modal-music-vol-row"),h=e.querySelector("#modal-music-vol-value"),H=e.querySelector("#modal-music-vol-slider"),j=Array.from(e.querySelectorAll("[data-music-preset]")),d=(l,v)=>{const E=Math.round(l*100);h&&(h.textContent=`${E}%`),H&&(H.value=String(E),H.disabled=!v),Q&&Q.classList.toggle("settings-row-disabled",!v),j.forEach(z=>{const x=Number(z.dataset.musicPreset);z.classList.toggle("active",Math.abs(l-x)<.04),z.disabled=!v})},S=e.querySelector("#modal-sfx-vol-row"),y=e.querySelector("#modal-sfx-vol-value"),u=e.querySelector("#modal-sfx-vol-slider"),a=Array.from(e.querySelectorAll("[data-sfx-preset]")),m=(l,v)=>{const E=Math.round(l*100);y&&(y.textContent=`${E}%`),u&&(u.value=String(E),u.disabled=!v),S&&S.classList.toggle("settings-row-disabled",!v),a.forEach(z=>{const x=Number(z.dataset.sfxPreset);z.classList.toggle("active",Math.abs(l-x)<.04),z.disabled=!v})};e.querySelector("#modal-toggle-music")?.addEventListener("change",l=>{const v=l.currentTarget.checked;s.onToggleMusic(v);const E=H?Number(H.value)/100:s.musicVolume;d(E,v)}),H?.addEventListener("input",()=>{const l=Number(H.value)/100;s.onChangeMusicVolume(l),d(l,!0)}),j.forEach(l=>{l.addEventListener("click",()=>{const v=Number(l.dataset.musicPreset);s.onChangeMusicVolume(v),d(v,!0)})}),e.querySelector("#modal-toggle-minimap")?.addEventListener("change",l=>{const v=l.currentTarget.checked;s.onToggleMinimap(v);const E=J?Number(J.value)/100:s.minimapScale;U(E,v)}),J?.addEventListener("input",()=>{const l=Number(J.value)/100;s.onChangeMinimapScale(l),U(l,!0)}),F.forEach(l=>{l.addEventListener("click",()=>{const v=Number(l.dataset.minimapPreset);s.onChangeMinimapScale(v),U(v,!0)})}),e.querySelector("#modal-toggle-sound")?.addEventListener("change",l=>{const v=l.currentTarget.checked;s.onToggleSound(v);const E=u?Number(u.value)/100:s.sfxVolume;m(E,v)}),u?.addEventListener("input",()=>{const l=Number(u.value)/100;s.onChangeSfxVolume(l),m(l,!0)}),a.forEach(l=>{l.addEventListener("click",()=>{const v=Number(l.dataset.sfxPreset);s.onChangeSfxVolume(v),m(v,!0)})}),e.querySelector("#modal-toggle-weather")?.addEventListener("change",l=>{s.onToggleWeather(l.currentTarget.checked)}),e.querySelector("#modal-toggle-day-night")?.addEventListener("change",l=>{s.onToggleDayNightCycle(l.currentTarget.checked)}),e.querySelector("#modal-toggle-auto-gold")?.addEventListener("change",l=>{s.send({type:"set_loot_settings",autoGoldPickup:l.currentTarget.checked})});const _=Array.from(e.querySelectorAll("[data-loot-filter]"));_.forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.lootFilter;v&&(_.forEach(E=>E.classList.toggle("active",E===l)),s.send({type:"set_loot_settings",minLootRarity:v}))})}),e.querySelector("#modal-btn-zoom")?.addEventListener("click",()=>{s.onCycleZoom()}),e.querySelectorAll("[data-hud-layout]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.hudLayout;v&&s.onChangeHudLayout(v)})});const q=Array.from(e.querySelectorAll("[data-ui-font-scale]"));q.forEach(l=>{l.addEventListener("click",()=>{const v=Number(l.dataset.uiFontScale),E=v===1.3?1.3:v===1.15?1.15:1;q.forEach(z=>z.classList.toggle("active",z===l)),s.onChangeUiFontScale(E)})}),e.querySelector("#modal-toggle-reduced-shake")?.addEventListener("change",l=>{s.onToggleReducedShake(l.currentTarget.checked)});const n=Array.from(e.querySelectorAll("[data-dmg-text-scale]"));n.forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.dmgTextScale;v&&(n.forEach(E=>E.classList.toggle("active",E===l)),s.onChangeDamageTextScale(v))})}),e.querySelector("#modal-toggle-colorblind")?.addEventListener("change",l=>{s.onToggleColorblindMode(l.currentTarget.checked)}),e.querySelector("#modal-toggle-left-handed")?.addEventListener("change",l=>{s.onToggleLeftHandedHud(l.currentTarget.checked)}),e.querySelector("#modal-toggle-combat-meter")?.addEventListener("change",l=>{s.onToggleCombatMeter(l.currentTarget.checked)}),e.querySelector("#modal-toggle-tap-ground-walk")?.addEventListener("change",l=>{s.onToggleTapGroundToWalk(l.currentTarget.checked)}),e.querySelectorAll("[data-damage-skin]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.damageSkin;v&&s.send({type:"set_damage_skin",skinId:v})})}),e.querySelectorAll("[data-rebind-action]").forEach(l=>{l.addEventListener("click",()=>{const v=l.dataset.rebindAction;v&&(f.capturingKeybindAction=f.capturingKeybindAction===v?null:v,js(e,s))})}),e.querySelector("#btn-reset-keybinds")?.addEventListener("click",()=>{f.capturingKeybindAction=null,s.onResetKeybinds()})}function so(e,s){const{player:t,questsTab:o,miniEvent:r,serverNow:c}=s,g=ca(t),p=g.totalCount>0?Math.round(g.completedCount/g.totalCount*100):0,k=da(t.dailyBounties,c),C=pa(k),$=`
    <div class="talents-tabs" role="tablist" aria-label="Quests and Daily Bounties" style="margin-bottom:8px;">
      <button type="button" role="tab" class="talents-tab-btn${o==="quests"?" active":""}" data-quests-tab="quests" id="tab-quests-list">
        Quests (${g.completedCount}/${g.totalCount})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${o==="bounties"?" active":""}" data-quests-tab="bounties" id="tab-daily-bounties">
        Daily Bounties${C>0?` <span class="tab-badge tab-badge-gold">${C}</span>`:""}
      </button>
    </div>`;if(o==="bounties"){const h=k.tasks.every(y=>y.progress>=y.target),H=k.tasks.filter(y=>y.progress>=y.target).length,j={combat:{name:"COMBAT",color:"#f87171"},skilling:{name:"SKILLING",color:"#4ade80"},event:{name:"WORLD EVENT",color:"#facc15"}};let d="";if(r){const y=r.state==="active"?Math.max(0,Math.ceil((r.endsAt-c)/1e3)):Math.max(0,Math.ceil((r.nextStartsAt-c)/1e3)),u=Math.floor(y/60),a=String(y%60).padStart(2,"0");d=`
        <div class="mini-event-card${r.state==="active"?" is-live":""}" style="--event-accent:${r.accentColor};">
          <div class="mini-event-head">
            <strong style="color:${r.accentColor};">
              ${R(ja(r.skill),"px-icon-sm")} ${i(r.name)}
            </strong>
            <span class="mini-event-timer">${r.state==="active"?`LIVE • ${u}:${a}`:`Next in ${u}:${a}`}</span>
          </div>
          <div class="mini-event-desc">${i(r.description)}</div>
          <div class="mini-event-foot">
            <span class="mini-event-zone">${R("pin","px-icon-xs")} ${i(r.zoneName)} • +${r.bonusXpPct}% ${i(r.skill.toUpperCase())} XP</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-bounty-open-map">Open World Map →</button>
          </div>
        </div>`}const S=k.tasks.map(y=>{const u=j[y.category]??{name:"BOUNTY",color:"#facc15"},a=Math.min(100,Math.round(y.progress/Math.max(1,y.target)*100)),m=y.progress>=y.target&&!y.claimed;return`
          <div class="bounty-card${y.claimed?" is-claimed":m?" is-ready":""}">
            <div class="bounty-card-top">
              <span class="bounty-cat-pill" style="color:${u.color}; border-color:${u.color}66;">${u.name}</span>
              <strong class="bounty-title">${i(y.title)}</strong>
              <span class="bounty-reward-pill">+${y.rewardGold}g • +${y.rewardXp} XP</span>
            </div>
            <div class="bounty-desc">${i(y.description)}</div>
            <div class="bounty-bottom-row">
              <div class="bounty-prog-wrap">
                <div class="skill-xp-track" style="height:7px;">
                  <div class="skill-xp-fill" style="width:${a}%; background:${y.claimed||m?"#4ade80":u.color};"></div>
                </div>
                <span class="bounty-prog-text">${y.progress} / ${y.target}</span>
              </div>
              <button
                type="button"
                class="${m?"btn-primary":"btn-secondary"} btn-xs"
                data-claim-bounty="${i(y.id)}"
                ${m?"":"disabled"}
              >
                ${y.claimed?"Claimed ✓":m?"Claim":"In Progress"}
              </button>
            </div>
          </div>`}).join("");e.innerHTML=`
      ${$}
      ${d}
      <div class="bounty-header-strip">
        <div>
          <strong>Daily Bounty Board (${H}/3)</strong>
          <span class="bounty-reset-sub">UTC Day ${i(k.dateKey)} • Resets daily at 00:00 UTC</span>
        </div>
        <span class="bounty-streak-pill">${R("node_fire","px-icon-xs")} Streak: ${k.streak}d</span>
      </div>
      <div class="bounty-list">${S}</div>
      <div class="bounty-bonus-chest${h&&!k.bonusClaimed?" is-ready":""}">
        <div class="bounty-bonus-info">
          <strong>${R("trophy","px-icon-sm")} 3/3 Daily Completion Bonus Chest</strong>
          <span>+${ht.gold}g • +${ht.xp} XP • ${ht.starlightStones}× Starlight Stone • ${ht.wardingCharms}× Warding Charm</span>
        </div>
        <button
          type="button"
          class="${h&&!k.bonusClaimed?"btn-primary":"btn-secondary"} btn-xs"
          id="btn-claim-bounty-bonus"
          ${h&&!k.bonusClaimed?"":"disabled"}
        >
          ${k.bonusClaimed?"Bonus Claimed ✓":h?"Claim Bonus Chest!":`${H}/3 Done`}
        </button>
      </div>
    `,e.querySelectorAll("[data-quests-tab]").forEach(y=>{y.addEventListener("click",()=>s.onSetQuestsTab(y.dataset.questsTab))}),e.querySelector("#btn-bounty-open-map")?.addEventListener("click",()=>{r&&(f.selectedWorldMapZoneId=r.zoneId),s.onOpenModal?.("world_map")}),e.querySelectorAll("[data-claim-bounty]").forEach(y=>{y.addEventListener("click",()=>{s.send({type:"claim_bounty",bountyId:y.dataset.claimBounty})})}),e.querySelector("#btn-claim-bounty-bonus")?.addEventListener("click",()=>{s.send({type:"claim_bounty_bonus"})});return}if(s.selectedQuestId&&os[s.selectedQuestId]){const h=os[s.selectedQuestId],H=ls(t,h.id),j=H.status,d=is(t,h),S=j==="completed"?"Completed":j==="in_progress"?"In Progress":"Not Started";let y="";if(j==="not_started")y=`
        <div class="quest-journal-entry quest-journal-unstarted">
          <p>${i(h.startHint)}</p>
          <p class="quest-journal-sub">${i(h.shortSummary)}</p>
        </div>`;else{const n=h.stages.map((v,E)=>{if(j==="completed"||E<H.stage)return`<li class="quest-log-done"><s>${i(v.journalEntry)}</s></li>`;if(E===H.stage){const z=ns(t,h,E),x=z?`<div class="quest-step-progress">
                   <div class="quest-step-progress-track">
                     <div class="quest-step-progress-fill" style="width:${Math.round(z.current/Math.max(1,z.target)*100)}%"></div>
                   </div>
                   <span>${z.current} / ${z.target}</span>
                 </div>`:"";return`
              <li class="quest-log-active">
                <div class="quest-log-active-title">➤ ${i(v.objectiveLabel)}</div>
                <div class="quest-log-active-desc">${i(v.journalEntry)}</div>
                ${x}
              </li>`}return""}).join(""),l=j==="completed"?`<div class="quest-complete-inline">
               <strong>✓ QUEST COMPLETE!</strong>
               <p>${i(h.completionSummary)}</p>
             </div>`:"";y=`<ul class="quest-journal-list">${n}</ul>${l}`}const u=d.checks.length>0?d.checks.map(n=>`<span class="quest-req-chip${n.met?" met":" unmet"}">${n.met?"✓":"✗"} ${i(n.label)}</span>`).join(""):'<span class="quest-req-chip met">✓ None — ready to begin</span>',a=(h.rewards.items??[]).map(n=>{const l=se[n.templateId];if(!l)return"";const v=n.quantity??1;return`
          <span class="quest-reward-item">
            <img src="${de(l.id)}" alt="" class="cook-ing-icon" draggable="false" />
            ${v>1?`${v}× `:""}${i(l.name)}
          </span>`}).join(""),m=(h.rewards.unlocks??[]).map(n=>`<div class="quest-unlock-pill">${R("unlock","px-icon-xs")} ${i(rs(n))}</div>`).join(""),_=t.pinnedQuestId===h.id,q=j==="in_progress"?`<button type="button" class="btn-secondary btn-xs btn-quest-pin${_?" is-pinned":""}" data-pin-quest="${h.id}">${_?`${R("pin","px-icon-xs")} Pinned ✓`:`${R("pin","px-icon-xs")} Pin to HUD`}</button>`:"";e.innerHTML=`
      <div class="quest-detail-nav">
        <button type="button" class="btn-secondary btn-xs" id="btn-quest-back">← All Quests</button>
        <div style="display:flex; align-items:center; gap:6px; margin-left:auto;">
          ${q}
          <span class="quest-qp-pill">${h.questPoints} QP • ${ws[h.difficulty]??h.difficulty}</span>
        </div>
      </div>

      <div class="quest-detail-header status-${j}">
        <div class="quest-detail-title-row">
          <h3 class="quest-title-${j}">${i(h.name)}</h3>
          <span class="quest-status-badge status-${j}">${S}</span>
        </div>
        <div class="quest-meta-line">
          <span>Start NPC: <strong>${i(h.startNpcName)}</strong></span>
          <span>•</span>
          <span>${i(h.startLocationHint)}</span>
        </div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Requirements</div>
        <div class="quest-req-row">${u}</div>
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Quest Journal</div>
        ${y}
      </div>

      <div class="quest-section-box">
        <div class="section-heading">Rewards &amp; Unlocks</div>
        <ul class="quest-reward-list">
          ${h.rewards.summaryLines.map(n=>`<li>${i(n)}</li>`).join("")}
        </ul>
        ${a?`<div class="quest-reward-items-row">${a}</div>`:""}
        ${m?`<div class="quest-unlocks-col">${m}</div>`:""}
      </div>
    `,e.querySelector("#btn-quest-back")?.addEventListener("click",()=>{s.onSelectQuest(null)}),e.querySelector("[data-pin-quest]")?.addEventListener("click",n=>{const v=n.currentTarget.dataset.pinQuest;s.send({type:"pin_quest",questId:v})});return}const L=s.questSearch.trim().toLowerCase(),T=xt.filter(h=>{const H=ua(t,h.id);return s.questFilter!=="all"&&H!==s.questFilter?!1:L?h.name.toLowerCase().includes(L)||h.startNpcName.toLowerCase().includes(L)||h.startLocationHint.toLowerCase().includes(L)||h.shortSummary.toLowerCase().includes(L)||h.rewards.summaryLines.some(j=>j.toLowerCase().includes(L)):!0}),J=xt.length-g.completedCount-g.inProgressCount,F=[{id:"all",label:`All (${xt.length})`},{id:"not_started",label:`Unstarted (${J})`,dotClass:"dot-red"},{id:"in_progress",label:`In Progress (${g.inProgressCount})`,dotClass:"dot-yellow"},{id:"completed",label:`Completed (${g.completedCount})`,dotClass:"dot-green"}],U=T.length>0?T.map(h=>{const H=ls(t,h.id),j=H.status,d=is(t,h),S=j==="in_progress"?h.stages[H.stage]:null,y=S?ns(t,h,H.stage):null,u=j==="in_progress"&&t.pinnedQuestId===h.id;let a="";if(j==="in_progress"&&S){const _=y?` (${y.current}/${y.target})`:"";a=`➤ ${i(S.objectiveLabel)}${i(_)}`}else if(j==="completed"){const _=(h.rewards.unlocks??[]).map(q=>rs(q)).join(", ");a=_?`✓ Unlocked: ${i(_)}`:`✓ ${i(h.shortSummary)}`}else if(d.met)a=`Speak to ${i(h.startNpcName)} • ${i(h.startLocationHint)}`;else{const _=d.checks.filter(q=>!q.met).map(q=>q.label).join(", ");a=`${R("lock","px-icon-xs")} Requires ${i(_)}`}const m=j==="in_progress"?`<button type="button" class="quest-row-pin-btn${u?" is-pinned":""}" data-pin-quest="${h.id}" title="${u?"Unpin from HUD":"Pin to HUD"}">${R("pin","px-icon-xs")}</button>`:"";return`
              <div class="quest-row-wrap">
                <button type="button" class="quest-row status-${j}" data-quest-id="${h.id}">
                  <span class="quest-status-dot status-${j}" aria-hidden="true"></span>
                  <div class="quest-row-body">
                    <div class="quest-row-top">
                      <span class="quest-row-name quest-title-${j}">${i(h.name)}</span>
                      <span class="quest-row-badges">
                        <span class="quest-diff-tag">${ws[h.difficulty]??h.difficulty}</span>
                        <span class="quest-qp-tag">${h.questPoints} QP</span>
                      </span>
                    </div>
                    <div class="quest-row-sub">${a}</div>
                  </div>
                  <span class="quest-row-chevron" aria-hidden="true">›</span>
                </button>
                ${m}
              </div>`}).join(""):'<div class="quest-empty-note">No quests match your filter.</div>';e.innerHTML=`
    ${$}
    <div class="quest-overview-card">
      <div class="quest-overview-top">
        <div>
          <strong class="quest-overview-title">Quest Points: <span>${g.earned} / ${g.total}</span></strong>
          <div class="quest-overview-sub">Completed ${g.completedCount} of ${g.totalCount} Quests (${p}%) • Red = Unstarted • Yellow = In Progress • Green = Complete</div>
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
        value="${i(s.questSearch)}"
        autocomplete="off"
      />
      <div class="quest-filter-row">
        ${F.map(h=>`
          <button type="button" class="quest-filter-pill${s.questFilter===h.id?" active":""}" data-quest-filter="${h.id}">
            ${h.dotClass?`<span class="qf-dot ${h.dotClass}"></span>`:""}${i(h.label)}
          </button>`).join("")}
      </div>
    </div>

    <div class="quest-list">${U}</div>
  `,e.querySelectorAll("[data-quests-tab]").forEach(h=>{h.addEventListener("click",()=>s.onSetQuestsTab(h.dataset.questsTab))}),e.querySelectorAll("[data-quest-id]").forEach(h=>{h.addEventListener("click",()=>s.onSelectQuest(h.dataset.questId))}),e.querySelectorAll("[data-pin-quest]").forEach(h=>{h.addEventListener("click",H=>{H.stopPropagation(),s.send({type:"pin_quest",questId:h.dataset.pinQuest})})}),e.querySelectorAll("[data-quest-filter]").forEach(h=>{h.addEventListener("click",()=>s.onSetQuestFilter(h.dataset.questFilter))});const Q=e.querySelector("#quest-search-input");Q?.addEventListener("input",()=>{s.onSetQuestSearch(Q.value)})}function ao(e,s){const t=s.activeDialogue;if(!t){e.innerHTML='<div class="quest-empty-note">Conversation ended.</div>';return}const o=s.getNpcSpriteUrl(t.npc.sprite),r=t.choices.map(c=>`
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
          ${o?`<img src="${o}" alt="${i(t.npc.name)}" class="npc-portrait-img" draggable="false" />`:R(Qs(t.npc.role),"px-icon-lg")}
        </div>
        <div class="npc-dialogue-meta">
          <strong class="npc-dialogue-name">${i(t.npc.name)}</strong>
          ${t.questBadge?`<span class="npc-quest-badge">${i(t.questBadge)}</span>`:""}
        </div>
      </div>
      <div class="npc-dialogue-bubble">“${i(t.greeting)}”</div>
      <div class="npc-dialogue-choices">${r}</div>
    </div>
  `,e.querySelectorAll("[data-dlg-action]").forEach(c=>{c.addEventListener("click",()=>{const g=c.dataset.dlgAction,p=c.dataset.dlgQuest||void 0;s.onQuestDialogueAction(t.npc.id,g,p)})})}function oo(e,s){const t=s.questCompleteEvent;if(!t){e.innerHTML='<div class="quest-empty-note">Quest completed!</div>';return}const o=(t.items??[]).map(g=>{const k=se[g.templateId]?.defaultRarity??"common";return`
        <div class="qc-reward-chip">
          ${we(g.templateId,k,{compact:!0,quantity:g.quantity>1?g.quantity:void 0})}
          <span>${g.quantity>1?`${g.quantity}× `:""}${i(g.name)}</span>
        </div>`}).join(""),r=[`+${t.questPoints} Quest Point${t.questPoints===1?"":"s"}`];t.gold&&r.push(`+${t.gold} Gold`),t.xp&&r.push(`+${t.xp} Combat XP`);for(const g of t.skillXp??[]){const p=g.skill.charAt(0).toUpperCase()+g.skill.slice(1);r.push(`+${g.xp} ${p} XP`)}const c=t.unlockLabels.map(g=>`<div class="quest-unlock-pill">${R("unlock","px-icon-xs")} Unlocked: ${i(g)}</div>`).join("");e.innerHTML=`
    <div class="quest-complete-scroll">
      <div class="qc-banner-kicker">★ CONGRATULATIONS ★</div>
      <h3 class="qc-quest-title">You have completed ${i(t.questName)}!</h3>
      <p class="qc-summary">${i(t.completionSummary)}</p>

      <div class="qc-qp-total">Total Quest Points: <strong>${t.totalQuestPoints}</strong></div>

      <div class="qc-stat-pills">
        ${r.map(g=>`<span class="qc-stat-pill">${i(g)}</span>`).join("")}
      </div>

      ${o?`<div class="qc-items-grid">${o}</div>`:""}
      ${c?`<div class="quest-unlocks-col">${c}</div>`:""}

      <div class="qc-footer-actions">
        <button type="button" class="btn-primary" id="btn-qc-continue">Continue Adventure</button>
      </div>
    </div>
  `,e.querySelector("#btn-qc-continue")?.addEventListener("click",()=>{s.onClose()})}function lo(e,s){const{player:t}=s,o=xs(t),r=Is(t),c=Math.max(0,Math.floor(t.unspentAp??0)),g=t.inventory.find(k=>k.templateId==="ap_reset_scroll"),p=$t.map(k=>{const C=kt[k],$=r[k];return`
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
          ${g?`<button type="button" class="btn-secondary btn-xs" id="btn-use-ap-reset">Use Stat Reset (×${g.quantity})</button>`:""}
        </div>
      </div>

      <div class="ap-stats-grid">${p}</div>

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
  `,e.querySelectorAll("[data-alloc-ap]").forEach(k=>{k.addEventListener("click",()=>{const[C,$]=(k.dataset.allocAp??"").split(":");C&&s.send({type:"allocate_ap",stat:C,amount:Number($)||1})})}),e.querySelector("#btn-auto-ap")?.addEventListener("click",()=>{s.send({type:"auto_allocate_ap"})}),e.querySelector("#btn-use-ap-reset")?.addEventListener("click",()=>{g&&s.send({type:"use_item",itemId:g.id})})}function io(e,s){return e?e.id==="npc_instructor_knight"||e.sprite==="npc_instructor_knight"?"knight":e.id==="npc_instructor_wizard"||e.sprite==="npc_instructor_wizard"?"wizard":e.id==="npc_instructor_ranger"||e.sprite==="npc_instructor_ranger"?"ranger":s:s}function no(e,s){const{player:t,activeJobInstructor:o}=s,r=io(o,t.classId),c=r===t.classId,g=rt[r],p=rt[t.classId],k=wt[t.classId],C=wt[r],$=mt(t),L=t.subClass?Be[t.subClass]:null,T=c&&$<1&&t.level>=$e,J=c&&$>=1&&t.level>=me&&!t.subClass,F=c&&$>=1,U=c&&F&&t.level>=me,Q=o?.sprite??C.npcId,h=s.getNpcSpriteUrl(Q),H=o?.name??C.name,j=o?.dialogue??`Train hard to unlock your Level ${$e} 1st Job and Level ${me} 2nd Job specialization!`,d=`
    <div class="job-instructor-hero" style="border-color:${g.accentColor}66;">
      <div class="job-instructor-portrait" style="border-color:${g.accentColor}88;">
        ${h?`<img src="${h}" alt="" draggable="false" />`:""}
      </div>
      <div class="job-instructor-meta">
        <div class="job-instructor-name" style="color:${g.accentColor}">${i(H)}</div>
        <div class="job-instructor-quote">${i(j)}</div>
      </div>
    </div>
  `,S=c?"":`<div class="job-instructor-preview-note">
         Previewing <strong>${i(g.name)}</strong> job paths. To advance your <strong>${i(p.name)}</strong>, visit <strong>${i(k.shortName)}</strong> inside Valenhold's ${i(k.hall)}.
       </div>`,y=ba(r),u=se[g.starterWeaponId],a=se[g.beginnerWeaponId],m=Ts(r).filter(x=>x.unlockLevel<=$e),_=Gt(r).find(x=>x.jobTier===1),q=r==="knight"?`${u?.name??"Iron Runeblade"} + Oak Buckler`:u?.name??"Class Weapon",n=_?(()=>{const x=Ze(_.id);return`
          <div class="subclass-spell-row">
            <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${x.bg2}, ${x.bg} 82%); border-color:${x.rim}; color:${x.fg};">${x.iconSvg}</span>
            <div class="subclass-spell-info">
              <strong style="color:${x.rim}">${i(_.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${_.range}t)</span></strong>
              <span>${i(_.description)}</span>
            </div>
          </div>`})():"",l=m.map(x=>{const W=He(x.id);return`
        <div class="subclass-spell-row">
          ${W?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${W.bg2}, ${W.bg} 82%); border-color:${W.rim}; color:${W.fg};">${W.iconSvg}</span>`:""}
          <div class="subclass-spell-info">
            <strong style="color:${x.color}">${i(x.name)} <span style="color:var(--ink-muted); font-weight:500;">(${x.mpCost} MP • ${(x.cooldownMs/1e3).toFixed(1)}s)</span></strong>
            <span>${i(x.description)}</span>
          </div>
        </div>`}).join(""),v=`
    <div class="first-job-card${F?" is-chosen":T?" is-ready":""}" style="border-color:${F?g.accentColor:T?"#fde047":`${g.accentColor}55`}">
      <div class="subclass-card-head">
        <div class="item-icon-tile item-icon-tile-sm" style="border-color:${g.accentColor}88;">
          <img src="${de(g.starterWeaponId)}" alt="" class="item-sprite-img" draggable="false" />
        </div>
        <div>
          <h4 style="color:${g.accentColor}; margin:0;">1st Job — ${i(g.name)} (Lv.${$e})</h4>
          <span class="subclass-title">${i(g.title)} • Upgrades from Beginner (${i(a?.name??"Training Gear")})</span>
        </div>
        ${F?'<span class="skill-node-state state-active">COMPLETED ✓</span>':T?'<span class="tab-badge tab-badge-gold">READY!</span>':""}
      </div>
      <p class="subclass-desc">${i(g.description)}</p>
      <ul class="subclass-perks">
        <li>Unlocks real <strong>${i(g.name)} weapons &amp; shields</strong> (grants <strong>${i(q)}</strong> immediately!)</li>
        <li>Upgrades your Main Attack to <strong>${i(_?.name??`${g.name} Attack`)}</strong> &amp; grants <strong>+2 Bonus Ability Points</strong></li>
        <li>Unlocks your full 1st Job <strong>${i(g.name)}</strong> Ability Trees across Lv.10–20 (enough points to max all by Lv.30!)</li>
      </ul>
      <div class="subclass-spells-box">
        <div class="subclass-spells-heading">Core 1st Job Abilities &amp; Main Attack (Lv.${$e})</div>
        ${n}${l}
      </div>
      <div class="subclass-footer">
        ${c?F?`<span style="color:#6ee787; font-size:0.78rem; font-weight:700;">★ 1st Job (${i(g.name)}) Active</span>`:`<button type="button" class="btn-primary" id="btn-advance-first-job" data-advance-first-job="1" ${T?"":"disabled"}>${T?`Advance to 1st Job: ${i(g.name)} (+2 Pts)`:`Unlocks at Lv.${$e} (${t.level}/${$e})`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${i(g.name)} 1st Job Path</span>`}
      </div>
    </div>
  `,E=y.map(x=>{const W=c&&t.subClass===x.id,O=!U||!!t.subClass,Y=ga(x.id),N=Gt(r,x.id).find(G=>G.jobTier===2),re=N?(()=>{const G=Ze(N.id);return`
              <div class="subclass-spell-row">
                <span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${G.bg2}, ${G.bg} 82%); border-color:${G.rim}; color:${G.fg};">${G.iconSvg}</span>
                <div class="subclass-spell-info">
                  <strong style="color:${G.rim}">${i(N.name)} <span class="spell-role-tag tag-main-atk">Main Attack</span> <span style="color:var(--ink-muted); font-weight:500;">(Range ${N.range}t)</span></strong>
                  <span>${i(N.description)}</span>
                </div>
              </div>`})():"",ce=Y.length>0||re?`<div class="subclass-spells-box">
              <div class="subclass-spells-heading">Exclusive 2nd Job Main Attack &amp; Abilities</div>
              ${re}
              ${Y.map(G=>{const Z=He(G.id);return`
                    <div class="subclass-spell-row">
                      ${Z?`<span class="subclass-spell-orb" style="background:radial-gradient(circle at 30% 25%, ${Z.bg2}, ${Z.bg} 82%); border-color:${Z.rim}; color:${Z.fg};">${Z.iconSvg}</span>`:""}
                      <div class="subclass-spell-info">
                        <strong style="color:${G.color}">${i(G.name)} <span style="color:var(--ink-muted); font-weight:500;">(${G.mpCost} MP • ${(G.cooldownMs/1e3).toFixed(1)}s)</span></strong>
                        <span>${i(G.description)}</span>
                      </div>
                    </div>`}).join("")}
            </div>`:"";return`
        <div class="subclass-card${W?" is-chosen":""}" style="border-color:${W?x.color:`${x.color}44`}">
          <div class="subclass-card-head">
            <span class="subclass-badge" style="border-color:${x.color}; color:${x.color}">${i(x.badge)}</span>
            <div>
              <h4 style="color:${x.color}; margin:0;">${i(x.name)}</h4>
              <span class="subclass-title">${i(x.title)}</span>
            </div>
            ${W?'<span class="skill-node-state state-active">ACTIVE JOB</span>':""}
          </div>
          <p class="subclass-desc">${i(x.description)}</p>
          <ul class="subclass-perks">
            ${x.perks.map(G=>`<li>${i(G)}</li>`).join("")}
          </ul>
          ${ce}
          <div class="subclass-footer">
            ${c?W?'<span style="color:var(--gold-bright); font-size:0.78rem; font-weight:700;">★ 2nd Job Mastery Active</span>':t.subClass?`<button type="button" class="btn-secondary" data-respec-subclass="${x.id}">Switch to ${i(x.name)} (${t.inventory.some(G=>G.templateId==="subclass_respec_scroll")?"Use Tome":"1,500g"})</button>`:`<button type="button" class="btn-primary" data-choose-subclass="${x.id}" ${O?"disabled":""}>${F?U?`Advance to ${i(x.name)} (+2 Pts)`:`Unlocks at Lv.${me}`:`Requires 1st Job (Lv.${$e}) &amp; Lv.${me}`}</button>`:`<span style="color:var(--ink-muted); font-size:0.74rem;">${i(g.name)} 2nd Job Path</span>`}
          </div>
        </div>
      `}).join(""),z=c?`
      <div class="job-roadmap-strip">
        <div class="job-step${$===0?" is-current":" is-done"}">
          <span class="job-step-lvl">Lv.1</span>
          <strong>Beginner</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${$===1?" is-current":$>=2?" is-done":T?" is-ready":""}">
          <span class="job-step-lvl">Lv.${$e}</span>
          <strong>1st Job: ${i(g.name)}</strong>
        </div>
        <span class="job-step-arrow">→</span>
        <div class="job-step${$>=2?" is-current":J?" is-ready":""}">
          <span class="job-step-lvl">Lv.${me}</span>
          <strong>2nd Job: ${L?i(L.name):"Specialization"}</strong>
        </div>
      </div>

      <div class="talents-banner">
        <div>
          <div class="talents-banner-title">Current Job: <span style="color:${L?L.color:$===0?"#d6cbb5":g.accentColor}">${i(fa(t))}</span> • Level ${t.level}</div>
          <div class="talents-banner-sub">${L?`You have mastered the 2nd Job path of the ${L.title}. You may switch paths below with a Tome of Reawakening or 1,500g.`:T?`You reached Level ${$e}! Advance to ${g.name} below to unlock real weapons, 1st Job abilities & +2 Ability Points.`:$===0?`Train as a Beginner until Level ${$e} to advance into your 1st Job (${g.name}), then specialize at Level ${me}!`:U?`Choose your Level ${me} 2nd Job specialization below (+2 Bonus Ability Points)!`:`Reach Level ${me} to specialize your ${g.name} into an elite 2nd Job.`}</div>
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="talents-body">
      ${d}
      ${S}
      ${z}
      ${v}
      <h3 class="section-heading" style="margin:8px 0 4px;">2nd Job Specializations (Lv.${me})</h3>
      <div class="subclass-grid">${E}</div>
    </div>
  `,c&&(e.querySelector("[data-advance-first-job]")?.addEventListener("click",()=>{s.send({type:"advance_first_job"})}),e.querySelectorAll("[data-choose-subclass]").forEach(x=>{x.addEventListener("click",()=>{const W=x.dataset.chooseSubclass;W&&s.send({type:"choose_subclass",subClass:W})})}),e.querySelectorAll("[data-respec-subclass]").forEach(x=>{x.addEventListener("click",()=>{const W=x.dataset.respecSubclass;W&&s.send({type:"respec_subclass",subClass:W})})}))}function it(e,s){const{player:t,bankFilter:o,bankVaultTab:r}=s,c=t.bank??[],g=t.sharedBank??[],p=r==="shared",k=p?g:c,C=p?It:cs(t);if(p)ye.clear();else{const a=new Set(c.map(m=>m.id));for(const m of Array.from(ye))a.has(m)||ye.delete(m)}const $=`
    <div class="talents-tabs" style="margin-bottom:6px;">
      <button type="button" class="talents-tab-btn${p?"":" active"}" data-bank-vault-tab="personal">
        ${R("npc_banker","px-icon-xs")} Personal (${c.length}/${cs(t)})
      </button>
      <button type="button" class="talents-tab-btn${p?" active":""}" data-bank-vault-tab="shared">
        ${R("crate","px-icon-xs")} Shared Account (${g.length}/${It})
      </button>
    </div>`,L=f.bankSearchQuery.trim().toLowerCase(),T=a=>{if(L&&!(a.name.toLowerCase().includes(L)||a.description.toLowerCase().includes(L)||a.rarity.toLowerCase().includes(L)))return!1;if(o==="all")return!0;const m=se[a.templateId];return o==="scroll"?!!(m?.scrollSpec||a.templateId.includes("reset_scroll")):o==="equipment"?a.kind==="equipment"||a.kind==="tool":o==="consumable"?a.kind==="consumable":a.kind==="material"&&!m?.scrollSpec},J=k.filter(T),U=[{id:"all",label:`All (${k.length})`},{id:"equipment",label:"Gear"},{id:"material",label:"Res"},{id:"consumable",label:"Food"},{id:"scroll",label:"Scrolls"}].map(a=>`<button type="button" class="talents-tab-btn${o===a.id?" active":""}" data-bank-filter="${a.id}">${a.label}</button>`).join(""),Q=(a,m)=>{const _=ne[a.rarity],q=a.kind==="equipment"?Oe(a):{},n=a.kind==="equipment"?qe(q):i(a.description),l=a.upgradeLevel>0?` +${a.upgradeLevel}`:"",v=a.quantity>1?` ×${a.quantity}`:"",E=a.kind==="equipment"&&a.slot?et(t,q,a.slot,!0):"",z=Math.max(1,Math.min(a.quantity,Te.get(`vault:${a.id}`)??a.quantity));Te.set(`vault:${a.id}`,z);const x=p?nt(a,z):0,W=!p||t.gold>=x,O=`
      <div class="equip-tooltip-head">
        ${we(a.templateId,a.rarity,{upgradeLevel:a.upgradeLevel,quantity:a.quantity,compact:!0,viewerClassId:t.classId})}
        <div class="equip-tooltip-title-col">
          <div class="equip-tooltip-title-row">
            <strong style="color:${_.color}">${a.locked?`${R("lock","px-icon-xs")} `:""}${i(a.name)}${l}${v}</strong>
            <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
          </div>
          <div class="equip-tooltip-badges">
            ${Ae(a,t)}
            <span class="item-rarity-pill" style="color:${_.color}">${_.label}</span>
          </div>
        </div>
      </div>
      <div class="equip-tooltip-stats">${n}</div>
      ${E}
      ${tt(a,!0)}
      ${Hs(a.quantity,z)}
      ${p?`<div data-tt-fee-line="1" style="font-size:0.68rem; color:${W?"#fde68a":"#fca5a5"}; margin-top:4px;">${R("coin","px-icon-xs")} Royal Transfer Fee: <strong>${x}g</strong>${W?"":` (Have ${t.gold}g)`}</div>
             <div class="equip-tooltip-actions">
               <button type="button" class="btn-primary btn-xs" data-tt-shared-withdraw="${a.id}" ${W?"":"disabled"}>
                 Withdraw${a.quantity>1?` ×${z}`:""} to Bag (-${x}g)
               </button>
             </div>`:`<div class="equip-tooltip-actions" style="align-items:center; justify-content:space-between;">
               <button type="button" class="btn-primary btn-xs" data-tt-withdraw="${a.id}">
                 Withdraw${a.quantity>1?` ×${z}`:""}
               </button>
               <span class="bank-tt-batch-hint">Tap more to batch</span>
             </div>`}`;Pe({owner:"bank",key:`bank-vault:${a.id}`,anchorEl:m,html:O,borderColor:_.color,preferredSide:"vertical",ariaLabel:a.name,highlightAnchor:p,bindEvents:Y=>{let N=z;const re=ce=>{if(N=Math.max(1,Math.min(a.quantity,ce)),Te.set(`vault:${a.id}`,N),Y.querySelectorAll("[data-split-qty]").forEach(G=>{G.classList.toggle("active",Number(G.dataset.splitQty)===N)}),p){const G=nt(a,N),Z=t.gold>=G,pe=Y.querySelector("[data-tt-fee-line]");pe&&(pe.style.color=Z?"#fde68a":"#fca5a5",pe.innerHTML=`${R("coin","px-icon-xs")} Royal Transfer Fee: <strong>${G}g</strong>${Z?"":` (Have ${t.gold}g)`}`);const le=Y.querySelector("[data-tt-shared-withdraw]");le&&(le.disabled=!Z,le.textContent=`Withdraw${a.quantity>1?` ×${N}`:""} to Bag (-${G}g)`)}else{const G=Y.querySelector("[data-tt-withdraw]");G&&(G.textContent=`Withdraw${a.quantity>1?` ×${N}`:""}`)}};Y.querySelectorAll("[data-split-qty]").forEach(ce=>{ce.addEventListener("click",()=>{re(Number(ce.dataset.splitQty))})}),Y.querySelector("[data-close-tt]")?.addEventListener("click",()=>{ye.delete(a.id),I("bank"),it(e,s)}),Y.querySelector("[data-tt-withdraw]")?.addEventListener("click",()=>{ye.delete(a.id),Te.delete(`vault:${a.id}`),I("bank"),s.send({type:"bank_withdraw",itemId:a.id,quantity:N})}),Y.querySelector("[data-tt-shared-withdraw]")?.addEventListener("click",()=>{Te.delete(`vault:${a.id}`),I("bank"),s.send({type:"shared_bank_withdraw",itemId:a.id,quantity:N})})}})},h=J.length===0?L?`<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">No vault items match "${i(f.bankSearchQuery)}".</p>`:p?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Account Shared Vault is empty. Tap any unlocked item in your Backpack beside this window to transfer items across your 5 character slots (gold transfer fee applies).</p>':'<p style="color:var(--ink-muted); font-size:0.76rem; margin:8px 0;">Empty vault tab. Select items from your Backpack beside this window to deposit!</p>':`<div class="compact-icon-grid bank-dual-grid">${J.map(a=>{const m=ne[a.rarity],_=st(a),q=!p&&ye.has(a.id),n=p?` • Withdraw Fee ${nt(a,a.quantity)}g`:"";return`
              <button
                type="button"
                class="compact-icon-tile${q?" is-bank-picked":""}${a.locked?" is-item-locked":""}"
                data-bank-vault-tile="${a.id}"
                data-tt-anchor="1"
                data-tt-owner="bank"
                data-base-border-color="${m.color}"
                style="border-color:${q?"#4ade80":m.color};"
                title="${i(a.name)} • ${i(_.label)}${n}${a.locked?" (Locked)":""}"
                aria-label="${i(a.name)} (${i(_.label)})"
              >
                <img src="${de(a.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${q?'<span class="bank-pick-check" aria-hidden="true">✓</span>':""}
                ${a.locked?`<span class="compact-tile-lock" aria-hidden="true">${R("lock","px-icon-xs")}</span>`:""}
                ${a.upgradeLevel>0?`<span class="compact-tile-upg">+${a.upgradeLevel}</span>`:""}
                ${a.quantity>1?`<span class="compact-tile-qty">×${a.quantity}</span>`:Ge(a,t.classId,"is-br")}
              </button>`}).join("")}</div>`,H=ye.size,j=va,d=t.inventory.reduce((a,m)=>m.kind==="material"&&!m.locked?a+m.quantity:a,0),S=As(t.resourcePouches),y=d+S;e.innerHTML=`
    ${$}
    ${p?`<div class="panel-card" style="padding:6px 8px; margin-bottom:6px; border-color:rgba(250,204,21,0.38); font-size:0.68rem; color:var(--ink-muted);">
             <strong style="color:var(--gold-bright);">${R("coin","px-icon-xs")} Account Shared Vault (${g.length}/${It})</strong> — Accessible by all 5 character slots on your account.<br />
             Royal Transfer Fee per move: Common ${j.common}g · Uncommon ${j.uncommon}g · Rare ${j.rare}g · Epic ${j.epic}g · Mythic ${j.mythic}g (+25g/upgrade).
           </div>`:`<div class="compact-quick-bar" style="flex-wrap:wrap; gap:5px;">
             <span style="font-size:0.72rem; color:var(--ink-muted);">${R("npc_banker","px-icon-xs")} Vault: <strong style="color:var(--gold-bright)">${k.length}/${C}</strong>${C>ds?` <span style="color:#86efac;">(+${C-ds} Guild)</span>`:""}</span>
             <div style="margin-left:auto; display:flex; gap:4px; flex-wrap:wrap;">
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-sort" title="Merge stacks &amp; sort Vault by category and class">⇅ Sort</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-bank-quick-stack" title="Deposit unlocked Bag items matching existing Bank stacks">${R("crate","px-icon-xs")} Quick-Stack</button>
               <button type="button" class="${y>0?"btn-primary bank-btn-emerald":"btn-secondary"} btn-xs" id="btn-bank-deposit-resources" ${y===0?"disabled":""} title="Deposit all raw resources from Skill Pouches &amp; Backpack into Bank Vault">Deposit Raw${y>0?` (${y})`:""}</button>
             </div>
           </div>`}
    <div class="bag-search-bar">
      <input
        id="bank-search-input"
        class="bag-search-input"
        type="text"
        placeholder="Search vault..."
        value="${i(f.bankSearchQuery)}"
        aria-label="Search Bank Vault"
      />
      ${f.bankSearchQuery?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-search-clear" aria-label="Clear search">✕</button>':""}
    </div>
    <div class="talents-tabs">${U}</div>
    ${h}
    ${p?`<div class="bank-batch-bar">
             <span class="bank-batch-status">Tap any item to withdraw (-Transfer Fee) • Your Gold: <strong style="color:var(--gold-bright)">${t.gold}g</strong></span>
           </div>`:`<div class="bank-batch-bar">
             <span class="bank-batch-status">${H>0?`<strong>${H}</strong> selected`:"Tap 1 or multiple items"}</span>
             <div class="bank-batch-actions">
               ${H>0?'<button type="button" class="btn-secondary btn-xs" id="btn-bank-vault-clear">Clear</button>':""}
               <button type="button" class="btn-primary btn-xs bank-btn-emerald" id="btn-bank-withdraw-selected" ${H===0?"disabled":""}>
                 ${H>0?`Withdraw (${H})`:"Withdraw Selected"}
               </button>
             </div>
           </div>`}
  `,De(e,"bank");const u=e.querySelector("#bank-search-input");if(u?.addEventListener("input",()=>{const a=u.selectionStart??u.value.length;f.bankSearchQuery=u.value,I("bank"),it(e,s);const m=e.querySelector("#bank-search-input");m&&(m.focus(),m.setSelectionRange(a,a))}),e.querySelector("#btn-bank-search-clear")?.addEventListener("click",()=>{f.bankSearchQuery="",I("bank"),it(e,s)}),e.querySelectorAll("[data-bank-vault-tab]").forEach(a=>{a.addEventListener("click",()=>{const m=a.dataset.bankVaultTab==="shared"?"shared":"personal";m!==r&&(Na(),s.onSetBankVaultTab(m))})}),e.querySelectorAll("[data-bank-vault-tile]").forEach(a=>{a.addEventListener("click",()=>{const m=a.dataset.bankVaultTile,_=k.find(l=>l.id===m);if(!_)return;if(p){f.activeEquipTooltipOwner==="bank"&&f.activeEquipTooltipKey===`bank-vault:${m}`?I("bank"):Q(_,a);return}ye.has(m)?ye.delete(m):ye.add(m);const q=e.closest(".rpg-window-scroll"),n=q?.scrollTop??0;if(it(e,s),q&&(q.scrollTop=n),ye.size===1){const[l]=Array.from(ye),v=k.find(z=>z.id===l),E=e.querySelector(`[data-bank-vault-tile="${l}"]`);v&&E&&Q(v,E)}else I("bank")})}),e.querySelector("#btn-bank-vault-clear")?.addEventListener("click",()=>{ye.clear(),I("bank"),it(e,s)}),e.querySelector("#btn-bank-withdraw-selected")?.addEventListener("click",()=>{const a=Array.from(ye);a.length!==0&&(ye.clear(),I("bank"),a.length===1?s.send({type:"bank_withdraw",itemId:a[0]}):s.send({type:"bank_withdraw_batch",itemIds:a}))}),e.querySelector("#btn-bank-sort")?.addEventListener("click",()=>{I("bank"),s.send({type:"bank_sort"})}),e.querySelector("#btn-bank-quick-stack")?.addEventListener("click",()=>{I("bank"),s.send({type:"bank_quick_stack"})}),e.querySelector("#btn-bank-deposit-resources")?.addEventListener("click",()=>{I("bank"),s.send({type:"bank_deposit_resources"})}),e.querySelectorAll("[data-bank-filter]").forEach(a=>{a.addEventListener("click",()=>{I("bank");const m=a.dataset.bankFilter;m&&s.onSetBankFilter(m)})}),f.activeEquipTooltipOwner==="bank"&&f.activeEquipTooltipKey?.startsWith("bank-vault:")){const a=f.activeEquipTooltipKey.slice(11),m=k.find(q=>q.id===a),_=m?e.querySelector(`[data-bank-vault-tile="${a}"]`):null;m&&_&&(p||ye.size===1)?Q(m,_):I("bank")}}export{Ae as A,st as B,Ge as C,Da as D,Ja as E,De as F,Wa as G,Pe as H,ja as I,_t as J,tt as K,Jt as L,ys as R,b as S,Yt as _,Xa as a,bo as b,Na as c,I as d,uo as e,yo as f,Ha as g,He as h,ho as i,go as j,Ze as k,mo as l,f as m,Pa as n,i as o,$o as p,fo as q,ko as r,$s as s,vo as t,Oa as u,we as v,Rs as w,Ie as x,qe as y,et as z};
