import{t as R,u as _,J as bt,H as $t}from"./sprites-CnBw7Roq.js";import{o as a,v as X,m as b,G as gt,A as tt,F as et,d as H,x as kt,y as ft,H as st}from"./modals-DYM4F5Bu.js";import{aO as U,cg as pt,ch as K,I as A,ci as lt,cj as ht,bt as P,R as G,ck as V,cl as Y,cm as ot,K as yt,s as xt,a3 as St,cn as Tt,co as Q,cp as at,cq as Ct,cr as Lt,cs as wt,ct as W,C as Et,aE as It,cu as J,cv as z,cw as qt,F as it,cx as nt,M as rt,cy as ct,cz as B,cA as j,a as Mt,c3 as Nt,w as _t,bx as Ot,cB as Rt,c7 as At,cC as Bt,cD as Ht,cE as Pt,cF as Dt,b as jt}from"./shared-DtKV8dt9.js";function dt(v,m){const{player:l,skillsTab:f}=m,O=Tt(l),w=Q.filter(k=>l.claimedDiaries?.includes(k.id)).length,L=Q.filter(k=>{const e=at(l,k);return e.allDone&&!e.claimed}).length,I=`
    <div class="talents-tabs" role="tablist">
      <button type="button" role="tab" class="talents-tab-btn${f==="skills"?" active":""}" data-skills-tab="skills" id="tab-skills-main">
        Skills (12)
      </button>
      <button type="button" role="tab" class="talents-tab-btn${f==="collection"?" active":""}" data-skills-tab="collection" id="tab-skills-collection">
        C-Log (${O.discovered}/${O.total})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${f==="diaries"?" active":""}" data-skills-tab="diaries" id="tab-skills-diaries">
        Diaries (${w}/${Q.length})${L>0?` <span class="tab-badge-gold">${L}!</span>`:""}
      </button>
      <button type="button" role="tab" class="talents-tab-btn${f==="hiscores"?" active":""}" data-skills-tab="hiscores" id="tab-skills-hiscores">
        ${_("trophy","px-icon-xs")} Hiscores
      </button>
    </div>
  `;if(f==="collection"){const k=l.collectionLog??{},e=new Set(l.ownedPets??[]),c=new Set(l.ownedMounts??[]),i=Ct(l),$=t=>{if(t.startsWith("pet:")){const p=t.slice(4),y=Nt[p],u=e.has(p)||(k[t]??0)>0,q=u?Math.max(1,k[t]??1):0;return{id:t,name:y?.name??p,rarity:y?.rarity??"rare",spriteUrl:y?bt(y.id):R("starlight_stone"),found:u,count:q,kindLabel:"Follower Pet",statsLine:y?`${y.tagline} • ${y.perk.summary}`:"",sources:y?[y.adoptCostGold?`Pet Sanctuary (${y.adoptCostGold}g)`:y.sourceLabel]:["Pet Sanctuary"]}}if(t.startsWith("mount:")){const p=t.slice(6),y=_t[p],u=c.has(p)||(k[t]??0)>0,q=u?Math.max(1,k[t]??1):0;return{id:t,name:y?.name??p,rarity:y?.rarity??"rare",spriteUrl:y?$t(y.id):R("starlight_stone"),found:u,count:q,kindLabel:"Mount",statsLine:y?`+${Math.round(y.speedBonus*100)}% Move Speed • ${y.tagline}`:"",sources:y?[y.adoptCostGold?`Royal Stables (${y.adoptCostGold}g)`:y.sourceLabel]:["Royal Stables"]}}const r=A[t],d=k[t]??0,h=d>0,x=[];for(const p of Object.values(Ot)){if(p.isTrainingDummy)continue;const y=p.drops.find(u=>u.templateId===t);y&&x.push(`${p.name} (Lv.${p.level} • ${Math.round(y.chance*100)}%)`)}for(const p of z)p.outputTemplateId===t&&x.push(`Smithing Lv.${p.reqLevel}`);for(const p of K)p.outputTemplateId===t&&x.push(`Cooking Lv.${p.reqLevel}`);for(const p of V)p.outputTemplateId===t&&x.push(`Herblore Lv.${p.reqLevel}`);for(const p of Y)p.outputTemplateId===t&&x.push(`Runecrafting Lv.${p.reqLevel}`);for(const p of Object.values(it))p.catches.some(y=>y.templateId===t)&&x.push(`Fishing: ${p.name} (Lv.${p.reqLevel})`);for(const p of Object.values(nt))p.logTemplateId===t&&x.push(`Woodcutting: ${p.name} (Lv.${p.reqLevel})`);for(const p of Object.values(rt))p.oreTemplateId===t&&x.push(`Mining: ${p.name} (Lv.${p.reqLevel})`);for(const p of Object.values(ct))p.herbTemplateId===t&&x.push(`Herblore: ${p.name} (Lv.${p.reqLevel})`);const g=Rt.find(p=>p.templateId===t);g&&x.push(`Slayer Shop (${g.pointCost} pts)`);const E=At.find(p=>p.templateId===t);E&&x.push(`Dungeon PQ Shop (${E.tokenCost} tokens)`);const M=Q.find(p=>p.rewardCapeTemplateId===t);return M&&x.push(`${M.name} Reward`),{id:t,name:r?.name??t,rarity:r?.defaultRarity??"common",spriteUrl:R(t),found:h,count:d,kindLabel:r?.kind==="equipment"&&r.slot?kt[r.slot]:r?.kind??"Item",statsLine:r?.baseStats?ft(r.baseStats):r?.description??"",sources:x.length>0?x.slice(0,6):["Special drop, Rift chest, or Quest reward"]}},S=(t,r)=>{const d=$(t);b.inspectedCollectionEntryId=t;const h=G[d.rarity],x=!t.startsWith("pet:")&&!t.startsWith("mount:")?A[t]:void 0,g=`
        <div class="equip-tooltip-head">
          <div class="clog-tt-icon" style="border-color:${h.color}88;">
            <img src="${d.spriteUrl}" alt="" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${h.color};">${a(d.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${h.color};">${h.label} ${a(d.kindLabel)}</span>
              ${x?tt(x,l):""}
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
        </div>`;st({owner:"skills",key:`clog:${t}`,anchorEl:r,html:g,borderColor:h.color,preferredSide:"right",wide:!0,ariaLabel:d.name,bindEvents:E=>{E.querySelector("[data-close-tt]")?.addEventListener("click",()=>{H("skills")})}})},n=b.collectionSearch.trim().toLowerCase(),C=b.collectionFilter,o=Lt.map(t=>{const r=i.pct>=t.pct;return`
        <span class="clog-milestone-chip${r?" is-reached":""}" title="${a(`${t.label}: +${Math.round(t.dropLuckBonus*100)}% Drop Luck, +${Math.round(t.goldBonus*100)}% Gold • Unlocks title "${t.titleReward}"`)}">
          ${r?"✓ ":""}${t.pct}% · +${Math.round(t.dropLuckBonus*100)}% Luck / +${Math.round(t.goldBonus*100)}% Gold
        </span>`}).join(""),s=wt.map(t=>{const r=t.templateIds.map(g=>$(g)),d=r.filter(g=>g.found).length,h=r.filter(g=>!(C==="found"&&!g.found||C==="missing"&&g.found||n&&!g.name.toLowerCase().includes(n)&&!t.name.toLowerCase().includes(n)));if(h.length===0)return"";const x=h.map(g=>{const E=G[g.rarity],M=b.activeEquipTooltipOwner==="skills"&&b.inspectedCollectionEntryId===g.id;return`
            <button
              type="button"
              class="clog-tile${g.found?" is-found":" is-missing"}${M?" is-selected":""}"
              data-clog-id="${a(g.id)}"
              data-tt-anchor="1"
              data-tt-owner="skills"
              title="${a(g.name)}${g.found?` (Obtained ×${g.count})`:" (Undiscovered — tap for sources)"}"
              style="${M?"border-color:#ffe07d;":g.found?`border-color:${E.color}88;`:""}"
            >
              <img src="${g.spriteUrl}" alt="${a(g.name)}" class="clog-tile-img" draggable="false" />
              <span class="clog-tile-name">${a(g.name)}</span>
              ${g.found?`<span class="clog-tile-count" style="color:${E.color};">×${g.count}</span>`:'<span class="clog-tile-count">???</span>'}
            </button>`}).join("");return`
        <div class="clog-category-card">
          <div class="quick-slots-head" style="margin-bottom:4px;">
            <strong style="color:var(--gold-bright); font-size:0.86rem;">${a(t.name)}</strong>
            <span class="item-rarity-pill" style="color:${d===t.templateIds.length?"#6ee787":"#e2d7c5"};">${d} / ${t.templateIds.length}</span>
          </div>
          <div class="item-stats-line" style="margin-bottom:8px;">${a(t.subtitle)}</div>
          <div class="clog-grid">${x}</div>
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
        <input id="collection-search-input" class="ge-search-input" type="search" placeholder="Search relics, pets, mounts..." value="${a(b.collectionSearch)}" />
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
    `,et(v,"skills");const T=v.querySelector("#collection-search-input");if(T?.addEventListener("input",()=>{b.collectionSearch=T.value,H("skills"),dt(v,m);const t=v.querySelector("#collection-search-input");t&&(t.focus(),t.setSelectionRange(t.value.length,t.value.length))}),v.querySelectorAll("[data-clog-filter]").forEach(t=>{t.addEventListener("click",()=>{H("skills"),b.collectionFilter=t.dataset.clogFilter??"all",dt(v,m)})}),v.querySelectorAll("[data-clog-id]").forEach(t=>{t.addEventListener("click",()=>{const r=t.dataset.clogId??"";r&&(b.activeEquipTooltipOwner==="skills"&&b.activeEquipTooltipKey===`clog:${r}`?H("skills"):S(r,t))})}),b.activeEquipTooltipOwner==="skills"&&b.inspectedCollectionEntryId){const t=v.querySelector(`[data-clog-id="${CSS.escape(b.inspectedCollectionEntryId)}"]`);t?S(b.inspectedCollectionEntryId,t):H("skills")}}else if(f==="diaries"){const k=Q.map(e=>{const c=at(l,e),i=A[e.rewardCapeTemplateId],$=c.tasks.map(n=>`
          <div class="diary-task-row${n.done?" is-done":""}">
            <span class="diary-task-check">${n.done?"✓":"○"}</span>
            <span class="diary-task-label">${a(n.label)}</span>
            <span class="diary-task-prog">${n.current}/${n.goal}</span>
          </div>`).join(""),S=Math.round(c.completedCount/Math.max(1,c.totalTasks)*100);return`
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
            <div class="skill-xp-fill" style="width:${S}%; background:${e.color};"></div>
          </div>
          <div class="diary-task-list">${$}</div>
          <div class="diary-reward-footer">
            <div class="diary-cape-preview">
              <img src="${R(e.rewardCapeTemplateId)}" alt="" class="cook-ing-icon" style="width:24px; height:24px;" draggable="false" />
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
    `}else if(f==="hiscores"){const k=m.hiscoresCategory,e=W.find(s=>s.id===k)??W[0],c=W.filter(s=>s.group==="overview"),i=W.filter(s=>s.group==="skill"),$=m.hiscores&&m.hiscores.category===k?m.hiscores:null,S=c.map(s=>`<button type="button" class="hs-cat-pill${k===s.id?" active":""}" data-hs-cat="${s.id}" style="${k===s.id?`border-color:${s.accentColor}; color:${s.accentColor};`:""}">${a(s.shortLabel)}</button>`).join(""),n=i.map(s=>`<button type="button" class="hs-cat-pill${k===s.id?" active":""}" data-hs-cat="${s.id}" style="${k===s.id?`border-color:${s.accentColor}; color:${s.accentColor};`:""}">${a(s.shortLabel)}</button>`).join(""),C=s=>s===1?_("medal_gold","px-icon-sm"):s===2?_("medal_silver","px-icon-sm"):s===3?_("medal_bronze","px-icon-sm"):`#${s}`;let o=`<div class="hs-loading">Loading Realm Hiscores for ${a(e.label)}...</div>`;if($){const s=$.selfEntry?`
          <div class="hs-self-banner">
            <div>
              <span style="color:var(--ink-muted); font-size:0.7rem;">Your Rank (${a(e.shortLabel)}):</span>
              <strong style="color:var(--gold-bright); margin-left:4px;">${C($.selfEntry.rank)} #${$.selfEntry.rank}</strong>
              <span style="color:var(--ink-muted); font-size:0.72rem; margin-left:6px;">${a($.selfEntry.detailText)}</span>
            </div>
            <span style="font-size:0.68rem; color:var(--ink-muted);">${$.totalTracked} ranked</span>
          </div>`:`<div class="hs-self-banner"><span>${$.totalTracked} tracked in ${a(e.label)}</span></div>`,T=$.entries.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No entries ranked yet.</p>':$.entries.map(t=>{const r=k==="guilds"?!!(l.guildId&&t.id===l.guildId):t.id===l.id,d=t.classId?Et[t.classId]:null,h=t.classId==="knight"?"#f5b041":t.classId==="wizard"?"#63b3ed":"#6ee787",x=k!=="guilds"&&t.guildTag?`<span class="hs-guild-tag" style="color:${t.guildColor??"#facc15"};">[${a(t.guildTag)}]</span> `:"";return`
                  <div class="hs-row${r?" is-self":""}${t.rank<=3?` is-top-${t.rank}`:""}">
                    <span class="hs-rank">${C(t.rank)}</span>
                    <div class="hs-name-col">
                      <div class="hs-name-line">
                        <span class="hs-online-dot${t.online?" is-online":""}" title="${t.online?"Online":"Offline"}"></span>
                        ${x}<strong>${a(t.name)}</strong>
                        ${d?`<span class="hs-class-chip" style="color:${t.jobTier===0?"#d6cbb5":h};">${a(It({classId:t.classId,jobTier:t.jobTier,subClass:t.subClass??null}))}</span>`:""}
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
          <strong style="color:${e.accentColor}; font-size:0.86rem;">${_("trophy","px-icon-sm")} ${a(e.label)}</strong>
          <div style="font-size:0.68rem; color:var(--ink-muted);">Live rankings across all online &amp; saved Lutik heroes</div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-hs-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${S}</div>
      <div class="hs-cat-group hs-cat-skills">${n}</div>
      ${o}
    `}else{const k=J(l,"fishing_pole",l.skills.fishing.level),e=J(l,"axe",l.skills.woodcutting.level),c=J(l,"pickaxe",l.skills.mining.level),i=(o,s)=>o?o.fromBelt?`Tool Belt: ${o.item.name} (T${o.tier}) ✓ Auto-drawn`:o.fromBag?`In Bag: ${o.item.name} (T${o.tier}) ✓ Auto-drawn`:`Equipped: ${o.item.name} (T${o.tier}) ✓`:s,$=[{key:"fishing",name:"Fishing",icon:k?.item.templateId??"wooden_fishing_pole",color:"#63d2ff",skill:l.skills.fishing,subtitle:i(k,"No Fishing Tool — Belt or carry one in your bag to fish"),unlockNote:Object.values(it).map(o=>`${o.name} (Lv.${o.reqLevel})`).join(" • ")},{key:"woodcutting",name:"Woodcutting",icon:e?.item.templateId??"iron_hatchet",color:"#9ae66e",skill:l.skills.woodcutting,subtitle:i(e,"No Axe — Belt or carry one in your bag to chop timber"),unlockNote:Object.values(nt).map(o=>`${o.name} (Lv.${o.reqLevel})`).join(" • ")},{key:"cooking",name:"Cooking",icon:"starlight_salmon_stew",color:"#ffb84d",skill:l.skills.cooking,subtitle:"Cook raw fish + timber logs at any Campfire Hearth (draws directly from Pouches + Bag!)",unlockNote:`${K.filter(o=>l.skills.cooking.level>=o.reqLevel).length} / ${K.length} recipes unlocked`},{key:"mining",name:"Mining",icon:c?.item.templateId??"bronze_pickaxe",color:"#fb923c",skill:l.skills.mining,subtitle:i(c,"No Pickaxe — Belt or carry one in your bag to mine in Ironpeak Quarry"),unlockNote:Object.values(rt).map(o=>`${o.name} (Lv.${o.reqLevel})`).join(" • ")},{key:"smithing",name:"Smithing",icon:"mithril_bar",color:"#f472b6",skill:l.skills.smithing,subtitle:"Smelt mined ores & forge Mithril weapons, armor, Warding Charms & Scrolls at Ironpeak Anvil",unlockNote:`${z.filter(o=>l.skills.smithing.level>=o.reqLevel).length} / ${z.length} recipes unlocked`},{key:"herblore",name:"Herblore",icon:"elixir_scholar",color:"#4ade80",skill:l.skills.herblore??{level:1,xp:0,xpToNext:100},subtitle:"Forage wild herbs across all biomes & brew timed Combat/XP Elixirs at Alchemy Cauldrons",unlockNote:`${V.filter(o=>(l.skills.herblore?.level??1)>=o.reqLevel).length} / ${V.length} elixirs • ${Object.values(ct).map(o=>`${o.name.split(" ")[0]} Lv.${o.reqLevel}`).join(", ")}`},{key:"runecrafting",name:"Runecrafting",icon:"waystone_rune",color:"#a78bfa",skill:l.skills.runecrafting??{level:1,xp:0,xpToNext:100},subtitle:"Harvest Rune Essence Monoliths & attune Waystone, Combat & Aegis Ward Runes at Runic Altars",unlockNote:`${Y.filter(o=>(l.skills.runecrafting?.level??1)>=o.reqLevel).length} / ${Y.length} runes unlocked`},{key:"slayer",name:"Slayer",icon:"slayer_helm",color:"#f43f5e",skill:l.skills.slayer??{level:1,xp:0,xpToNext:100},subtitle:l.slayerTask?`Active Task: ${l.slayerTask.killed}/${l.slayerTask.required} ${l.slayerTask.monsterName} (${l.slayerTask.zoneName})`:`Speak to Vex the Slayer Master in Valenhold • ${l.slayerPoints??0} Slayer Pts`,unlockNote:`Streak: ${l.slayerStreak??0} • Completed: ${l.slayerCompletedTotal??0} • Unlocks: ${l.slayerUnlocks?.length??0}/${qt.length}`}],S=[{key:"melee",name:"Melee",icon:"iron_runeblade",color:"#f5b041",skill:l.skills.melee},{key:"magic",name:"Magic",icon:"apprentice_staff",color:"#63b3ed",skill:l.skills.magic},{key:"distance",name:"Distance",icon:"ashwood_bow",color:"#6ee787",skill:l.skills.distance},{key:"defense",name:"Defense",icon:"oak_buckler",color:"#cbd5e1",skill:l.skills.defense}],n=[...$.map(o=>({...o,shortName:o.name==="Woodcutting"?"Woodcut":o.name==="Runecrafting"?"Runecraft":o.name})),...S.map(o=>({...o,shortName:o.name}))],C=(o,s)=>{const T=n.find(u=>u.key===o);if(!T)return;b.inspectedSkillKey=o;const t=Bt(o),r=T.skill.level,d=Math.min(100,Math.round(T.skill.xp/Math.max(1,T.skill.xpToNext)*100)),h=t.categories.some(u=>u.id===b.inspectedSkillGuideCategory)?b.inspectedSkillGuideCategory:"all";b.inspectedSkillGuideCategory=h;const x=h==="all"?t.entries:t.entries.filter(u=>u.category===h),g=new Map(t.categories.map(u=>[u.id,u.label])),E=x.filter(u=>r>=u.level).length,M=t.categories.map(u=>{const q=u.id==="all"?t.entries.length:t.entries.filter(F=>F.category===u.id).length,N=h===u.id;return`
            <button
              type="button"
              role="tab"
              aria-selected="${N?"true":"false"}"
              class="skill-guide-cat-btn${N?" active":""}"
              data-skill-guide-cat="${a(u.id)}"
              style="${N?`border-color:${t.color}; background:${t.color}2b; color:#ffffff; box-shadow:0 0 0 1px ${t.color}66, 0 2px 8px ${t.color}30;`:""}"
            >
              ${a(u.label)} <span class="skill-guide-cat-count" style="${N?`color:${t.color};`:""}">${q}</span>
            </button>`}).join(""),p=x.map(u=>{const q=r>=u.level,N=g.get(u.category)??u.category;return`
            <div class="skill-guide-row${q?" is-unlocked":" is-locked"}">
              <div class="skill-guide-lvl-col">
                <span class="skill-guide-lvl-badge${q?" is-unlocked":""}">Lv.${u.level}</span>
              </div>
              <div class="skill-guide-icon-box" style="border-color:${q?`${t.color}88`:"rgba(148,163,184,0.28)"};">
                <img src="${R(u.iconTemplateId)}" alt="" class="item-sprite-img" draggable="false" />
              </div>
              <div class="skill-guide-entry-body">
                <div class="skill-guide-entry-head">
                  <strong>${a(u.name)}</strong>
                  <span class="skill-guide-type-chip">${a(N)}</span>
                </div>
                <div class="skill-guide-entry-detail">${a(u.detail)}</div>
                ${u.location?`<div class="skill-guide-entry-loc">${_("pin","px-icon-xs")} ${a(u.location)}</div>`:""}
              </div>
              <div class="skill-guide-state">
                ${q?'<span class="skill-guide-check" title="Unlocked">✓</span>':`<span class="skill-guide-lock" title="Requires Lv.${u.level}">${_("lock","px-icon-xs")}</span>`}
              </div>
            </div>`}).join(""),y=`
        <div class="skill-guide-tooltip-inner" id="skill-guide-panel" data-guide-skill="${a(o)}">
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${t.color}99; flex-shrink:0;">
              <img src="${R(T.icon)}" alt="" class="item-sprite-img" draggable="false" />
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
            <span>Unlocked <strong>${E} / ${x.length}</strong> in ${a(g.get(h)??"All")}</span>
            <span>Cap Lv.${B} • ${a(j(r).regionName)}</span>
          </div>
        </div>`;st({owner:"skills",key:`skill:${o}`,anchorEl:s,html:y,borderColor:t.color,preferredSide:"right",wide:!0,ariaLabel:`${t.name} Skill Guide`,bindEvents:u=>{u.querySelector("[data-close-tt]")?.addEventListener("click",()=>{H("skills")}),u.querySelectorAll("[data-skill-guide-cat]").forEach(q=>{q.addEventListener("click",()=>{const N=q.dataset.skillGuideCat;N&&(b.inspectedSkillGuideCategory=N,C(o,s))})})}})};if(m.compactPhone){const o=n.map(s=>{const T=s.skill.level>=B?100:Math.min(100,Math.round(s.skill.xp/Math.max(1,s.skill.xpToNext)*100)),t=b.activeEquipTooltipOwner==="skills"&&b.inspectedSkillKey===s.key,r=`${s.color}66`,d=j(s.skill.level);return`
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
                <img src="${R(s.icon)}" alt="" class="compact-skill-img" draggable="false" />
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
      `}else{const o=(s,T,t,r,d,h,x)=>{const g=d.level>=B?100:Math.min(100,Math.round(d.xp/Math.max(1,d.xpToNext)*100)),E=b.activeEquipTooltipOwner==="skills"&&b.inspectedSkillKey===s,M=j(d.level);return`
          <button
            type="button"
            class="skill-card skill-card-btn${E?" is-selected":""}"
            data-open-skill-guide="${s}"
            data-tt-anchor="1"
            data-tt-owner="skills"
            style="${E?`border-color:${r};`:""}"
          >
            <div class="item-icon-tile item-icon-tile-sm" style="border-color:${r}66;">
              <img src="${R(t)}" alt="" class="item-sprite-img" draggable="false" />
            </div>
            <div class="skill-card-body">
              <div class="skill-card-head">
                <strong style="color:${r}">${a(T)} <span style="font-size:0.68rem; color:${M.color}; font-weight:600;">· Era ${M.era}</span></strong>
                <div class="skill-card-head-right">
                  <span class="skill-lvl-pill">Lv.${d.level}/${B} • ${d.level>=B?"MAX":`${d.xp}/${d.xpToNext} XP (${g}%)`}</span>
                  <span class="skill-guide-open-pill">Unlocks ▸</span>
                </div>
              </div>
              <div class="skill-xp-track">
                <div class="skill-xp-fill" style="width:${g}%; background:${r};"></div>
              </div>
              ${h?`<div class="item-stats-line">${a(h)}</div>`:""}
              ${x?`<div class="skill-unlock-note">${a(x)}</div>`:""}
            </div>
          </button>`};v.innerHTML=`
        ${I}
        <div class="skills-guide-banner">
          <strong>Tip:</strong> Tap any skill below (e.g. <strong>Fishing</strong>, <strong>Woodcutting</strong>, <strong>Mining</strong>) to pop open its <strong>Level Unlock Guide</strong> right beside it!
        </div>
        <div>
          <h3 class="section-heading">Life Skills (Gathering, Cooking &amp; Smithing)</h3>
          <div class="skills-list">
            ${$.map(s=>o(s.key,s.name,s.icon,s.color,s.skill,s.subtitle,s.unlockNote)).join("")}
          </div>
        </div>
        <div>
          <h3 class="section-heading">Combat Proficiencies</h3>
          <div class="skills-grid-2">
            ${S.map(s=>o(s.key,s.name,s.icon,s.color,s.skill)).join("")}
          </div>
        </div>
      `}if(et(v,"skills"),v.querySelectorAll("[data-open-skill-guide]").forEach(o=>{o.addEventListener("click",()=>{const s=o.dataset.openSkillGuide;s&&(b.activeEquipTooltipOwner==="skills"&&b.activeEquipTooltipKey===`skill:${s}`?H("skills"):(b.inspectedSkillGuideCategory="all",C(s,o)))})}),b.activeEquipTooltipOwner==="skills"&&b.inspectedSkillKey){const o=v.querySelector(`[data-open-skill-guide="${b.inspectedSkillKey}"]`);o?C(b.inspectedSkillKey,o):H("skills")}}v.querySelectorAll("[data-skills-tab]").forEach(k=>{k.addEventListener("click",()=>{H("skills");const e=k.dataset.skillsTab;m.onSetSkillsTab(e)})}),v.querySelectorAll("[data-claim-diary]").forEach(k=>{k.addEventListener("click",()=>{m.send({type:"claim_diary",diaryId:k.dataset.claimDiary})})}),v.querySelectorAll("[data-hs-cat]").forEach(k=>{k.addEventListener("click",()=>{const e=k.dataset.hsCat;e&&m.onSelectHiscoresCategory(e)})}),v.querySelector("#btn-hs-refresh")?.addEventListener("click",()=>{m.send({type:"hiscores_query",category:m.hiscoresCategory})})}function Gt(v,m){const{player:l}=m,f=l.skills.cooking,O=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),[w,L]=U(l),I=pt(l,"mirrorlake_fish_and_hearth"),k=l.zoneId==="starlight_cove",e=m.cookingStationTier??2,c=lt[e],i=K.map(n=>{const C=A[n.outputTemplateId],o=C?.defaultRarity??"common",s=G[o],T=f.level>=n.reqLevel,t=e>=n.reqStationTier,r=T&&t,d=lt[n.reqStationTier],h=ht(f.level,n.reqLevel,l.zoneId,I),x=Math.round(h*100);let g=999;const E=n.ingredients.map(D=>{const Z=P(l,D.templateId);g=Math.min(g,Math.floor(Z/D.quantity));const mt=Z>=D.quantity,vt=A[D.templateId]?.name??D.templateId;return`
          <span class="cook-ing-chip${mt?" ok":" missing"}">
            <img src="${R(D.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(vt)} (${Z}/${D.quantity})
          </span>`}).join(""),M=P(l,n.outputTemplateId),p=r&&g>=1;if(b.craftingOnlyCraftable&&!p)return"";const y=w===n.outputTemplateId,u=L===n.outputTemplateId,q=(n.cookDurationMs/1e3).toFixed(1).replace(/\.0$/,""),N=`<span class="cook-burn-badge${t?" safe":" risk"}" style="${t?"":`border-color:${d.color}88; color:${d.color};`}">${t?`${d.shortName}+ ✓`:`Needs ${d.shortName}`}</span>`,F=T?x===0?'<span class="cook-burn-badge safe">0% Burn ✓</span>':`<span class="cook-burn-badge risk">${_("node_fire","px-icon-xs")} ${x}% Burn Risk</span>`:"",ut=t?"":`<div class="item-stats-line" style="color:${d.color}; margin-top:2px;">Requires ${a(d.locationHint)}</div>`;return`
      <div class="item-card item-card-with-sprite${r?"":" cook-locked"}" style="border-color:${s.color}55">
        ${X(n.outputTemplateId,o,{quantity:M>0?M:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${s.color}">${a(C?.name??n.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${T?"#ffb84d":"var(--ink-muted)"}">
              ${T?`Cook Lv.${n.reqLevel} • ${q}s • +${n.xp} XP`:`Unlocks Cook Lv.${n.reqLevel}`}
            </span>
          </div>
          <div class="item-stats-line">${a(n.summary)} ${N} ${F}</div>
          ${ut}
          <div class="cook-ing-row">${E}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-cook="${n.id}:1" ${p?"":"disabled"}>Cook 1</button>
            ${g>=5?`<button type="button" class="btn-secondary btn-xs" data-cook="${n.id}:5" ${p?"":"disabled"}>×5</button>`:""}
            ${g>1?`<button type="button" class="btn-secondary btn-xs" data-cook="${n.id}:${Math.min(20,g)}" ${p?"":"disabled"}>All (${Math.min(20,g)})</button>`:""}
            ${M>0?`<button type="button" class="btn-secondary btn-xs btn-bind-slot${y?" is-bound":""}" data-cook-bind="0:${n.outputTemplateId}">${y?"Slot Q ✓":"Bind Q"}</button>
                   <button type="button" class="btn-secondary btn-xs btn-bind-slot${u?" is-bound":""}" data-cook-bind="1:${n.outputTemplateId}">${u?"Slot E ✓":"Bind E"}</button>`:""}
          </div>
        </div>
      </div>`}).filter(Boolean),$=i.length>0?i.join(""):`<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable at this ${a(c.shortName)}. Visit a higher-tier kitchen or toggle off "Craftable Only".</p>`,S=k?'<span class="cook-burn-badge safe">✦ Starlight Master Kitchen (Tier 4): All Dishes &amp; 0% Burn Active!</span>':I?`<span class="cook-burn-badge safe">✦ ${a(c.shortName)} (Cooks Tier 1–${e}) • -50% Burn</span>`:`<span class="cook-burn-badge safe" style="border-color:${c.color}88; color:${c.color};">✦ ${a(c.shortName)} • Cooks Tier 1${e>1?`–${e}`:""} dishes</span>`;v.innerHTML=`
    <div class="cook-header-card">
      <div>
        <strong style="color:#ffbe6b;">${_("node_fire","px-icon-sm")} ${a(m.cookingCampfireName||c.name)}</strong>
        <div class="item-stats-line">${a(c.description)} Higher-tier kitchens cook all lower-tier recipes!</div>
        <div style="margin-top:4px;">${S}</div>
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
  `,v.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,Gt(v,m)}),v.querySelectorAll("[data-cook]").forEach(n=>{n.addEventListener("click",()=>{const[C,o]=n.dataset.cook.split(":");m.send({type:"cook_recipe",recipeId:C,count:Number(o)||1}),m.onClose()})}),v.querySelectorAll("[data-cook-bind]").forEach(n=>{n.addEventListener("click",()=>{const[C,o]=n.dataset.cookBind.split(":"),s=Number(C),T=[...U(l)];(s===0||s===1)&&(T[s]=o,m.send({type:"set_quick_consumables",slots:T}))})})}function Ut(v,m){const{player:l}=m,f=l.skills.smithing,O=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),w=pt(l,"ironpeak_double_bars"),L=Mt(m.smithingStationNodeId||null,m.smithingStationRole==="smelter"?"smelter_t2":m.smithingStationTier===3?"foundry_t3":"anvil_t2"),I={smelt:"Smelter",blade:"Blade Forge",armor:"Armor Craft",bow_staff:"Craft Bench",utility:"Temper & Stamp"},k=i=>{const $=A[i.outputTemplateId],S=$?.defaultRarity??"common",n=G[S],C=f.level>=i.reqLevel,o=Ht(L,i),s=Pt(i),T=C&&o.ok,t=(Dt(i)/1e3).toFixed(1),r=jt(i.outputTemplateId,i.category),d=I[r]??"Forge";let h=999;const x=i.ingredients.map(u=>{const q=P(l,u.templateId);h=Math.min(h,Math.floor(q/u.quantity));const N=q>=u.quantity,F=A[u.templateId]?.name??u.templateId;return`
          <span class="cook-ing-chip${N?" ok":" missing"}">
            <img src="${R(u.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(F)} (${q}/${u.quantity})
          </span>`}).join(""),g=$?.stackable?P(l,i.outputTemplateId):l.inventory.filter(u=>u.templateId===i.outputTemplateId).length,E=T&&h>=1;if(b.craftingOnlyCraftable&&!E)return"";const M=i.category==="smelt"?"Smelt":"Forge",p=i.outputQuantity&&i.outputQuantity>1?` ×${i.outputQuantity}`:"",y=$?.stackable?20:5;return`
      <div class="item-card item-card-with-sprite${T?"":" cook-locked"}" style="border-color:${n.color}55">
        ${X(i.outputTemplateId,S,{quantity:g>0?g:void 0,viewerClassId:l.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${n.color}">${a($?.name??i.outputTemplateId)}${p}</span>
            <span class="item-card-pills">
              ${$?tt($,l):""}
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
          <div class="cook-ing-row">${x}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-smith="${i.id}:1" ${E?"":"disabled"}>${M} 1</button>
            ${h>=5&&y>=5?`<button type="button" class="btn-secondary btn-xs" data-smith="${i.id}:5" ${E?"":"disabled"}>×5</button>`:""}
            ${h>1&&Math.min(y,h)!==5?`<button type="button" class="btn-secondary btn-xs" data-smith="${i.id}:${Math.min(y,h)}" ${E?"":"disabled"}>All (${Math.min(y,h)})</button>`:""}
          </div>
        </div>
      </div>`},e=z.filter(i=>i.category==="smelt").map(k).filter(Boolean).join(""),c=z.filter(i=>i.category==="forge").map(k).filter(Boolean).join("");v.innerHTML=`
    <div class="cook-header-card" style="border-color:${L.color}66;">
      <div>
        <strong style="color:${L.color};">${_("node_anvil","px-icon-sm")} ${a(m.smithingAnvilName||L.name)}</strong>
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
          <div class="skill-xp-fill" style="width:${O}%; background:#f472b6;"></div>
        </div>
        <span>${f.xp}/${f.xpToNext} XP</span>
      </div>
    </div>
    <div class="craft-filter-bar">
      <button type="button" class="hs-cat-pill${b.craftingOnlyCraftable?" active":""}" id="btn-craftable-only">Craftable Only</button>
    </div>
    ${!e&&!c?'<p style="color:var(--ink-muted); font-size:0.76rem; margin:6px 0;">No recipes are currently craftable at this station with your Backpack ores/bars. Toggle off "Craftable Only" to browse all recipes.</p>':`
          ${e?`<div><h3 class="section-heading">Blast Smelting Furnace (Ore → Bars)</h3><div style="display:flex; flex-direction:column; gap:8px;">${e}</div></div>`:""}
          ${c?`<div><h3 class="section-heading">Anvil &amp; Armor Bench Forging (Bars → Weapons, Armor &amp; Tools)</h3><div style="display:flex; flex-direction:column; gap:8px;">${c}</div></div>`:""}
        `}
  `,v.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,Ut(v,m)}),v.querySelectorAll("[data-smith]").forEach(i=>{i.addEventListener("click",()=>{const[$,S]=i.dataset.smith.split(":");m.send({type:"smith_recipe",recipeId:$,count:Number(S)||1}),m.onClose()})})}function Ft(v,m){const{player:l}=m,f=l.skills.herblore??{level:1,xp:0,xpToNext:55},O=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),[w,L]=U(l),I=V.map(e=>{const c=A[e.outputTemplateId],i=c?.defaultRarity??"common",$=G[i],S=f.level>=e.reqLevel;let n=999;const C=e.ingredients.map(r=>{const d=P(l,r.templateId);n=Math.min(n,Math.floor(d/r.quantity));const h=d>=r.quantity,x=A[r.templateId]?.name??r.templateId;return`
          <span class="cook-ing-chip${h?" ok":" missing"}">
            <img src="${R(r.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(x)} (${d}/${r.quantity})
          </span>`}).join(""),o=P(l,e.outputTemplateId),s=S&&n>=1;if(b.craftingOnlyCraftable&&!s)return"";const T=w===e.outputTemplateId,t=L===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${S?"":" cook-locked"}" style="border-color:${$.color}55">
        ${X(e.outputTemplateId,i,{quantity:o>0?o:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${$.color}">${a(c?.name??e.outputTemplateId)}</span>
            <span class="item-rarity-pill" style="color:${S?"#4ade80":"var(--ink-muted)"}">
              ${S?`Herblore Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Herblore Lv.${e.reqLevel}`}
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
        <strong style="color:#4ade80;">${_("node_cauldron","px-icon-sm")} ${a(m.herbloreCauldronName||"Alchemy Cauldron")}</strong>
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
    <div style="display:flex; flex-direction:column; gap:8px;">${k}</div>
  `,v.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,Ft(v,m)}),v.querySelectorAll("[data-brew]").forEach(e=>{e.addEventListener("click",()=>{const[c,i]=e.dataset.brew.split(":");m.send({type:"brew_elixir",recipeId:c,count:Number(i)||1}),m.onClose()})}),v.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[c,i]=e.dataset.craftBind.split(":"),$=Number(c),S=[...U(l)];($===0||$===1)&&(S[$]=i,m.send({type:"set_quick_consumables",slots:S}))})})}function Qt(v,m){const{player:l}=m,f=l.skills.runecrafting??{level:1,xp:0,xpToNext:55},O=Math.min(100,Math.round(f.xp/Math.max(1,f.xpToNext)*100)),[w,L]=U(l),I=Y.map(e=>{const c=A[e.outputTemplateId],i=c?.defaultRarity??"common",$=G[i],S=f.level>=e.reqLevel;let n=999;const C=e.ingredients.map(d=>{const h=P(l,d.templateId);n=Math.min(n,Math.floor(h/d.quantity));const x=h>=d.quantity,g=A[d.templateId]?.name??d.templateId;return`
          <span class="cook-ing-chip${x?" ok":" missing"}">
            <img src="${R(d.templateId)}" alt="" class="cook-ing-icon" draggable="false" />
            ${a(g)} (${h}/${d.quantity})
          </span>`}).join(""),o=P(l,e.outputTemplateId),s=S&&n>=1;if(b.craftingOnlyCraftable&&!s)return"";const T=e.outputQuantity&&e.outputQuantity>1?` ×${e.outputQuantity}`:"",t=w===e.outputTemplateId,r=L===e.outputTemplateId;return`
      <div class="item-card item-card-with-sprite${S?"":" cook-locked"}" style="border-color:${$.color}55">
        ${X(e.outputTemplateId,i,{quantity:o>0?o:void 0})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${$.color}">${a(c?.name??e.outputTemplateId)}${T}</span>
            <span class="item-rarity-pill" style="color:${S?"#c084fc":"var(--ink-muted)"}">
              ${S?`Runecraft Lv.${e.reqLevel} • +${e.xp} XP`:`Unlocks Runecraft Lv.${e.reqLevel}`}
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
        <strong style="color:#c4b5fd;">✦ ${a(m.runecraftingAltarName||"Runic Altar")}</strong>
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
    <div style="display:flex; flex-direction:column; gap:8px;">${k}</div>
  `,v.querySelector("#btn-craftable-only")?.addEventListener("click",()=>{b.craftingOnlyCraftable=!b.craftingOnlyCraftable,Qt(v,m)}),v.querySelectorAll("[data-craft-rune]").forEach(e=>{e.addEventListener("click",()=>{const[c,i]=e.dataset.craftRune.split(":");m.send({type:"craft_rune",recipeId:c,count:Number(i)||1}),m.onClose()})}),v.querySelectorAll("[data-craft-bind]").forEach(e=>{e.addEventListener("click",()=>{const[c,i]=e.dataset.craftBind.split(":"),$=Number(c),S=[...U(l)];($===0||$===1)&&(S[$]=i,m.send({type:"set_quick_consumables",slots:S}))})})}function zt(v,m){const{player:l,compactPhone:f}=m;if(f){gt(v,m,"skilling_vendor",ot,`<div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:4px; font-size:0.74rem; color:var(--ink-muted);">
        <span>Gold: <strong style="color:var(--gold-bright)">${l.gold}g</strong></span>
        <span>Fish ${l.skills.fishing.level} • WC ${l.skills.woodcutting.level} • Mine ${l.skills.mining.level}</span>
      </div>`,()=>zt(v,m),!0);return}const O=ot.map(w=>{const L=A[w.templateId];if(!L)return"";const I=L.defaultRarity??"common",k=G[I],e=l.inventory.some(S=>S.templateId===w.templateId),c=yt(w.templateId),i=!!(c&&!xt(l,c)),$=c?St[c]:null;return`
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
          ${i&&$?`<div class="quest-lock-note">${_("lock","px-icon-xs")} Complete <strong>${a($.questName)}</strong> to unlock</div>`:""}
          <div class="item-actions">
            <button type="button" class="btn-secondary" data-buy="${w.templateId}" ${i||l.gold<w.price?"disabled":""}>
              ${i?`${_("lock","px-icon-xs")} Quest Locked`:e?`Owned • Buy Another (${w.price}g)`:`Buy (${w.price}g)`}
            </button>
          </div>
        </div>
      </div>`}).join("");v.innerHTML=`
    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; font-size:0.8rem; color:var(--ink-muted);">
      <span>Your Gold: <strong style="color:var(--gold-bright)">${l.gold}g</strong></span>
      <span>Fishing Lv.${l.skills.fishing.level} • Woodcutting Lv.${l.skills.woodcutting.level} • Mining Lv.${l.skills.mining.level}</span>
    </div>
    <div class="shop-grid">${O}</div>
  `,v.querySelectorAll("[data-buy]").forEach(w=>{w.addEventListener("click",()=>m.send({type:"buy_item",templateId:w.dataset.buy}))})}export{Gt as renderCooking,Ft as renderHerblore,Qt as renderRunecrafting,zt as renderSkillingVendor,dt as renderSkills,Ut as renderSmithing};
