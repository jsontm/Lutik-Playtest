import{t as R,u as O,J as vt,H as bt}from"./sprites-DFhHQocu.js";import{o as l,v as z,m as $,G as gt,A as tt,F as et,d as D,x as $t,y as kt,H as st}from"./modals-BIHHfC_J.js";import{aN as U,c6 as pt,c7 as X,I as A,c8 as lt,c9 as ft,aO as j,R as G,ca as K,cb as V,cc as ot,K as ht,s as yt,a3 as St,cd as xt,ce as F,cf as at,cg as Tt,ch as Ct,ci as Lt,cj as W,C as wt,aE as Et,ck as Z,cl as J,cm as Q,cn as It,F as it,co as nt,M as rt,cp as ct,a as qt,bV as Mt,w as Nt,bo as Ot,cq as _t,bZ as Rt,cr as At,cs as Bt,ct as Pt,cu as Ht,b as Dt}from"./shared-DwC1t4Vr.js";let jt="all";function dt(m,u){const{player:s,skillsTab:h}=u,_=xt(s),E=F.filter(b=>s.claimedDiaries?.includes(b.id)).length,L=F.filter(b=>{const e=at(s,b);return e.allDone&&!e.claimed}).length,q=`
    <div class="talents-tabs" role="tablist">
      <button type="button" role="tab" class="talents-tab-btn${h==="skills"?" active":""}" data-skills-tab="skills" id="tab-skills-main">
        Skills (12)
      </button>
      <button type="button" role="tab" class="talents-tab-btn${h==="collection"?" active":""}" data-skills-tab="collection" id="tab-skills-collection">
        C-Log (${_.discovered}/${_.total})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${h==="diaries"?" active":""}" data-skills-tab="diaries" id="tab-skills-diaries">
        Diaries (${E}/${F.length})${L>0?` <span class="tab-badge-gold">${L}!</span>`:""}
      </button>
      <button type="button" role="tab" class="talents-tab-btn${h==="hiscores"?" active":""}" data-skills-tab="hiscores" id="tab-skills-hiscores">
        ${O("trophy","px-icon-xs")} Hiscores
      </button>
    </div>
  `;if(h==="collection"){const b=s.collectionLog??{},e=new Set(s.ownedPets??[]),r=new Set(s.ownedMounts??[]),o=Tt(s),v=t=>{if(t.startsWith("pet:")){const c=t.slice(4),y=Mt[c],I=e.has(c)||(b[t]??0)>0,B=I?Math.max(1,b[t]??1):0;return{id:t,name:y?.name??c,rarity:y?.rarity??"rare",spriteUrl:y?vt(y.id):R("starlight_stone"),found:I,count:B,kindLabel:"Follower Pet",statsLine:y?`${y.tagline} • ${y.perk.summary}`:"",sources:y?[y.adoptCostGold?`Pet Sanctuary (${y.adoptCostGold}g)`:y.sourceLabel]:["Pet Sanctuary"]}}if(t.startsWith("mount:")){const c=t.slice(6),y=Nt[c],I=r.has(c)||(b[t]??0)>0,B=I?Math.max(1,b[t]??1):0;return{id:t,name:y?.name??c,rarity:y?.rarity??"rare",spriteUrl:y?bt(y.id):R("starlight_stone"),found:I,count:B,kindLabel:"Mount",statsLine:y?`+${Math.round(y.speedBonus*100)}% Move Speed • ${y.tagline}`:"",sources:y?[y.adoptCostGold?`Royal Stables (${y.adoptCostGold}g)`:y.sourceLabel]:["Royal Stables"]}}const d=A[t],i=b[t]??0,k=i>0,f=[];for(const c of Object.values(Ot)){if(c.isTrainingDummy)continue;const y=c.drops.find(I=>I.templateId===t);y&&f.push(`${c.name} (Lv.${c.level} • ${Math.round(y.chance*100)}%)`)}for(const c of Q)c.outputTemplateId===t&&f.push(`Smithing Lv.${c.reqLevel}`);for(const c of X)c.outputTemplateId===t&&f.push(`Cooking Lv.${c.reqLevel}`);for(const c of K)c.outputTemplateId===t&&f.push(`Herblore Lv.${c.reqLevel}`);for(const c of V)c.outputTemplateId===t&&f.push(`Runecrafting Lv.${c.reqLevel}`);for(const c of Object.values(it))c.catches.some(y=>y.templateId===t)&&f.push(`Fishing: ${c.name} (Lv.${c.reqLevel})`);for(const c of Object.values(nt))c.logTemplateId===t&&f.push(`Woodcutting: ${c.name} (Lv.${c.reqLevel})`);for(const c of Object.values(rt))c.oreTemplateId===t&&f.push(`Mining: ${c.name} (Lv.${c.reqLevel})`);for(const c of Object.values(ct))c.herbTemplateId===t&&f.push(`Herblore: ${c.name} (Lv.${c.reqLevel})`);const g=_t.find(c=>c.templateId===t);g&&f.push(`Slayer Shop (${g.pointCost} pts)`);const w=Rt.find(c=>c.templateId===t);w&&f.push(`Dungeon PQ Shop (${w.tokenCost} tokens)`);const M=F.find(c=>c.rewardCapeTemplateId===t);return M&&f.push(`${M.name} Reward`),{id:t,name:d?.name??t,rarity:d?.defaultRarity??"common",spriteUrl:R(t),found:k,count:i,kindLabel:d?.kind==="equipment"&&d.slot?$t[d.slot]:d?.kind??"Item",statsLine:d?.baseStats?kt(d.baseStats):d?.description??"",sources:f.length>0?f.slice(0,6):["Special drop, Rift chest, or Quest reward"]}},S=(t,d)=>{const i=v(t);$.inspectedCollectionEntryId=t;const k=G[i.rarity],f=!t.startsWith("pet:")&&!t.startsWith("mount:")?A[t]:void 0,g=`
        <div class="equip-tooltip-head">
          <div class="clog-tt-icon" style="border-color:${k.color}88;">
            <img src="${i.spriteUrl}" alt="" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${k.color};">${l(i.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${k.color};">${k.label} ${l(i.kindLabel)}</span>
              ${f?tt(f,s):""}
              <span class="item-rarity-pill" style="color:${i.found?"#6ee787":"#94a3b8"};">${i.found?`Obtained ×${i.count}`:"Undiscovered"}</span>
            </div>
          </div>
        </div>
        ${i.statsLine?`<div class="equip-tooltip-stats">${l(i.statsLine)}</div>`:""}
        <div style="margin-top:4px;">
          <div style="font-size:0.65rem; font-weight:700; color:var(--gold-bright); margin-bottom:3px;">How to Obtain</div>
          <div class="clog-source-list">
            ${i.sources.map(w=>`<span class="clog-source-chip">${l(w)}</span>`).join("")}
          </div>
        </div>`;st({owner:"skills",key:`clog:${t}`,anchorEl:d,html:g,borderColor:k.color,preferredSide:"right",wide:!0,ariaLabel:i.name,bindEvents:w=>{w.querySelector("[data-close-tt]")?.addEventListener("click",()=>{D("skills")})}})},n=$.collectionSearch.trim().toLowerCase(),C=$.collectionFilter,T=Ct.map(t=>{const d=o.pct>=t.pct;return`
        <span class="clog-milestone-chip${d?" is-reached":""}" title="${l(`${t.label}: +${Math.round(t.dropLuckBonus*100)}% Drop Luck, +${Math.round(t.goldBonus*100)}% Gold • Unlocks title "${t.titleReward}"`)}">
          ${d?"✓ ":""}${t.pct}% · +${Math.round(t.dropLuckBonus*100)}% Luck / +${Math.round(t.goldBonus*100)}% Gold
        </span>`}).join(""),p=Lt.map(t=>{const d=t.templateIds.map(g=>v(g)),i=d.filter(g=>g.found).length,k=d.filter(g=>!(C==="found"&&!g.found||C==="missing"&&g.found||n&&!g.name.toLowerCase().includes(n)&&!t.name.toLowerCase().includes(n)));if(k.length===0)return"";const f=k.map(g=>{const w=G[g.rarity],M=$.activeEquipTooltipOwner==="skills"&&$.inspectedCollectionEntryId===g.id;return`
            <button
              type="button"
              class="clog-tile${g.found?" is-found":" is-missing"}${M?" is-selected":""}"
              data-clog-id="${l(g.id)}"
              data-tt-anchor="1"
              data-tt-owner="skills"
              title="${l(g.name)}${g.found?` (Obtained ×${g.count})`:" (Undiscovered — tap for sources)"}"
              style="${M?"border-color:#ffe07d;":g.found?`border-color:${w.color}88;`:""}"
            >
              <img src="${g.spriteUrl}" alt="${l(g.name)}" class="clog-tile-img" draggable="false" />
              <span class="clog-tile-name">${l(g.name)}</span>
              ${g.found?`<span class="clog-tile-count" style="color:${w.color};">×${g.count}</span>`:'<span class="clog-tile-count">???</span>'}
            </button>`}).join("");return`
        <div class="clog-category-card">
          <div class="quick-slots-head" style="margin-bottom:4px;">
            <strong style="color:var(--gold-bright); font-size:0.86rem;">${l(t.name)}</strong>
            <span class="item-rarity-pill" style="color:${i===t.templateIds.length?"#6ee787":"#e2d7c5"};">${i} / ${t.templateIds.length}</span>
          </div>
          <div class="item-stats-line" style="margin-bottom:8px;">${l(t.subtitle)}</div>
          <div class="clog-grid">${f}</div>
        </div>`}).filter(Boolean).join("");m.innerHTML=`
      ${q}
      <div class="skills-guide-banner clog-milestone-banner">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; width:100%;">
          <div>
            <strong>Collection Log</strong>
            <span style="color:var(--ink-muted); font-size:0.7rem; margin-left:4px;">
              ${o.highestMilestone?`Active: ${l(o.highestMilestone.label)} (+${Math.round(o.dropLuckBonus*100)}% Luck, +${Math.round(o.goldBonus*100)}% Gold)`:"Reach 25% to unlock permanent Drop Luck & Gold bonuses!"}
            </span>
          </div>
          <span class="item-rarity-pill" style="color:#ffd54f; font-weight:700;">${o.discovered} / ${o.total} (${o.pct}%)</span>
        </div>
        <div class="skill-xp-track" style="width:100%; margin:5px 0;">
          <div class="skill-xp-fill" style="width:${o.pct}%; background:linear-gradient(90deg,#f59e0b,#fde047);"></div>
        </div>
        <div class="clog-milestones-row">${T}</div>
      </div>
      <div class="ge-toolbar" style="margin-bottom:8px;">
        <input id="collection-search-input" class="ge-search-input" type="search" placeholder="Search relics, pets, mounts..." value="${l($.collectionSearch)}" />
        <div class="clog-filter-pills">
          <button type="button" class="hs-cat-pill${C==="all"?" active":""}" data-clog-filter="all">All</button>
          <button type="button" class="hs-cat-pill${C==="found"?" active":""}" data-clog-filter="found">Found</button>
          <button type="button" class="hs-cat-pill${C==="missing"?" active":""}" data-clog-filter="missing">Missing</button>
        </div>
      </div>
      <div class="compact-inspector-hint">Tap any entry to inspect its stats &amp; where to obtain it.</div>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${p||'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No Collection Log entries match this filter.</p>'}
      </div>
    `,et(m,"skills");const a=m.querySelector("#collection-search-input");if(a?.addEventListener("input",()=>{$.collectionSearch=a.value,D("skills"),dt(m,u);const t=m.querySelector("#collection-search-input");t&&(t.focus(),t.setSelectionRange(t.value.length,t.value.length))}),m.querySelectorAll("[data-clog-filter]").forEach(t=>{t.addEventListener("click",()=>{D("skills"),$.collectionFilter=t.dataset.clogFilter??"all",dt(m,u)})}),m.querySelectorAll("[data-clog-id]").forEach(t=>{t.addEventListener("click",()=>{const d=t.dataset.clogId??"";d&&($.activeEquipTooltipOwner==="skills"&&$.activeEquipTooltipKey===`clog:${d}`?D("skills"):S(d,t))})}),$.activeEquipTooltipOwner==="skills"&&$.inspectedCollectionEntryId){const t=m.querySelector(`[data-clog-id="${CSS.escape($.inspectedCollectionEntryId)}"]`);t?S($.inspectedCollectionEntryId,t):D("skills")}}else if(h==="diaries"){const b=F.map(e=>{const r=at(s,e),o=A[e.rewardCapeTemplateId],v=r.tasks.map(n=>`
          <div class="diary-task-row${n.done?" is-done":""}">
            <span class="diary-task-check">${n.done?"✓":"○"}</span>
            <span class="diary-task-label">${l(n.label)}</span>
            <span class="diary-task-prog">${n.current}/${n.goal}</span>
          </div>`).join(""),S=Math.round(r.completedCount/Math.max(1,r.totalTasks)*100);return`
        <div class="diary-card${r.claimed?" is-claimed":r.allDone?" is-ready":""}" style="border-color:${e.color}66;">
          <div class="diary-card-head">
            <div>
              <strong style="color:${e.color}; font-size:0.9rem;">${l(e.name)}</strong>
              <div class="diary-perk-line">✦ Permanent Perk: <strong>${l(e.perkLabel)}</strong></div>
            </div>
            <span class="item-rarity-pill" style="color:${r.claimed?"#6ee787":r.allDone?"#fde047":e.color};">
              ${r.claimed?"Claimed ✓":r.allDone?"Ready to Claim!":`${r.completedCount} / ${r.totalTasks}`}
            </span>
          </div>
          <div class="skill-xp-track" style="margin:4px 0 6px;">
            <div class="skill-xp-fill" style="width:${S}%; background:${e.color};"></div>
          </div>
          <div class="diary-task-list">${v}</div>
          <div class="diary-reward-footer">
            <div class="diary-cape-preview">
              <img src="${R(e.rewardCapeTemplateId)}" alt="" class="cook-ing-icon" style="width:24px; height:24px;" draggable="false" />
              <span>Reward: <strong>${l(o?.name??e.rewardCapeTemplateId)}</strong> + ${e.rewardGold}g + ${e.rewardXp} XP</span>
            </div>
            ${r.claimed?'<span class="diary-claimed-tag">Perk Active ✓</span>':`<button type="button" class="btn-primary btn-xs" data-claim-diary="${e.id}" ${r.allDone?"":"disabled"}>
                    ${r.allDone?"Claim Diary Reward":`Complete ${r.totalTasks-r.completedCount} More`}
                  </button>`}
          </div>
        </div>`}).join("");m.innerHTML=`
      ${q}
      <div class="skills-guide-banner">
        <strong>Zone Achievement Diaries:</strong> Complete every regional task in a zone to unlock permanent account-wide perks and claim its exclusive <strong>Zone Diary Cape</strong>!
      </div>
      <div style="display:flex; flex-direction:column; gap:10px;">${b}</div>
    `}else if(h==="hiscores"){const b=u.hiscoresCategory,e=W.find(p=>p.id===b)??W[0],r=W.filter(p=>p.group==="overview"),o=W.filter(p=>p.group==="skill"),v=u.hiscores&&u.hiscores.category===b?u.hiscores:null,S=r.map(p=>`<button type="button" class="hs-cat-pill${b===p.id?" active":""}" data-hs-cat="${p.id}" style="${b===p.id?`border-color:${p.accentColor}; color:${p.accentColor};`:""}">${l(p.shortLabel)}</button>`).join(""),n=o.map(p=>`<button type="button" class="hs-cat-pill${b===p.id?" active":""}" data-hs-cat="${p.id}" style="${b===p.id?`border-color:${p.accentColor}; color:${p.accentColor};`:""}">${l(p.shortLabel)}</button>`).join(""),C=p=>p===1?O("medal_gold","px-icon-sm"):p===2?O("medal_silver","px-icon-sm"):p===3?O("medal_bronze","px-icon-sm"):`#${p}`;let T=`<div class="hs-loading">Loading Realm Hiscores for ${l(e.label)}...</div>`;if(v){const p=v.selfEntry?`
          <div class="hs-self-banner">
            <div>
              <span style="color:var(--ink-muted); font-size:0.7rem;">Your Rank (${l(e.shortLabel)}):</span>
              <strong style="color:var(--gold-bright); margin-left:4px;">${C(v.selfEntry.rank)} #${v.selfEntry.rank}</strong>
              <span style="color:var(--ink-muted); font-size:0.72rem; margin-left:6px;">${l(v.selfEntry.detailText)}</span>
            </div>
            <span style="font-size:0.68rem; color:var(--ink-muted);">${v.totalTracked} ranked</span>
          </div>`:`<div class="hs-self-banner"><span>${v.totalTracked} tracked in ${l(e.label)}</span></div>`,a=v.entries.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No entries ranked yet.</p>':v.entries.map(t=>{const d=b==="guilds"?!!(s.guildId&&t.id===s.guildId):t.id===s.id,i=t.classId?wt[t.classId]:null,k=t.classId==="knight"?"#f5b041":t.classId==="wizard"?"#63b3ed":"#6ee787",f=b!=="guilds"&&t.guildTag?`<span class="hs-guild-tag" style="color:${t.guildColor??"#facc15"};">[${l(t.guildTag)}]</span> `:"";return`
                  <div class="hs-row${d?" is-self":""}${t.rank<=3?` is-top-${t.rank}`:""}">
                    <span class="hs-rank">${C(t.rank)}</span>
                    <div class="hs-name-col">
                      <div class="hs-name-line">
                        <span class="hs-online-dot${t.online?" is-online":""}" title="${t.online?"Online":"Offline"}"></span>
                        ${f}<strong>${l(t.name)}</strong>
                        ${i?`<span class="hs-class-chip" style="color:${t.jobTier===0?"#d6cbb5":k};">${l(Et({classId:t.classId,jobTier:t.jobTier,subClass:t.subClass??null}))}</span>`:""}
                      </div>
                      <div class="hs-detail">${l(t.detailText)}</div>
                    </div>
                    <span class="hs-score" style="color:${e.accentColor};">${t.primaryValue.toLocaleString()}</span>
                  </div>`}).join("");T=`
        ${p}
        <div class="hs-list">${a}</div>
      `}m.innerHTML=`
      ${q}
      <div class="hs-header-bar">
        <div>
          <strong style="color:${e.accentColor}; font-size:0.86rem;">${O("trophy","px-icon-sm")} ${l(e.label)}</strong>
          <div style="font-size:0.68rem; color:var(--ink-muted);">Live rankings across all online &amp; saved Lutik heroes</div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-hs-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${S}</div>
      <div class="hs-cat-group hs-cat-skills">${n}</div>
      ${T}
    `}else{const b=Z(s,"fishing_pole",s.skills.fishing.level),e=Z(s,"axe",s.skills.woodcutting.level),r=Z(s,"pickaxe",s.skills.mining.level),o=J(s.inventory,"fishing_pole",s.skills.fishing.level),v=J(s.inventory,"axe",s.skills.woodcutting.level),S=J(s.inventory,"pickaxe",s.skills.mining.level),n=[{key:"fishing",name:"Fishing",icon:b?.item.templateId??o?.item.templateId??"wooden_fishing_pole",color:"#63d2ff",skill:s.skills.fishing,subtitle:b?`Equipped: ${b.item.name} (T${b.tier}) ✓`:o?`In Bag: ${o.item.name} (T${o.tier}) ✓ Auto-used`:"No Fishing Tool — Carry one in your bag to fish",unlockNote:Object.values(it).map(a=>`${a.name} (Lv.${a.reqLevel})`).join(" • ")},{key:"woodcutting",name:"Woodcutting",icon:e?.item.templateId??v?.item.templateId??"iron_hatchet",color:"#9ae66e",skill:s.skills.woodcutting,subtitle:e?`Equipped: ${e.item.name} (T${e.tier}) ✓`:v?`In Bag: ${v.item.name} (T${v.tier}) ✓ Auto-used`:"No Axe — Carry one in your bag to chop timber",unlockNote:Object.values(nt).map(a=>`${a.name} (Lv.${a.reqLevel})`).join(" • ")},{key:"cooking",name:"Cooking",icon:"starlight_salmon_stew",color:"#ffb84d",skill:s.skills.cooking,subtitle:"Cook raw fish + timber logs at any Campfire Hearth (0% burn at Starlight Cove!)",unlockNote:`${X.filter(a=>s.skills.cooking.level>=a.reqLevel).length} / ${X.length} recipes unlocked`},{key:"mining",name:"Mining",icon:r?.item.templateId??S?.item.templateId??"bronze_pickaxe",color:"#fb923c",skill:s.skills.mining,subtitle:r?`Equipped: ${r.item.name} (T${r.tier}) ✓`:S?`In Bag: ${S.item.name} (T${S.tier}) ✓ Auto-used`:"No Pickaxe — Carry one in your bag to mine in Ironpeak Quarry",unlockNote:Object.values(rt).map(a=>`${a.name} (Lv.${a.reqLevel})`).join(" • ")},{key:"smithing",name:"Smithing",icon:"mithril_bar",color:"#f472b6",skill:s.skills.smithing,subtitle:"Smelt mined ores & forge Mithril weapons, armor, Warding Charms & Scrolls at Ironpeak Anvil",unlockNote:`${Q.filter(a=>s.skills.smithing.level>=a.reqLevel).length} / ${Q.length} recipes unlocked`},{key:"herblore",name:"Herblore",icon:"elixir_scholar",color:"#4ade80",skill:s.skills.herblore??{level:1,xp:0,xpToNext:100},subtitle:"Forage wild herbs across all biomes & brew timed Combat/XP Elixirs at Alchemy Cauldrons",unlockNote:`${K.filter(a=>(s.skills.herblore?.level??1)>=a.reqLevel).length} / ${K.length} elixirs • ${Object.values(ct).map(a=>`${a.name.split(" ")[0]} Lv.${a.reqLevel}`).join(", ")}`},{key:"runecrafting",name:"Runecrafting",icon:"waystone_rune",color:"#a78bfa",skill:s.skills.runecrafting??{level:1,xp:0,xpToNext:100},subtitle:"Harvest Rune Essence Monoliths & attune Waystone, Combat & Aegis Ward Runes at Runic Altars",unlockNote:`${V.filter(a=>(s.skills.runecrafting?.level??1)>=a.reqLevel).length} / ${V.length} runes unlocked`},{key:"slayer",name:"Slayer",icon:"slayer_helm",color:"#f43f5e",skill:s.skills.slayer??{level:1,xp:0,xpToNext:100},subtitle:s.slayerTask?`Active Task: ${s.slayerTask.killed}/${s.slayerTask.required} ${s.slayerTask.monsterName} (${s.slayerTask.zoneName})`:`Speak to Vex the Slayer Master in Valenhold • ${s.slayerPoints??0} Slayer Pts`,unlockNote:`Streak: ${s.slayerStreak??0} • Completed: ${s.slayerCompletedTotal??0} • Unlocks: ${s.slayerUnlocks?.length??0}/${It.length}`}],C=[{key:"melee",name:"Melee",icon:"iron_runeblade",color:"#f5b041",skill:s.skills.melee},{key:"magic",name:"Magic",icon:"apprentice_staff",color:"#63b3ed",skill:s.skills.magic},{key:"distance",name:"Distance",icon:"ashwood_bow",color:"#6ee787",skill:s.skills.distance},{key:"defense",name:"Defense",icon:"oak_buckler",color:"#cbd5e1",skill:s.skills.defense}],T=[...n.map(a=>({...a,shortName:a.name==="Woodcutting"?"Woodcut":a.name==="Runecrafting"?"Runecraft":a.name})),...C.map(a=>({...a,shortName:a.name}))],p=(a,t)=>{const d=T.find(x=>x.key===a);if(!d)return;$.inspectedSkillKey=a;const i=At(a),k=d.skill.level,f=Math.min(100,Math.round(d.skill.xp/Math.max(1,d.skill.xpToNext)*100)),g=i.categories.some(x=>x.id===$.inspectedSkillGuideCategory)?jt:"all";$.inspectedSkillGuideCategory=g;const w=i.entries,M=new Map(i.categories.map(x=>[x.id,x.label])),c=w.filter(x=>k>=x.level).length,y=i.categories.map(x=>{const N=x.id==="all"?i.entries.length:i.entries.filter(H=>H.category===x.id).length,P=g===x.id;return`
            <button
              type="button"
              class="skill-guide-cat-btn${P?" active":""}"
              data-skill-guide-cat="${l(x.id)}"
              style="${P?`border-color:${i.color}; color:${i.color};`:""}"
            >
              ${l(x.label)} <span class="skill-guide-cat-count">${N}</span>
            </button>`}).join(""),I=w.map(x=>{const N=k>=x.level,P=M.get(x.category)??x.category;return`
            <div class="skill-guide-row${N?" is-unlocked":" is-locked"}">
              <div class="skill-guide-lvl-col">
                <span class="skill-guide-lvl-badge${N?" is-unlocked":""}">Lv.${x.level}</span>
              </div>
              <div class="skill-guide-icon-box" style="border-color:${N?`${i.color}88`:"rgba(148,163,184,0.28)"};">
                <img src="${R(x.iconTemplateId)}" alt="" class="item-sprite-img" draggable="false" />
              </div>
              <div class="skill-guide-entry-body">
                <div class="skill-guide-entry-head">
                  <strong>${l(x.name)}</strong>
                  <span class="skill-guide-type-chip">${l(P)}</span>
                </div>
                <div class="skill-guide-entry-detail">${l(x.detail)}</div>
                ${x.location?`<div class="skill-guide-entry-loc">${O("pin","px-icon-xs")} ${l(x.location)}</div>`:""}
              </div>
              <div class="skill-guide-state">
                ${N?'<span class="skill-guide-check" title="Unlocked">✓</span>':`<span class="skill-guide-lock" title="Requires Lv.${x.level}">${O("lock","px-icon-xs")}</span>`}
              </div>
            </div>`}).join(""),B=`
        <div class="skill-guide-tooltip-inner" id="skill-guide-panel" data-guide-skill="${l(a)}">
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${i.color}99; flex-shrink:0;">
              <img src="${R(d.icon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${i.color};">${l(i.name)} Skill Guide</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close Skill Guide">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="skill-lvl-pill">Lv.${k} • ${d.skill.xp}/${d.skill.xpToNext} XP (${f}%)</span>
              </div>
            </div>
          </div>
          <div class="skill-xp-track" style="margin:2px 0 4px;">
            <div class="skill-xp-fill" style="width:${f}%; background:${i.color};"></div>
          </div>
          <div class="skill-guide-summary">${l(i.summary)}</div>
          ${d.subtitle?`<div class="skill-guide-status-line">${l(d.subtitle)}</div>`:""}
          <div class="skill-guide-cats" role="tablist" aria-label="${l(i.name)} Unlock Categories">
            ${y}
          </div>
          <div class="skill-guide-list">
            ${I}
          </div>
          <div class="skill-guide-footer">
            <span>Unlocked <strong>${c} / ${w.length}</strong> in ${l(M.get(g)??"All")}</span>
            <span>Level Unlock Table</span>
          </div>
        </div>`;st({owner:"skills",key:`skill:${a}`,anchorEl:t,html:B,borderColor:i.color,preferredSide:"right",wide:!0,ariaLabel:`${i.name} Skill Guide`,bindEvents:x=>{x.querySelector("[data-close-tt]")?.addEventListener("click",()=>{D("skills")}),x.querySelectorAll("[data-skill-guide-cat]").forEach(N=>{N.addEventListener("click",()=>{const P=N.dataset.skillGuideCat;P&&($.inspectedSkillGuideCategory=P,p(a,t))})})}})};if(u.compactPhone){const a=T.map(t=>{const d=Math.min(100,Math.round(t.skill.xp/Math.max(1,t.skill.xpToNext)*100)),i=$.activeEquipTooltipOwner==="skills"&&$.inspectedSkillKey===t.key,k=`${t.color}66`;return`
            <button
              type="button"
              class="compact-skill-tile${i?" is-selected":""}"
              data-open-skill-guide="${t.key}"
              data-tt-anchor="1"
              data-tt-owner="skills"
              data-base-border-color="${k}"
              style="border-color:${i?"#ffe07d":k};"
              title="${l(t.name)} Lv.${t.skill.level} — Tap for level unlocks"
            >
              <div class="compact-skill-top">
                <img src="${R(t.icon)}" alt="" class="compact-skill-img" draggable="false" />
                <strong class="compact-skill-lvl" style="color:${t.color}">${t.skill.level}</strong>
              </div>
              <span class="compact-skill-name">${l(t.shortName)}</span>
              <div class="compact-skill-bar">
                <div class="compact-skill-bar-fill" style="width:${d}%; background:${t.color};"></div>
              </div>
            </button>`}).join("");m.innerHTML=`
        ${q}
        <div class="compact-inspector-hint">Tap any skill tile below (like <strong>Fishing</strong>) to open its level unlock guide!</div>
        <div class="compact-skill-grid">${a}</div>
      `}else{const a=(t,d,i,k,f,g,w)=>{const M=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),c=$.activeEquipTooltipOwner==="skills"&&$.inspectedSkillKey===t;return`
          <button
            type="button"
            class="skill-card skill-card-btn${c?" is-selected":""}"
            data-open-skill-guide="${t}"
            data-tt-anchor="1"
            data-tt-owner="skills"
            style="${c?`border-color:${k};`:""}"
          >
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${k}66;">
              <img src="${R(i)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="skill-card-body">
              <div class="skill-card-head">
                <strong style="color:${k}">${l(d)}</strong>
                <div class="skill-card-head-right">
                  <span class="skill-lvl-pill">Lv.${f.level} • ${f.xp}/${f.xpToNext} XP (${M}%)</span>
                  <span class="skill-guide-open-pill">Unlocks ▸</span>
                </div>
              </div>
              <div class="skill-xp-track">
                <div class="skill-xp-fill" style="width:${M}%; background:${k};"></div>
              </div>
              ${g?`<div class="item-stats-line">${l(g)}</div>`:""}
              ${w?`<div class="skill-unlock-note">${l(w)}</div>`:""}
            </div>
          </button>`};m.innerHTML=`
        ${q}
        <div class="skills-guide-banner">
          <strong>Tip:</strong> Tap any skill below (e.g. <strong>Fishing</strong>, <strong>Woodcutting</strong>, <strong>Mining</strong>) to pop open its <strong>Level Unlock Guide</strong> right beside it!
        </div>
        <div>
          <h3 class="section-heading">Life Skills (Gathering, Cooking &amp; Smithing)</h3>
          <div class="skills-list">
            ${n.map(t=>a(t.key,t.name,t.icon,t.color,t.skill,t.subtitle,t.unlockNote)).join("")}
          </div>
        </div>
        <div>
          <h3 class="section-heading">Combat Proficiencies</h3>
          <div class="skills-grid-2">
            ${C.map(t=>a(t.key,t.name,t.icon,t.color,t.skill)).join("")}
          </div>
        </div>
      `}if(et(m,"skills"),m.querySelectorAll("[data-open-skill-guide]").forEach(a=>{a.addEventListener("click",()=>{const t=a.dataset.openSkillGuide;t&&($.activeEquipTooltipOwner==="skills"&&$.activeEquipTooltipKey===`skill:${t}`?D("skills"):($.inspectedSkillGuideCategory="all",p(t,a)))})}),$.activeEquipTooltipOwner==="skills"&&$.inspectedSkillKey){const a=m.querySelector(`[data-open-skill-guide="${$.inspectedSkillKey}"]`);a?p($.inspectedSkillKey,a):D("skills")}}m.querySelectorAll("[data-skills-tab]").forEach(b=>{b.addEventListener("click",()=>{D("skills");const e=b.dataset.skillsTab;u.onSetSkillsTab(e)})}),m.querySelectorAll("[data-claim-diary]").forEach(b=>{b.addEventListener("click",()=>{u.send({type:"claim_diary",diaryId:b.dataset.claimDiary})})}),m.querySelectorAll("[data-hs-cat]").forEach(b=>{b.addEventListener("click",()=>{const e=b.dataset.hsCat;e&&u.onSelectHiscoresCategory(e)})}),m.querySelector("#btn-hs-refresh")?.addEventListener("click",()=>{u.send({type:"hiscores_query",category:u.hiscoresCategory})})}function Gt(m,u){const{player:s}=u,h=s.skills.cooking,_=Math.min(100,Math.round(h.xp/Math.max(1,h.xpToNext)*100)),[E,L]=U(s),q=pt(s,"mirrorlake_fish_and_hearth"),b=s.zoneId==="starlight_cove",e=u.cookingStationTier??2,r=lt[e],o=X.map(n=>{const C=A[n.outputTemplateId],T=C?.defaultRarity??"common",p=G[T],a=h.level>=n.reqLevel,t=e>=n.reqStationTier,d=a&&t,i=lt[n.reqStationTier],k=ft(h.level,n.reqLevel,s.zoneId,q),f=Math.round(k*100);let g=999;const w=n.ingredients.map(H=>{const Y=j(s,H.templateId);g=Math.min(g,Math.floor(Y/H.quantity));const ut=Y>=H.quantity,mt=A[H.templateId]?.name??H.templateId;return`
          <span class="cook-ing-chip${ut?" ok":" missing"}">
            <img src="${R(H.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${l(mt)} (${Y}/${H.quantity})
          </span>`}).join(""),M=j(s,n.outputTemplateId),c=d&&g>=1;if($.craftingOnlyCraftable&&!c)return"";const y=E===n.outputTemplateId,I=L===n.outputTemplateId,B=(n.cookDurationMs/1e3).toFixed(1).replace(/\.0$/,""),x=`<span class="cook-burn-badge${t?" safe":" risk"}" style="${t?"":`border-color:${i.color}88; color:${i.color};`}">${t?`${i.shortName}+ ✓`:`Needs ${i.shortName}`}</span>`,N=a?f===0?'<span class="cook-burn-badge safe">0% Burn ✓</span>':`<span class="cook-burn-badge risk">${O("node_fire","px-icon-xs")} ${f}% Burn Risk</span>`:"",P=t?"":`<div class="item-stats-line" style="color:${i.color}; margin-top:2px;">Requires ${l(i.locationHint)}</div>`;return`
      <div class="item-card item-card-with-sprite${d?"":" cook-locked"}" style="border-color:${p.color}55">
        ${z(n.outputTemplateId,T,{quantity:M>0?M:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${p.color}">${l(C?.name??n.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${a?"#ffb84d":"var(--ink-muted)"}">
              ${a?`Cook Lv.${n.reqLevel} • ${B}s • +${n.xp} XP`:`Unlocks Cook Lv.${n.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${l(n.summary)} ${x} ${N}</div>
          ${P}
          <div class="cook-ing-row">${w}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-cook="${n.id}:1" ${c?"":"disabled"}>Cook 1</button>
            ${g>=5?`<button type="button" class="btn-secondary btn-xs" data-cook="${n.id}:5" ${c?"":"disabled"}>×5</button>`:""}
            ${g>1?`<button type="button" class="btn-secondary btn-xs" data-cook="${n.id}:${Math.min(20,g)}" ${c?"":"disabled"}>All (${Math.min(20,g)})</button>`:""}
            ${M>0?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${y?" is-bound":""}" data-cook-bind="0:${n.outputTemplateId}">${y?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${I?" is-bound":""}" data-cook-bind="1:${n.outputTemplateId}">${I?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),v=o.length>0?o.join(""):`<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable at this ${l(r.shortName)}. Visit a higher-tier kitchen or toggle off "Craftable Only".</p>`,S=b?'<span class="cook-burn-badge safe">✦ Starlight Master Kitchen (Tier 4): All Dishes &amp; 0% Burn Active!</span>':q?`<span class="cook-burn-badge safe">✦ ${l(r.shortName)} (Cooks Tier 1–${e}) • -50% Burn</span>`:`<span class="cook-burn-badge safe" style="border-color:${r.color}88; color:${r.color};">✦ ${l(r.shortName)} • Cooks Tier 1${e>1?`–${e}`:""} dishes</span>`;m.innerHTML=`
    <div class="cook-header-card">
      <div>
        <strong style="color:#ffbe6b;">${O("node_fire","px-icon-sm")} ${l(u.cookingCampfireName||r.name)}</strong>
        <div class="item-stats-line">${l(r.description)} Higher-tier kitchens cook all lower-tier recipes!</div>
        <div style="margin-top:4px;">${S}</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Cooking Lv.${h.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${_}%; background:#ffb84d;"></div>
        </div>
        <span>${h.xp}/${h.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${$.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${v}</div>
  `,m.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{$.craftingOnlyCraftable=!$.craftingOnlyCraftable,Gt(m,u)}),m.querySelectorAll("[data-cook]").forEach(n=>{n.addEventListener("click",()=>{const[C,T]=n.dataset.cook.split(":");u.send({type:"cook_recipe",recipeId:C,count:Number(T)||1}),u.onClose()})}),m.querySelectorAll("[data-cook-bind]").forEach(n=>{n.addEventListener("click",()=>{const[C,T]=n.dataset.cookBind.split(":"),p=Number(C),a=[...U(s)];(p===0||p===1)&&(a[p]=T,u.send({type:"set_quick_consumables",slots:a}))})})}function Ut(m,u){const{player:s}=u,h=s.skills.smithing,_=Math.min(100,Math.round(h.xp/Math.max(1,h.xpToNext)*100)),E=pt(s,"ironpeak_double_bars"),L=qt(u.smithingStationNodeId||null,u.smithingStationRole==="smelter"?"smelter_t2":u.smithingStationTier===3?"foundry_t3":"anvil_t2"),q={smelt:"Smelter",blade:"Blade Forge",armor:"Armor Craft",bow_staff:"Craft Bench",utility:"Temper & Stamp"},b=o=>{const v=A[o.outputTemplateId],S=v?.defaultRarity??"common",n=G[S],C=h.level>=o.reqLevel,T=Bt(L,o),p=Pt(o),a=C&&T.ok,t=(Ht(o)/1e3).toFixed(1),d=Dt(o.outputTemplateId,o.category),i=q[d]??"Forge";let k=999;const f=o.ingredients.map(I=>{const B=j(s,I.templateId);k=Math.min(k,Math.floor(B/I.quantity));const x=B>=I.quantity,N=A[I.templateId]?.name??I.templateId;return`
          <span class="cook-ing-chip${x?" ok":" missing"}">
            <img src="${R(I.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${l(N)} (${B}/${I.quantity})
          </span>`}).join(""),g=v?.stackable?j(s,o.outputTemplateId):s.inventory.filter(I=>I.templateId===o.outputTemplateId).length,w=a&&k>=1;if($.craftingOnlyCraftable&&!w)return"";const M=o.category==="smelt"?"Smelt":"Forge",c=o.outputQuantity&&o.outputQuantity>1?` ×${o.outputQuantity}`:"",y=v?.stackable?20:5;return`
      <div class="item-card item-card-with-sprite${a?"":" cook-locked"}" style="border-color:${n.color}55">
        ${z(o.outputTemplateId,S,{quantity:g>0?g:void 0,viewerClassId:s.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${n.color}">${l(v?.name??o.outputTemplateId)}${c}</span>
            <span class="item-card-pills">
              ${v?tt(v,s):""}
              <span class="item-rarity-pill" style="color:${T.ok?"#86efac":"#f59e0b"}">
                ${T.ok?`${l(i)} • ${t}s ✓`:`Needs ${l(p.badge)}`}
              </span>
              <span class="item-rarity-pill" style="color:${C?"#f472b6":"var(--ink-muted)"}">
                ${C?`Smith Lv.${o.reqLevel} • +${o.xp} XP`:`Unlocks Smith Lv.${o.reqLevel}`}
              </span>
            </span>
          </div>
          <div class="item-stats-line">${l(o.summary)}</div>
          ${T.ok?"":`<div class="item-stats-line" style="color:#fbbf24;">✦ ${l(T.reason??`Visit ${p.hint}`)}</div>`}
          <div class="cook-ing-row">${f}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-smith="${o.id}:1" ${w?"":"disabled"}>${M} 1</button>
            ${k>=5&&y>=5?`<button type="button" class="btn-secondary btn-xs" data-smith="${o.id}:5" ${w?"":"disabled"}>×5</button>`:""}
            ${k>1&&Math.min(y,k)!==5?`<button type="button" class="btn-secondary btn-xs" data-smith="${o.id}:${Math.min(y,k)}" ${w?"":"disabled"}>All (${Math.min(y,k)})</button>`:""}
          </div>
        </div>
      </div>`},e=Q.filter(o=>o.category==="smelt").map(b).filter(Boolean).join(""),r=Q.filter(o=>o.category==="forge").map(b).filter(Boolean).join("");m.innerHTML=`
    <div class="cook-header-card" style="border-color:${L.color}66;">
      <div>
        <strong style="color:${L.color};">${O("node_anvil","px-icon-sm")} ${l(u.smithingAnvilName||L.name)}</strong>
        <div class="item-stats-line">${l(L.description)}</div>
        <div style="margin-top:4px; display:flex; flex-wrap:wrap; gap:6px;">
          <span class="cook-burn-badge safe" style="color:${L.color}; border-color:${L.color}66;">
            ✦ ${l(L.shortName)}
          </span>
          ${E?'<span class="cook-burn-badge safe">✦ Ironpeak Diary Active: +20% Double Ingot Smelting Yield!</span>':""}
        </div>
      </div>
      <div class="cook-lvl-box">
        <strong>Smithing Lv.${h.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${_}%; background:#f472b6;"></div>
        </div>
        <span>${h.xp}/${h.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${$.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    ${!e&&!r?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable at this station with your Backpack ores/bars. Toggle off "Craftable Only" to browse all recipes.</p>':`
          ${e?`<div><h3 class="section-heading">Blast Smelting Furnace (Ore → Bars)</h3><div style="display:flex; flex-direction:column; gap:8px;">${e}</div></div>`:""}
          ${r?`<div><h3 class="section-heading">Anvil &amp; Armor Bench Forging (Bars → Weapons, Armor &amp; Tools)</h3><div style="display:flex; flex-direction:column; gap:8px;">${r}</div></div>`:""}
        `}
  `,m.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{$.craftingOnlyCraftable=!$.craftingOnlyCraftable,Ut(m,u)}),m.querySelectorAll("[data-smith]").forEach(o=>{o.addEventListener("click",()=>{const[v,S]=o.dataset.smith.split(":");u.send({type:"smith_recipe",recipeId:v,count:Number(S)||1}),u.onClose()})})}function Ft(m,u){const{player:s}=u,h=s.skills.herblore??{level:1,xp:0,xpToNext:55},_=Math.min(100,Math.round(h.xp/Math.max(1,h.xpToNext)*100)),[E,L]=U(s),q=K.map(e=>{const r=A[e.outputTemplateId],o=r?.defaultRarity??"common",v=G[o],S=h.level>=e.reqLevel;let n=999;const C=e.ingredients.map(d=>{const i=j(s,d.templateId);n=Math.min(n,Math.floor(i/d.quantity));const k=i>=d.quantity,f=A[d.templateId]?.name??d.templateId;return`
          <span class="cook-ing-chip${k?" ok":" missing"}">
            <img src="${R(d.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${l(f)} (${i}/${d.quantity})
          </span>`}).join(""),T=j(s,e.outputTemplateId),p=S&&n>=1;if($.craftingOnlyCraftable&&!p)return"";const a=E===e.outputTemplateId,t=L===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${S?"":" cook-locked"}" style="border-color:${v.color}55">
        ${z(e.outputTemplateId,o,{quantity:T>0?T:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${v.color}">${l(r?.name??e.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${S?"#4ade80":"var(--ink-muted)"}">
              ${S?`Herblore Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Herblore Lv.${e.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${l(e.summary)}</div>
          <div class="cook-ing-row">${C}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-brew="${e.id}:1" ${p?"":"disabled"}>Brew 1</button>
            ${n>=5?`<button type="button" class="btn-secondary btn-xs" data-brew="${e.id}:5" ${p?"":"disabled"}>×5</button>`:""}
            ${n>1?`<button type="button" class="btn-secondary btn-xs" data-brew="${e.id}:${Math.min(20,n)}" ${p?"":"disabled"}>All (${Math.min(20,n)})</button>`:""}
            ${T>0&&r?.kind==="consumable"?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${a?" is-bound":""}" data-craft-bind="0:${e.outputTemplateId}">${a?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${t?" is-bound":""}" data-craft-bind="1:${e.outputTemplateId}">${t?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),b=q.length>0?q.join(""):'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No elixirs are currently brewable. Toggle off "Craftable Only" to view all formulas.</p>';m.innerHTML=`
    <div class="cook-header-card" style="border-color:#4ade8066;">
      <div>
        <strong style="color:#4ade80;">${O("node_cauldron","px-icon-sm")} ${l(u.herbloreCauldronName||"Alchemy Cauldron")}</strong>
        <div class="item-stats-line">Forage wild herbs across Valenhold, Meadows, Mirrorlake, Dunes &amp; Frostpeak to brew timed Combat &amp; +25% XP Elixirs!</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Herblore Lv.${h.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${_}%; background:#4ade80;"></div>
        </div>
        <span>${h.xp}/${h.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${$.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${b}</div>
  `,m.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{$.craftingOnlyCraftable=!$.craftingOnlyCraftable,Ft(m,u)}),m.querySelectorAll("[data-brew]").forEach(e=>{e.addEventListener("click",()=>{const[r,o]=e.dataset.brew.split(":");u.send({type:"brew_elixir",recipeId:r,count:Number(o)||1}),u.onClose()})}),m.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[r,o]=e.dataset.craftBind.split(":"),v=Number(r),S=[...U(s)];(v===0||v===1)&&(S[v]=o,u.send({type:"set_quick_consumables",slots:S}))})})}function Qt(m,u){const{player:s}=u,h=s.skills.runecrafting??{level:1,xp:0,xpToNext:55},_=Math.min(100,Math.round(h.xp/Math.max(1,h.xpToNext)*100)),[E,L]=U(s),q=V.map(e=>{const r=A[e.outputTemplateId],o=r?.defaultRarity??"common",v=G[o],S=h.level>=e.reqLevel;let n=999;const C=e.ingredients.map(i=>{const k=j(s,i.templateId);n=Math.min(n,Math.floor(k/i.quantity));const f=k>=i.quantity,g=A[i.templateId]?.name??i.templateId;return`
          <span class="cook-ing-chip${f?" ok":" missing"}">
            <img src="${R(i.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${l(g)} (${k}/${i.quantity})
          </span>`}).join(""),T=j(s,e.outputTemplateId),p=S&&n>=1;if($.craftingOnlyCraftable&&!p)return"";const a=e.outputQuantity&&e.outputQuantity>1?` ×${e.outputQuantity}`:"",t=E===e.outputTemplateId,d=L===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${S?"":" cook-locked"}" style="border-color:${v.color}55">
        ${z(e.outputTemplateId,o,{quantity:T>0?T:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${v.color}">${l(r?.name??e.outputTemplateId)}${a}</span>
            <span class="item-rarity-pill" style="color:${S?"#c084fc":"var(--ink-muted)"}">
              ${S?`Runecraft Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Runecraft Lv.${e.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${l(e.summary)}</div>
          <div class="cook-ing-row">${C}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-craft-rune="${e.id}:1" ${p?"":"disabled"}>Attune 1</button>
            ${n>=5?`<button type="button" class="btn-secondary btn-xs" data-craft-rune="${e.id}:5" ${p?"":"disabled"}>×5</button>`:""}
            ${n>1?`<button type="button" class="btn-secondary btn-xs" data-craft-rune="${e.id}:${Math.min(20,n)}" ${p?"":"disabled"}>All (${Math.min(20,n)})</button>`:""}
            ${T>0&&r?.kind==="consumable"?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${t?" is-bound":""}" data-craft-bind="0:${e.outputTemplateId}">${t?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${d?" is-bound":""}" data-craft-bind="1:${e.outputTemplateId}">${d?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),b=q.length>0?q.join(""):'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No runes are currently craftable. Toggle off "Craftable Only" to browse all runes.</p>';m.innerHTML=`
    <div class="cook-header-card" style="border-color:#a78bfa66;">
      <div>
        <strong style="color:#c4b5fd;">✦ ${l(u.runecraftingAltarName||"Runic Altar")}</strong>
        <div class="item-stats-line">Harvest Rune Essence Monoliths across Ironpeak, Ashen Ruins, Sunscorched Dunes, Frostpeak &amp; Caldera to attune Travel, Barrier &amp; Combat Runes!</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Runecraft Lv.${h.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${_}%; background:#a78bfa;"></div>
        </div>
        <span>${h.xp}/${h.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${$.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${b}</div>
  `,m.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{$.craftingOnlyCraftable=!$.craftingOnlyCraftable,Qt(m,u)}),m.querySelectorAll("[data-craft-rune]").forEach(e=>{e.addEventListener("click",()=>{const[r,o]=e.dataset.craftRune.split(":");u.send({type:"craft_rune",recipeId:r,count:Number(o)||1}),u.onClose()})}),m.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[r,o]=e.dataset.craftBind.split(":"),v=Number(r),S=[...U(s)];(v===0||v===1)&&(S[v]=o,u.send({type:"set_quick_consumables",slots:S}))})})}function zt(m,u){const{player:s,compactPhone:h}=u;if(h){gt(m,u,"skilling_vendor",ot,`<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:4px; font-size:0.74rem; color:var(--ink-muted);">
        <span>Gold: <strong style="color:var(--gold-bright)">${s.gold}g</strong></span>
        <span>Fish ${s.skills.fishing.level} • WC ${s.skills.woodcutting.level} • Mine ${s.skills.mining.level}</span>
      </div>`,()=>zt(m,u),!0);return}const _=ot.map(E=>{const L=A[E.templateId];if(!L)return"";const q=L.defaultRarity??"common",b=G[q],e=s.inventory.some(S=>S.templateId===E.templateId),r=ht(E.templateId),o=!!(r&&!yt(s,r)),v=r?St[r]:null;return`
      <div class="item-card item-card-with-sprite${o?" shop-item-locked":""}" style="border-color:${b.color}44">
        ${z(E.templateId,q,{compact:!0,viewerClassId:s.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${b.color}">${l(L.name)}</span>
            <span class="item-card-pills">
              ${tt(L,s)}
              <span class="gold-pill">${E.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${l(L.description)}</div>
          ${o&&v?`<div class="quest-lock-note">${O("lock","px-icon-xs")} Complete <strong>${l(v.questName)}</strong> to unlock</div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${E.templateId}" ${o||s.gold<E.price?"disabled":""}>
              ${o?`${O("lock","px-icon-xs")} Quest Locked`:e?`Owned • Buy Another (${E.price}g)`:`Buy (${E.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");m.innerHTML=`
    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; font-size:0.8rem; color:var(--ink-muted);">
      <span>Your Gold: <strong style="color:var(--gold-bright)">${s.gold}g</strong></span>
      <span>Fishing Lv.${s.skills.fishing.level} • Woodcutting Lv.${s.skills.woodcutting.level} • Mining Lv.${s.skills.mining.level}</span>
    </div>
    <div class="shop-grid">${_}</div>
  `,m.querySelectorAll("[data-buy]").forEach(E=>{E.addEventListener("click",()=>u.send({type:"buy_item",templateId:E.dataset.buy}))})}export{Gt as renderCooking,Ft as renderHerblore,Qt as renderRunecrafting,zt as renderSkillingVendor,dt as renderSkills,Ut as renderSmithing};
