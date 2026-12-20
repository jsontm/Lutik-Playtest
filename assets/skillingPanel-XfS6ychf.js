import{t as O,u as N,J as bt,H as $t}from"./sprites-BGUX-PbJ.js";import{o as a,v as X,m as g,G as gt,A as tt,F as et,d as P,x as kt,y as ft,H as st}from"./modals-DajGmM_V.js";import{aO as U,cg as pt,ch as K,I as R,ci as lt,cj as ht,aP as H,R as G,ck as V,cl as Y,cm as ot,K as yt,s as St,a3 as xt,cn as Tt,co as Q,cp as at,cq as Ct,cr as Lt,cs as wt,ct as W,C as Et,aE as It,cu as J,cv as z,cw as qt,F as it,cx as nt,M as rt,cy as ct,cz as B,cA as j,a as Mt,c3 as Nt,w as _t,bx as Ot,cB as Rt,c7 as At,cC as Bt,cD as Pt,cE as Ht,cF as Dt,b as jt}from"./shared-xkh90k2I.js";let Gt="all";function dt(v,u){const{player:l,skillsTab:f}=u,_=Tt(l),w=Q.filter(k=>l.claimedDiaries?.includes(k.id)).length,L=Q.filter(k=>{const e=at(l,k);return e.allDone&&!e.claimed}).length,I=`
    <div class="talents-tabs" role="tablist">
      <button type="button" role="tab" class="talents-tab-btn${f==="skills"?" active":""}" data-skills-tab="skills" id="tab-skills-main">
        Skills (12)
      </button>
      <button type="button" role="tab" class="talents-tab-btn${f==="collection"?" active":""}" data-skills-tab="collection" id="tab-skills-collection">
        C-Log (${_.discovered}/${_.total})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${f==="diaries"?" active":""}" data-skills-tab="diaries" id="tab-skills-diaries">
        Diaries (${w}/${Q.length})${L>0?` <span class="tab-badge-gold">${L}!</span>`:""}
      </button>
      <button type="button" role="tab" class="talents-tab-btn${f==="hiscores"?" active":""}" data-skills-tab="hiscores" id="tab-skills-hiscores">
        ${N("trophy","px-icon-xs")} Hiscores
      </button>
    </div>
  `;if(f==="collection"){const k=l.collectionLog??{},e=new Set(l.ownedPets??[]),c=new Set(l.ownedMounts??[]),i=Ct(l),b=t=>{if(t.startsWith("pet:")){const p=t.slice(4),h=Nt[p],m=e.has(p)||(k[t]??0)>0,q=m?Math.max(1,k[t]??1):0;return{id:t,name:h?.name??p,rarity:h?.rarity??"rare",spriteUrl:h?bt(h.id):O("starlight_stone"),found:m,count:q,kindLabel:"Follower Pet",statsLine:h?`${h.tagline} • ${h.perk.summary}`:"",sources:h?[h.adoptCostGold?`Pet Sanctuary (${h.adoptCostGold}g)`:h.sourceLabel]:["Pet Sanctuary"]}}if(t.startsWith("mount:")){const p=t.slice(6),h=_t[p],m=c.has(p)||(k[t]??0)>0,q=m?Math.max(1,k[t]??1):0;return{id:t,name:h?.name??p,rarity:h?.rarity??"rare",spriteUrl:h?$t(h.id):O("starlight_stone"),found:m,count:q,kindLabel:"Mount",statsLine:h?`+${Math.round(h.speedBonus*100)}% Move Speed • ${h.tagline}`:"",sources:h?[h.adoptCostGold?`Royal Stables (${h.adoptCostGold}g)`:h.sourceLabel]:["Royal Stables"]}}const r=R[t],d=k[t]??0,S=d>0,y=[];for(const p of Object.values(Ot)){if(p.isTrainingDummy)continue;const h=p.drops.find(m=>m.templateId===t);h&&y.push(`${p.name} (Lv.${p.level} • ${Math.round(h.chance*100)}%)`)}for(const p of z)p.outputTemplateId===t&&y.push(`Smithing Lv.${p.reqLevel}`);for(const p of K)p.outputTemplateId===t&&y.push(`Cooking Lv.${p.reqLevel}`);for(const p of V)p.outputTemplateId===t&&y.push(`Herblore Lv.${p.reqLevel}`);for(const p of Y)p.outputTemplateId===t&&y.push(`Runecrafting Lv.${p.reqLevel}`);for(const p of Object.values(it))p.catches.some(h=>h.templateId===t)&&y.push(`Fishing: ${p.name} (Lv.${p.reqLevel})`);for(const p of Object.values(nt))p.logTemplateId===t&&y.push(`Woodcutting: ${p.name} (Lv.${p.reqLevel})`);for(const p of Object.values(rt))p.oreTemplateId===t&&y.push(`Mining: ${p.name} (Lv.${p.reqLevel})`);for(const p of Object.values(ct))p.herbTemplateId===t&&y.push(`Herblore: ${p.name} (Lv.${p.reqLevel})`);const $=Rt.find(p=>p.templateId===t);$&&y.push(`Slayer Shop (${$.pointCost} pts)`);const E=At.find(p=>p.templateId===t);E&&y.push(`Dungeon PQ Shop (${E.tokenCost} tokens)`);const M=Q.find(p=>p.rewardCapeTemplateId===t);return M&&y.push(`${M.name} Reward`),{id:t,name:r?.name??t,rarity:r?.defaultRarity??"common",spriteUrl:O(t),found:S,count:d,kindLabel:r?.kind==="equipment"&&r.slot?kt[r.slot]:r?.kind??"Item",statsLine:r?.baseStats?ft(r.baseStats):r?.description??"",sources:y.length>0?y.slice(0,6):["Special drop, Rift chest, or Quest reward"]}},x=(t,r)=>{const d=b(t);g.inspectedCollectionEntryId=t;const S=G[d.rarity],y=!t.startsWith("pet:")&&!t.startsWith("mount:")?R[t]:void 0,$=`
        <div class="equip-tooltip-head">
          <div class="clog-tt-icon" style="border-color:${S.color}88;">
            <img src="${d.spriteUrl}" alt="" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${S.color};">${a(d.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${S.color};">${S.label} ${a(d.kindLabel)}</span>
              ${y?tt(y,l):""}
              <span class="item-rarity-pill" style="color:${d.found?"#6ee787":"#94a3b8"};">${d.found?`Obtained ×${d.count}`:"Undiscovered"}</span>
            </div>
          </div>
        </div>
        ${d.statsLine?`<div class="equip-tooltip-stats">${a(d.statsLine)}</div>`:""}
        <div style="margin-top:4px;">
          <div style="font-size:0.65rem; font-weight:700; color:var(--gold-bright); margin-bottom:3px;">How to Obtain</div>
          <div class="clog-source-list">
            ${d.sources.map(E=>`<span class="clog-source-chip">${a(E)}</span>`).join("")}
          </div>
        </div>`;st({owner:"skills",key:`clog:${t}`,anchorEl:r,html:$,borderColor:S.color,preferredSide:"right",wide:!0,ariaLabel:d.name,bindEvents:E=>{E.querySelector("[data-close-tt]")?.addEventListener("click",()=>{P("skills")})}})},n=g.collectionSearch.trim().toLowerCase(),C=g.collectionFilter,o=Lt.map(t=>{const r=i.pct>=t.pct;return`
        <span class="clog-milestone-chip${r?" is-reached":""}" title="${a(`${t.label}: +${Math.round(t.dropLuckBonus*100)}% Drop Luck, +${Math.round(t.goldBonus*100)}% Gold • Unlocks title "${t.titleReward}"`)}">
          ${r?"✓ ":""}${t.pct}% · +${Math.round(t.dropLuckBonus*100)}% Luck / +${Math.round(t.goldBonus*100)}% Gold
        </span>`}).join(""),s=wt.map(t=>{const r=t.templateIds.map($=>b($)),d=r.filter($=>$.found).length,S=r.filter($=>!(C==="found"&&!$.found||C==="missing"&&$.found||n&&!$.name.toLowerCase().includes(n)&&!t.name.toLowerCase().includes(n)));if(S.length===0)return"";const y=S.map($=>{const E=G[$.rarity],M=g.activeEquipTooltipOwner==="skills"&&g.inspectedCollectionEntryId===$.id;return`
            <button
              type="button"
              class="clog-tile${$.found?" is-found":" is-missing"}${M?" is-selected":""}"
              data-clog-id="${a($.id)}"
              data-tt-anchor="1"
              data-tt-owner="skills"
              title="${a($.name)}${$.found?` (Obtained ×${$.count})`:" (Undiscovered — tap for sources)"}"
              style="${M?"border-color:#ffe07d;":$.found?`border-color:${E.color}88;`:""}"
            >
              <img src="${$.spriteUrl}" alt="${a($.name)}" class="clog-tile-img" draggable="false" />
              <span class="clog-tile-name">${a($.name)}</span>
              ${$.found?`<span class="clog-tile-count" style="color:${E.color};">×${$.count}</span>`:'<span class="clog-tile-count">???</span>'}
            </button>`}).join("");return`
        <div class="clog-category-card">
          <div class="quick-slots-head" style="margin-bottom:4px;">
            <strong style="color:var(--gold-bright); font-size:0.86rem;">${a(t.name)}</strong>
            <span class="item-rarity-pill" style="color:${d===t.templateIds.length?"#6ee787":"#e2d7c5"};">${d} / ${t.templateIds.length}</span>
          </div>
          <div class="item-stats-line" style="margin-bottom:8px;">${a(t.subtitle)}</div>
          <div class="clog-grid">${y}</div>
        </div>`}).filter(Boolean).join("");v.innerHTML=`
      ${I}
      <div class="skills-guide-banner clog-milestone-banner">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; width:100%;">
          <div>
            <strong>Collection Log</strong>
            <span style="color:var(--ink-muted); font-size:0.7rem; margin-left:4px;">
              ${i.highestMilestone?`Active: ${a(i.highestMilestone.label)} (+${Math.round(i.dropLuckBonus*100)}% Luck, +${Math.round(i.goldBonus*100)}% Gold)`:"Reach 25% to unlock permanent Drop Luck & Gold bonuses!"}
            </span>
          </div>
          <span class="item-rarity-pill" style="color:#ffd54f; font-weight:700;">${i.discovered} / ${i.total} (${i.pct}%)</span>
        </div>
        <div class="skill-xp-track" style="width:100%; margin:5px 0;">
          <div class="skill-xp-fill" style="width:${i.pct}%; background:linear-gradient(90deg,#f59e0b,#fde047);"></div>
        </div>
        <div class="clog-milestones-row">${o}</div>
      </div>
      <div class="ge-toolbar" style="margin-bottom:8px;">
        <input id="collection-search-input" class="ge-search-input" type="search" placeholder="Search relics, pets, mounts..." value="${a(g.collectionSearch)}" />
        <div class="clog-filter-pills">
          <button type="button" class="hs-cat-pill${C==="all"?" active":""}" data-clog-filter="all">All</button>
          <button type="button" class="hs-cat-pill${C==="found"?" active":""}" data-clog-filter="found">Found</button>
          <button type="button" class="hs-cat-pill${C==="missing"?" active":""}" data-clog-filter="missing">Missing</button>
        </div>
      </div>
      <div class="compact-inspector-hint">Tap any entry to inspect its stats &amp; where to obtain it.</div>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${s||'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No Collection Log entries match this filter.</p>'}
      </div>
    `,et(v,"skills");const T=v.querySelector("#collection-search-input");if(T?.addEventListener("input",()=>{g.collectionSearch=T.value,P("skills"),dt(v,u);const t=v.querySelector("#collection-search-input");t&&(t.focus(),t.setSelectionRange(t.value.length,t.value.length))}),v.querySelectorAll("[data-clog-filter]").forEach(t=>{t.addEventListener("click",()=>{P("skills"),g.collectionFilter=t.dataset.clogFilter??"all",dt(v,u)})}),v.querySelectorAll("[data-clog-id]").forEach(t=>{t.addEventListener("click",()=>{const r=t.dataset.clogId??"";r&&(g.activeEquipTooltipOwner==="skills"&&g.activeEquipTooltipKey===`clog:${r}`?P("skills"):x(r,t))})}),g.activeEquipTooltipOwner==="skills"&&g.inspectedCollectionEntryId){const t=v.querySelector(`[data-clog-id="${CSS.escape(g.inspectedCollectionEntryId)}"]`);t?x(g.inspectedCollectionEntryId,t):P("skills")}}else if(f==="diaries"){const k=Q.map(e=>{const c=at(l,e),i=R[e.rewardCapeTemplateId],b=c.tasks.map(n=>`
          <div class="diary-task-row${n.done?" is-done":""}">
            <span class="diary-task-check">${n.done?"✓":"○"}</span>
            <span class="diary-task-label">${a(n.label)}</span>
            <span class="diary-task-prog">${n.current}/${n.goal}</span>
          </div>`).join(""),x=Math.round(c.completedCount/Math.max(1,c.totalTasks)*100);return`
        <div class="diary-card${c.claimed?" is-claimed":c.allDone?" is-ready":""}" style="border-color:${e.color}66;">
          <div class="diary-card-head">
            <div>
              <strong style="color:${e.color}; font-size:0.9rem;">${a(e.name)}</strong>
              <div class="diary-perk-line">✦ Permanent Perk: <strong>${a(e.perkLabel)}</strong></div>
            </div>
            <span class="item-rarity-pill" style="color:${c.claimed?"#6ee787":c.allDone?"#fde047":e.color};">
              ${c.claimed?"Claimed ✓":c.allDone?"Ready to Claim!":`${c.completedCount} / ${c.totalTasks}`}
            </span>
          </div>
          <div class="skill-xp-track" style="margin:4px 0 6px;">
            <div class="skill-xp-fill" style="width:${x}%; background:${e.color};"></div>
          </div>
          <div class="diary-task-list">${b}</div>
          <div class="diary-reward-footer">
            <div class="diary-cape-preview">
              <img src="${O(e.rewardCapeTemplateId)}" alt="" class="cook-ing-icon" style="width:24px; height:24px;" draggable="false" />
              <span>Reward: <strong>${a(i?.name??e.rewardCapeTemplateId)}</strong> + ${e.rewardGold}g + ${e.rewardXp} XP</span>
            </div>
            ${c.claimed?'<span class="diary-claimed-tag">Perk Active ✓</span>':`<button type="button" class="btn-primary btn-xs" data-claim-diary="${e.id}" ${c.allDone?"":"disabled"}>
                    ${c.allDone?"Claim Diary Reward":`Complete ${c.totalTasks-c.completedCount} More`}
                  </button>`}
          </div>
        </div>`}).join("");v.innerHTML=`
      ${I}
      <div class="skills-guide-banner">
        <strong>Zone Achievement Diaries:</strong> Complete every regional task in a zone to unlock permanent account-wide perks and claim its exclusive <strong>Zone Diary Cape</strong>!
      </div>
      <div style="display:flex; flex-direction:column; gap:10px;">${k}</div>
    `}else if(f==="hiscores"){const k=u.hiscoresCategory,e=W.find(s=>s.id===k)??W[0],c=W.filter(s=>s.group==="overview"),i=W.filter(s=>s.group==="skill"),b=u.hiscores&&u.hiscores.category===k?u.hiscores:null,x=c.map(s=>`<button type="button" class="hs-cat-pill${k===s.id?" active":""}" data-hs-cat="${s.id}" style="${k===s.id?`border-color:${s.accentColor}; color:${s.accentColor};`:""}">${a(s.shortLabel)}</button>`).join(""),n=i.map(s=>`<button type="button" class="hs-cat-pill${k===s.id?" active":""}" data-hs-cat="${s.id}" style="${k===s.id?`border-color:${s.accentColor}; color:${s.accentColor};`:""}">${a(s.shortLabel)}</button>`).join(""),C=s=>s===1?N("medal_gold","px-icon-sm"):s===2?N("medal_silver","px-icon-sm"):s===3?N("medal_bronze","px-icon-sm"):`#${s}`;let o=`<div class="hs-loading">Loading Realm Hiscores for ${a(e.label)}...</div>`;if(b){const s=b.selfEntry?`
          <div class="hs-self-banner">
            <div>
              <span style="color:var(--ink-muted); font-size:0.7rem;">Your Rank (${a(e.shortLabel)}):</span>
              <strong style="color:var(--gold-bright); margin-left:4px;">${C(b.selfEntry.rank)} #${b.selfEntry.rank}</strong>
              <span style="color:var(--ink-muted); font-size:0.72rem; margin-left:6px;">${a(b.selfEntry.detailText)}</span>
            </div>
            <span style="font-size:0.68rem; color:var(--ink-muted);">${b.totalTracked} ranked</span>
          </div>`:`<div class="hs-self-banner"><span>${b.totalTracked} tracked in ${a(e.label)}</span></div>`,T=b.entries.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No entries ranked yet.</p>':b.entries.map(t=>{const r=k==="guilds"?!!(l.guildId&&t.id===l.guildId):t.id===l.id,d=t.classId?Et[t.classId]:null,S=t.classId==="knight"?"#f5b041":t.classId==="wizard"?"#63b3ed":"#6ee787",y=k!=="guilds"&&t.guildTag?`<span class="hs-guild-tag" style="color:${t.guildColor??"#facc15"};">[${a(t.guildTag)}]</span> `:"";return`
                  <div class="hs-row${r?" is-self":""}${t.rank<=3?` is-top-${t.rank}`:""}">
                    <span class="hs-rank">${C(t.rank)}</span>
                    <div class="hs-name-col">
                      <div class="hs-name-line">
                        <span class="hs-online-dot${t.online?" is-online":""}" title="${t.online?"Online":"Offline"}"></span>
                        ${y}<strong>${a(t.name)}</strong>
                        ${d?`<span class="hs-class-chip" style="color:${t.jobTier===0?"#d6cbb5":S};">${a(It({classId:t.classId,jobTier:t.jobTier,subClass:t.subClass??null}))}</span>`:""}
                      </div>
                      <div class="hs-detail">${a(t.detailText)}</div>
                    </div>
                    <span class="hs-score" style="color:${e.accentColor};">${t.primaryValue.toLocaleString()}</span>
                  </div>`}).join("");o=`
        ${s}
        <div class="hs-list">${T}</div>
      `}v.innerHTML=`
      ${I}
      <div class="hs-header-bar">
        <div>
          <strong style="color:${e.accentColor}; font-size:0.86rem;">${N("trophy","px-icon-sm")} ${a(e.label)}</strong>
          <div style="font-size:0.68rem; color:var(--ink-muted);">Live rankings across all online &amp; saved Lutik heroes</div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-hs-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${x}</div>
      <div class="hs-cat-group hs-cat-skills">${n}</div>
      ${o}
    `}else{const k=J(l,"fishing_pole",l.skills.fishing.level),e=J(l,"axe",l.skills.woodcutting.level),c=J(l,"pickaxe",l.skills.mining.level),i=(o,s)=>o?o.fromBelt?`Tool Belt: ${o.item.name} (T${o.tier}) ✓ Auto-drawn`:o.fromBag?`In Bag: ${o.item.name} (T${o.tier}) ✓ Auto-drawn`:`Equipped: ${o.item.name} (T${o.tier}) ✓`:s,b=[{key:"fishing",name:"Fishing",icon:k?.item.templateId??"wooden_fishing_pole",color:"#63d2ff",skill:l.skills.fishing,subtitle:i(k,"No Fishing Tool — Belt or carry one in your bag to fish"),unlockNote:Object.values(it).map(o=>`${o.name} (Lv.${o.reqLevel})`).join(" • ")},{key:"woodcutting",name:"Woodcutting",icon:e?.item.templateId??"iron_hatchet",color:"#9ae66e",skill:l.skills.woodcutting,subtitle:i(e,"No Axe — Belt or carry one in your bag to chop timber"),unlockNote:Object.values(nt).map(o=>`${o.name} (Lv.${o.reqLevel})`).join(" • ")},{key:"cooking",name:"Cooking",icon:"starlight_salmon_stew",color:"#ffb84d",skill:l.skills.cooking,subtitle:"Cook raw fish + timber logs at any Campfire Hearth (draws directly from Pouches + Bag!)",unlockNote:`${K.filter(o=>l.skills.cooking.level>=o.reqLevel).length} / ${K.length} recipes unlocked`},{key:"mining",name:"Mining",icon:c?.item.templateId??"bronze_pickaxe",color:"#fb923c",skill:l.skills.mining,subtitle:i(c,"No Pickaxe — Belt or carry one in your bag to mine in Ironpeak Quarry"),unlockNote:Object.values(rt).map(o=>`${o.name} (Lv.${o.reqLevel})`).join(" • ")},{key:"smithing",name:"Smithing",icon:"mithril_bar",color:"#f472b6",skill:l.skills.smithing,subtitle:"Smelt mined ores & forge Mithril weapons, armor, Warding Charms & Scrolls at Ironpeak Anvil",unlockNote:`${z.filter(o=>l.skills.smithing.level>=o.reqLevel).length} / ${z.length} recipes unlocked`},{key:"herblore",name:"Herblore",icon:"elixir_scholar",color:"#4ade80",skill:l.skills.herblore??{level:1,xp:0,xpToNext:100},subtitle:"Forage wild herbs across all biomes & brew timed Combat/XP Elixirs at Alchemy Cauldrons",unlockNote:`${V.filter(o=>(l.skills.herblore?.level??1)>=o.reqLevel).length} / ${V.length} elixirs • ${Object.values(ct).map(o=>`${o.name.split(" ")[0]} Lv.${o.reqLevel}`).join(", ")}`},{key:"runecrafting",name:"Runecrafting",icon:"waystone_rune",color:"#a78bfa",skill:l.skills.runecrafting??{level:1,xp:0,xpToNext:100},subtitle:"Harvest Rune Essence Monoliths & attune Waystone, Combat & Aegis Ward Runes at Runic Altars",unlockNote:`${Y.filter(o=>(l.skills.runecrafting?.level??1)>=o.reqLevel).length} / ${Y.length} runes unlocked`},{key:"slayer",name:"Slayer",icon:"slayer_helm",color:"#f43f5e",skill:l.skills.slayer??{level:1,xp:0,xpToNext:100},subtitle:l.slayerTask?`Active Task: ${l.slayerTask.killed}/${l.slayerTask.required} ${l.slayerTask.monsterName} (${l.slayerTask.zoneName})`:`Speak to Vex the Slayer Master in Valenhold • ${l.slayerPoints??0} Slayer Pts`,unlockNote:`Streak: ${l.slayerStreak??0} • Completed: ${l.slayerCompletedTotal??0} • Unlocks: ${l.slayerUnlocks?.length??0}/${qt.length}`}],x=[{key:"melee",name:"Melee",icon:"iron_runeblade",color:"#f5b041",skill:l.skills.melee},{key:"magic",name:"Magic",icon:"apprentice_staff",color:"#63b3ed",skill:l.skills.magic},{key:"distance",name:"Distance",icon:"ashwood_bow",color:"#6ee787",skill:l.skills.distance},{key:"defense",name:"Defense",icon:"oak_buckler",color:"#cbd5e1",skill:l.skills.defense}],n=[...b.map(o=>({...o,shortName:o.name==="Woodcutting"?"Woodcut":o.name==="Runecrafting"?"Runecraft":o.name})),...x.map(o=>({...o,shortName:o.name}))],C=(o,s)=>{const T=n.find(m=>m.key===o);if(!T)return;g.inspectedSkillKey=o;const t=Bt(o),r=T.skill.level,d=Math.min(100,Math.round(T.skill.xp/Math.max(1,T.skill.xpToNext)*100)),S=t.categories.some(m=>m.id===g.inspectedSkillGuideCategory)?Gt:"all";g.inspectedSkillGuideCategory=S;const y=t.entries,$=new Map(t.categories.map(m=>[m.id,m.label])),E=y.filter(m=>r>=m.level).length,M=t.categories.map(m=>{const q=m.id==="all"?t.entries.length:t.entries.filter(F=>F.category===m.id).length,A=S===m.id;return`
            <button
              type="button"
              class="skill-guide-cat-btn${A?" active":""}"
              data-skill-guide-cat="${a(m.id)}"
              style="${A?`border-color:${t.color}; color:${t.color};`:""}"
            >
              ${a(m.label)} <span class="skill-guide-cat-count">${q}</span>
            </button>`}).join(""),p=y.map(m=>{const q=r>=m.level,A=$.get(m.category)??m.category;return`
            <div class="skill-guide-row${q?" is-unlocked":" is-locked"}">
              <div class="skill-guide-lvl-col">
                <span class="skill-guide-lvl-badge${q?" is-unlocked":""}">Lv.${m.level}</span>
              </div>
              <div class="skill-guide-icon-box" style="border-color:${q?`${t.color}88`:"rgba(148,163,184,0.28)"};">
                <img src="${O(m.iconTemplateId)}" alt="" class="item-sprite-img" draggable="false" />
              </div>
              <div class="skill-guide-entry-body">
                <div class="skill-guide-entry-head">
                  <strong>${a(m.name)}</strong>
                  <span class="skill-guide-type-chip">${a(A)}</span>
                </div>
                <div class="skill-guide-entry-detail">${a(m.detail)}</div>
                ${m.location?`<div class="skill-guide-entry-loc">${N("pin","px-icon-xs")} ${a(m.location)}</div>`:""}
              </div>
              <div class="skill-guide-state">
                ${q?'<span class="skill-guide-check" title="Unlocked">✓</span>':`<span class="skill-guide-lock" title="Requires Lv.${m.level}">${N("lock","px-icon-xs")}</span>`}
              </div>
            </div>`}).join(""),h=`
        <div class="skill-guide-tooltip-inner" id="skill-guide-panel" data-guide-skill="${a(o)}">
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${t.color}99; flex-shrink:0;">
              <img src="${O(T.icon)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:${t.color};">${a(t.name)} Skill Guide</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close Skill Guide">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="skill-lvl-pill">Lv.${r} / ${B} • ${r>=B?"MAX":`${T.skill.xp}/${T.skill.xpToNext} XP (${d}%)`}</span>
                <span class="skill-lvl-pill" style="border-color:${j(r).color}66; color:${j(r).color};">Era ${j(r).era} · ${j(r).name}</span>
              </div>
            </div>
          </div>
          <div class="skill-xp-track" style="margin:2px 0 4px;">
            <div class="skill-xp-fill" style="width:${r>=B?100:d}%; background:${t.color};"></div>
          </div>
          <div class="skill-guide-summary">${a(t.summary)}</div>
          ${T.subtitle?`<div class="skill-guide-status-line">${a(T.subtitle)}</div>`:""}
          <div class="skill-guide-cats" role="tablist" aria-label="${a(t.name)} Unlock Categories">
            ${M}
          </div>
          <div class="skill-guide-list">
            ${p}
          </div>
          <div class="skill-guide-footer">
            <span>Unlocked <strong>${E} / ${y.length}</strong> in ${a($.get(S)??"All")}</span>
            <span>Cap Lv.${B} • ${a(j(r).regionName)}</span>
          </div>
        </div>`;st({owner:"skills",key:`skill:${o}`,anchorEl:s,html:h,borderColor:t.color,preferredSide:"right",wide:!0,ariaLabel:`${t.name} Skill Guide`,bindEvents:m=>{m.querySelector("[data-close-tt]")?.addEventListener("click",()=>{P("skills")}),m.querySelectorAll("[data-skill-guide-cat]").forEach(q=>{q.addEventListener("click",()=>{const A=q.dataset.skillGuideCat;A&&(g.inspectedSkillGuideCategory=A,C(o,s))})})}})};if(u.compactPhone){const o=n.map(s=>{const T=s.skill.level>=B?100:Math.min(100,Math.round(s.skill.xp/Math.max(1,s.skill.xpToNext)*100)),t=g.activeEquipTooltipOwner==="skills"&&g.inspectedSkillKey===s.key,r=`${s.color}66`,d=j(s.skill.level);return`
            <button
              type="button"
              class="compact-skill-tile${t?" is-selected":""}"
              data-open-skill-guide="${s.key}"
              data-tt-anchor="1"
              data-tt-owner="skills"
              data-base-border-color="${r}"
              style="border-color:${t?"#ffe07d":r};"
              title="${a(s.name)} Lv.${s.skill.level}/${B} (Era ${d.era} ${d.name}) — Tap for unlocks"
            >
              <div class="compact-skill-top">
                <img src="${O(s.icon)}" alt="" class="compact-skill-img" draggable="false" />
                <strong class="compact-skill-lvl" style="color:${s.color}">${s.skill.level}<span style="font-size:0.56rem; opacity:0.65;">/${B}</span></strong>
              </div>
              <span class="compact-skill-name">${a(s.shortName)}</span>
              <div class="compact-skill-bar">
                <div class="compact-skill-bar-fill" style="width:${T}%; background:${s.color};"></div>
              </div>
            </button>`}).join("");v.innerHTML=`
        ${I}
        <div class="compact-inspector-hint">Tap any skill tile (cap <strong>Lv.${B}</strong> across 10 Regions) to open its unlock guide!</div>
        <div class="compact-skill-grid">${o}</div>
      `}else{const o=(s,T,t,r,d,S,y)=>{const $=d.level>=B?100:Math.min(100,Math.round(d.xp/Math.max(1,d.xpToNext)*100)),E=g.activeEquipTooltipOwner==="skills"&&g.inspectedSkillKey===s,M=j(d.level);return`
          <button
            type="button"
            class="skill-card skill-card-btn${E?" is-selected":""}"
            data-open-skill-guide="${s}"
            data-tt-anchor="1"
            data-tt-owner="skills"
            style="${E?`border-color:${r};`:""}"
          >
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${r}66;">
              <img src="${O(t)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="skill-card-body">
              <div class="skill-card-head">
                <strong style="color:${r}">${a(T)} <span style="font-size:0.68rem; color:${M.color}; font-weight:600;">· Era ${M.era}</span></strong>
                <div class="skill-card-head-right">
                  <span class="skill-lvl-pill">Lv.${d.level}/${B} • ${d.level>=B?"MAX":`${d.xp}/${d.xpToNext} XP (${$}%)`}</span>
                  <span class="skill-guide-open-pill">Unlocks ▸</span>
                </div>
              </div>
              <div class="skill-xp-track">
                <div class="skill-xp-fill" style="width:${$}%; background:${r};"></div>
              </div>
              ${S?`<div class="item-stats-line">${a(S)}</div>`:""}
              ${y?`<div class="skill-unlock-note">${a(y)}</div>`:""}
            </div>
          </button>`};v.innerHTML=`
        ${I}
        <div class="skills-guide-banner">
          <strong>Tip:</strong> Tap any skill below (e.g. <strong>Fishing</strong>, <strong>Woodcutting</strong>, <strong>Mining</strong>) to pop open its <strong>Level Unlock Guide</strong> right beside it!
        </div>
        <div>
          <h3 class="section-heading">Life Skills (Gathering, Cooking &amp; Smithing)</h3>
          <div class="skills-list">
            ${b.map(s=>o(s.key,s.name,s.icon,s.color,s.skill,s.subtitle,s.unlockNote)).join("")}
          </div>
        </div>
        <div>
          <h3 class="section-heading">Combat Proficiencies</h3>
          <div class="skills-grid-2">
            ${x.map(s=>o(s.key,s.name,s.icon,s.color,s.skill)).join("")}
          </div>
        </div>
      `}if(et(v,"skills"),v.querySelectorAll("[data-open-skill-guide]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.openSkillGuide;s&&(g.activeEquipTooltipOwner==="skills"&&g.activeEquipTooltipKey===`skill:${s}`?P("skills"):(g.inspectedSkillGuideCategory="all",C(s,o)))})}),g.activeEquipTooltipOwner==="skills"&&g.inspectedSkillKey){const o=v.querySelector(`[data-open-skill-guide="${g.inspectedSkillKey}"]`);o?C(g.inspectedSkillKey,o):P("skills")}}v.querySelectorAll("[data-skills-tab]").forEach(k=>{k.addEventListener("click",()=>{P("skills");const e=k.dataset.skillsTab;u.onSetSkillsTab(e)})}),v.querySelectorAll("[data-claim-diary]").forEach(k=>{k.addEventListener("click",()=>{u.send({type:"claim_diary",diaryId:k.dataset.claimDiary})})}),v.querySelectorAll("[data-hs-cat]").forEach(k=>{k.addEventListener("click",()=>{const e=k.dataset.hsCat;e&&u.onSelectHiscoresCategory(e)})}),v.querySelector("#btn-hs-refresh")?.addEventListener("click",()=>{u.send({type:"hiscores_query",category:u.hiscoresCategory})})}function Ut(v,u){const{player:l}=u,f=l.skills.cooking,_=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),[w,L]=U(l),I=pt(l,"mirrorlake_fish_and_hearth"),k=l.zoneId==="starlight_cove",e=u.cookingStationTier??2,c=lt[e],i=K.map(n=>{const C=R[n.outputTemplateId],o=C?.defaultRarity??"common",s=G[o],T=f.level>=n.reqLevel,t=e>=n.reqStationTier,r=T&&t,d=lt[n.reqStationTier],S=ht(f.level,n.reqLevel,l.zoneId,I),y=Math.round(S*100);let $=999;const E=n.ingredients.map(D=>{const Z=H(l,D.templateId);$=Math.min($,Math.floor(Z/D.quantity));const mt=Z>=D.quantity,vt=R[D.templateId]?.name??D.templateId;return`
          <span class="cook-ing-chip${mt?" ok":" missing"}">
            <img src="${O(D.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(vt)} (${Z}/${D.quantity})
          </span>`}).join(""),M=H(l,n.outputTemplateId),p=r&&$>=1;if(g.craftingOnlyCraftable&&!p)return"";const h=w===n.outputTemplateId,m=L===n.outputTemplateId,q=(n.cookDurationMs/1e3).toFixed(1).replace(/\.0$/,""),A=`<span class="cook-burn-badge${t?" safe":" risk"}" style="${t?"":`border-color:${d.color}88; color:${d.color};`}">${t?`${d.shortName}+ ✓`:`Needs ${d.shortName}`}</span>`,F=T?y===0?'<span class="cook-burn-badge safe">0% Burn ✓</span>':`<span class="cook-burn-badge risk">${N("node_fire","px-icon-xs")} ${y}% Burn Risk</span>`:"",ut=t?"":`<div class="item-stats-line" style="color:${d.color}; margin-top:2px;">Requires ${a(d.locationHint)}</div>`;return`
      <div class="item-card item-card-with-sprite${r?"":" cook-locked"}" style="border-color:${s.color}55">
        ${X(n.outputTemplateId,o,{quantity:M>0?M:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${s.color}">${a(C?.name??n.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${T?"#ffb84d":"var(--ink-muted)"}">
              ${T?`Cook Lv.${n.reqLevel} • ${q}s • +${n.xp} XP`:`Unlocks Cook Lv.${n.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${a(n.summary)} ${A} ${F}</div>
          ${ut}
          <div class="cook-ing-row">${E}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-cook="${n.id}:1" ${p?"":"disabled"}>Cook 1</button>
            ${$>=5?`<button type="button" class="btn-secondary btn-xs" data-cook="${n.id}:5" ${p?"":"disabled"}>×5</button>`:""}
            ${$>1?`<button type="button" class="btn-secondary btn-xs" data-cook="${n.id}:${Math.min(20,$)}" ${p?"":"disabled"}>All (${Math.min(20,$)})</button>`:""}
            ${M>0?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${h?" is-bound":""}" data-cook-bind="0:${n.outputTemplateId}">${h?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${m?" is-bound":""}" data-cook-bind="1:${n.outputTemplateId}">${m?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),b=i.length>0?i.join(""):`<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable at this ${a(c.shortName)}. Visit a higher-tier kitchen or toggle off "Craftable Only".</p>`,x=k?'<span class="cook-burn-badge safe">✦ Starlight Master Kitchen (Tier 4): All Dishes &amp; 0% Burn Active!</span>':I?`<span class="cook-burn-badge safe">✦ ${a(c.shortName)} (Cooks Tier 1–${e}) • -50% Burn</span>`:`<span class="cook-burn-badge safe" style="border-color:${c.color}88; color:${c.color};">✦ ${a(c.shortName)} • Cooks Tier 1${e>1?`–${e}`:""} dishes</span>`;v.innerHTML=`
    <div class="cook-header-card">
      <div>
        <strong style="color:#ffbe6b;">${N("node_fire","px-icon-sm")} ${a(u.cookingCampfireName||c.name)}</strong>
        <div class="item-stats-line">${a(c.description)} Higher-tier kitchens cook all lower-tier recipes!</div>
        <div style="margin-top:4px;">${x}</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Cooking Lv.${f.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${_}%; background:#ffb84d;"></div>
        </div>
        <span>${f.xp}/${f.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${g.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${b}</div>
  `,v.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{g.craftingOnlyCraftable=!g.craftingOnlyCraftable,Ut(v,u)}),v.querySelectorAll("[data-cook]").forEach(n=>{n.addEventListener("click",()=>{const[C,o]=n.dataset.cook.split(":");u.send({type:"cook_recipe",recipeId:C,count:Number(o)||1}),u.onClose()})}),v.querySelectorAll("[data-cook-bind]").forEach(n=>{n.addEventListener("click",()=>{const[C,o]=n.dataset.cookBind.split(":"),s=Number(C),T=[...U(l)];(s===0||s===1)&&(T[s]=o,u.send({type:"set_quick_consumables",slots:T}))})})}function Ft(v,u){const{player:l}=u,f=l.skills.smithing,_=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),w=pt(l,"ironpeak_double_bars"),L=Mt(u.smithingStationNodeId||null,u.smithingStationRole==="smelter"?"smelter_t2":u.smithingStationTier===3?"foundry_t3":"anvil_t2"),I={smelt:"Smelter",blade:"Blade Forge",armor:"Armor Craft",bow_staff:"Craft Bench",utility:"Temper & Stamp"},k=i=>{const b=R[i.outputTemplateId],x=b?.defaultRarity??"common",n=G[x],C=f.level>=i.reqLevel,o=Pt(L,i),s=Ht(i),T=C&&o.ok,t=(Dt(i)/1e3).toFixed(1),r=jt(i.outputTemplateId,i.category),d=I[r]??"Forge";let S=999;const y=i.ingredients.map(m=>{const q=H(l,m.templateId);S=Math.min(S,Math.floor(q/m.quantity));const A=q>=m.quantity,F=R[m.templateId]?.name??m.templateId;return`
          <span class="cook-ing-chip${A?" ok":" missing"}">
            <img src="${O(m.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(F)} (${q}/${m.quantity})
          </span>`}).join(""),$=b?.stackable?H(l,i.outputTemplateId):l.inventory.filter(m=>m.templateId===i.outputTemplateId).length,E=T&&S>=1;if(g.craftingOnlyCraftable&&!E)return"";const M=i.category==="smelt"?"Smelt":"Forge",p=i.outputQuantity&&i.outputQuantity>1?` ×${i.outputQuantity}`:"",h=b?.stackable?20:5;return`
      <div class="item-card item-card-with-sprite${T?"":" cook-locked"}" style="border-color:${n.color}55">
        ${X(i.outputTemplateId,x,{quantity:$>0?$:void 0,viewerClassId:l.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${n.color}">${a(b?.name??i.outputTemplateId)}${p}</span>
            <span class="item-card-pills">
              ${b?tt(b,l):""}
              <span class="item-rarity-pill" style="color:${o.ok?"#86efac":"#f59e0b"}">
                ${o.ok?`${a(d)} • ${t}s ✓`:`Needs ${a(s.badge)}`}
              </span>
              <span class="item-rarity-pill" style="color:${C?"#f472b6":"var(--ink-muted)"}">
                ${C?`Smith Lv.${i.reqLevel} • +${i.xp} XP`:`Unlocks Smith Lv.${i.reqLevel}`}
              </span>
            </span>
          </div>
          <div class="item-stats-line">${a(i.summary)}</div>
          ${o.ok?"":`<div class="item-stats-line" style="color:#fbbf24;">✦ ${a(o.reason??`Visit ${s.hint}`)}</div>`}
          <div class="cook-ing-row">${y}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-smith="${i.id}:1" ${E?"":"disabled"}>${M} 1</button>
            ${S>=5&&h>=5?`<button type="button" class="btn-secondary btn-xs" data-smith="${i.id}:5" ${E?"":"disabled"}>×5</button>`:""}
            ${S>1&&Math.min(h,S)!==5?`<button type="button" class="btn-secondary btn-xs" data-smith="${i.id}:${Math.min(h,S)}" ${E?"":"disabled"}>All (${Math.min(h,S)})</button>`:""}
          </div>
        </div>
      </div>`},e=z.filter(i=>i.category==="smelt").map(k).filter(Boolean).join(""),c=z.filter(i=>i.category==="forge").map(k).filter(Boolean).join("");v.innerHTML=`
    <div class="cook-header-card" style="border-color:${L.color}66;">
      <div>
        <strong style="color:${L.color};">${N("node_anvil","px-icon-sm")} ${a(u.smithingAnvilName||L.name)}</strong>
        <div class="item-stats-line">${a(L.description)}</div>
        <div style="margin-top:4px; display:flex; flex-wrap:wrap; gap:6px;">
          <span class="cook-burn-badge safe" style="color:${L.color}; border-color:${L.color}66;">
            ✦ ${a(L.shortName)}
          </span>
          ${w?'<span class="cook-burn-badge safe">✦ Ironpeak Diary Active: +20% Double Ingot Smelting Yield!</span>':""}
        </div>
      </div>
      <div class="cook-lvl-box">
        <strong>Smithing Lv.${f.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${_}%; background:#f472b6;"></div>
        </div>
        <span>${f.xp}/${f.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${g.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    ${!e&&!c?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable at this station with your Backpack ores/bars. Toggle off "Craftable Only" to browse all recipes.</p>':`
          ${e?`<div><h3 class="section-heading">Blast Smelting Furnace (Ore → Bars)</h3><div style="display:flex; flex-direction:column; gap:8px;">${e}</div></div>`:""}
          ${c?`<div><h3 class="section-heading">Anvil &amp; Armor Bench Forging (Bars → Weapons, Armor &amp; Tools)</h3><div style="display:flex; flex-direction:column; gap:8px;">${c}</div></div>`:""}
        `}
  `,v.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{g.craftingOnlyCraftable=!g.craftingOnlyCraftable,Ft(v,u)}),v.querySelectorAll("[data-smith]").forEach(i=>{i.addEventListener("click",()=>{const[b,x]=i.dataset.smith.split(":");u.send({type:"smith_recipe",recipeId:b,count:Number(x)||1}),u.onClose()})})}function Qt(v,u){const{player:l}=u,f=l.skills.herblore??{level:1,xp:0,xpToNext:55},_=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),[w,L]=U(l),I=V.map(e=>{const c=R[e.outputTemplateId],i=c?.defaultRarity??"common",b=G[i],x=f.level>=e.reqLevel;let n=999;const C=e.ingredients.map(r=>{const d=H(l,r.templateId);n=Math.min(n,Math.floor(d/r.quantity));const S=d>=r.quantity,y=R[r.templateId]?.name??r.templateId;return`
          <span class="cook-ing-chip${S?" ok":" missing"}">
            <img src="${O(r.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(y)} (${d}/${r.quantity})
          </span>`}).join(""),o=H(l,e.outputTemplateId),s=x&&n>=1;if(g.craftingOnlyCraftable&&!s)return"";const T=w===e.outputTemplateId,t=L===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${x?"":" cook-locked"}" style="border-color:${b.color}55">
        ${X(e.outputTemplateId,i,{quantity:o>0?o:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${b.color}">${a(c?.name??e.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${x?"#4ade80":"var(--ink-muted)"}">
              ${x?`Herblore Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Herblore Lv.${e.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${a(e.summary)}</div>
          <div class="cook-ing-row">${C}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-brew="${e.id}:1" ${s?"":"disabled"}>Brew 1</button>
            ${n>=5?`<button type="button" class="btn-secondary btn-xs" data-brew="${e.id}:5" ${s?"":"disabled"}>×5</button>`:""}
            ${n>1?`<button type="button" class="btn-secondary btn-xs" data-brew="${e.id}:${Math.min(20,n)}" ${s?"":"disabled"}>All (${Math.min(20,n)})</button>`:""}
            ${o>0&&c?.kind==="consumable"?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${T?" is-bound":""}" data-craft-bind="0:${e.outputTemplateId}">${T?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${t?" is-bound":""}" data-craft-bind="1:${e.outputTemplateId}">${t?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),k=I.length>0?I.join(""):'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No elixirs are currently brewable. Toggle off "Craftable Only" to view all formulas.</p>';v.innerHTML=`
    <div class="cook-header-card" style="border-color:#4ade8066;">
      <div>
        <strong style="color:#4ade80;">${N("node_cauldron","px-icon-sm")} ${a(u.herbloreCauldronName||"Alchemy Cauldron")}</strong>
        <div class="item-stats-line">Forage wild herbs across Valenhold, Meadows, Mirrorlake, Dunes &amp; Frostpeak to brew timed Combat &amp; +25% XP Elixirs!</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Herblore Lv.${f.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${_}%; background:#4ade80;"></div>
        </div>
        <span>${f.xp}/${f.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${g.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${k}</div>
  `,v.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{g.craftingOnlyCraftable=!g.craftingOnlyCraftable,Qt(v,u)}),v.querySelectorAll("[data-brew]").forEach(e=>{e.addEventListener("click",()=>{const[c,i]=e.dataset.brew.split(":");u.send({type:"brew_elixir",recipeId:c,count:Number(i)||1}),u.onClose()})}),v.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[c,i]=e.dataset.craftBind.split(":"),b=Number(c),x=[...U(l)];(b===0||b===1)&&(x[b]=i,u.send({type:"set_quick_consumables",slots:x}))})})}function zt(v,u){const{player:l}=u,f=l.skills.runecrafting??{level:1,xp:0,xpToNext:55},_=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),[w,L]=U(l),I=Y.map(e=>{const c=R[e.outputTemplateId],i=c?.defaultRarity??"common",b=G[i],x=f.level>=e.reqLevel;let n=999;const C=e.ingredients.map(d=>{const S=H(l,d.templateId);n=Math.min(n,Math.floor(S/d.quantity));const y=S>=d.quantity,$=R[d.templateId]?.name??d.templateId;return`
          <span class="cook-ing-chip${y?" ok":" missing"}">
            <img src="${O(d.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a($)} (${S}/${d.quantity})
          </span>`}).join(""),o=H(l,e.outputTemplateId),s=x&&n>=1;if(g.craftingOnlyCraftable&&!s)return"";const T=e.outputQuantity&&e.outputQuantity>1?` ×${e.outputQuantity}`:"",t=w===e.outputTemplateId,r=L===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${x?"":" cook-locked"}" style="border-color:${b.color}55">
        ${X(e.outputTemplateId,i,{quantity:o>0?o:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${b.color}">${a(c?.name??e.outputTemplateId)}${T}</span>
            <span class="item-rarity-pill" style="color:${x?"#c084fc":"var(--ink-muted)"}">
              ${x?`Runecraft Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Runecraft Lv.${e.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${a(e.summary)}</div>
          <div class="cook-ing-row">${C}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-craft-rune="${e.id}:1" ${s?"":"disabled"}>Attune 1</button>
            ${n>=5?`<button type="button" class="btn-secondary btn-xs" data-craft-rune="${e.id}:5" ${s?"":"disabled"}>×5</button>`:""}
            ${n>1?`<button type="button" class="btn-secondary btn-xs" data-craft-rune="${e.id}:${Math.min(20,n)}" ${s?"":"disabled"}>All (${Math.min(20,n)})</button>`:""}
            ${o>0&&c?.kind==="consumable"?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${t?" is-bound":""}" data-craft-bind="0:${e.outputTemplateId}">${t?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${r?" is-bound":""}" data-craft-bind="1:${e.outputTemplateId}">${r?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),k=I.length>0?I.join(""):'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No runes are currently craftable. Toggle off "Craftable Only" to browse all runes.</p>';v.innerHTML=`
    <div class="cook-header-card" style="border-color:#a78bfa66;">
      <div>
        <strong style="color:#c4b5fd;">✦ ${a(u.runecraftingAltarName||"Runic Altar")}</strong>
        <div class="item-stats-line">Harvest Rune Essence Monoliths across Ironpeak, Ashen Ruins, Sunscorched Dunes, Frostpeak &amp; Caldera to attune Travel, Barrier &amp; Combat Runes!</div>
      </div>
      <div class="cook-lvl-box">
        <strong>Runecraft Lv.${f.level}</strong>
        <div class="skill-xp-track" style="width:120px;">
          <div class="skill-xp-fill" style="width:${_}%; background:#a78bfa;"></div>
        </div>
        <span>${f.xp}/${f.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${g.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">${k}</div>
  `,v.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{g.craftingOnlyCraftable=!g.craftingOnlyCraftable,zt(v,u)}),v.querySelectorAll("[data-craft-rune]").forEach(e=>{e.addEventListener("click",()=>{const[c,i]=e.dataset.craftRune.split(":");u.send({type:"craft_rune",recipeId:c,count:Number(i)||1}),u.onClose()})}),v.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[c,i]=e.dataset.craftBind.split(":"),b=Number(c),x=[...U(l)];(b===0||b===1)&&(x[b]=i,u.send({type:"set_quick_consumables",slots:x}))})})}function Xt(v,u){const{player:l,compactPhone:f}=u;if(f){gt(v,u,"skilling_vendor",ot,`<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:4px; font-size:0.74rem; color:var(--ink-muted);">
        <span>Gold: <strong style="color:var(--gold-bright)">${l.gold}g</strong></span>
        <span>Fish ${l.skills.fishing.level} • WC ${l.skills.woodcutting.level} • Mine ${l.skills.mining.level}</span>
      </div>`,()=>Xt(v,u),!0);return}const _=ot.map(w=>{const L=R[w.templateId];if(!L)return"";const I=L.defaultRarity??"common",k=G[I],e=l.inventory.some(x=>x.templateId===w.templateId),c=yt(w.templateId),i=!!(c&&!St(l,c)),b=c?xt[c]:null;return`
      <div class="item-card item-card-with-sprite${i?" shop-item-locked":""}" style="border-color:${k.color}44">
        ${X(w.templateId,I,{compact:!0,viewerClassId:l.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${k.color}">${a(L.name)}</span>
            <span class="item-card-pills">
              ${tt(L,l)}
              <span class="gold-pill">${w.price}g</span>
            </span>
          </div>
          <div class="item-stats-line">${a(L.description)}</div>
          ${i&&b?`<div class="quest-lock-note">${N("lock","px-icon-xs")} Complete <strong>${a(b.questName)}</strong> to unlock</div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${w.templateId}" ${i||l.gold<w.price?"disabled":""}>
              ${i?`${N("lock","px-icon-xs")} Quest Locked`:e?`Owned • Buy Another (${w.price}g)`:`Buy (${w.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");v.innerHTML=`
    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; font-size:0.8rem; color:var(--ink-muted);">
      <span>Your Gold: <strong style="color:var(--gold-bright)">${l.gold}g</strong></span>
      <span>Fishing Lv.${l.skills.fishing.level} • Woodcutting Lv.${l.skills.woodcutting.level} • Mining Lv.${l.skills.mining.level}</span>
    </div>
    <div class="shop-grid">${_}</div>
  `,v.querySelectorAll("[data-buy]").forEach(w=>{w.addEventListener("click",()=>u.send({type:"buy_item",templateId:w.dataset.buy}))})}export{Ut as renderCooking,Qt as renderHerblore,zt as renderRunecrafting,Xt as renderSkillingVendor,dt as renderSkills,Ft as renderSmithing};
