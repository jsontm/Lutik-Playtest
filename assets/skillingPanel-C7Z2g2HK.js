import{t as _,u as M,J as vt,H as bt}from"./sprites-DH6Tc9oh.js";import{o,v as z,m as b,G as gt,A as tt,F as et,d as H,x as $t,y as kt,H as st}from"./modals-dNqSuAi0.js";import{aJ as U,c0 as pt,c1 as X,I as R,c2 as lt,c3 as ft,aK as j,R as G,c4 as K,c5 as V,c6 as ot,H as ht,q as yt,a1 as xt,c7 as St,c8 as F,c9 as at,ca as Tt,cb as Ct,cc as Lt,cd as W,C as wt,aA as Et,ce as J,cf as Z,cg as Q,ch as It,F as it,ci as nt,M as rt,cj as ct,bP as qt,u as Mt,bi as Ot,ck as Nt,bT as _t,cl as Rt}from"./shared-89ZVS1im.js";let At="all";function dt(p,m){const{player:s,skillsTab:f}=m,O=St(s),L=F.filter(u=>s.claimedDiaries?.includes(u.id)).length,I=F.filter(u=>{const e=at(s,u);return e.allDone&&!e.claimed}).length,w=`
    <div class="talents-tabs" role="tablist">
      <button type="button" role="tab" class="talents-tab-btn${f==="skills"?" active":""}" data-skills-tab="skills" id="tab-skills-main">
        Skills (12)
      </button>
      <button type="button" role="tab" class="talents-tab-btn${f==="collection"?" active":""}" data-skills-tab="collection" id="tab-skills-collection">
        C-Log (${O.discovered}/${O.total})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${f==="diaries"?" active":""}" data-skills-tab="diaries" id="tab-skills-diaries">
        Diaries (${L}/${F.length})${I>0?` <span class="tab-badge-gold">${I}!</span>`:""}
      </button>
      <button type="button" role="tab" class="talents-tab-btn${f==="hiscores"?" active":""}" data-skills-tab="hiscores" id="tab-skills-hiscores">
        ${M("trophy","px-icon-xs")} Hiscores
      </button>
    </div>
  `;if(f==="collection"){const u=s.collectionLog??{},e=new Set(s.ownedPets??[]),n=new Set(s.ownedMounts??[]),g=Tt(s),$=t=>{if(t.startsWith("pet:")){const c=t.slice(4),x=qt[c],N=e.has(c)||(u[t]??0)>0,D=N?Math.max(1,u[t]??1):0;return{id:t,name:x?.name??c,rarity:x?.rarity??"rare",spriteUrl:x?vt(x.id):_("starlight_stone"),found:N,count:D,kindLabel:"Follower Pet",statsLine:x?`${x.tagline} • ${x.perk.summary}`:"",sources:x?[x.adoptCostGold?`Pet Sanctuary (${x.adoptCostGold}g)`:x.sourceLabel]:["Pet Sanctuary"]}}if(t.startsWith("mount:")){const c=t.slice(6),x=Mt[c],N=n.has(c)||(u[t]??0)>0,D=N?Math.max(1,u[t]??1):0;return{id:t,name:x?.name??c,rarity:x?.rarity??"rare",spriteUrl:x?bt(x.id):_("starlight_stone"),found:N,count:D,kindLabel:"Mount",statsLine:x?`+${Math.round(x.speedBonus*100)}% Move Speed • ${x.tagline}`:"",sources:x?[x.adoptCostGold?`Royal Stables (${x.adoptCostGold}g)`:x.sourceLabel]:["Royal Stables"]}}const r=R[t],l=u[t]??0,h=l>0,k=[];for(const c of Object.values(Ot)){if(c.isTrainingDummy)continue;const x=c.drops.find(N=>N.templateId===t);x&&k.push(`${c.name} (Lv.${c.level} • ${Math.round(x.chance*100)}%)`)}for(const c of Q)c.outputTemplateId===t&&k.push(`Smithing Lv.${c.reqLevel}`);for(const c of X)c.outputTemplateId===t&&k.push(`Cooking Lv.${c.reqLevel}`);for(const c of K)c.outputTemplateId===t&&k.push(`Herblore Lv.${c.reqLevel}`);for(const c of V)c.outputTemplateId===t&&k.push(`Runecrafting Lv.${c.reqLevel}`);for(const c of Object.values(it))c.catches.some(x=>x.templateId===t)&&k.push(`Fishing: ${c.name} (Lv.${c.reqLevel})`);for(const c of Object.values(nt))c.logTemplateId===t&&k.push(`Woodcutting: ${c.name} (Lv.${c.reqLevel})`);for(const c of Object.values(rt))c.oreTemplateId===t&&k.push(`Mining: ${c.name} (Lv.${c.reqLevel})`);for(const c of Object.values(ct))c.herbTemplateId===t&&k.push(`Herblore: ${c.name} (Lv.${c.reqLevel})`);const v=Nt.find(c=>c.templateId===t);v&&k.push(`Slayer Shop (${v.pointCost} pts)`);const E=_t.find(c=>c.templateId===t);E&&k.push(`Dungeon PQ Shop (${E.tokenCost} tokens)`);const q=F.find(c=>c.rewardCapeTemplateId===t);return q&&k.push(`${q.name} Reward`),{id:t,name:r?.name??t,rarity:r?.defaultRarity??"common",spriteUrl:_(t),found:h,count:l,kindLabel:r?.kind==="equipment"&&r.slot?$t[r.slot]:r?.kind??"Item",statsLine:r?.baseStats?kt(r.baseStats):r?.description??"",sources:k.length>0?k.slice(0,6):["Special drop, Rift chest, or Quest reward"]}},y=(t,r)=>{const l=$(t);b.inspectedCollectionEntryId=t;const h=G[l.rarity],k=!t.startsWith("pet:")&&!t.startsWith("mount:")?R[t]:void 0,v=`
        <div class="equip-tooltip-head">
          <div class="clog-tt-icon" style="border-color:${h.color}88;">
            <img src="${l.spriteUrl}" alt="" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${h.color};">${o(l.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${h.color};">${h.label} ${o(l.kindLabel)}</span>
              ${k?tt(k,s):""}
              <span class="item-rarity-pill" style="color:${l.found?"#6ee787":"#94a3b8"};">${l.found?`Obtained ×${l.count}`:"Undiscovered"}</span>
            </div>
          </div>
        </div>
        ${l.statsLine?`<div class="equip-tooltip-stats">${o(l.statsLine)}</div>`:""}
        <div style="margin-top:4px;">
          <div style="font-size:0.65rem; font-weight:700; color:var(--gold-bright); margin-bottom:3px;">How to Obtain</div>
          <div class="clog-source-list">
            ${l.sources.map(E=>`<span class="clog-source-chip">${o(E)}</span>`).join("")}
          </div>
        </div>`;st({owner:"skills",key:`clog:${t}`,anchorEl:r,html:v,borderColor:h.color,preferredSide:"right",wide:!0,ariaLabel:l.name,bindEvents:E=>{E.querySelector("[data-close-tt]")?.addEventListener("click",()=>{H("skills")})}})},a=b.collectionSearch.trim().toLowerCase(),C=b.collectionFilter,T=Ct.map(t=>{const r=g.pct>=t.pct;return`
        <span class="clog-milestone-chip${r?" is-reached":""}" title="${o(`${t.label}: +${Math.round(t.dropLuckBonus*100)}% Drop Luck, +${Math.round(t.goldBonus*100)}% Gold • Unlocks title "${t.titleReward}"`)}">
          ${r?"✓ ":""}${t.pct}% · +${Math.round(t.dropLuckBonus*100)}% Luck / +${Math.round(t.goldBonus*100)}% Gold
        </span>`}).join(""),d=Lt.map(t=>{const r=t.templateIds.map(v=>$(v)),l=r.filter(v=>v.found).length,h=r.filter(v=>!(C==="found"&&!v.found||C==="missing"&&v.found||a&&!v.name.toLowerCase().includes(a)&&!t.name.toLowerCase().includes(a)));if(h.length===0)return"";const k=h.map(v=>{const E=G[v.rarity],q=b.activeEquipTooltipOwner==="skills"&&b.inspectedCollectionEntryId===v.id;return`
            <button
              type="button"
              class="clog-tile${v.found?" is-found":" is-missing"}${q?" is-selected":""}"
              data-clog-id="${o(v.id)}"
              data-tt-anchor="1"
              data-tt-owner="skills"
              title="${o(v.name)}${v.found?` (Obtained ×${v.count})`:" (Undiscovered — tap for sources)"}"
              style="${q?"border-color:#ffe07d;":v.found?`border-color:${E.color}88;`:""}"
            >
              <img src="${v.spriteUrl}" alt="${o(v.name)}" class="clog-tile-img" draggable="false" />
              <span class="clog-tile-name">${o(v.name)}</span>
              ${v.found?`<span class="clog-tile-count" style="color:${E.color};">×${v.count}</span>`:'<span class="clog-tile-count">???</span>'}
            </button>`}).join("");return`
        <div class="clog-category-card">
          <div class="quick-slots-head" style="margin-bottom:4px;">
            <strong style="color:var(--gold-bright); font-size:0.86rem;">${o(t.name)}</strong>
            <span class="item-rarity-pill" style="color:${l===t.templateIds.length?"#6ee787":"#e2d7c5"};">${l} / ${t.templateIds.length}</span>
          </div>
          <div class="item-stats-line" style="margin-bottom:8px;">${o(t.subtitle)}</div>
          <div class="clog-grid">${k}</div>
        </div>`}).filter(Boolean).join("");p.innerHTML=`
      ${w}
      <div class="skills-guide-banner clog-milestone-banner">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; width:100%;">
          <div>
            <strong>Collection Log</strong>
            <span style="color:var(--ink-muted); font-size:0.7rem; margin-left:4px;">
              ${g.highestMilestone?`Active: ${o(g.highestMilestone.label)} (+${Math.round(g.dropLuckBonus*100)}% Luck, +${Math.round(g.goldBonus*100)}% Gold)`:"Reach 25% to unlock permanent Drop Luck & Gold bonuses!"}
            </span>
          </div>
          <span class="item-rarity-pill" style="color:#ffd54f; font-weight:700;">${g.discovered} / ${g.total} (${g.pct}%)</span>
        </div>
        <div class="skill-xp-track" style="width:100%; margin:5px 0;">
          <div class="skill-xp-fill" style="width:${g.pct}%; background:linear-gradient(90deg,#f59e0b,#fde047);"></div>
        </div>
        <div class="clog-milestones-row">${T}</div>
      </div>
      <div class="ge-toolbar" style="margin-bottom:8px;">
        <input id="collection-search-input" class="ge-search-input" type="search" placeholder="Search relics, pets, mounts..." value="${o(b.collectionSearch)}" />
        <div class="clog-filter-pills">
          <button type="button" class="hs-cat-pill${C==="all"?" active":""}" data-clog-filter="all">All</button>
          <button type="button" class="hs-cat-pill${C==="found"?" active":""}" data-clog-filter="found">Found</button>
          <button type="button" class="hs-cat-pill${C==="missing"?" active":""}" data-clog-filter="missing">Missing</button>
        </div>
      </div>
      <div class="compact-inspector-hint">Tap any entry to inspect its stats &amp; where to obtain it.</div>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${d||'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No Collection Log entries match this filter.</p>'}
      </div>
    `,et(p,"skills");const i=p.querySelector("#collection-search-input");if(i?.addEventListener("input",()=>{b.collectionSearch=i.value,H("skills"),dt(p,m);const t=p.querySelector("#collection-search-input");t&&(t.focus(),t.setSelectionRange(t.value.length,t.value.length))}),p.querySelectorAll("[data-clog-filter]").forEach(t=>{t.addEventListener("click",()=>{H("skills"),b.collectionFilter=t.dataset.clogFilter??"all",dt(p,m)})}),p.querySelectorAll("[data-clog-id]").forEach(t=>{t.addEventListener("click",()=>{const r=t.dataset.clogId??"";r&&(b.activeEquipTooltipOwner==="skills"&&b.activeEquipTooltipKey===`clog:${r}`?H("skills"):y(r,t))})}),b.activeEquipTooltipOwner==="skills"&&b.inspectedCollectionEntryId){const t=p.querySelector(`[data-clog-id="${CSS.escape(b.inspectedCollectionEntryId)}"]`);t?y(b.inspectedCollectionEntryId,t):H("skills")}}else if(f==="diaries"){const u=F.map(e=>{const n=at(s,e),g=R[e.rewardCapeTemplateId],$=n.tasks.map(a=>`
          <div class="diary-task-row${a.done?" is-done":""}">
            <span class="diary-task-check">${a.done?"✓":"○"}</span>
            <span class="diary-task-label">${o(a.label)}</span>
            <span class="diary-task-prog">${a.current}/${a.goal}</span>
          </div>`).join(""),y=Math.round(n.completedCount/Math.max(1,n.totalTasks)*100);return`
        <div class="diary-card${n.claimed?" is-claimed":n.allDone?" is-ready":""}" style="border-color:${e.color}66;">
          <div class="diary-card-head">
            <div>
              <strong style="color:${e.color}; font-size:0.9rem;">${o(e.name)}</strong>
              <div class="diary-perk-line">✦ Permanent Perk: <strong>${o(e.perkLabel)}</strong></div>
            </div>
            <span class="item-rarity-pill" style="color:${n.claimed?"#6ee787":n.allDone?"#fde047":e.color};">
              ${n.claimed?"Claimed ✓":n.allDone?"Ready to Claim!":`${n.completedCount} / ${n.totalTasks}`}
            </span>
          </div>
          <div class="skill-xp-track" style="margin:4px 0 6px;">
            <div class="skill-xp-fill" style="width:${y}%; background:${e.color};"></div>
          </div>
          <div class="diary-task-list">${$}</div>
          <div class="diary-reward-footer">
            <div class="diary-cape-preview">
              <img src="${_(e.rewardCapeTemplateId)}" alt="" class="cook-ing-icon" style="width:24px; height:24px;" draggable="false" />
              <span>Reward: <strong>${o(g?.name??e.rewardCapeTemplateId)}</strong> + ${e.rewardGold}g + ${e.rewardXp} XP</span>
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
    `}else if(f==="hiscores"){const u=m.hiscoresCategory,e=W.find(d=>d.id===u)??W[0],n=W.filter(d=>d.group==="overview"),g=W.filter(d=>d.group==="skill"),$=m.hiscores&&m.hiscores.category===u?m.hiscores:null,y=n.map(d=>`<button type="button" class="hs-cat-pill${u===d.id?" active":""}" data-hs-cat="${d.id}" style="${u===d.id?`border-color:${d.accentColor}; color:${d.accentColor};`:""}">${o(d.shortLabel)}</button>`).join(""),a=g.map(d=>`<button type="button" class="hs-cat-pill${u===d.id?" active":""}" data-hs-cat="${d.id}" style="${u===d.id?`border-color:${d.accentColor}; color:${d.accentColor};`:""}">${o(d.shortLabel)}</button>`).join(""),C=d=>d===1?M("medal_gold","px-icon-sm"):d===2?M("medal_silver","px-icon-sm"):d===3?M("medal_bronze","px-icon-sm"):`#${d}`;let T=`<div class="hs-loading">Loading Realm Hiscores for ${o(e.label)}...</div>`;if($){const d=$.selfEntry?`
          <div class="hs-self-banner">
            <div>
              <span style="color:var(--ink-muted); font-size:0.7rem;">Your Rank (${o(e.shortLabel)}):</span>
              <strong style="color:var(--gold-bright); margin-left:4px;">${C($.selfEntry.rank)} #${$.selfEntry.rank}</strong>
              <span style="color:var(--ink-muted); font-size:0.72rem; margin-left:6px;">${o($.selfEntry.detailText)}</span>
            </div>
            <span style="font-size:0.68rem; color:var(--ink-muted);">${$.totalTracked} ranked</span>
          </div>`:`<div class="hs-self-banner"><span>${$.totalTracked} tracked in ${o(e.label)}</span></div>`,i=$.entries.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No entries ranked yet.</p>':$.entries.map(t=>{const r=u==="guilds"?!!(s.guildId&&t.id===s.guildId):t.id===s.id,l=t.classId?wt[t.classId]:null,h=t.classId==="knight"?"#f5b041":t.classId==="wizard"?"#63b3ed":"#6ee787",k=u!=="guilds"&&t.guildTag?`<span class="hs-guild-tag" style="color:${t.guildColor??"#facc15"};">[${o(t.guildTag)}]</span> `:"";return`
                  <div class="hs-row${r?" is-self":""}${t.rank<=3?` is-top-${t.rank}`:""}">
                    <span class="hs-rank">${C(t.rank)}</span>
                    <div class="hs-name-col">
                      <div class="hs-name-line">
                        <span class="hs-online-dot${t.online?" is-online":""}" title="${t.online?"Online":"Offline"}"></span>
                        ${k}<strong>${o(t.name)}</strong>
                        ${l?`<span class="hs-class-chip" style="color:${t.jobTier===0?"#d6cbb5":h};">${o(Et({classId:t.classId,jobTier:t.jobTier,subClass:t.subClass??null}))}</span>`:""}
                      </div>
                      <div class="hs-detail">${o(t.detailText)}</div>
                    </div>
                    <span class="hs-score" style="color:${e.accentColor};">${t.primaryValue.toLocaleString()}</span>
                  </div>`}).join("");T=`
        ${d}
        <div class="hs-list">${i}</div>
      `}p.innerHTML=`
      ${w}
      <div class="hs-header-bar">
        <div>
          <strong style="color:${e.accentColor}; font-size:0.86rem;">${M("trophy","px-icon-sm")} ${o(e.label)}</strong>
          <div style="font-size:0.68rem; color:var(--ink-muted);">Live rankings across all online &amp; saved Lutik heroes</div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-hs-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${y}</div>
      <div class="hs-cat-group hs-cat-skills">${a}</div>
      ${T}
    `}else{const u=J(s,"fishing_pole",s.skills.fishing.level),e=J(s,"axe",s.skills.woodcutting.level),n=J(s,"pickaxe",s.skills.mining.level),g=Z(s.inventory,"fishing_pole",s.skills.fishing.level),$=Z(s.inventory,"axe",s.skills.woodcutting.level),y=Z(s.inventory,"pickaxe",s.skills.mining.level),a=[{key:"fishing",name:"Fishing",icon:u?.item.templateId??g?.item.templateId??"wooden_fishing_pole",color:"#63d2ff",skill:s.skills.fishing,subtitle:u?`Equipped: ${u.item.name} (T${u.tier}) ✓`:g?`In Bag: ${g.item.name} — Equip in Weapon slot to fish!`:"No Fishing Pole — Equip one to fish",unlockNote:Object.values(it).map(i=>`${i.name} (Lv.${i.reqLevel})`).join(" • ")},{key:"woodcutting",name:"Woodcutting",icon:e?.item.templateId??$?.item.templateId??"iron_hatchet",color:"#9ae66e",skill:s.skills.woodcutting,subtitle:e?`Equipped: ${e.item.name} (T${e.tier}) ✓`:$?`In Bag: ${$.item.name} — Equip in Weapon slot to chop!`:"No Axe — Equip one to chop timber",unlockNote:Object.values(nt).map(i=>`${i.name} (Lv.${i.reqLevel})`).join(" • ")},{key:"cooking",name:"Cooking",icon:"starlight_salmon_stew",color:"#ffb84d",skill:s.skills.cooking,subtitle:"Cook raw fish + timber logs at any Campfire Hearth (0% burn at Starlight Cove!)",unlockNote:`${X.filter(i=>s.skills.cooking.level>=i.reqLevel).length} / ${X.length} recipes unlocked`},{key:"mining",name:"Mining",icon:n?.item.templateId??y?.item.templateId??"bronze_pickaxe",color:"#fb923c",skill:s.skills.mining,subtitle:n?`Equipped: ${n.item.name} (T${n.tier}) ✓`:y?`In Bag: ${y.item.name} — Equip in Weapon slot to mine!`:"No Pickaxe — Equip one to mine in Ironpeak Quarry",unlockNote:Object.values(rt).map(i=>`${i.name} (Lv.${i.reqLevel})`).join(" • ")},{key:"smithing",name:"Smithing",icon:"mithril_bar",color:"#f472b6",skill:s.skills.smithing,subtitle:"Smelt mined ores & forge Mithril weapons, armor, Warding Charms & Scrolls at Ironpeak Anvil",unlockNote:`${Q.filter(i=>s.skills.smithing.level>=i.reqLevel).length} / ${Q.length} recipes unlocked`},{key:"herblore",name:"Herblore",icon:"elixir_scholar",color:"#4ade80",skill:s.skills.herblore??{level:1,xp:0,xpToNext:100},subtitle:"Forage wild herbs across all biomes & brew timed Combat/XP Elixirs at Alchemy Cauldrons",unlockNote:`${K.filter(i=>(s.skills.herblore?.level??1)>=i.reqLevel).length} / ${K.length} elixirs • ${Object.values(ct).map(i=>`${i.name.split(" ")[0]} Lv.${i.reqLevel}`).join(", ")}`},{key:"runecrafting",name:"Runecrafting",icon:"waystone_rune",color:"#a78bfa",skill:s.skills.runecrafting??{level:1,xp:0,xpToNext:100},subtitle:"Harvest Rune Essence Monoliths & attune Waystone, Combat & Aegis Ward Runes at Runic Altars",unlockNote:`${V.filter(i=>(s.skills.runecrafting?.level??1)>=i.reqLevel).length} / ${V.length} runes unlocked`},{key:"slayer",name:"Slayer",icon:"slayer_helm",color:"#f43f5e",skill:s.skills.slayer??{level:1,xp:0,xpToNext:100},subtitle:s.slayerTask?`Active Task: ${s.slayerTask.killed}/${s.slayerTask.required} ${s.slayerTask.monsterName} (${s.slayerTask.zoneName})`:`Speak to Vex the Slayer Master in Valenhold • ${s.slayerPoints??0} Slayer Pts`,unlockNote:`Streak: ${s.slayerStreak??0} • Completed: ${s.slayerCompletedTotal??0} • Unlocks: ${s.slayerUnlocks?.length??0}/${It.length}`}],C=[{key:"melee",name:"Melee",icon:"iron_runeblade",color:"#f5b041",skill:s.skills.melee},{key:"magic",name:"Magic",icon:"apprentice_staff",color:"#63b3ed",skill:s.skills.magic},{key:"distance",name:"Distance",icon:"ashwood_bow",color:"#6ee787",skill:s.skills.distance},{key:"defense",name:"Defense",icon:"oak_buckler",color:"#cbd5e1",skill:s.skills.defense}],T=[...a.map(i=>({...i,shortName:i.name==="Woodcutting"?"Woodcut":i.name==="Runecrafting"?"Runecraft":i.name})),...C.map(i=>({...i,shortName:i.name}))],d=(i,t)=>{const r=T.find(S=>S.key===i);if(!r)return;b.inspectedSkillKey=i;const l=Rt(i),h=r.skill.level,k=Math.min(100,Math.round(r.skill.xp/Math.max(1,r.skill.xpToNext)*100)),v=l.categories.some(S=>S.id===b.inspectedSkillGuideCategory)?At:"all";b.inspectedSkillGuideCategory=v;const E=l.entries,q=new Map(l.categories.map(S=>[S.id,S.label])),c=E.filter(S=>h>=S.level).length,x=l.categories.map(S=>{const A=S.id==="all"?l.entries.length:l.entries.filter(B=>B.category===S.id).length,P=v===S.id;return`
            <button
              type="button"
              class="skill-guide-cat-btn${P?" active":""}"
              data-skill-guide-cat="${o(S.id)}"
              style="${P?`border-color:${l.color}; color:${l.color};`:""}"
            >
              ${o(S.label)} <span class="skill-guide-cat-count">${A}</span>
            </button>`}).join(""),N=E.map(S=>{const A=h>=S.level,P=q.get(S.category)??S.category;return`
            <div class="skill-guide-row${A?" is-unlocked":" is-locked"}">
              <div class="skill-guide-lvl-col">
                <span class="skill-guide-lvl-badge${A?" is-unlocked":""}">Lv.${S.level}</span>
              </div>
              <div class="skill-guide-icon-box" style="border-color:${A?`${l.color}88`:"rgba(148,163,184,0.28)"};">
                <img src="${_(S.iconTemplateId)}" alt="" class="item-sprite-img" draggable="false" />
              </div>
              <div class="skill-guide-entry-body">
                <div class="skill-guide-entry-head">
                  <strong>${o(S.name)}</strong>
                  <span class="skill-guide-type-chip">${o(P)}</span>
                </div>
                <div class="skill-guide-entry-detail">${o(S.detail)}</div>
                ${S.location?`<div class="skill-guide-entry-loc">${M("pin","px-icon-xs")} ${o(S.location)}</div>`:""}
              </div>
              <div class="skill-guide-state">
                ${A?'<span class="skill-guide-check" title="Unlocked">✓</span>':`<span class="skill-guide-lock" title="Requires Lv.${S.level}">${M("lock","px-icon-xs")}</span>`}
              </div>
            </div>`}).join(""),D=`
        <div class="skill-guide-tooltip-inner" id="skill-guide-panel" data-guide-skill="${o(i)}">
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${l.color}99; flex-shrink:0;">
              <img src="${_(r.icon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${l.color};">${o(l.name)} Skill Guide</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close Skill Guide">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="skill-lvl-pill">Lv.${h} • ${r.skill.xp}/${r.skill.xpToNext} XP (${k}%)</span>
              </div>
            </div>
          </div>
          <div class="skill-xp-track" style="margin:2px 0 4px;">
            <div class="skill-xp-fill" style="width:${k}%; background:${l.color};"></div>
          </div>
          <div class="skill-guide-summary">${o(l.summary)}</div>
          ${r.subtitle?`<div class="skill-guide-status-line">${o(r.subtitle)}</div>`:""}
          <div class="skill-guide-cats" role="tablist" aria-label="${o(l.name)} Unlock Categories">
            ${x}
          </div>
          <div class="skill-guide-list">
            ${N}
          </div>
          <div class="skill-guide-footer">
            <span>Unlocked <strong>${c} / ${E.length}</strong> in ${o(q.get(v)??"All")}</span>
            <span>Level Unlock Table</span>
          </div>
        </div>`;st({owner:"skills",key:`skill:${i}`,anchorEl:t,html:D,borderColor:l.color,preferredSide:"right",wide:!0,ariaLabel:`${l.name} Skill Guide`,bindEvents:S=>{S.querySelector("[data-close-tt]")?.addEventListener("click",()=>{H("skills")}),S.querySelectorAll("[data-skill-guide-cat]").forEach(A=>{A.addEventListener("click",()=>{const P=A.dataset.skillGuideCat;P&&(b.inspectedSkillGuideCategory=P,d(i,t))})})}})};if(m.compactPhone){const i=T.map(t=>{const r=Math.min(100,Math.round(t.skill.xp/Math.max(1,t.skill.xpToNext)*100)),l=b.activeEquipTooltipOwner==="skills"&&b.inspectedSkillKey===t.key,h=`${t.color}66`;return`
            <button
              type="button"
              class="compact-skill-tile${l?" is-selected":""}"
              data-open-skill-guide="${t.key}"
              data-tt-anchor="1"
              data-tt-owner="skills"
              data-base-border-color="${h}"
              style="border-color:${l?"#ffe07d":h};"
              title="${o(t.name)} Lv.${t.skill.level} — Tap for level unlocks"
            >
              <div class="compact-skill-top">
                <img src="${_(t.icon)}" alt="" class="compact-skill-img" draggable="false" />
                <strong class="compact-skill-lvl" style="color:${t.color}">${t.skill.level}</strong>
              </div>
              <span class="compact-skill-name">${o(t.shortName)}</span>
              <div class="compact-skill-bar">
                <div class="compact-skill-bar-fill" style="width:${r}%; background:${t.color};"></div>
              </div>
            </button>`}).join("");p.innerHTML=`
        ${w}
        <div class="compact-inspector-hint">Tap any skill tile below (like <strong>Fishing</strong>) to open its level unlock guide!</div>
        <div class="compact-skill-grid">${i}</div>
      `}else{const i=(t,r,l,h,k,v,E)=>{const q=Math.min(100,Math.round(k.xp/Math.max(1,k.xpToNext)*100)),c=b.activeEquipTooltipOwner==="skills"&&b.inspectedSkillKey===t;return`
          <button
            type="button"
            class="skill-card skill-card-btn${c?" is-selected":""}"
            data-open-skill-guide="${t}"
            data-tt-anchor="1"
            data-tt-owner="skills"
            style="${c?`border-color:${h};`:""}"
          >
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${h}66;">
              <img src="${_(l)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="skill-card-body">
              <div class="skill-card-head">
                <strong style="color:${h}">${o(r)}</strong>
                <div class="skill-card-head-right">
                  <span class="skill-lvl-pill">Lv.${k.level} • ${k.xp}/${k.xpToNext} XP (${q}%)</span>
                  <span class="skill-guide-open-pill">Unlocks ▸</span>
                </div>
              </div>
              <div class="skill-xp-track">
                <div class="skill-xp-fill" style="width:${q}%; background:${h};"></div>
              </div>
              ${v?`<div class="item-stats-line">${o(v)}</div>`:""}
              ${E?`<div class="skill-unlock-note">${o(E)}</div>`:""}
            </div>
          </button>`};p.innerHTML=`
        ${w}
        <div class="skills-guide-banner">
          <strong>Tip:</strong> Tap any skill below (e.g. <strong>Fishing</strong>, <strong>Woodcutting</strong>, <strong>Mining</strong>) to pop open its <strong>Level Unlock Guide</strong> right beside it!
        </div>
        <div>
          <h3 class="section-heading">Life Skills (Gathering, Cooking &amp; Smithing)</h3>
          <div class="skills-list">
            ${a.map(t=>i(t.key,t.name,t.icon,t.color,t.skill,t.subtitle,t.unlockNote)).join("")}
          </div>
        </div>
        <div>
          <h3 class="section-heading">Combat Proficiencies</h3>
          <div class="skills-grid-2">
            ${C.map(t=>i(t.key,t.name,t.icon,t.color,t.skill)).join("")}
          </div>
        </div>
      `}if(et(p,"skills"),p.querySelectorAll("[data-open-skill-guide]").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.openSkillGuide;t&&(b.activeEquipTooltipOwner==="skills"&&b.activeEquipTooltipKey===`skill:${t}`?H("skills"):(b.inspectedSkillGuideCategory="all",d(t,i)))})}),b.activeEquipTooltipOwner==="skills"&&b.inspectedSkillKey){const i=p.querySelector(`[data-open-skill-guide="${b.inspectedSkillKey}"]`);i?d(b.inspectedSkillKey,i):H("skills")}}p.querySelectorAll("[data-skills-tab]").forEach(u=>{u.addEventListener("click",()=>{H("skills");const e=u.dataset.skillsTab;m.onSetSkillsTab(e)})}),p.querySelectorAll("[data-claim-diary]").forEach(u=>{u.addEventListener("click",()=>{m.send({type:"claim_diary",diaryId:u.dataset.claimDiary})})}),p.querySelectorAll("[data-hs-cat]").forEach(u=>{u.addEventListener("click",()=>{const e=u.dataset.hsCat;e&&m.onSelectHiscoresCategory(e)})}),p.querySelector("#btn-hs-refresh")?.addEventListener("click",()=>{m.send({type:"hiscores_query",category:m.hiscoresCategory})})}function Pt(p,m){const{player:s}=m,f=s.skills.cooking,O=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),[L,I]=U(s),w=pt(s,"mirrorlake_fish_and_hearth"),u=s.zoneId==="starlight_cove",e=m.cookingStationTier??2,n=lt[e],g=X.map(a=>{const C=R[a.outputTemplateId],T=C?.defaultRarity??"common",d=G[T],i=f.level>=a.reqLevel,t=e>=a.reqStationTier,r=i&&t,l=lt[a.reqStationTier],h=ft(f.level,a.reqLevel,s.zoneId,w),k=Math.round(h*100);let v=999;const E=a.ingredients.map(B=>{const Y=j(s,B.templateId);v=Math.min(v,Math.floor(Y/B.quantity));const ut=Y>=B.quantity,mt=R[B.templateId]?.name??B.templateId;return`
          <span class="cook-ing-chip${ut?" ok":" missing"}">
            <img src="${_(B.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${o(mt)} (${Y}/${B.quantity})
          </span>`}).join(""),q=j(s,a.outputTemplateId),c=r&&v>=1;if(b.craftingOnlyCraftable&&!c)return"";const x=L===a.outputTemplateId,N=I===a.outputTemplateId,D=(a.cookDurationMs/1e3).toFixed(1).replace(/\.0$/,""),S=`<span class="cook-burn-badge${t?" safe":" risk"}" style="${t?"":`border-color:${l.color}88; color:${l.color};`}">${t?`${l.shortName}+ ✓`:`Needs ${l.shortName}`}</span>`,A=i?k===0?'<span class="cook-burn-badge safe">0% Burn ✓</span>':`<span class="cook-burn-badge risk">${M("node_fire","px-icon-xs")} ${k}% Burn Risk</span>`:"",P=t?"":`<div class="item-stats-line" style="color:${l.color}; margin-top:2px;">Requires ${o(l.locationHint)}</div>`;return`
      <div class="item-card item-card-with-sprite${r?"":" cook-locked"}" style="border-color:${d.color}55">
        ${z(a.outputTemplateId,T,{quantity:q>0?q:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${d.color}">${o(C?.name??a.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${i?"#ffb84d":"var(--ink-muted)"}">
              ${i?`Cook Lv.${a.reqLevel} • ${D}s • +${a.xp} XP`:`Unlocks Cook Lv.${a.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${o(a.summary)} ${S} ${A}</div>
          ${P}
          <div class="cook-ing-row">${E}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-cook="${a.id}:1" ${c?"":"disabled"}>Cook 1</button>
            ${v>=5?`<button type="button" class="btn-secondary btn-xs" data-cook="${a.id}:5" ${c?"":"disabled"}>×5</button>`:""}
            ${v>1?`<button type="button" class="btn-secondary btn-xs" data-cook="${a.id}:${Math.min(20,v)}" ${c?"":"disabled"}>All (${Math.min(20,v)})</button>`:""}
            ${q>0?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${x?" is-bound":""}" data-cook-bind="0:${a.outputTemplateId}">${x?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${N?" is-bound":""}" data-cook-bind="1:${a.outputTemplateId}">${N?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),$=g.length>0?g.join(""):`<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable at this ${o(n.shortName)}. Visit a higher-tier kitchen or toggle off "Craftable Only".</p>`,y=u?'<span class="cook-burn-badge safe">✦ Starlight Master Kitchen (Tier 4): All Dishes &amp; 0% Burn Active!</span>':w?`<span class="cook-burn-badge safe">✦ ${o(n.shortName)} (Cooks Tier 1–${e}) • -50% Burn</span>`:`<span class="cook-burn-badge safe" style="border-color:${n.color}88; color:${n.color};">✦ ${o(n.shortName)} • Cooks Tier 1${e>1?`–${e}`:""} dishes</span>`;p.innerHTML=`
    <div class="cook-header-card">
      <div>
        <strong style="color:#ffbe6b;">${M("node_fire","px-icon-sm")} ${o(m.cookingCampfireName||n.name)}</strong>
        <div class="item-stats-line">${o(n.description)} Higher-tier kitchens cook all lower-tier recipes!</div>
        <div style="margin-top:4px;">${y}</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Cooking Lv.${f.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${O}%; background:#ffb84d;"></div>
        </div>
        <span>${f.xp}/${f.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${b.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${$}</div>
  `,p.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,Pt(p,m)}),p.querySelectorAll("[data-cook]").forEach(a=>{a.addEventListener("click",()=>{const[C,T]=a.dataset.cook.split(":");m.send({type:"cook_recipe",recipeId:C,count:Number(T)||1}),m.onClose()})}),p.querySelectorAll("[data-cook-bind]").forEach(a=>{a.addEventListener("click",()=>{const[C,T]=a.dataset.cookBind.split(":"),d=Number(C),i=[...U(s)];(d===0||d===1)&&(i[d]=T,m.send({type:"set_quick_consumables",slots:i}))})})}function Bt(p,m){const{player:s}=m,f=s.skills.smithing,O=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),L=pt(s,"ironpeak_double_bars"),I=e=>{const n=R[e.outputTemplateId],g=n?.defaultRarity??"common",$=G[g],y=f.level>=e.reqLevel;let a=999;const C=e.ingredients.map(l=>{const h=j(s,l.templateId);a=Math.min(a,Math.floor(h/l.quantity));const k=h>=l.quantity,v=R[l.templateId]?.name??l.templateId;return`
          <span class="cook-ing-chip${k?" ok":" missing"}">
            <img src="${_(l.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${o(v)} (${h}/${l.quantity})
          </span>`}).join(""),T=n?.stackable?j(s,e.outputTemplateId):s.inventory.filter(l=>l.templateId===e.outputTemplateId).length,d=y&&a>=1;if(b.craftingOnlyCraftable&&!d)return"";const i=e.category==="smelt"?"Smelt":"Forge",t=e.outputQuantity&&e.outputQuantity>1?` ×${e.outputQuantity}`:"",r=n?.stackable?20:5;return`
      <div class="item-card item-card-with-sprite${y?"":" cook-locked"}" style="border-color:${$.color}55">
        ${z(e.outputTemplateId,g,{quantity:T>0?T:void 0,viewerClassId:s.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${$.color}">${o(n?.name??e.outputTemplateId)}${t}</span>
            <span class="item-card-pills">
              ${n?tt(n,s):""}
              <span class="item-rarity-pill" style="color:${y?"#f472b6":"var(--ink-muted)"}">
                ${y?`Smith Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Smith Lv.${e.reqLevel}`}
              </span>
            </span>
          </div>
          <div class="item-stats-line">${o(e.summary)}</div>
          <div class="cook-ing-row">${C}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-smith="${e.id}:1" ${d?"":"disabled"}>${i} 1</button>
            ${a>=5&&r>=5?`<button type="button" class="btn-secondary btn-xs" data-smith="${e.id}:5" ${d?"":"disabled"}>×5</button>`:""}
            ${a>1&&Math.min(r,a)!==5?`<button type="button" class="btn-secondary btn-xs" data-smith="${e.id}:${Math.min(r,a)}" ${d?"":"disabled"}>All (${Math.min(r,a)})</button>`:""}
          </div>
        </div>
      </div>`},w=Q.filter(e=>e.category==="smelt").map(I).filter(Boolean).join(""),u=Q.filter(e=>e.category==="forge").map(I).filter(Boolean).join("");p.innerHTML=`
    <div class="cook-header-card" style="border-color:#fb923c66;">
      <div>
        <strong style="color:#fb923c;">${M("node_anvil","px-icon-sm")} ${o(m.smithingAnvilName||"Ironpeak Furnace & Anvil")}</strong>
        <div class="item-stats-line">Smelt mined ores into bars, then hammer them into Whetstones, Tools, Mithril &amp; Obsidian Gear, Charms &amp; Scrolls!</div>
        ${L?'<div style="margin-top:4px;"><span class="cook-burn-badge safe">✦ Ironpeak Diary Active: +20% Double Ingot Smelting Yield!</span></div>':""}
      </div>
      <div class="cook-lvl-box">
        <strong>Smithing Lv.${f.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${O}%; background:#f472b6;"></div>
        </div>
        <span>${f.xp}/${f.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${b.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    ${!w&&!u?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable with your Backpack ores/bars. Toggle off "Craftable Only" to browse all recipes.</p>':`
          ${w?`<div><h3 class="section-heading">Smelting Furnace (Ore → Bars)</h3><div style="display:flex; flex-direction:column; gap:8px;">${w}</div></div>`:""}
          ${u?`<div><h3 class="section-heading">Anvil Forging (Bars → Gear, Tools &amp; Scrolls)</h3><div style="display:flex; flex-direction:column; gap:8px;">${u}</div></div>`:""}
        `}
  `,p.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,Bt(p,m)}),p.querySelectorAll("[data-smith]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.smith.split(":");m.send({type:"smith_recipe",recipeId:n,count:Number(g)||1}),m.onClose()})})}function Ht(p,m){const{player:s}=m,f=s.skills.herblore??{level:1,xp:0,xpToNext:55},O=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),[L,I]=U(s),w=K.map(e=>{const n=R[e.outputTemplateId],g=n?.defaultRarity??"common",$=G[g],y=f.level>=e.reqLevel;let a=999;const C=e.ingredients.map(r=>{const l=j(s,r.templateId);a=Math.min(a,Math.floor(l/r.quantity));const h=l>=r.quantity,k=R[r.templateId]?.name??r.templateId;return`
          <span class="cook-ing-chip${h?" ok":" missing"}">
            <img src="${_(r.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${o(k)} (${l}/${r.quantity})
          </span>`}).join(""),T=j(s,e.outputTemplateId),d=y&&a>=1;if(b.craftingOnlyCraftable&&!d)return"";const i=L===e.outputTemplateId,t=I===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${y?"":" cook-locked"}" style="border-color:${$.color}55">
        ${z(e.outputTemplateId,g,{quantity:T>0?T:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${$.color}">${o(n?.name??e.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${y?"#4ade80":"var(--ink-muted)"}">
              ${y?`Herblore Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Herblore Lv.${e.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${o(e.summary)}</div>
          <div class="cook-ing-row">${C}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-brew="${e.id}:1" ${d?"":"disabled"}>Brew 1</button>
            ${a>=5?`<button type="button" class="btn-secondary btn-xs" data-brew="${e.id}:5" ${d?"":"disabled"}>×5</button>`:""}
            ${a>1?`<button type="button" class="btn-secondary btn-xs" data-brew="${e.id}:${Math.min(20,a)}" ${d?"":"disabled"}>All (${Math.min(20,a)})</button>`:""}
            ${T>0&&n?.kind==="consumable"?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${i?" is-bound":""}" data-craft-bind="0:${e.outputTemplateId}">${i?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${t?" is-bound":""}" data-craft-bind="1:${e.outputTemplateId}">${t?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),u=w.length>0?w.join(""):'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No elixirs are currently brewable. Toggle off "Craftable Only" to view all formulas.</p>';p.innerHTML=`
    <div class="cook-header-card" style="border-color:#4ade8066;">
      <div>
        <strong style="color:#4ade80;">${M("node_cauldron","px-icon-sm")} ${o(m.herbloreCauldronName||"Alchemy Cauldron")}</strong>
        <div class="item-stats-line">Forage wild herbs across Valenhold, Meadows, Mirrorlake, Dunes &amp; Frostpeak to brew timed Combat &amp; +25% XP Elixirs!</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Herblore Lv.${f.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${O}%; background:#4ade80;"></div>
        </div>
        <span>${f.xp}/${f.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${b.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${u}</div>
  `,p.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,Ht(p,m)}),p.querySelectorAll("[data-brew]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.brew.split(":");m.send({type:"brew_elixir",recipeId:n,count:Number(g)||1}),m.onClose()})}),p.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.craftBind.split(":"),$=Number(n),y=[...U(s)];($===0||$===1)&&(y[$]=g,m.send({type:"set_quick_consumables",slots:y}))})})}function jt(p,m){const{player:s}=m,f=s.skills.runecrafting??{level:1,xp:0,xpToNext:55},O=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),[L,I]=U(s),w=V.map(e=>{const n=R[e.outputTemplateId],g=n?.defaultRarity??"common",$=G[g],y=f.level>=e.reqLevel;let a=999;const C=e.ingredients.map(l=>{const h=j(s,l.templateId);a=Math.min(a,Math.floor(h/l.quantity));const k=h>=l.quantity,v=R[l.templateId]?.name??l.templateId;return`
          <span class="cook-ing-chip${k?" ok":" missing"}">
            <img src="${_(l.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${o(v)} (${h}/${l.quantity})
          </span>`}).join(""),T=j(s,e.outputTemplateId),d=y&&a>=1;if(b.craftingOnlyCraftable&&!d)return"";const i=e.outputQuantity&&e.outputQuantity>1?` ×${e.outputQuantity}`:"",t=L===e.outputTemplateId,r=I===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${y?"":" cook-locked"}" style="border-color:${$.color}55">
        ${z(e.outputTemplateId,g,{quantity:T>0?T:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${$.color}">${o(n?.name??e.outputTemplateId)}${i}</span>
            <span class="item-rarity-pill" style="color:${y?"#c084fc":"var(--ink-muted)"}">
              ${y?`Runecraft Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Runecraft Lv.${e.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${o(e.summary)}</div>
          <div class="cook-ing-row">${C}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-craft-rune="${e.id}:1" ${d?"":"disabled"}>Attune 1</button>
            ${a>=5?`<button type="button" class="btn-secondary btn-xs" data-craft-rune="${e.id}:5" ${d?"":"disabled"}>×5</button>`:""}
            ${a>1?`<button type="button" class="btn-secondary btn-xs" data-craft-rune="${e.id}:${Math.min(20,a)}" ${d?"":"disabled"}>All (${Math.min(20,a)})</button>`:""}
            ${T>0&&n?.kind==="consumable"?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${t?" is-bound":""}" data-craft-bind="0:${e.outputTemplateId}">${t?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${r?" is-bound":""}" data-craft-bind="1:${e.outputTemplateId}">${r?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),u=w.length>0?w.join(""):'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No runes are currently craftable. Toggle off "Craftable Only" to browse all runes.</p>';p.innerHTML=`
    <div class="cook-header-card" style="border-color:#a78bfa66;">
      <div>
        <strong style="color:#c4b5fd;">✦ ${o(m.runecraftingAltarName||"Runic Altar")}</strong>
        <div class="item-stats-line">Harvest Rune Essence Monoliths across Ironpeak, Ashen Ruins, Sunscorched Dunes, Frostpeak &amp; Caldera to attune Travel, Barrier &amp; Combat Runes!</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Runecraft Lv.${f.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${O}%; background:#a78bfa;"></div>
        </div>
        <span>${f.xp}/${f.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${b.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${u}</div>
  `,p.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,jt(p,m)}),p.querySelectorAll("[data-craft-rune]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.craftRune.split(":");m.send({type:"craft_rune",recipeId:n,count:Number(g)||1}),m.onClose()})}),p.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[n,g]=e.dataset.craftBind.split(":"),$=Number(n),y=[...U(s)];($===0||$===1)&&(y[$]=g,m.send({type:"set_quick_consumables",slots:y}))})})}function Dt(p,m){const{player:s,compactPhone:f}=m;if(f){gt(p,m,"skilling_vendor",ot,`<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:4px; font-size:0.74rem; color:var(--ink-muted);">
        <span>Gold: <strong style="color:var(--gold-bright)">${s.gold}g</strong></span>
        <span>Fish ${s.skills.fishing.level} • WC ${s.skills.woodcutting.level} • Mine ${s.skills.mining.level}</span>
      </div>`,()=>Dt(p,m),!0);return}const O=ot.map(L=>{const I=R[L.templateId];if(!I)return"";const w=I.defaultRarity??"common",u=G[w],e=s.inventory.some(y=>y.templateId===L.templateId),n=ht(L.templateId),g=!!(n&&!yt(s,n)),$=n?xt[n]:null;return`
      <div class="item-card item-card-with-sprite${g?" shop-item-locked":""}" style="border-color:${u.color}44">
        ${z(L.templateId,w,{compact:!0,viewerClassId:s.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${u.color}">${o(I.name)}</span>
            <span class="item-card-pills">
              ${tt(I,s)}
              <span class="gold-pill">${L.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${o(I.description)}</div>
          ${g&&$?`<div class="quest-lock-note">${M("lock","px-icon-xs")} Complete <strong>${o($.questName)}</strong> to unlock</div>`:""}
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
  `,p.querySelectorAll("[data-buy]").forEach(L=>{L.addEventListener("click",()=>m.send({type:"buy_item",templateId:L.dataset.buy}))})}export{Pt as renderCooking,Ht as renderHerblore,jt as renderRunecrafting,Dt as renderSkillingVendor,dt as renderSkills,Bt as renderSmithing};
