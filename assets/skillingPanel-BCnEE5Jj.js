import{t as _,u as M,J as dt,H as pt}from"./sprites-BGPhCpIA.js";import{o as a,v as Q,m as b,G as ut,A as Z,F as J,d as B,x as mt,y as vt,H as tt}from"./modals-CNvZSLfH.js";import{aH as D,b_ as rt,b$ as W,I as N,c0 as bt,aI as P,R as j,c1 as X,c2 as K,c3 as et,A as gt,o as $t,$ as kt,c4 as ft,c5 as U,c6 as st,c7 as ht,c8 as yt,c9 as xt,ca as z,C as Ct,ay as St,cb as V,cc as Y,cd as F,ce as Tt,F as lt,cf as at,M as ot,cg as it,bN as Lt,s as wt,bg as Et,ch as It,bR as qt,ci as Mt}from"./shared-BVAd2JyH.js";let Ot="all";function nt(p,v){const{player:s,skillsTab:y}=v,O=ft(s),L=U.filter(u=>s.claimedDiaries?.includes(u.id)).length,q=U.filter(u=>{const e=st(s,u);return e.allDone&&!e.claimed}).length,w=`
    <div class="talents-tabs" role="tablist">
      <button type="button" role="tab" class="talents-tab-btn${y==="skills"?" active":""}" data-skills-tab="skills" id="tab-skills-main">
        Skills (12)
      </button>
      <button type="button" role="tab" class="talents-tab-btn${y==="collection"?" active":""}" data-skills-tab="collection" id="tab-skills-collection">
        C-Log (${O.discovered}/${O.total})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${y==="diaries"?" active":""}" data-skills-tab="diaries" id="tab-skills-diaries">
        Diaries (${L}/${U.length})${q>0?` <span class="tab-badge-gold">${q}!</span>`:""}
      </button>
      <button type="button" role="tab" class="talents-tab-btn${y==="hiscores"?" active":""}" data-skills-tab="hiscores" id="tab-skills-hiscores">
        ${M("trophy","px-icon-xs")} Hiscores
      </button>
    </div>
  `;if(y==="collection"){const u=s.collectionLog??{},e=new Set(s.ownedPets??[]),n=new Set(s.ownedMounts??[]),g=ht(s),o=t=>{if(t.startsWith("pet:")){const c=t.slice(4),x=Lt[c],R=e.has(c)||(u[t]??0)>0,G=R?Math.max(1,u[t]??1):0;return{id:t,name:x?.name??c,rarity:x?.rarity??"rare",spriteUrl:x?dt(x.id):_("starlight_stone"),found:R,count:G,kindLabel:"Follower Pet",statsLine:x?`${x.tagline} • ${x.perk.summary}`:"",sources:x?[x.adoptCostGold?`Pet Sanctuary (${x.adoptCostGold}g)`:x.sourceLabel]:["Pet Sanctuary"]}}if(t.startsWith("mount:")){const c=t.slice(6),x=wt[c],R=n.has(c)||(u[t]??0)>0,G=R?Math.max(1,u[t]??1):0;return{id:t,name:x?.name??c,rarity:x?.rarity??"rare",spriteUrl:x?pt(x.id):_("starlight_stone"),found:R,count:G,kindLabel:"Mount",statsLine:x?`+${Math.round(x.speedBonus*100)}% Move Speed • ${x.tagline}`:"",sources:x?[x.adoptCostGold?`Royal Stables (${x.adoptCostGold}g)`:x.sourceLabel]:["Royal Stables"]}}const r=N[t],l=u[t]??0,f=l>0,h=[];for(const c of Object.values(Et)){if(c.isTrainingDummy)continue;const x=c.drops.find(R=>R.templateId===t);x&&h.push(`${c.name} (Lv.${c.level} • ${Math.round(x.chance*100)}%)`)}for(const c of F)c.outputTemplateId===t&&h.push(`Smithing Lv.${c.reqLevel}`);for(const c of W)c.outputTemplateId===t&&h.push(`Cooking Lv.${c.reqLevel}`);for(const c of X)c.outputTemplateId===t&&h.push(`Herblore Lv.${c.reqLevel}`);for(const c of K)c.outputTemplateId===t&&h.push(`Runecrafting Lv.${c.reqLevel}`);for(const c of Object.values(lt))c.catches.some(x=>x.templateId===t)&&h.push(`Fishing: ${c.name} (Lv.${c.reqLevel})`);for(const c of Object.values(at))c.logTemplateId===t&&h.push(`Woodcutting: ${c.name} (Lv.${c.reqLevel})`);for(const c of Object.values(ot))c.oreTemplateId===t&&h.push(`Mining: ${c.name} (Lv.${c.reqLevel})`);for(const c of Object.values(it))c.herbTemplateId===t&&h.push(`Herblore: ${c.name} (Lv.${c.reqLevel})`);const k=It.find(c=>c.templateId===t);k&&h.push(`Slayer Shop (${k.pointCost} pts)`);const I=qt.find(c=>c.templateId===t);I&&h.push(`Dungeon PQ Shop (${I.tokenCost} tokens)`);const E=U.find(c=>c.rewardCapeTemplateId===t);return E&&h.push(`${E.name} Reward`),{id:t,name:r?.name??t,rarity:r?.defaultRarity??"common",spriteUrl:_(t),found:f,count:l,kindLabel:r?.kind==="equipment"&&r.slot?mt[r.slot]:r?.kind??"Item",statsLine:r?.baseStats?vt(r.baseStats):r?.description??"",sources:h.length>0?h.slice(0,6):["Special drop, Rift chest, or Quest reward"]}},$=(t,r)=>{const l=o(t);b.inspectedCollectionEntryId=t;const f=j[l.rarity],h=!t.startsWith("pet:")&&!t.startsWith("mount:")?N[t]:void 0,k=`
        <div class="equip-tooltip-head">
          <div class="clog-tt-icon" style="border-color:${f.color}88;">
            <img src="${l.spriteUrl}" alt="" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${f.color};">${a(l.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${f.color};">${f.label} ${a(l.kindLabel)}</span>
              ${h?Z(h,s):""}
              <span class="item-rarity-pill" style="color:${l.found?"#6ee787":"#94a3b8"};">${l.found?`Obtained ×${l.count}`:"Undiscovered"}</span>
            </div>
          </div>
        </div>
        ${l.statsLine?`<div class="equip-tooltip-stats">${a(l.statsLine)}</div>`:""}
        <div style="margin-top:4px;">
          <div style="font-size:0.65rem; font-weight:700; color:var(--gold-bright); margin-bottom:3px;">How to Obtain</div>
          <div class="clog-source-list">
            ${l.sources.map(I=>`<span class="clog-source-chip">${a(I)}</span>`).join("")}
          </div>
        </div>`;tt({owner:"skills",key:`clog:${t}`,anchorEl:r,html:k,borderColor:f.color,preferredSide:"right",wide:!0,ariaLabel:l.name,bindEvents:I=>{I.querySelector("[data-close-tt]")?.addEventListener("click",()=>{B("skills")})}})},m=b.collectionSearch.trim().toLowerCase(),T=b.collectionFilter,S=yt.map(t=>{const r=g.pct>=t.pct;return`
        <span class="clog-milestone-chip${r?" is-reached":""}" title="${a(`${t.label}: +${Math.round(t.dropLuckBonus*100)}% Drop Luck, +${Math.round(t.goldBonus*100)}% Gold • Unlocks title "${t.titleReward}"`)}">
          ${r?"✓ ":""}${t.pct}% · +${Math.round(t.dropLuckBonus*100)}% Luck / +${Math.round(t.goldBonus*100)}% Gold
        </span>`}).join(""),d=xt.map(t=>{const r=t.templateIds.map(k=>o(k)),l=r.filter(k=>k.found).length,f=r.filter(k=>!(T==="found"&&!k.found||T==="missing"&&k.found||m&&!k.name.toLowerCase().includes(m)&&!t.name.toLowerCase().includes(m)));if(f.length===0)return"";const h=f.map(k=>{const I=j[k.rarity],E=b.activeEquipTooltipOwner==="skills"&&b.inspectedCollectionEntryId===k.id;return`
            <button
              type="button"
              class="clog-tile${k.found?" is-found":" is-missing"}${E?" is-selected":""}"
              data-clog-id="${a(k.id)}"
              data-tt-anchor="1"
              data-tt-owner="skills"
              title="${a(k.name)}${k.found?` (Obtained ×${k.count})`:" (Undiscovered — tap for sources)"}"
              style="${E?"border-color:#ffe07d;":k.found?`border-color:${I.color}88;`:""}"
            >
              <img src="${k.spriteUrl}" alt="${a(k.name)}" class="clog-tile-img" draggable="false" />
              <span class="clog-tile-name">${a(k.name)}</span>
              ${k.found?`<span class="clog-tile-count" style="color:${I.color};">×${k.count}</span>`:'<span class="clog-tile-count">???</span>'}
            </button>`}).join("");return`
        <div class="clog-category-card">
          <div class="quick-slots-head" style="margin-bottom:4px;">
            <strong style="color:var(--gold-bright); font-size:0.86rem;">${a(t.name)}</strong>
            <span class="item-rarity-pill" style="color:${l===t.templateIds.length?"#6ee787":"#e2d7c5"};">${l} / ${t.templateIds.length}</span>
          </div>
          <div class="item-stats-line" style="margin-bottom:8px;">${a(t.subtitle)}</div>
          <div class="clog-grid">${h}</div>
        </div>`}).filter(Boolean).join("");p.innerHTML=`
      ${w}
      <div class="skills-guide-banner clog-milestone-banner">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; width:100%;">
          <div>
            <strong>Collection Log</strong>
            <span style="color:var(--ink-muted); font-size:0.7rem; margin-left:4px;">
              ${g.highestMilestone?`Active: ${a(g.highestMilestone.label)} (+${Math.round(g.dropLuckBonus*100)}% Luck, +${Math.round(g.goldBonus*100)}% Gold)`:"Reach 25% to unlock permanent Drop Luck & Gold bonuses!"}
            </span>
          </div>
          <span class="item-rarity-pill" style="color:#ffd54f; font-weight:700;">${g.discovered} / ${g.total} (${g.pct}%)</span>
        </div>
        <div class="skill-xp-track" style="width:100%; margin:5px 0;">
          <div class="skill-xp-fill" style="width:${g.pct}%; background:linear-gradient(90deg,#f59e0b,#fde047);"></div>
        </div>
        <div class="clog-milestones-row">${S}</div>
      </div>
      <div class="ge-toolbar" style="margin-bottom:8px;">
        <input id="collection-search-input" class="ge-search-input" type="search" placeholder="Search relics, pets, mounts..." value="${a(b.collectionSearch)}" />
        <div class="clog-filter-pills">
          <button type="button" class="hs-cat-pill${T==="all"?" active":""}" data-clog-filter="all">All</button>
          <button type="button" class="hs-cat-pill${T==="found"?" active":""}" data-clog-filter="found">Found</button>
          <button type="button" class="hs-cat-pill${T==="missing"?" active":""}" data-clog-filter="missing">Missing</button>
        </div>
      </div>
      <div class="compact-inspector-hint">Tap any entry to inspect its stats &amp; where to obtain it.</div>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${d||'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No Collection Log entries match this filter.</p>'}
      </div>
    `,J(p,"skills");const i=p.querySelector("#collection-search-input");if(i?.addEventListener("input",()=>{b.collectionSearch=i.value,B("skills"),nt(p,v);const t=p.querySelector("#collection-search-input");t&&(t.focus(),t.setSelectionRange(t.value.length,t.value.length))}),p.querySelectorAll("[data-clog-filter]").forEach(t=>{t.addEventListener("click",()=>{B("skills"),b.collectionFilter=t.dataset.clogFilter??"all",nt(p,v)})}),p.querySelectorAll("[data-clog-id]").forEach(t=>{t.addEventListener("click",()=>{const r=t.dataset.clogId??"";r&&(b.activeEquipTooltipOwner==="skills"&&b.activeEquipTooltipKey===`clog:${r}`?B("skills"):$(r,t))})}),b.activeEquipTooltipOwner==="skills"&&b.inspectedCollectionEntryId){const t=p.querySelector(`[data-clog-id="${CSS.escape(b.inspectedCollectionEntryId)}"]`);t?$(b.inspectedCollectionEntryId,t):B("skills")}}else if(y==="diaries"){const u=U.map(e=>{const n=st(s,e),g=N[e.rewardCapeTemplateId],o=n.tasks.map(m=>`
          <div class="diary-task-row${m.done?" is-done":""}">
            <span class="diary-task-check">${m.done?"✓":"○"}</span>
            <span class="diary-task-label">${a(m.label)}</span>
            <span class="diary-task-prog">${m.current}/${m.goal}</span>
          </div>`).join(""),$=Math.round(n.completedCount/Math.max(1,n.totalTasks)*100);return`
        <div class="diary-card${n.claimed?" is-claimed":n.allDone?" is-ready":""}" style="border-color:${e.color}66;">
          <div class="diary-card-head">
            <div>
              <strong style="color:${e.color}; font-size:0.9rem;">${a(e.name)}</strong>
              <div class="diary-perk-line">✦ Permanent Perk: <strong>${a(e.perkLabel)}</strong></div>
            </div>
            <span class="item-rarity-pill" style="color:${n.claimed?"#6ee787":n.allDone?"#fde047":e.color};">
              ${n.claimed?"Claimed ✓":n.allDone?"Ready to Claim!":`${n.completedCount} / ${n.totalTasks}`}
            </span>
          </div>
          <div class="skill-xp-track" style="margin:4px 0 6px;">
            <div class="skill-xp-fill" style="width:${$}%; background:${e.color};"></div>
          </div>
          <div class="diary-task-list">${o}</div>
          <div class="diary-reward-footer">
            <div class="diary-cape-preview">
              <img src="${_(e.rewardCapeTemplateId)}" alt="" class="cook-ing-icon" style="width:24px; height:24px;" draggable="false" />
              <span>Reward: <strong>${a(g?.name??e.rewardCapeTemplateId)}</strong> + ${e.rewardGold}g + ${e.rewardXp} XP</span>
            </div>
            ${n.claimed?'<span class="diary-claimed-tag">Perk Active ✓</span>':`<button type="button" class="btn-primary btn-xs" data-claim-diary="${e.id}" ${n.allDone?"":"disabled"}>
                    ${n.allDone?"Claim Diary Reward":`Complete ${n.totalTasks-n.completedCount} More`}
                  </button>`}
          </div>
        </div>`}).join("");p.innerHTML=`
      ${w}
      <div class="skills-guide-banner">
        <strong>Zone Achievement Diaries:</strong> Complete every regional task in a zone to unlock permanent account-wide perks and claim its exclusive <strong>Zone Diary Cape</strong>!
      </div>
      <div style="display:flex; flex-direction:column; gap:10px;">${u}</div>
    `}else if(y==="hiscores"){const u=v.hiscoresCategory,e=z.find(d=>d.id===u)??z[0],n=z.filter(d=>d.group==="overview"),g=z.filter(d=>d.group==="skill"),o=v.hiscores&&v.hiscores.category===u?v.hiscores:null,$=n.map(d=>`<button type="button" class="hs-cat-pill${u===d.id?" active":""}" data-hs-cat="${d.id}" style="${u===d.id?`border-color:${d.accentColor}; color:${d.accentColor};`:""}">${a(d.shortLabel)}</button>`).join(""),m=g.map(d=>`<button type="button" class="hs-cat-pill${u===d.id?" active":""}" data-hs-cat="${d.id}" style="${u===d.id?`border-color:${d.accentColor}; color:${d.accentColor};`:""}">${a(d.shortLabel)}</button>`).join(""),T=d=>d===1?M("medal_gold","px-icon-sm"):d===2?M("medal_silver","px-icon-sm"):d===3?M("medal_bronze","px-icon-sm"):`#${d}`;let S=`<div class="hs-loading">Loading Realm Hiscores for ${a(e.label)}...</div>`;if(o){const d=o.selfEntry?`
          <div class="hs-self-banner">
            <div>
              <span style="color:var(--ink-muted); font-size:0.7rem;">Your Rank (${a(e.shortLabel)}):</span>
              <strong style="color:var(--gold-bright); margin-left:4px;">${T(o.selfEntry.rank)} #${o.selfEntry.rank}</strong>
              <span style="color:var(--ink-muted); font-size:0.72rem; margin-left:6px;">${a(o.selfEntry.detailText)}</span>
            </div>
            <span style="font-size:0.68rem; color:var(--ink-muted);">${o.totalTracked} ranked</span>
          </div>`:`<div class="hs-self-banner"><span>${o.totalTracked} tracked in ${a(e.label)}</span></div>`,i=o.entries.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No entries ranked yet.</p>':o.entries.map(t=>{const r=u==="guilds"?!!(s.guildId&&t.id===s.guildId):t.id===s.id,l=t.classId?Ct[t.classId]:null,f=t.classId==="knight"?"#f5b041":t.classId==="wizard"?"#63b3ed":"#6ee787",h=u!=="guilds"&&t.guildTag?`<span class="hs-guild-tag" style="color:${t.guildColor??"#facc15"};">[${a(t.guildTag)}]</span> `:"";return`
                  <div class="hs-row${r?" is-self":""}${t.rank<=3?` is-top-${t.rank}`:""}">
                    <span class="hs-rank">${T(t.rank)}</span>
                    <div class="hs-name-col">
                      <div class="hs-name-line">
                        <span class="hs-online-dot${t.online?" is-online":""}" title="${t.online?"Online":"Offline"}"></span>
                        ${h}<strong>${a(t.name)}</strong>
                        ${l?`<span class="hs-class-chip" style="color:${t.jobTier===0?"#d6cbb5":f};">${a(St({classId:t.classId,jobTier:t.jobTier,subClass:t.subClass??null}))}</span>`:""}
                      </div>
                      <div class="hs-detail">${a(t.detailText)}</div>
                    </div>
                    <span class="hs-score" style="color:${e.accentColor};">${t.primaryValue.toLocaleString()}</span>
                  </div>`}).join("");S=`
        ${d}
        <div class="hs-list">${i}</div>
      `}p.innerHTML=`
      ${w}
      <div class="hs-header-bar">
        <div>
          <strong style="color:${e.accentColor}; font-size:0.86rem;">${M("trophy","px-icon-sm")} ${a(e.label)}</strong>
          <div style="font-size:0.68rem; color:var(--ink-muted);">Live rankings across all online &amp; saved Lutik heroes</div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-hs-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${$}</div>
      <div class="hs-cat-group hs-cat-skills">${m}</div>
      ${S}
    `}else{const u=V(s,"fishing_pole",s.skills.fishing.level),e=V(s,"axe",s.skills.woodcutting.level),n=V(s,"pickaxe",s.skills.mining.level),g=Y(s.inventory,"fishing_pole",s.skills.fishing.level),o=Y(s.inventory,"axe",s.skills.woodcutting.level),$=Y(s.inventory,"pickaxe",s.skills.mining.level),m=[{key:"fishing",name:"Fishing",icon:u?.item.templateId??g?.item.templateId??"wooden_fishing_pole",color:"#63d2ff",skill:s.skills.fishing,subtitle:u?`Equipped: ${u.item.name} (T${u.tier}) ✓`:g?`In Bag: ${g.item.name} — Equip in Weapon slot to fish!`:"No Fishing Pole — Equip one to fish",unlockNote:Object.values(lt).map(i=>`${i.name} (Lv.${i.reqLevel})`).join(" • ")},{key:"woodcutting",name:"Woodcutting",icon:e?.item.templateId??o?.item.templateId??"iron_hatchet",color:"#9ae66e",skill:s.skills.woodcutting,subtitle:e?`Equipped: ${e.item.name} (T${e.tier}) ✓`:o?`In Bag: ${o.item.name} — Equip in Weapon slot to chop!`:"No Axe — Equip one to chop timber",unlockNote:Object.values(at).map(i=>`${i.name} (Lv.${i.reqLevel})`).join(" • ")},{key:"cooking",name:"Cooking",icon:"starlight_salmon_stew",color:"#ffb84d",skill:s.skills.cooking,subtitle:"Cook raw fish + timber logs at any Campfire Hearth (0% burn at Starlight Cove!)",unlockNote:`${W.filter(i=>s.skills.cooking.level>=i.reqLevel).length} / ${W.length} recipes unlocked`},{key:"mining",name:"Mining",icon:n?.item.templateId??$?.item.templateId??"bronze_pickaxe",color:"#fb923c",skill:s.skills.mining,subtitle:n?`Equipped: ${n.item.name} (T${n.tier}) ✓`:$?`In Bag: ${$.item.name} — Equip in Weapon slot to mine!`:"No Pickaxe — Equip one to mine in Ironpeak Quarry",unlockNote:Object.values(ot).map(i=>`${i.name} (Lv.${i.reqLevel})`).join(" • ")},{key:"smithing",name:"Smithing",icon:"mithril_bar",color:"#f472b6",skill:s.skills.smithing,subtitle:"Smelt mined ores & forge Mithril weapons, armor, Warding Charms & Scrolls at Ironpeak Anvil",unlockNote:`${F.filter(i=>s.skills.smithing.level>=i.reqLevel).length} / ${F.length} recipes unlocked`},{key:"herblore",name:"Herblore",icon:"elixir_scholar",color:"#4ade80",skill:s.skills.herblore??{level:1,xp:0,xpToNext:100},subtitle:"Forage wild herbs across all biomes & brew timed Combat/XP Elixirs at Alchemy Cauldrons",unlockNote:`${X.filter(i=>(s.skills.herblore?.level??1)>=i.reqLevel).length} / ${X.length} elixirs • ${Object.values(it).map(i=>`${i.name.split(" ")[0]} Lv.${i.reqLevel}`).join(", ")}`},{key:"runecrafting",name:"Runecrafting",icon:"waystone_rune",color:"#a78bfa",skill:s.skills.runecrafting??{level:1,xp:0,xpToNext:100},subtitle:"Harvest Rune Essence Monoliths & attune Waystone, Combat & Aegis Ward Runes at Runic Altars",unlockNote:`${K.filter(i=>(s.skills.runecrafting?.level??1)>=i.reqLevel).length} / ${K.length} runes unlocked`},{key:"slayer",name:"Slayer",icon:"slayer_helm",color:"#f43f5e",skill:s.skills.slayer??{level:1,xp:0,xpToNext:100},subtitle:s.slayerTask?`Active Task: ${s.slayerTask.killed}/${s.slayerTask.required} ${s.slayerTask.monsterName} (${s.slayerTask.zoneName})`:`Speak to Vex the Slayer Master in Valenhold • ${s.slayerPoints??0} Slayer Pts`,unlockNote:`Streak: ${s.slayerStreak??0} • Completed: ${s.slayerCompletedTotal??0} • Unlocks: ${s.slayerUnlocks?.length??0}/${Tt.length}`}],T=[{key:"melee",name:"Melee",icon:"iron_runeblade",color:"#f5b041",skill:s.skills.melee},{key:"magic",name:"Magic",icon:"apprentice_staff",color:"#63b3ed",skill:s.skills.magic},{key:"distance",name:"Distance",icon:"ashwood_bow",color:"#6ee787",skill:s.skills.distance},{key:"defense",name:"Defense",icon:"oak_buckler",color:"#cbd5e1",skill:s.skills.defense}],S=[...m.map(i=>({...i,shortName:i.name==="Woodcutting"?"Woodcut":i.name==="Runecrafting"?"Runecraft":i.name})),...T.map(i=>({...i,shortName:i.name}))],d=(i,t)=>{const r=S.find(C=>C.key===i);if(!r)return;b.inspectedSkillKey=i;const l=Mt(i),f=r.skill.level,h=Math.min(100,Math.round(r.skill.xp/Math.max(1,r.skill.xpToNext)*100)),k=l.categories.some(C=>C.id===b.inspectedSkillGuideCategory)?Ot:"all";b.inspectedSkillGuideCategory=k;const I=l.entries,E=new Map(l.categories.map(C=>[C.id,C.label])),c=I.filter(C=>f>=C.level).length,x=l.categories.map(C=>{const A=C.id==="all"?l.entries.length:l.entries.filter(ct=>ct.category===C.id).length,H=k===C.id;return`
            <button
              type="button"
              class="skill-guide-cat-btn${H?" active":""}"
              data-skill-guide-cat="${a(C.id)}"
              style="${H?`border-color:${l.color}; color:${l.color};`:""}"
            >
              ${a(C.label)} <span class="skill-guide-cat-count">${A}</span>
            </button>`}).join(""),R=I.map(C=>{const A=f>=C.level,H=E.get(C.category)??C.category;return`
            <div class="skill-guide-row${A?" is-unlocked":" is-locked"}">
              <div class="skill-guide-lvl-col">
                <span class="skill-guide-lvl-badge${A?" is-unlocked":""}">Lv.${C.level}</span>
              </div>
              <div class="skill-guide-icon-box" style="border-color:${A?`${l.color}88`:"rgba(148,163,184,0.28)"};">
                <img src="${_(C.iconTemplateId)}" alt="" class="item-sprite-img" draggable="false" />
              </div>
              <div class="skill-guide-entry-body">
                <div class="skill-guide-entry-head">
                  <strong>${a(C.name)}</strong>
                  <span class="skill-guide-type-chip">${a(H)}</span>
                </div>
                <div class="skill-guide-entry-detail">${a(C.detail)}</div>
                ${C.location?`<div class="skill-guide-entry-loc">${M("pin","px-icon-xs")} ${a(C.location)}</div>`:""}
              </div>
              <div class="skill-guide-state">
                ${A?'<span class="skill-guide-check" title="Unlocked">✓</span>':`<span class="skill-guide-lock" title="Requires Lv.${C.level}">${M("lock","px-icon-xs")}</span>`}
              </div>
            </div>`}).join(""),G=`
        <div class="skill-guide-tooltip-inner" id="skill-guide-panel" data-guide-skill="${a(i)}">
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${l.color}99; flex-shrink:0;">
              <img src="${_(r.icon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${l.color};">${a(l.name)} Skill Guide</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close Skill Guide">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="skill-lvl-pill">Lv.${f} • ${r.skill.xp}/${r.skill.xpToNext} XP (${h}%)</span>
              </div>
            </div>
          </div>
          <div class="skill-xp-track" style="margin:2px 0 4px;">
            <div class="skill-xp-fill" style="width:${h}%; background:${l.color};"></div>
          </div>
          <div class="skill-guide-summary">${a(l.summary)}</div>
          ${r.subtitle?`<div class="skill-guide-status-line">${a(r.subtitle)}</div>`:""}
          <div class="skill-guide-cats" role="tablist" aria-label="${a(l.name)} Unlock Categories">
            ${x}
          </div>
          <div class="skill-guide-list">
            ${R}
          </div>
          <div class="skill-guide-footer">
            <span>Unlocked <strong>${c} / ${I.length}</strong> in ${a(E.get(k)??"All")}</span>
            <span>Level Unlock Table</span>
          </div>
        </div>`;tt({owner:"skills",key:`skill:${i}`,anchorEl:t,html:G,borderColor:l.color,preferredSide:"right",wide:!0,ariaLabel:`${l.name} Skill Guide`,bindEvents:C=>{C.querySelector("[data-close-tt]")?.addEventListener("click",()=>{B("skills")}),C.querySelectorAll("[data-skill-guide-cat]").forEach(A=>{A.addEventListener("click",()=>{const H=A.dataset.skillGuideCat;H&&(b.inspectedSkillGuideCategory=H,d(i,t))})})}})};if(v.compactPhone){const i=S.map(t=>{const r=Math.min(100,Math.round(t.skill.xp/Math.max(1,t.skill.xpToNext)*100)),l=b.activeEquipTooltipOwner==="skills"&&b.inspectedSkillKey===t.key,f=`${t.color}66`;return`
            <button
              type="button"
              class="compact-skill-tile${l?" is-selected":""}"
              data-open-skill-guide="${t.key}"
              data-tt-anchor="1"
              data-tt-owner="skills"
              data-base-border-color="${f}"
              style="border-color:${l?"#ffe07d":f};"
              title="${a(t.name)} Lv.${t.skill.level} — Tap for level unlocks"
            >
              <div class="compact-skill-top">
                <img src="${_(t.icon)}" alt="" class="compact-skill-img" draggable="false" />
                <strong class="compact-skill-lvl" style="color:${t.color}">${t.skill.level}</strong>
              </div>
              <span class="compact-skill-name">${a(t.shortName)}</span>
              <div class="compact-skill-bar">
                <div class="compact-skill-bar-fill" style="width:${r}%; background:${t.color};"></div>
              </div>
            </button>`}).join("");p.innerHTML=`
        ${w}
        <div class="compact-inspector-hint">Tap any skill tile below (like <strong>Fishing</strong>) to open its level unlock guide!</div>
        <div class="compact-skill-grid">${i}</div>
      `}else{const i=(t,r,l,f,h,k,I)=>{const E=Math.min(100,Math.round(h.xp/Math.max(1,h.xpToNext)*100)),c=b.activeEquipTooltipOwner==="skills"&&b.inspectedSkillKey===t;return`
          <button
            type="button"
            class="skill-card skill-card-btn${c?" is-selected":""}"
            data-open-skill-guide="${t}"
            data-tt-anchor="1"
            data-tt-owner="skills"
            style="${c?`border-color:${f};`:""}"
          >
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${f}66;">
              <img src="${_(l)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="skill-card-body">
              <div class="skill-card-head">
                <strong style="color:${f}">${a(r)}</strong>
                <div class="skill-card-head-right">
                  <span class="skill-lvl-pill">Lv.${h.level} • ${h.xp}/${h.xpToNext} XP (${E}%)</span>
                  <span class="skill-guide-open-pill">Unlocks ▸</span>
                </div>
              </div>
              <div class="skill-xp-track">
                <div class="skill-xp-fill" style="width:${E}%; background:${f};"></div>
              </div>
              ${k?`<div class="item-stats-line">${a(k)}</div>`:""}
              ${I?`<div class="skill-unlock-note">${a(I)}</div>`:""}
            </div>
          </button>`};p.innerHTML=`
        ${w}
        <div class="skills-guide-banner">
          <strong>Tip:</strong> Tap any skill below (e.g. <strong>Fishing</strong>, <strong>Woodcutting</strong>, <strong>Mining</strong>) to pop open its <strong>Level Unlock Guide</strong> right beside it!
        </div>
        <div>
          <h3 class="section-heading">Life Skills (Gathering, Cooking &amp; Smithing)</h3>
          <div class="skills-list">
            ${m.map(t=>i(t.key,t.name,t.icon,t.color,t.skill,t.subtitle,t.unlockNote)).join("")}
          </div>
        </div>
        <div>
          <h3 class="section-heading">Combat Proficiencies</h3>
          <div class="skills-grid-2">
            ${T.map(t=>i(t.key,t.name,t.icon,t.color,t.skill)).join("")}
          </div>
        </div>
      `}if(J(p,"skills"),p.querySelectorAll("[data-open-skill-guide]").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.openSkillGuide;t&&(b.activeEquipTooltipOwner==="skills"&&b.activeEquipTooltipKey===`skill:${t}`?B("skills"):(b.inspectedSkillGuideCategory="all",d(t,i)))})}),b.activeEquipTooltipOwner==="skills"&&b.inspectedSkillKey){const i=p.querySelector(`[data-open-skill-guide="${b.inspectedSkillKey}"]`);i?d(b.inspectedSkillKey,i):B("skills")}}p.querySelectorAll("[data-skills-tab]").forEach(u=>{u.addEventListener("click",()=>{B("skills");const e=u.dataset.skillsTab;v.onSetSkillsTab(e)})}),p.querySelectorAll("[data-claim-diary]").forEach(u=>{u.addEventListener("click",()=>{v.send({type:"claim_diary",diaryId:u.dataset.claimDiary})})}),p.querySelectorAll("[data-hs-cat]").forEach(u=>{u.addEventListener("click",()=>{const e=u.dataset.hsCat;e&&v.onSelectHiscoresCategory(e)})}),p.querySelector("#btn-hs-refresh")?.addEventListener("click",()=>{v.send({type:"hiscores_query",category:v.hiscoresCategory})})}function _t(p,v){const{player:s}=v,y=s.skills.cooking,O=Math.min(100,Math.round(y.xp/Math.max(1,y.xpToNext)*100)),[L,q]=D(s),w=rt(s,"mirrorlake_fish_and_hearth"),u=s.zoneId==="starlight_cove",e=W.map(o=>{const $=N[o.outputTemplateId],m=$?.defaultRarity??"common",T=j[m],S=y.level>=o.reqLevel,d=bt(y.level,o.reqLevel,s.zoneId,w),i=Math.round(d*100);let t=999;const r=o.ingredients.map(E=>{const c=P(s,E.templateId);t=Math.min(t,Math.floor(c/E.quantity));const x=c>=E.quantity,R=N[E.templateId]?.name??E.templateId;return`
          <span class="cook-ing-chip${x?" ok":" missing"}">
            <img src="${_(E.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(R)} (${c}/${E.quantity})
          </span>`}).join(""),l=P(s,o.outputTemplateId),f=S&&t>=1;if(b.craftingOnlyCraftable&&!f)return"";const h=L===o.outputTemplateId,k=q===o.outputTemplateId,I=S?i===0?'<span class="cook-burn-badge safe">0% Burn ✓</span>':`<span class="cook-burn-badge risk">${M("node_fire","px-icon-xs")} ${i}% Burn Risk</span>`:"";return`
      <div class="item-card item-card-with-sprite${S?"":" cook-locked"}" style="border-color:${T.color}55">
        ${Q(o.outputTemplateId,m,{quantity:l>0?l:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${T.color}">${a($?.name??o.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${S?"#ffb84d":"var(--ink-muted)"}">
              ${S?`Cook Lv.${o.reqLevel} • +${o.xp} XP`:`Unlocks Cook Lv.${o.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${a(o.summary)} ${I}</div>
          <div class="cook-ing-row">${r}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-cook="${o.id}:1" ${f?"":"disabled"}>Cook 1</button>
            ${t>=5?`<button type="button" class="btn-secondary btn-xs" data-cook="${o.id}:5" ${f?"":"disabled"}>×5</button>`:""}
            ${t>1?`<button type="button" class="btn-secondary btn-xs" data-cook="${o.id}:${Math.min(20,t)}" ${f?"":"disabled"}>All (${Math.min(20,t)})</button>`:""}
            ${l>0?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${h?" is-bound":""}" data-cook-bind="0:${o.outputTemplateId}">${h?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${k?" is-bound":""}" data-cook-bind="1:${o.outputTemplateId}">${k?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),n=e.length>0?e.join(""):'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable with your Backpack ingredients. Toggle off "Craftable Only" to view all recipes.</p>',g=u?'<span class="cook-burn-badge safe">✦ Starlight Cove Hearth: 0% Burn Bonus Active!</span>':w?'<span class="cook-burn-badge safe">✦ Mirrorlake Diary: -50% Burn Risk Active!</span>':'<span style="font-size:0.72rem; color:var(--ink-muted);">Master recipes (+4 Cooking levels above req) or cook at Starlight Cove for 0% burn.</span>';p.innerHTML=`
    <div class="cook-header-card">
      <div>
        <strong style="color:#ffbe6b;">${M("node_fire","px-icon-sm")} ${a(v.cookingCampfireName||"Campfire Hearth")}</strong>
        <div class="item-stats-line">Combine caught fish &amp; chopped timber into meals that heal more than potions or grant combat buffs!</div>
        <div style="margin-top:4px;">${g}</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Cooking Lv.${y.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${O}%; background:#ffb84d;"></div>
        </div>
        <span>${y.xp}/${y.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${b.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${n}</div>
  `,p.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,_t(p,v)}),p.querySelectorAll("[data-cook]").forEach(o=>{o.addEventListener("click",()=>{const[$,m]=o.dataset.cook.split(":");v.send({type:"cook_recipe",recipeId:$,count:Number(m)||1}),v.onClose()})}),p.querySelectorAll("[data-cook-bind]").forEach(o=>{o.addEventListener("click",()=>{const[$,m]=o.dataset.cookBind.split(":"),T=Number($),S=[...D(s)];(T===0||T===1)&&(S[T]=m,v.send({type:"set_quick_consumables",slots:S}))})})}function Nt(p,v){const{player:s}=v,y=s.skills.smithing,O=Math.min(100,Math.round(y.xp/Math.max(1,y.xpToNext)*100)),L=rt(s,"ironpeak_double_bars"),q=e=>{const n=N[e.outputTemplateId],g=n?.defaultRarity??"common",o=j[g],$=y.level>=e.reqLevel;let m=999;const T=e.ingredients.map(l=>{const f=P(s,l.templateId);m=Math.min(m,Math.floor(f/l.quantity));const h=f>=l.quantity,k=N[l.templateId]?.name??l.templateId;return`
          <span class="cook-ing-chip${h?" ok":" missing"}">
            <img src="${_(l.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(k)} (${f}/${l.quantity})
          </span>`}).join(""),S=n?.stackable?P(s,e.outputTemplateId):s.inventory.filter(l=>l.templateId===e.outputTemplateId).length,d=$&&m>=1;if(b.craftingOnlyCraftable&&!d)return"";const i=e.category==="smelt"?"Smelt":"Forge",t=e.outputQuantity&&e.outputQuantity>1?` ×${e.outputQuantity}`:"",r=n?.stackable?20:5;return`
      <div class="item-card item-card-with-sprite${$?"":" cook-locked"}" style="border-color:${o.color}55">
        ${Q(e.outputTemplateId,g,{quantity:S>0?S:void 0,viewerClassId:s.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${o.color}">${a(n?.name??e.outputTemplateId)}${t}</span>
            <span class="item-card-pills">
              ${n?Z(n,s):""}
              <span class="item-rarity-pill" style="color:${$?"#f472b6":"var(--ink-muted)"}">
                ${$?`Smith Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Smith Lv.${e.reqLevel}`}
              </span>
            </span>
          </div>
          <div class="item-stats-line">${a(e.summary)}</div>
          <div class="cook-ing-row">${T}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-smith="${e.id}:1" ${d?"":"disabled"}>${i} 1</button>
            ${m>=5&&r>=5?`<button type="button" class="btn-secondary btn-xs" data-smith="${e.id}:5" ${d?"":"disabled"}>×5</button>`:""}
            ${m>1&&Math.min(r,m)!==5?`<button type="button" class="btn-secondary btn-xs" data-smith="${e.id}:${Math.min(r,m)}" ${d?"":"disabled"}>All (${Math.min(r,m)})</button>`:""}
          </div>
        </div>
      </div>`},w=F.filter(e=>e.category==="smelt").map(q).filter(Boolean).join(""),u=F.filter(e=>e.category==="forge").map(q).filter(Boolean).join("");p.innerHTML=`
    <div class="cook-header-card" style="border-color:#fb923c66;">
      <div>
        <strong style="color:#fb923c;">${M("node_anvil","px-icon-sm")} ${a(v.smithingAnvilName||"Ironpeak Furnace & Anvil")}</strong>
        <div class="item-stats-line">Smelt mined ores into bars, then hammer them into Whetstones, Tools, Mithril &amp; Obsidian Gear, Charms &amp; Scrolls!</div>
        ${L?'<div style="margin-top:4px;"><span class="cook-burn-badge safe">✦ Ironpeak Diary Active: +20% Double Ingot Smelting Yield!</span></div>':""}
      </div>
      <div class="cook-lvl-box">
        <strong>Smithing Lv.${y.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${O}%; background:#f472b6;"></div>
        </div>
        <span>${y.xp}/${y.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${b.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    ${!w&&!u?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable with your Backpack ores/bars. Toggle off "Craftable Only" to browse all recipes.</p>':`
          ${w?`<div><h3 class="section-heading">Smelting Furnace (Ore → Bars)</h3><div style="display:flex; flex-direction:column; gap:8px;">${w}</div></div>`:""}
          ${u?`<div><h3 class="section-heading">Anvil Forging (Bars → Gear, Tools &amp; Scrolls)</h3><div style="display:flex; flex-direction:column; gap:8px;">${u}</div></div>`:""}
        `}
  `,p.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,Nt(p,v)}),p.querySelectorAll("[data-smith]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.smith.split(":");v.send({type:"smith_recipe",recipeId:n,count:Number(g)||1}),v.onClose()})})}function Rt(p,v){const{player:s}=v,y=s.skills.herblore??{level:1,xp:0,xpToNext:55},O=Math.min(100,Math.round(y.xp/Math.max(1,y.xpToNext)*100)),[L,q]=D(s),w=X.map(e=>{const n=N[e.outputTemplateId],g=n?.defaultRarity??"common",o=j[g],$=y.level>=e.reqLevel;let m=999;const T=e.ingredients.map(r=>{const l=P(s,r.templateId);m=Math.min(m,Math.floor(l/r.quantity));const f=l>=r.quantity,h=N[r.templateId]?.name??r.templateId;return`
          <span class="cook-ing-chip${f?" ok":" missing"}">
            <img src="${_(r.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(h)} (${l}/${r.quantity})
          </span>`}).join(""),S=P(s,e.outputTemplateId),d=$&&m>=1;if(b.craftingOnlyCraftable&&!d)return"";const i=L===e.outputTemplateId,t=q===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${$?"":" cook-locked"}" style="border-color:${o.color}55">
        ${Q(e.outputTemplateId,g,{quantity:S>0?S:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${o.color}">${a(n?.name??e.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${$?"#4ade80":"var(--ink-muted)"}">
              ${$?`Herblore Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Herblore Lv.${e.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${a(e.summary)}</div>
          <div class="cook-ing-row">${T}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-brew="${e.id}:1" ${d?"":"disabled"}>Brew 1</button>
            ${m>=5?`<button type="button" class="btn-secondary btn-xs" data-brew="${e.id}:5" ${d?"":"disabled"}>×5</button>`:""}
            ${m>1?`<button type="button" class="btn-secondary btn-xs" data-brew="${e.id}:${Math.min(20,m)}" ${d?"":"disabled"}>All (${Math.min(20,m)})</button>`:""}
            ${S>0&&n?.kind==="consumable"?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${i?" is-bound":""}" data-craft-bind="0:${e.outputTemplateId}">${i?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${t?" is-bound":""}" data-craft-bind="1:${e.outputTemplateId}">${t?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),u=w.length>0?w.join(""):'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No elixirs are currently brewable. Toggle off "Craftable Only" to view all formulas.</p>';p.innerHTML=`
    <div class="cook-header-card" style="border-color:#4ade8066;">
      <div>
        <strong style="color:#4ade80;">${M("node_cauldron","px-icon-sm")} ${a(v.herbloreCauldronName||"Alchemy Cauldron")}</strong>
        <div class="item-stats-line">Forage wild herbs across Valenhold, Meadows, Mirrorlake, Dunes &amp; Frostpeak to brew timed Combat &amp; +25% XP Elixirs!</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Herblore Lv.${y.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${O}%; background:#4ade80;"></div>
        </div>
        <span>${y.xp}/${y.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${b.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${u}</div>
  `,p.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,Rt(p,v)}),p.querySelectorAll("[data-brew]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.brew.split(":");v.send({type:"brew_elixir",recipeId:n,count:Number(g)||1}),v.onClose()})}),p.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.craftBind.split(":"),o=Number(n),$=[...D(s)];(o===0||o===1)&&($[o]=g,v.send({type:"set_quick_consumables",slots:$}))})})}function At(p,v){const{player:s}=v,y=s.skills.runecrafting??{level:1,xp:0,xpToNext:55},O=Math.min(100,Math.round(y.xp/Math.max(1,y.xpToNext)*100)),[L,q]=D(s),w=K.map(e=>{const n=N[e.outputTemplateId],g=n?.defaultRarity??"common",o=j[g],$=y.level>=e.reqLevel;let m=999;const T=e.ingredients.map(l=>{const f=P(s,l.templateId);m=Math.min(m,Math.floor(f/l.quantity));const h=f>=l.quantity,k=N[l.templateId]?.name??l.templateId;return`
          <span class="cook-ing-chip${h?" ok":" missing"}">
            <img src="${_(l.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(k)} (${f}/${l.quantity})
          </span>`}).join(""),S=P(s,e.outputTemplateId),d=$&&m>=1;if(b.craftingOnlyCraftable&&!d)return"";const i=e.outputQuantity&&e.outputQuantity>1?` ×${e.outputQuantity}`:"",t=L===e.outputTemplateId,r=q===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${$?"":" cook-locked"}" style="border-color:${o.color}55">
        ${Q(e.outputTemplateId,g,{quantity:S>0?S:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${o.color}">${a(n?.name??e.outputTemplateId)}${i}</span>
            <span class="item-rarity-pill" style="color:${$?"#c084fc":"var(--ink-muted)"}">
              ${$?`Runecraft Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Runecraft Lv.${e.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${a(e.summary)}</div>
          <div class="cook-ing-row">${T}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-craft-rune="${e.id}:1" ${d?"":"disabled"}>Attune 1</button>
            ${m>=5?`<button type="button" class="btn-secondary btn-xs" data-craft-rune="${e.id}:5" ${d?"":"disabled"}>×5</button>`:""}
            ${m>1?`<button type="button" class="btn-secondary btn-xs" data-craft-rune="${e.id}:${Math.min(20,m)}" ${d?"":"disabled"}>All (${Math.min(20,m)})</button>`:""}
            ${S>0&&n?.kind==="consumable"?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${t?" is-bound":""}" data-craft-bind="0:${e.outputTemplateId}">${t?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${r?" is-bound":""}" data-craft-bind="1:${e.outputTemplateId}">${r?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),u=w.length>0?w.join(""):'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No runes are currently craftable. Toggle off "Craftable Only" to browse all runes.</p>';p.innerHTML=`
    <div class="cook-header-card" style="border-color:#a78bfa66;">
      <div>
        <strong style="color:#c4b5fd;">✦ ${a(v.runecraftingAltarName||"Runic Altar")}</strong>
        <div class="item-stats-line">Harvest Rune Essence Monoliths across Ironpeak, Ashen Ruins, Sunscorched Dunes, Frostpeak &amp; Caldera to attune Travel, Barrier &amp; Combat Runes!</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Runecraft Lv.${y.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${O}%; background:#a78bfa;"></div>
        </div>
        <span>${y.xp}/${y.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${b.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${u}</div>
  `,p.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,At(p,v)}),p.querySelectorAll("[data-craft-rune]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.craftRune.split(":");v.send({type:"craft_rune",recipeId:n,count:Number(g)||1}),v.onClose()})}),p.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.craftBind.split(":"),o=Number(n),$=[...D(s)];(o===0||o===1)&&($[o]=g,v.send({type:"set_quick_consumables",slots:$}))})})}function Bt(p,v){const{player:s,compactPhone:y}=v;if(y){ut(p,v,"skilling_vendor",et,`<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:4px; font-size:0.74rem; color:var(--ink-muted);">
        <span>Gold: <strong style="color:var(--gold-bright)">${s.gold}g</strong></span>
        <span>Fish ${s.skills.fishing.level} • WC ${s.skills.woodcutting.level} • Mine ${s.skills.mining.level}</span>
      </div>`,()=>Bt(p,v),!0);return}const O=et.map(L=>{const q=N[L.templateId];if(!q)return"";const w=q.defaultRarity??"common",u=j[w],e=s.inventory.some($=>$.templateId===L.templateId),n=gt(L.templateId),g=!!(n&&!$t(s,n)),o=n?kt[n]:null;return`
      <div class="item-card item-card-with-sprite${g?" shop-item-locked":""}" style="border-color:${u.color}44">
        ${Q(L.templateId,w,{compact:!0,viewerClassId:s.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${u.color}">${a(q.name)}</span>
            <span class="item-card-pills">
              ${Z(q,s)}
              <span class="gold-pill">${L.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${a(q.description)}</div>
          ${g&&o?`<div class="quest-lock-note">${M("lock","px-icon-xs")} Complete <strong>${a(o.questName)}</strong> to unlock</div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${L.templateId}" ${g||s.gold<L.price?"disabled":""}>
              ${g?`${M("lock","px-icon-xs")} Quest Locked`:e?`Owned • Buy Another (${L.price}g)`:`Buy (${L.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");p.innerHTML=`
    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; font-size:0.8rem; color:var(--ink-muted);">
      <span>Your Gold: <strong style="color:var(--gold-bright)">${s.gold}g</strong></span>
      <span>Fishing Lv.${s.skills.fishing.level} • Woodcutting Lv.${s.skills.woodcutting.level} • Mining Lv.${s.skills.mining.level}</span>
    </div>
    <div class="shop-grid">${O}</div>
  `,p.querySelectorAll("[data-buy]").forEach(L=>{L.addEventListener("click",()=>v.send({type:"buy_item",templateId:L.dataset.buy}))})}export{_t as renderCooking,Rt as renderHerblore,At as renderRunecrafting,Bt as renderSkillingVendor,nt as renderSkills,Nt as renderSmithing};
