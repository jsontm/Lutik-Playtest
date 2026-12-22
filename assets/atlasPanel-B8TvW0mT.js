import{u as h,H as de,I as ye,t as re}from"./sprites-DNiP5yux.js";import{m as t,o as s,F as we,d as T,z as ue,v as oe,A as ee,I as Se,B as Ee,H as me,y as be,J as Ce,K as Pe,C as Ae}from"./modals-Bluinm3_.js";import{d3 as Be,d4 as Re,d5 as Oe,d6 as ge,d7 as X,d8 as ce,d9 as Ne,cf as ve,ce as $e,Y as he,R as Z,b7 as He,I as ne,ct as De,da as xe,db as Le,dc as qe,bW as ze,cV as Ue,c_ as Ge,z as ae,aQ as We,A as je,bR as Fe,W as Ze,dd as Ie,N as Me,Z as ke,V as Ve,de as Qe,df as U,ag as fe,dg as ie,dh as Ye,D as Ke,di as Xe,bv as Je,dj as Te}from"./shared-DJLYCHe0.js";function pe(n,u){const l=Be(u.player),R=Re(u.player),A=Oe(u.player,u.serverNow),k=`
    <div class="ge-gold-strip" style="margin-bottom:6px;">
      <span>${h("npc_librarian","px-icon-sm")} <strong>Archivist Aldous's Grand Library</strong> — Bestiary &amp; Drop Archives</span>
    </div>
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${t.codexTab==="bestiary"?" active":""}" data-codex-tab="bestiary">
        ${h("scroll","px-icon-xs")} Bestiary (${l.discoveredCount}/${l.totalCount})
      </button>
      <button type="button" class="talents-tab-btn${t.codexTab==="rates"?" active":""}" data-codex-tab="rates">
        ${h("sparkle","px-icon-xs")} Rarity &amp; Rates
      </button>
    </div>
  `;if(t.codexTab==="bestiary"){const $=[{id:"all",label:"All"},{id:"meadows",label:"Meadows"},{id:"briarwood_thicket",label:"Briarwood"},{id:"goblin_outpost",label:"Goblin Camp"},{id:"sunken_catacombs",label:"Catacombs"},{id:"ruins",label:"Ruins"},{id:"ashen_citadel",label:"Citadel"},{id:"sunscorched_dunes",label:"Dunes"},{id:"mirage_canyon",label:"Mirage"},{id:"frostpeak_summit",label:"Frostpeak"},{id:"glacier_ridge",label:"Glacier"},{id:"obsidian_caldera",label:"Caldera"},{id:"caldera_core",label:"Core"},{id:"pq",label:"Dungeons"},{id:"world_boss",label:"World Boss"}],x=t.bestiarySearch.trim().toLowerCase(),w=R.filter(y=>t.bestiaryZoneFilter!=="all"&&y.primaryZoneTag!==t.bestiaryZoneFilter?!1:x?y.research.hasIdentity?y.name.toLowerCase().includes(x)||y.zoneLabel.toLowerCase().includes(x)||y.combatRole.toLowerCase().includes(x)||y.research.hasWeaknesses&&[...y.weaknessProfile.weaknesses,...y.weaknessProfile.resistances].some(d=>{const I=ge[d];return I.label.toLowerCase().includes(x)||I.shortLabel.toLowerCase().includes(x)})?!0:y.drops.some(c=>c.itemRevealed&&c.name.toLowerCase().includes(x)):!1:!0),_=(y,c)=>{const d=R.find(P=>P.templateId===y);if(!d)return;t.selectedBestiaryId=y;const I=u.getMonsterIconUrl(d.sprite),p=d.research;let v="";if(!p.hasIdentity)v=`
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="bestiary-detail-avatar" style="width:44px; height:44px; flex-shrink:0;">
              <img src="${I}" alt="Unknown creature" class="bestiary-detail-sprite is-mystery" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:var(--ink-muted);">???</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="lvl-tag bestiary-tag-locked">Lv.?</span>
                <span class="bestiary-style-pill bestiary-tag-locked">Unrecorded</span>
              </div>
            </div>
          </div>
          <div class="bestiary-mastery-row" style="font-size:0.66rem;">
            <span>Research: <strong style="color:var(--ink-muted);">0 / ${X}</strong> (0%)</span>
            <span style="color:var(--ink-muted);">No Data Recorded</span>
          </div>
          <div class="skill-xp-track bestiary-research-track" style="margin:2px 0 6px;">
            <div class="skill-xp-fill" style="width:0%; background:linear-gradient(90deg,#f59e0b,#fde047);"></div>
          </div>
          <div class="bestiary-locked-dossier">
            <div class="bestiary-locked-title">Field Research Milestones (0 → ${X} Kills)</div>
            <div class="bestiary-locked-row"><span>${U.identity} kill</span><span>Appearance, Name, Level &amp; Zone</span></div>
            <div class="bestiary-locked-row"><span>${U.powerLevel}–${U.vitals} kills</span><span>Power Level, HP / ATK / DEF &amp; +3% Gold</span></div>
            <div class="bestiary-locked-row"><span>${U.weaknesses} kills</span><span>Combat Weaknesses (+15%) &amp; Resistances</span></div>
            <div class="bestiary-locked-row"><span>${U.dropsStart}–${U.dropsFull} kills</span><span>Progressive Drop Table Discovery</span></div>
            <div class="bestiary-locked-row"><span>${U.ratesStart}–${X} kills</span><span>Special Traits &amp; Exact Drop % Rates</span></div>
          </div>
          <div class="bestiary-locked-hint">Defeat this creature in the wild to begin recording Bestiary data.</div>`;else{const P=d.bonus.tier>0?"★".repeat(d.bonus.tier)+"☆".repeat(4-d.bonus.tier):"",g=Qe(d.powerLevel,A),o=d.bonus.tier>0?`+${Math.round((d.bonus.goldMult-1)*100)}% Gold${d.bonus.dropMult>1?` • +${Math.round((d.bonus.dropMult-1)*100)}% Drops`:""}`:"10 kills → +3% Gold",i=p.hasPowerLevel?`<span class="bestiary-power-pill" style="border-color:${g.color}66; color:${g.color};" title="Monster Power Level ${d.powerLevel} vs your Hero Power Level ${A} (${g.label})">PL ${d.powerLevel} • ${g.label}</span>`:`<span class="bestiary-power-pill bestiary-tag-locked" title="Defeat ${U.powerLevel} to measure Power Level">PL ???</span>`,b=p.hasVitals?`<span>${h("heart","px-icon-xs")} ${d.maxHp} HP • ${h("sword_cross","px-icon-xs")} ${d.attack} ATK • ${h("shield","px-icon-xs")} ${d.defense} DEF</span>`:`<span class="bestiary-lock-inline">Combat Vitals (HP / ATK / DEF) unlock at ${U.vitals} kills</span>`,e=p.hasPowerLevel?`<span>${h("coin","px-icon-xs")} ${d.goldMin}–${d.goldMax}g • ${h("sparkle","px-icon-xs")} ${d.xpReward} XP • Your PL: ${A}</span>`:`<span class="bestiary-lock-inline">Power Level &amp; XP/Gold rewards unlock at ${U.powerLevel} kills</span>`;let r="";if(p.hasWeaknesses){const M=d.weaknessProfile.weaknesses.map(H=>{const m=ge[H];return`<span class="bestiary-affinity-pill" style="color:${m.color}; border-color:${m.color}55; background:${m.bg};">${s(m.label)} +15%</span>`}).join(""),O=d.weaknessProfile.resistances.map(H=>{const m=ge[H];return`<span class="bestiary-affinity-pill is-resist" style="border-color:${m.color}44;">${s(m.shortLabel)} -10%</span>`}).join(""),f=p.hasBehavior?`<div class="bestiary-behavior-list">${d.behaviorNotes.map(H=>`<div class="bestiary-behavior-line">• ${s(H)}</div>`).join("")}</div>`:`<div class="bestiary-lock-inline" style="margin-top:3px;">Special attacks &amp; combat cadence unlock at ${U.behavior} kills</div>`;r=`
            <div class="bestiary-intel-box">
              <div class="bestiary-affinity-row">
                <span class="bestiary-affinity-lbl">Weak:</span>
                <div class="bestiary-affinity-pills">${M}</div>
                ${O?`<span class="bestiary-affinity-lbl" style="margin-left:4px;">Resist:</span><div class="bestiary-affinity-pills">${O}</div>`:""}
              </div>
              <div class="bestiary-tactic-tip">${s(d.weaknessProfile.tacticTip)}</div>
              ${f}
            </div>`}else r=`
            <div class="bestiary-intel-box is-locked">
              <span class="bestiary-lock-inline">Weaknesses, Resistances &amp; Tactics unlock at ${U.weaknesses} kills (${U.weaknesses-d.kills} to go)</span>
            </div>`;let a="";if(!p.hasDropsStarted)a=`
            <div class="bestiary-drops-wrap">
              <div class="item-stats-line" style="font-weight:700; color:var(--ink-muted); margin-bottom:3px;">Drop Table — Locked</div>
              <div class="bestiary-lock-inline">Defeat ${U.dropsStart} to begin cataloging drops (${U.dropsStart-d.kills} to go). Exact % rates calibrate from ${U.ratesStart} → ${X} kills.</div>
            </div>`;else{const M=p.isComplete?`Drop Table (${d.drops.length} entries • 100% Calibrated)`:`Drop Table (${p.revealedDropItems}/${d.drops.length} items • ${p.revealedDropRates}/${d.drops.length} exact %)`,O=d.drops.map(f=>{if(!f.itemRevealed)return`
                  <span class="codex-drop-pill is-locked-drop" title="Defeat more of this creature (up to ${U.dropsFull} kills) to uncover remaining drops">
                    <span class="codex-drop-mystery-badge">?</span>
                    <span style="color:var(--ink-muted);">??? <strong>?%</strong></span>
                  </span>`;const H=Z[f.rarity].color,m=re(f.templateId),C=Ee(f.templateId),G=f.rateRevealed?`<strong style="color:${H}">${f.chancePct}%</strong>`:`<strong style="color:var(--ink-muted);" title="Reach ${U.ratesStart}–${X} kills to calibrate exact drop %">?%</strong>`,N=f.rateRevealed?`${f.name} (${C.label}) — ${f.chancePct}% drop rate (${Z[f.rarity].label}+)`:`${f.name} (${C.label}) — Drop rate calibrating (reach ${X} kills for all exact %)`;return`
                <span class="codex-drop-pill" style="border-color:${H}55;" title="${s(N)}">
                  <img src="${m}" alt="" class="codex-drop-icon" draggable="false" />
                  <span>${s(f.name)} ${G}${f.obtainedBefore?" ✓":""}</span>
                  ${ee(f.templateId,u.player,{mini:!0})}
                </span>`}).join("");a=`
            <div class="bestiary-drops-wrap" style="margin-top:2px;">
              <div class="item-stats-line" style="font-weight:700; color:var(--gold-bright); margin-bottom:4px;">${M}</div>
              <div class="codex-drop-list">${O||'<span style="color:var(--ink-muted)">Gold coins only</span>'}</div>
            </div>`}const L=p.isComplete?'<div class="bestiary-next-intel is-complete">✓ Complete Archive — All stats, weaknesses &amp; exact drop rates unlocked!</div>':`<div class="bestiary-next-intel">Next Intel (${p.nextUnlockKills} kills): <strong>${s(p.nextUnlockLabel??"")}</strong> <span>(${Math.max(1,(p.nextUnlockKills??1)-d.kills)} to go)</span></div>`;v=`
          <div class="equip-tooltip-head" style="align-items:flex-start;">
            <div class="bestiary-detail-avatar" style="width:44px; height:44px; flex-shrink:0;">
              <img src="${I}" alt="${s(d.name)}" class="bestiary-detail-sprite" draggable="false" />
            </div>
            <div class="equip-tooltip-title-col">
              <div class="equip-tooltip-title-row">
                <strong style="color:var(--gold-bright);">${s(d.name)}</strong>
                <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
              </div>
              <div class="equip-tooltip-badges">
                <span class="lvl-tag">Lv.${d.level}</span>
                <span class="bestiary-style-pill">${s(d.combatStyle)}</span>
                ${i}
              </div>
            </div>
          </div>
          <div class="bestiary-mastery-row" style="font-size:0.65rem;">
            <span>Research: <strong style="color:var(--gold-bright);">${Math.min(d.kills,X)}/${X}</strong> (${p.pct}%)${d.kills>X?` • ${d.kills} slain`:""}${P?` • <span style="color:#fde68a;">${P}</span>`:""}</span>
            <span style="color:#86efac;">${o}</span>
          </div>
          <div class="skill-xp-track bestiary-research-track" style="margin:2px 0 3px;">
            <div class="skill-xp-fill" style="width:${p.pct}%; background:${p.isComplete?"linear-gradient(90deg,#fbbf24,#fef08a)":"linear-gradient(90deg,#f59e0b,#fde047)"};"></div>
            <span class="bestiary-track-tick" style="left:10%;"></span>
            <span class="bestiary-track-tick" style="left:25%;"></span>
            <span class="bestiary-track-tick" style="left:50%;"></span>
          </div>
          ${L}
          <div class="equip-tooltip-stats bestiary-vitals-box">
            <div>${h("pin","px-icon-xs")} ${s(d.zoneLabel)} • <span style="color:var(--ink-muted);">${s(d.combatRole)}</span></div>
            <div>${b}</div>
            <div>${e}</div>
          </div>
          ${r}
          ${a}`}me({owner:"codex",key:`bestiary:${y}`,anchorEl:c,html:v,borderColor:p.isComplete?"#fbbf24":"#e5b864",preferredSide:"right",wide:!0,ariaLabel:p.hasIdentity?d.name:"Unrecorded Creature",bindEvents:P=>{P.querySelector("[data-close-tt]")?.addEventListener("click",()=>{T("codex")})}})},B=$.map(y=>`<button type="button" class="bestiary-filter-chip${t.bestiaryZoneFilter===y.id?" active":""}" data-bestiary-zone="${y.id}">${y.label}</button>`).join(""),V=w.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; grid-column:1 / -1; margin:8px 0;">No researched creatures or revealed drops match "${s(t.bestiarySearch)}".</p>`:w.map(y=>{const c=u.getMonsterIconUrl(y.sprite),d=t.activeEquipTooltipOwner==="codex"&&t.selectedBestiaryId===y.templateId,I=y.research,p=I.hasIdentity,v=y.bonus.tier>0?"★".repeat(y.bonus.tier)+"☆".repeat(4-y.bonus.tier):"",P=p?I.isComplete?"★★★★ 100%":v?`${v} ${I.pct}%`:`${I.stageLabel} • ${I.pct}%`:"0% • Unknown",g=p?`${y.name} (Lv.${y.level}) • Research ${I.pct}% (${y.kills}/${X} kills)`:"Unrecorded creature — defeat in the wild to begin Bestiary research";return`
                <button
                  type="button"
                  class="bestiary-icon-card${d?" is-selected":""}${p?"":" is-undiscovered"}${I.isComplete?" is-mastered":""}"
                  data-bestiary-id="${y.templateId}"
                  data-tt-anchor="1"
                  data-tt-owner="codex"
                  title="${s(g)}"
                >
                  <img src="${c}" alt="${p?s(y.name):"Unknown creature"}" class="bestiary-sprite-img" draggable="false" />
                  <span class="bestiary-card-lv${p?"":" is-unknown"}">${p?`Lv.${y.level}`:"Lv.?"}</span>
                  <span class="bestiary-card-name${p?"":" is-unknown"}">${p?s(y.name):"???"}</span>
                  <span class="bestiary-card-stars${p?"":" is-unknown"}">${P}</span>
                  <span class="bestiary-card-meter"><span class="bestiary-card-meter-fill${I.isComplete?" is-complete":""}" style="width:${I.pct}%;"></span></span>
                </button>`}).join("");n.innerHTML=`
      ${k}
      <div class="bestiary-summary-strip">
        <span>Discovered: <strong style="color:var(--gold-bright);">${l.discoveredCount}/${l.totalCount}</strong></span>
        <span>Complete (100): <strong style="color:#86efac;">${l.masteredCount}</strong></span>
        <span>Archive: <strong style="color:#fde68a;">${l.avgResearchPct}%</strong></span>
        <span>Slain: <strong>${l.totalKills}</strong></span>
      </div>
      <div class="ge-toolbar" style="margin-bottom:6px;">
        <input id="bestiary-search-input" class="ge-search-input" type="search" placeholder="Search researched monsters, zones, weaknesses, or drops..." value="${s(t.bestiarySearch)}" />
      </div>
      <div class="bestiary-filter-row is-scroll-strip">${B}</div>
      <div class="compact-inspector-hint">0 kills = no data • Hunt creatures to 100 kills to unlock Power Level, Weaknesses, Drops &amp; exact %.</div>
      <div class="bestiary-icon-grid">${V}</div>
    `,we(n,"codex");const z=n.querySelector("#bestiary-search-input");if(z?.addEventListener("input",()=>{t.bestiarySearch=z.value,T("codex"),pe(n,u);const y=n.querySelector("#bestiary-search-input");y&&(y.focus(),y.setSelectionRange(y.value.length,y.value.length))}),n.querySelectorAll("[data-codex-tab]").forEach(y=>{y.addEventListener("click",()=>{T("codex"),t.codexTab=y.dataset.codexTab,pe(n,u)})}),n.querySelectorAll("[data-bestiary-zone]").forEach(y=>{y.addEventListener("click",()=>{T("codex"),t.bestiaryZoneFilter=y.dataset.bestiaryZone??"all",pe(n,u)})}),n.querySelectorAll("[data-bestiary-id]").forEach(y=>{y.addEventListener("click",()=>{const c=y.dataset.bestiaryId??"";c&&(t.activeEquipTooltipOwner==="codex"&&t.activeEquipTooltipKey===`bestiary:${c}`?T("codex"):_(c,y))})}),t.activeEquipTooltipOwner==="codex"&&t.selectedBestiaryId){const y=n.querySelector(`[data-bestiary-id="${t.selectedBestiaryId}"]`);y?_(t.selectedBestiaryId,y):T("codex")}return}const q=Je.map($=>{const x=Z[$];return`
      <tr>
        <td style="color:${x.color}; font-weight:700;">${x.label}</td>
        <td>${x.weight}%</td>
        <td>${Math.round(x.statMultiplier*100)}%</td>
        <td>+${x.bonusAffixCount} random affixes</td>
      </tr>`}).join(""),E=R.filter($=>$.research.hasDropsStarted),W=E.map($=>{const x=$.drops.filter(_=>_.itemRevealed).map(_=>{const B=Z[_.rarity].color,V=re(_.templateId),z=_.rateRevealed?`<strong style="color:${B}">${_.chancePct}%</strong>`:'<strong style="color:var(--ink-muted);">?%</strong>';return`<span class="codex-drop-pill" style="border-color:${B}44;"><img src="${V}" alt="" class="codex-drop-icon" draggable="false" /><span>${s(_.name)} ${z}${_.obtainedBefore?" ✓":""}</span>${ee(_.templateId,u.player,{mini:!0})}</span>`}),w=$.drops.length-x.length;return w>0&&x.push(`<span class="codex-drop-pill is-locked-drop"><span class="codex-drop-mystery-badge">?</span><span style="color:var(--ink-muted);">+${w} uncataloged</span></span>`),`
        <tr>
          <td>
            <strong>${s($.name)}</strong>${$.isBoss?` ${h("crown","px-icon-xs")}`:""}
            <br/>
            <span style="color:var(--ink-muted)">Lv.${$.level} • PL ${$.powerLevel} • Research ${$.research.pct}% (${Math.min($.kills,X)}/${X})</span>
          </td>
          <td><div class="codex-drop-list">${x.join("")}</div></td>
        </tr>`}).join(""),j=E.length===0?`<div class="bestiary-intel-box is-locked" style="margin-top:6px;">
           <div style="font-weight:700; color:var(--gold-bright); margin-bottom:2px;">No Creature Drop Archives Yet</div>
           <div class="bestiary-lock-inline">Defeat ${U.dropsStart}+ of any creature to start recording its drops here. Exact % drop rates calibrate between ${U.ratesStart} and ${X} kills!</div>
         </div>`:`<table class="codex-table">
           <thead><tr><th>Researched Creature</th><th>Cataloged Drops</th></tr></thead>
           <tbody>${W}</tbody>
         </table>`;n.innerHTML=`
    ${k}
    <div>
      <h3 class="section-heading">Item Rarity Drop Weights</h3>
      <table class="codex-table">
        <thead><tr><th>Rarity</th><th>Base Weight</th><th>Stat Scale</th><th>Bonus Rolls</th></tr></thead>
        <tbody>${q}</tbody>
      </table>
    </div>
    <div>
      <h3 class="section-heading">Researched Monster Drop Archive (${E.length}/${R.length})</h3>
      ${j}
    </div>
  `,n.querySelectorAll("[data-codex-tab]").forEach($=>{$.addEventListener("click",()=>{t.codexTab=$.dataset.codexTab,pe(n,u)})})}function le(n,u){const{player:l,market:R,compactPhone:A,serverNow:k}=u,q=R?.listings??[],E=R?.myListings??[],W=R?.buyOrders??[],j=R?.myBuyOrders??[],$=R?.mailbox??[],x=R?.recentSales??[],w=R?.priceStats??{},_=o=>{if(!o)return"72h";const i=Math.max(0,o-k),b=Math.ceil(i/36e5);return b<=1?"<1h left":`${b}h left`},B=o=>{const i=w[o];return i?`<span class="item-rarity-pill" style="color:#93c5fd; border-color:rgba(147,197,253,0.4);" title="Rolling 60-sale median ${i.medianUnitPrice.toLocaleString()}g, avg ${i.avgUnitPrice.toLocaleString()}g (${i.volume} sold)">Med ${i.medianUnitPrice.toLocaleString()}g</span>`:""},V=`
    <div class="talents-tabs" role="tablist">
      <button type="button" class="talents-tab-btn${t.marketTab==="browse"?" active":""}" data-ge-tab="browse" id="tab-ge-browse">
        Browse (${q.length})
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="buy_orders"?" active":""}" data-ge-tab="buy_orders" id="tab-ge-buy-orders">
        Buy Orders (${W.length})
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="sell"?" active":""}" data-ge-tab="sell" id="tab-ge-sell">
        Sell (${E.length}/${ce})
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="mailbox"?" active":""}" data-ge-tab="mailbox" id="tab-ge-mailbox">
        Mailbox${$.length>0?` <span class="tab-badge-gold">${$.length}</span>`:" (0)"}
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="recent"?" active":""}" data-ge-tab="recent" id="tab-ge-recent">
        Sales (${x.length})
      </button>
    </div>
  `;let z=null;const y=o=>{const i=o.trim().toLowerCase(),b=q.filter(e=>{if(t.marketCategoryFilter!=="all"&&e.category!==t.marketCategoryFilter)return!1;if(t.marketClassOnly){const r=ne[e.item.templateId],a=e.item.classRestriction??r?.classRestriction;if(a&&a!==l.classId)return!1}return!(i&&!e.item.name.toLowerCase().includes(i)&&!e.sellerName.toLowerCase().includes(i))}).sort((e,r)=>t.marketSort==="price_asc"?e.priceGold-r.priceGold:t.marketSort==="price_desc"?r.priceGold-e.priceGold:(r.listedAt??0)-(e.listedAt??0));return b.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No active listings match this filter. List an item under Sell or post a Buy Order!</p>':b.map(e=>{const r=e.item,a=Z[r.rarity],L=r.upgradeLevel>0?` +${r.upgradeLevel}`:"",M=r.quantity>1?` ×${r.quantity}`:"",O=r.kind==="equipment"?fe(r):void 0,f=e.sellerId===l.id,H=l.gold>=e.priceGold,m=t.activeEquipTooltipOwner==="market"&&t.inspectedMarketListingId===e.id,C=!A&&r.kind==="equipment"&&r.slot?ue(l,O,r.slot,!0):"";return`
          <div class="ge-listing-card${m?" is-selected":""}" style="border-color:${m?"#ffe07d":`${a.color}55`};">
            <button
              type="button"
              class="ge-listing-inspect-btn"
              data-ge-inspect="${e.id}"
              data-tt-anchor="1"
              data-tt-owner="market"
              title="Tap to inspect full item stats"
            >
              ${oe(r.templateId,r.rarity,{upgradeLevel:r.upgradeLevel,quantity:r.quantity,compact:!0,viewerClassId:l.classId})}
            </button>
            <div class="ge-listing-info" data-ge-inspect="${e.id}" style="cursor:pointer;">
              <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                <strong style="color:${a.color}">${s(r.name)}${L}${M}</strong>
                ${ee(r,l)}
                ${B(r.templateId)}
              </div>
              <span class="ge-listing-sub">${r.kind==="equipment"?be(O??{}):s(r.description)}</span>
              ${C}
              <span class="ge-listing-seller">Seller: <strong>${s(e.sellerName)}</strong>${f?" (You)":""} • ${_(e.expiresAt)}</span>
            </div>
            <div class="ge-listing-actions">
              <span class="ge-price-tag">${e.priceGold.toLocaleString()}g</span>
              ${f?`<button type="button" class="btn-secondary btn-xs" data-ge-cancel="${e.id}">Cancel</button>`:`<button type="button" class="btn-primary btn-xs" data-ge-buy="${e.id}" data-ge-price="${e.priceGold}" ${H?"":"disabled"}>Buy</button>`}
            </div>
          </div>`}).join("")};let c="",d=null;if(t.marketTab==="browse"){z=(b,e)=>{const r=q.find(C=>C.id===b);if(!r)return;t.inspectedMarketListingId=r.id;const a=r.item,L=Z[a.rarity],M=a.kind==="equipment"?fe(a):void 0,O=a.kind==="equipment"&&a.slot?ue(l,M,a.slot,!1):"",f=r.sellerId===l.id,H=l.gold>=r.priceGold,m=`
        <div class="equip-tooltip-head">
          ${oe(a.templateId,a.rarity,{upgradeLevel:a.upgradeLevel,quantity:a.quantity,compact:!0,viewerClassId:l.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${L.color}">${s(a.name)}${a.upgradeLevel>0?` +${a.upgradeLevel}`:""}${a.quantity>1?` ×${a.quantity}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${L.color};">${L.label}</span>
              ${ee(a,l)}
              ${Ce(a)}
              ${B(a.templateId)}
            </div>
          </div>
        </div>
        ${M?`<div class="equip-tooltip-stats">${be(M)}</div>`:`<div class="equip-tooltip-stats">${s(a.description)}</div>`}
        ${Pe(a,!1)}
        ${O}
        <div style="font-size:0.68rem; color:var(--ink-muted); margin-top:2px;">
          Seller: <strong>${s(r.sellerName)}</strong> • Price: <strong style="color:var(--gold-bright);">${r.priceGold.toLocaleString()}g</strong> • ${_(r.expiresAt)}
        </div>
        <div class="equip-tooltip-actions">
          ${f?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-tt-cancel">Cancel Listing</button>':`<button type="button" class="btn-primary btn-xs" id="btn-ge-tt-buy" data-ge-price="${r.priceGold}" ${H?"":"disabled"}>Buy (${r.priceGold.toLocaleString()}g)</button>`}
        </div>`;me({owner:"market",key:`ge-browse:${r.id}`,anchorEl:e,html:m,borderColor:L.color,preferredSide:"right",wide:!0,ariaLabel:a.name,bindEvents:C=>{C.querySelector("[data-close-tt]")?.addEventListener("click",()=>{T("market")}),C.querySelector("#btn-ge-tt-cancel")?.addEventListener("click",()=>{T("market"),u.send({type:"market_cancel",listingId:r.id})});const G=C.querySelector("#btn-ge-tt-buy");G?.addEventListener("click",()=>{if(r.priceGold>=250&&G.dataset.confirmed!=="1"){G.dataset.confirmed="1",G.textContent=`Confirm ${r.priceGold.toLocaleString()}g?`,G.classList.add("btn-danger");return}T("market"),u.send({type:"market_buy",listingId:r.id})})}})};const o=Ne.map(b=>`<button type="button" class="hs-cat-pill${t.marketCategoryFilter===b.id?" active":""}" data-ge-cat="${b.id}">${s(b.label)}</button>`).join(""),i=[{id:"newest",label:"Newest"},{id:"price_asc",label:"Price ↑"},{id:"price_desc",label:"Price ↓"}].map(b=>`<button type="button" class="hs-cat-pill${t.marketSort===b.id?" active":""}" data-ge-sort="${b.id}">${b.label}</button>`).join("");c=`
      <div class="ge-toolbar">
        <input id="ge-search-input" class="ge-search-input" type="search" placeholder="Search item or seller..." value="${s(t.marketSearchQuery)}" />
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${o}</div>
      <div class="ge-sort-row">
        <div class="ge-sort-pills">${i}</div>
        <button type="button" class="hs-cat-pill${t.marketClassOnly?" active":""}" id="btn-ge-class-only" title="Hide gear restricted to other classes">My Class</button>
      </div>
      <div id="ge-listings-wrap" class="ge-list">${y(t.marketSearchQuery)}</div>
    `}else if(t.marketTab==="buy_orders"){const o=Object.values(ne).filter(m=>m.kind!=="quest").sort((m,C)=>m.name.localeCompare(C.name)),i=t.marketBuyOrderSearch.trim().toLowerCase(),b=i?o.filter(m=>m.name.toLowerCase().includes(i)||m.id.toLowerCase().includes(i)):o,e=b.find(m=>m.id===t.marketBuyOrderTemplateId)??b[0]??o[0];e&&t.marketBuyOrderTemplateId!==e.id&&(t.marketBuyOrderTemplateId=e.id);const r=e?w[e.id]:void 0,a=e?.stackable?Math.max(1,Math.min(99,t.marketBuyOrderQty)):1,L=Math.max(1,Math.floor(Number(t.marketBuyOrderPrice)||1)),M=a*L,O=!!e&&j.length<ie&&l.gold>=M,f=j.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active Buy Orders (${ie} slots free).</p>`:j.map(m=>{const C=Z[m.rarity]??Z.common;return`
                <div class="ge-listing-card" style="border-color:${C.color}55;">
                  ${oe(m.templateId,m.rarity,{quantity:m.quantity-m.filledQuantity,compact:!0,viewerClassId:l.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${C.color}">${s(m.itemName)}</strong>
                      <span class="item-rarity-pill">${m.filledQuantity}/${m.quantity} filled</span>
                    </div>
                    <span class="ge-listing-sub">Max <strong style="color:var(--gold-bright)">${m.maxUnitPrice.toLocaleString()}g</strong> ea • Escrow: ${m.escrowedGold.toLocaleString()}g • ${_(m.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel-order="${m.id}">Cancel</button>
                </div>`}).join(""),H=W.length===0?'<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No standing Buy Orders yet. Post a bid above — matching listings auto-fill instantly!</p>':W.slice(0,20).map(m=>{const C=Z[m.rarity]??Z.common,G=Math.max(1,m.quantity-m.filledQuantity);return`
                <div class="ge-sale-row">
                  <img src="${re(m.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${C.color}; font-size:0.76rem;">${s(m.itemName)} ×${G}</strong>
                    <div style="font-size:0.65rem; color:var(--ink-muted);">Buyer: ${s(m.buyerName)} • ${_(m.expiresAt)}</div>
                  </div>
                  <span class="ge-price-tag">${m.maxUnitPrice.toLocaleString()}g/ea</span>
                </div>`}).join("");c=`
      <div class="pq-card" style="margin-bottom:8px;">
        <div class="pq-card-head">
          <strong>Post Buy Order (72h Escrow)</strong>
          <span class="item-rarity-pill">${j.length}/${ie}</span>
        </div>
        <div style="font-size:0.7rem; color:var(--ink-muted); margin-bottom:6px;">
          Matches cheaper Sell listings immediately and refunds any price savings! Unfilled bids auto-refund after 72h.
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <input id="ge-bo-search" class="ge-search-input" type="search" placeholder="Filter item catalog..." value="${s(t.marketBuyOrderSearch)}" />
          <select id="ge-bo-select" style="width:100%; padding:6px 8px; border-radius:6px; background:rgba(16,13,10,0.85); border:1px solid rgba(229,190,106,0.35); color:#f4ecdf; font-size:0.78rem;">
            ${b.slice(0,120).map(m=>`<option value="${s(m.id)}"${e?.id===m.id?" selected":""}>${s(m.name)}${w[m.id]?` (Med ${w[m.id].medianUnitPrice}g)`:""}</option>`).join("")}
          </select>
          <div class="ge-sell-controls">
            <label class="ge-field">
              <span>Qty${e?.stackable?" (1-99)":" (1)"}</span>
              <input id="ge-bo-qty" type="number" min="1" max="${e?.stackable?99:1}" value="${a}" ${e?.stackable?"":"disabled"} />
            </label>
            <label class="ge-field">
              <span>Max Gold / Unit</span>
              <input id="ge-bo-price" type="number" min="1" max="9999999" value="${s(t.marketBuyOrderPrice)}" />
            </label>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap; font-size:0.7rem; color:var(--ink-muted);">
            <span id="ge-bo-escrow-preview">Escrow Total: <strong style="color:var(--gold-bright);">${M.toLocaleString()}g</strong>${r?` • Recent Med: ${r.medianUnitPrice.toLocaleString()}g`:""}</span>
            <button type="button" class="btn-primary btn-xs" id="btn-ge-post-buy-order" ${O?"":"disabled"}>Post Buy Order</button>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Your Buy Orders (${j.length}/${ie})</h3>
        <div class="ge-list">${f}</div>
      </div>
      <div>
        <h3 class="section-heading">Realm Open Bids (${W.length})</h3>
        <div class="ge-list">${H}</div>
      </div>
    `}else if(t.marketTab==="sell"){const o=l.inventory.filter(e=>!e.locked);d=(e,r)=>{const a=w[e.templateId];if(t.selectedSellItemId!==e.id){t.selectedSellItemId=e.id;const D=a?.medianUnitPrice??Math.max(10,e.sellValue*3);t.selectedSellUnitPrice=D,t.selectedSellPrice=String(D*Math.max(1,e.quantity)),t.selectedSellQty=e.quantity}const M=!!(ne[e.templateId]?.stackable&&e.quantity>1),O=Math.max(1,Math.floor(Number(t.selectedSellPrice)||1)),{feeGold:f,sellerNetGold:H}=Te(O),m=Z[e.rarity],C=e.kind==="equipment"?fe(e):void 0,G=e.kind==="equipment"&&e.slot?ue(l,C,e.slot,!0):"",N=W.filter(D=>D.templateId===e.templateId&&D.buyerId!==l.id).sort((D,Q)=>Q.maxUnitPrice-D.maxUnitPrice)[0],te=`
        <div class="equip-tooltip-head">
          ${oe(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,quantity:e.quantity,compact:!0,viewerClassId:l.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${m.color}">${s(e.name)}${e.upgradeLevel>0?` +${e.upgradeLevel}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${ee(e,l)}
              <span class="item-rarity-pill">Vendor ${e.sellValue}g</span>
              ${a?`<span class="item-rarity-pill" style="color:#93c5fd;">Med ${a.medianUnitPrice.toLocaleString()}g (${a.volume} sold)</span>`:""}
            </div>
          </div>
        </div>
        ${C?`<div class="equip-tooltip-stats">${be(C)}</div>`:""}
        ${G}
        ${N?`<div style="font-size:0.68rem; color:#86efac; margin-top:2px;">Top Buy Order: <strong>${N.maxUnitPrice.toLocaleString()}g/ea</strong> (×${N.quantity-N.filledQuantity}) — pricing ≤ that fills instantly!</div>`:""}
        <div style="font-size:0.66rem; color:var(--ink-muted);">5% GE fee on sales ≥ 20g • Expires in 72h</div>
        <div class="ge-sell-controls" style="margin-top:2px;">
          ${M?`<label class="ge-field"><span>Qty (1-${e.quantity})</span><input id="ge-sell-qty" type="number" min="1" max="${e.quantity}" value="${Math.min(e.quantity,Math.max(1,t.selectedSellQty))}" /></label>`:""}
          <label class="ge-field">
            <span>Total Price (Gold)</span>
            <input id="ge-sell-price" type="number" min="1" max="9999999" value="${s(t.selectedSellPrice)}" />
          </label>
        </div>
        <div id="ge-fee-preview" style="font-size:0.68rem; color:var(--ink-muted);">
          Estimated payout: <strong style="color:#6ee787;">+${H.toLocaleString()}g</strong>${f>0?` (after ${f.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}
        </div>
        <div class="equip-tooltip-actions">
          ${N?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-bid">Match Top Bid</button>':""}
          ${a?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-median">Match Med</button>':""}
          <button type="button" class="btn-primary btn-xs" id="btn-ge-list-submit" ${E.length>=ce?"disabled":""}>
            List on Exchange
          </button>
        </div>`;me({owner:"market",key:`ge-sell:${e.id}`,anchorEl:r,html:te,borderColor:m.color,preferredSide:"right",wide:!0,ariaLabel:`List ${e.name}`,bindEvents:D=>{D.querySelector("[data-close-tt]")?.addEventListener("click",()=>{T("market")});const Q=D.querySelector("#ge-sell-price"),S=D.querySelector("#ge-sell-qty"),K=()=>{const F=D.querySelector("#ge-fee-preview");if(F){const Y=Math.max(1,Math.floor(Number(t.selectedSellPrice)||1)),se=Te(Y);F.innerHTML=`Estimated payout: <strong style="color:#6ee787;">+${se.sellerNetGold.toLocaleString()}g</strong>${se.feeGold>0?` (after ${se.feeGold.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}`}};Q?.addEventListener("input",()=>{t.selectedSellPrice=Q.value;const F=S?Math.max(1,Math.floor(Number(S.value)||1)):Math.max(1,e.quantity),Y=Math.max(1,Math.floor(Number(Q.value)||1));t.selectedSellUnitPrice=Y/F,K()}),S?.addEventListener("input",()=>{const F=Math.min(e.quantity,Math.max(1,Math.floor(Number(S.value)||1)));if(t.selectedSellQty=F,Q&&t.selectedSellUnitPrice>0){const Y=Math.max(1,Math.round(t.selectedSellUnitPrice*F));t.selectedSellPrice=String(Y),Q.value=String(Y),K()}}),D.querySelector("#btn-ge-match-bid")?.addEventListener("click",()=>{if(!N||!Q)return;const F=S?Math.min(e.quantity,Math.max(1,Math.floor(Number(S.value)||1))):e.quantity;t.selectedSellUnitPrice=N.maxUnitPrice;const Y=Math.max(1,N.maxUnitPrice*F);t.selectedSellPrice=String(Y),Q.value=String(Y),K()}),D.querySelector("#btn-ge-match-median")?.addEventListener("click",()=>{if(!a||!Q)return;const F=S?Math.min(e.quantity,Math.max(1,Math.floor(Number(S.value)||1))):e.quantity;t.selectedSellUnitPrice=a.medianUnitPrice;const Y=Math.max(1,a.medianUnitPrice*F);t.selectedSellPrice=String(Y),Q.value=String(Y),K()}),D.querySelector("#btn-ge-list-submit")?.addEventListener("click",()=>{const F=Math.floor(Number(Q?.value??t.selectedSellPrice)),Y=S?Math.floor(Number(S.value)):void 0;T("market"),u.send({type:"market_list_item",itemId:e.id,priceGold:F,quantity:Y})})}})};const i=E.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active listings yet (${ce} slots free).</p>`:E.map(e=>{const r=Z[e.item.rarity],a=e.item.quantity>1?` ×${e.item.quantity}`:"",L=e.item.upgradeLevel>0?` +${e.item.upgradeLevel}`:"";return`
                <div class="ge-listing-card" style="border-color:${r.color}55;">
                  ${oe(e.item.templateId,e.item.rarity,{upgradeLevel:e.item.upgradeLevel,quantity:e.item.quantity,compact:!0,viewerClassId:l.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${r.color}">${s(e.item.name)}${L}${a}</strong>
                      ${ee(e.item,l)}
                    </div>
                    <span class="ge-listing-sub">Listed for <strong style="color:var(--gold-bright)">${e.priceGold.toLocaleString()}g</strong> • ${_(e.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel="${e.id}">Cancel</button>
                </div>`}).join("");c=`
      <div>
        <h3 class="section-heading">List Item from Backpack</h3>
        ${o.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:6px 0;">No unlocked items in your Backpack to list. Unlock items in Bag to trade them.</p>':`
          <div class="compact-inspector-hint" style="margin-bottom:6px;">Tap any unlocked Backpack item below to see Price Guide &amp; list it.</div>
          <div class="compact-icon-grid" style="margin-bottom:8px;">
            ${o.map(e=>{const r=Z[e.rarity],a=Ee(e),L=t.activeEquipTooltipOwner==="market"&&t.selectedSellItemId===e.id;return`
                  <button
                    type="button"
                    class="compact-icon-tile${L?" is-selected":""}"
                    data-ge-pick="${e.id}"
                    data-tt-anchor="1"
                    data-tt-owner="market"
                    data-base-border-color="${r.color}"
                    style="border-color:${L?"#ffe07d":r.color};"
                    title="${s(e.name)} • ${s(a.label)}"
                  >
                    <img src="${re(e.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${e.upgradeLevel>0?`<span class="compact-tile-upg">+${e.upgradeLevel}</span>`:""}
                    ${e.quantity>1?`<span class="compact-tile-qty">×${e.quantity}</span>`:Ae(e,l.classId,"is-br")}
                  </button>`}).join("")}
          </div>`}
      </div>
      <div>
        <h3 class="section-heading">Your Active Listings (${E.length}/${ce})</h3>
        <div class="ge-list">${i}</div>
      </div>
    `}else if(t.marketTab==="mailbox"){const o=$.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">Your Grand Exchange Mailbox is empty. Gold from sales, filled Buy Orders &amp; 72h returns arrive here!</p>':$.map(i=>{const b=i.kind==="sale_gold"||i.kind==="buy_order_refund",e=i.kind==="sale_gold"?`${h("coin","px-icon-xs")} +${(i.gold??0).toLocaleString()}g Sale Payout`:i.kind==="buy_order_refund"?`${h("coin","px-icon-xs")} +${(i.gold??0).toLocaleString()}g Buy Order Refund`:i.kind==="buy_order_item"?`${h("crate","px-icon-xs")} Bought: ${s(i.item?.name??"Item")}${(i.item?.quantity??1)>1?` ×${i.item.quantity}`:""}`:`${h("crate","px-icon-xs")} Returned: ${s(i.item?.name??"Item")}`;return`
                <div class="ge-listing-card">
                  <div class="ge-listing-info">
                    <strong style="color:${b?"#fde047":"#7dd3fc"};">${e}</strong>
                    <span class="ge-listing-sub">${s(i.summary)}</span>
                  </div>
                  <button type="button" class="btn-primary btn-xs" data-ge-claim="${i.id}">Claim</button>
                </div>`}).join("");c=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Sales &amp; Buy Orders complete even while offline!</span>
        <button type="button" class="btn-primary btn-xs" id="btn-ge-claim-all" ${$.length===0?"disabled":""}>Claim All (${$.length})</button>
      </div>
      <div class="ge-list">${o}</div>
    `}else c=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Recent completed Realm trades (powers Price Guide)</span>
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="ge-list">${x.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No completed Grand Exchange trades recorded yet.</p>':x.map(i=>{const b=Z[i.rarity]??Z.common;return`
                <div class="ge-sale-row">
                  <img src="${re(i.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${b.color}; font-size:0.78rem;">${s(i.itemName)}${i.quantity>1?` ×${i.quantity}`:""}</strong>
                    <div style="font-size:0.66rem; color:var(--ink-muted);">${s(i.sellerName)} → ${s(i.buyerName)}</div>
                  </div>
                  <span class="ge-price-tag">${i.priceGold.toLocaleString()}g</span>
                </div>`}).join("")}</div>
    `;n.innerHTML=`
    <div class="ge-gold-strip">
      <span>${h("npc_exchange_clerk","px-icon-sm")} <strong>Clerk Aurelia's Grand Exchange</strong></span>
      <span style="color:var(--gold-bright); font-weight:700;">${h("coin","px-icon-xs")} ${l.gold.toLocaleString()}g</span>
    </div>
    ${V}
    ${c}
  `,we(n,"market"),n.querySelectorAll("[data-ge-tab]").forEach(o=>{o.addEventListener("click",()=>{T("market"),t.marketTab=o.dataset.geTab,le(n,u)})}),n.querySelectorAll("[data-ge-cat]").forEach(o=>{o.addEventListener("click",()=>{T("market"),t.marketCategoryFilter=o.dataset.geCat??"all",le(n,u)})}),n.querySelectorAll("[data-ge-sort]").forEach(o=>{o.addEventListener("click",()=>{T("market"),t.marketSort=o.dataset.geSort??"newest",le(n,u)})}),n.querySelector("#btn-ge-class-only")?.addEventListener("click",()=>{T("market"),t.marketClassOnly=!t.marketClassOnly,le(n,u)});const I=o=>{o.querySelectorAll("[data-ge-buy]").forEach(i=>{i.addEventListener("click",()=>{const b=i.dataset.geBuy,e=Number(i.dataset.gePrice??0);if(b){if(e>=250&&i.dataset.confirmed!=="1"){i.dataset.confirmed="1",i.textContent=`Confirm ${e.toLocaleString()}g?`,i.classList.add("btn-danger");return}T("market"),u.send({type:"market_buy",listingId:b})}})}),o.querySelectorAll("[data-ge-cancel]").forEach(i=>{i.addEventListener("click",()=>{const b=i.dataset.geCancel;b&&(T("market"),u.send({type:"market_cancel",listingId:b}))})}),o.querySelectorAll("[data-ge-inspect]").forEach(i=>{i.addEventListener("click",()=>{const b=i.dataset.geInspect;if(!b||!z)return;const e=i.closest(".ge-listing-card")?.querySelector("button[data-ge-inspect]")??i;t.activeEquipTooltipOwner==="market"&&t.activeEquipTooltipKey===`ge-browse:${b}`?T("market"):z(b,e)})})};I(n);const p=n.querySelector("#ge-search-input");p?.addEventListener("input",()=>{t.marketSearchQuery=p.value;const o=n.querySelector("#ge-listings-wrap");o&&(o.innerHTML=y(t.marketSearchQuery),I(o))});const v=n.querySelector("#ge-bo-search");v?.addEventListener("input",()=>{t.marketBuyOrderSearch=v.value,le(n,u);const o=n.querySelector("#ge-bo-search");o&&(o.focus(),o.setSelectionRange(o.value.length,o.value.length))});const P=n.querySelector("#ge-bo-select");P?.addEventListener("change",()=>{t.marketBuyOrderTemplateId=P.value;const o=w[P.value];o&&(t.marketBuyOrderPrice=String(o.medianUnitPrice)),le(n,u)});const g=()=>{const o=n.querySelector("#ge-bo-qty"),i=n.querySelector("#ge-bo-price"),b=n.querySelector("#ge-bo-escrow-preview"),e=n.querySelector("#btn-ge-post-buy-order"),r=Math.max(1,Math.min(99,Math.floor(Number(o?.value)||1))),a=Math.max(1,Math.floor(Number(i?.value)||1));t.marketBuyOrderQty=r,t.marketBuyOrderPrice=i?.value??String(a);const L=r*a,M=w[t.marketBuyOrderTemplateId];b&&(b.innerHTML=`Escrow Total: <strong style="color:var(--gold-bright);">${L.toLocaleString()}g</strong>${M?` • Recent Med: ${M.medianUnitPrice.toLocaleString()}g`:""}`),e&&(e.disabled=j.length>=ie||l.gold<L)};if(n.querySelector("#ge-bo-qty")?.addEventListener("input",g),n.querySelector("#ge-bo-price")?.addEventListener("input",g),n.querySelector("#btn-ge-post-buy-order")?.addEventListener("click",()=>{const o=P?.value??t.marketBuyOrderTemplateId,i=Math.max(1,Math.floor(Number(n.querySelector("#ge-bo-qty")?.value)||1)),b=Math.max(1,Math.floor(Number(n.querySelector("#ge-bo-price")?.value)||1));u.send({type:"market_place_buy_order",templateId:o,quantity:i,maxUnitPrice:b})}),n.querySelectorAll("[data-ge-cancel-order]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.geCancelOrder;i&&u.send({type:"market_cancel_buy_order",orderId:i})})}),n.querySelector("#btn-ge-refresh")?.addEventListener("click",()=>{u.send({type:"market_query"})}),n.querySelectorAll("[data-ge-pick]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.gePick,b=l.inventory.find(e=>e.id===i&&!e.locked);!b||!d||(t.activeEquipTooltipOwner==="market"&&t.activeEquipTooltipKey===`ge-sell:${i}`?T("market"):d(b,o))})}),n.querySelector("#btn-ge-claim-all")?.addEventListener("click",()=>{u.send({type:"market_claim"})}),n.querySelectorAll("[data-ge-claim]").forEach(o=>{o.addEventListener("click",()=>{const i=o.dataset.geClaim;i&&u.send({type:"market_claim",mailboxId:i})})}),t.marketTab==="sell"&&t.activeEquipTooltipOwner==="market"&&t.selectedSellItemId&&d){const o=!!document.activeElement?.closest("#equip-stat-tooltip"),i=l.inventory.find(b=>b.id===t.selectedSellItemId&&!b.locked);if(!i)T("market");else if(!o){const b=n.querySelector(`[data-ge-pick="${t.selectedSellItemId}"]`);b?d(i,b):T("market")}}else if(t.marketTab==="browse"&&t.activeEquipTooltipOwner==="market"&&t.inspectedMarketListingId&&z){const o=n.querySelector(`button[data-ge-inspect="${t.inspectedMarketListingId}"]`);o?z(t.inspectedMarketListingId,o):T("market")}}function at(n,u){const{player:l,compactPhone:R,canAssignSlayerTask:A}=u,k=l.skills.slayer??{level:1,xp:0,xpToNext:100},q=Math.min(100,Math.round(k.xp/Math.max(1,k.xpToNext)*100)),E=l.slayerPoints??0,W=l.slayerStreak??0,j=l.slayerCompletedTotal??0,$=l.slayerBlockedMonsters??[],x=new Set(l.slayerUnlocks??[]),w=l.slayerTask??null,_=l.equipment.helm?.templateId,B=_==="slayer_helm_obsidian"?{name:"Obsidian Slayer Helm",bonus:"+22% DMG & +14% CRIT"}:_==="slayer_helm_imbued"?{name:"Imbued Slayer Warhelm",bonus:"+18% DMG & +12% CRIT"}:_==="slayer_helm"?{name:"Black Slayer Helm",bonus:"+15% DMG & +10% CRIT"}:null,V=u.getNpcSpriteUrl("npc_slayer"),z=W%10===9?"Next task: 5× Streak Bonus!":W%5===4?"Next task: 3× Streak Bonus!":"5th task = 3× • 10th task = 5× Pts";let y="";if(w){const p=Math.min(100,Math.round(w.killed/Math.max(1,w.required)*100)),v=Math.max(0,w.required-w.killed);y=`
      <div class="slayer-task-card is-active">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">${w.isBossTask?"BOSS SLAYER CONTRACT • 2× PTS":"ACTIVE SLAYER CONTRACT"}${w.extended?" • EXTENDED":""}</span>
            <strong class="slayer-task-title">${h(w.isBossTask?"crown":"npc_slayer_master","px-icon-sm")} Slay ${w.required} ${s(w.monsterName)}</strong>
            <div class="slayer-task-zone">Hunting Ground: <strong>${s(w.zoneName)}</strong> • ${v} remaining</div>
          </div>
          <span class="slayer-count-pill">${w.killed} / ${w.required}</span>
        </div>
        <div class="skill-xp-track" style="margin:6px 0;">
          <div class="skill-xp-fill" style="width:${p}%; background: linear-gradient(90deg, #e11d48, #fb7185);"></div>
        </div>
        ${B?`<div class="slayer-helm-active-note">${h("sword_cross","px-icon-xs")} ${s(B.name)} Active: <strong>${s(B.bonus)}</strong> against ${s(w.monsterName)}!</div>`:x.has("slayer_helm")||x.has("imbued_slayer_helm")||x.has("obsidian_slayer_helm")?'<div class="slayer-helm-hint-note">Tip: Equip your Slayer Helm for bonus damage &amp; crit on this task.</div>':""}
        <div class="item-actions" style="margin-top:6px;">
          <button
            type="button"
            class="btn-secondary btn-xs"
            id="btn-slayer-skip"
            ${!A||E<xe?"disabled":""}
            title="${A?"Reroll task without breaking your streak":"Talk to Vex the Slayer Master in Valenhold Haven to skip and receive a new task"}"
          >
            ${A?`Skip Task (${xe} pts)`:"Skip Task (Talk to Vex)"}
          </button>
          <button type="button" class="btn-danger btn-xs" id="btn-slayer-block" ${E<Le||$.length>=qe?"disabled":""} title="Permanently block this monster from future assignments">
            Block Monster (${Le} pts)
          </button>
        </div>
      </div>`}else y=`
      <div class="slayer-task-card is-empty">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">NO ACTIVE CONTRACT</span>
            <strong class="slayer-task-title">${A?"Ready for your next hunt?":"Visit Vex the Slayer Master"}</strong>
            <div class="slayer-task-zone">${A?"Vex assigns monsters scaled to your Hero &amp; Slayer level.":"Speak with Vex the Slayer Master in Valenhold Haven to start a new Slayer task."}</div>
          </div>
          ${A?'<button type="button" class="btn-primary" id="btn-slayer-assign">Get Slayer Task</button>':`<span class="slayer-npc-required-pill" title="Talk to Vex the Slayer Master in Valenhold Haven to get tasks">${h("npc_slayer_master","px-icon-xs")} Talk to Vex in Valenhold</span>`}
        </div>
      </div>`;const c=$.length>0?`
        <div class="slayer-block-bar">
          <span class="section-heading" style="margin:0;">Blocked List (${$.length}/${qe})</span>
          <div class="slayer-block-chips">
            ${$.map(p=>{const v=ze[p]?.name??p;return`<button type="button" class="slayer-block-chip" data-slayer-unblock="${p}" title="Click to unblock ${s(v)}">${s(v)} ✕</button>`}).join("")}
          </div>
        </div>`:"",d=Ue.map(p=>{const v=x.has(p.id);return`
      <div class="slayer-unlock-card${v?" is-owned":""}">
        <div class="slayer-unlock-top">
          <div>
            <strong>${s(p.name)}</strong>
            <span class="slayer-unlock-badge">${s(p.badge)}</span>
          </div>
          ${v?'<span class="diary-claimed-tag">Unlocked ✓</span>':`<button type="button" class="btn-primary btn-xs" data-slayer-unlock="${p.id}" ${E<p.cost?"disabled":""}>Unlock (${p.cost} pts)</button>`}
        </div>
        ${R?"":`<div class="item-stats-line">${s(p.description)}</div>`}
      </div>`}).join(""),I=Ge.map(p=>{const v=ne[p.templateId];if(!v)return"";const P=v.defaultRarity??(p.templateId==="safe_charm"?"rare":"uncommon"),g=Z[P],o=!!(p.requiresUnlock&&!x.has(p.requiresUnlock)),i=!o&&E>=p.pointCost,b=v.kind==="equipment"&&v.slot&&v.baseStats?ue(l,v.baseStats,v.slot,R):"";return`
      <div class="item-card item-card-with-sprite" style="border-color:${g.color}55;">
        ${oe(p.templateId,P,{compact:!0,viewerClassId:l.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${g.color}">${s(v.name)}</span>
            <span class="item-card-pills">
              ${ee(v,l)}
              <span class="item-rarity-pill" style="color:#fb7185;">${p.pointCost} Pts</span>
            </span>
          </div>
          <div class="item-stats-line">${s(p.note)}</div>
          ${b}
          <div class="item-actions">
            <button type="button" class="btn-secondary btn-xs" data-slayer-buy="${p.templateId}" ${i?"":"disabled"}>
              ${o?`${h("lock","px-icon-xs")} Unlock Mastery First`:`Redeem (${p.pointCost} pts)`}
            </button>
          </div>
        </div>
      </div>`}).join("");n.innerHTML=`
    <div class="slayer-hero-banner">
      ${V?`<img src="${V}" alt="Vex" class="slayer-vex-portrait" draggable="false" />`:""}
      <div class="slayer-hero-meta">
        <div class="slayer-hero-top">
          <strong>Slayer Lv.${k.level}</strong>
          <span class="slayer-pts-pill">${h("npc_slayer_master","px-icon-xs")} ${E} Slayer Pts</span>
        </div>
        <div class="skill-xp-track" style="margin:3px 0;">
          <div class="skill-xp-fill" style="width:${q}%; background: linear-gradient(90deg, #be123c, #fb7185);"></div>
        </div>
        <div class="slayer-stats-sub">
          <span>XP ${k.xp}/${k.xpToNext}</span>
          <span>•</span>
          <span>Streak: <strong>${W}</strong></span>
          <span>•</span>
          <span>Done: <strong>${j}</strong></span>
        </div>
        ${R?"":`<div class="slayer-milestone-hint">${z}</div>`}
      </div>
    </div>

    ${y}
    ${c}

    <div>
      <h3 class="section-heading">Slayer Mastery Unlocks</h3>
      <div style="display:flex; flex-direction:column; gap:6px;">${d}</div>
    </div>

    <div>
      <h3 class="section-heading">Vex's Slayer Point Rewards</h3>
      <div style="display:flex; flex-direction:column; gap:7px;">${I}</div>
    </div>
  `,n.querySelector("#btn-slayer-assign")?.addEventListener("click",()=>{u.send({type:"slayer_assign_task"})}),n.querySelector("#btn-slayer-skip")?.addEventListener("click",()=>{u.send({type:"slayer_skip_task"})}),n.querySelector("#btn-slayer-block")?.addEventListener("click",()=>{u.send({type:"slayer_block_task"})}),n.querySelectorAll("[data-slayer-unblock]").forEach(p=>{p.addEventListener("click",()=>{const v=p.dataset.slayerUnblock;v&&u.send({type:"slayer_unblock_monster",monsterTemplateId:v})})}),n.querySelectorAll("[data-slayer-unlock]").forEach(p=>{p.addEventListener("click",()=>{const v=p.dataset.slayerUnlock;v&&u.send({type:"slayer_buy_unlock",unlockId:v})})}),n.querySelectorAll("[data-slayer-buy]").forEach(p=>{p.addEventListener("click",()=>{const v=p.dataset.slayerBuy;v&&u.send({type:"slayer_buy_reward",templateId:v})})})}function lt(n,u){const{player:l,parties:R,serverNow:A,worldBoss:k,miniEvent:q}=u,E=new Set(l.discoveredZones??["valenhold"]);E.add("valenhold"),ae[l.zoneId]&&E.add(l.zoneId);const W=l.partyId?R.find(e=>e.id===l.partyId)??null:null,j=new Map;if(W)for(const e of W.members){if(e.id===l.id)continue;const r=j.get(e.zoneId)??[];r.push(e.name),j.set(e.zoneId,r)}const $=l.slayerTask&&l.slayerTask.killed<l.slayerTask.required?l.slayerTask.zoneId:null,x=k&&(k.state==="active"||k.state==="upcoming")?k.zoneId:null,w=q&&q.state==="active"?q.zoneId:null,_=e=>{const r=e==="npc_job_instructor"?Ke(l.classId):e;for(const[a,L]of Object.entries(ke))if(L.npcs.some(M=>M.id===r))return a.startsWith("valenhold_")?"valenhold":a;return null},B=We(l);let V=null,z="";if(B){const e=je(l,B.id);if(e.status==="not_started")V=_(B.startNpcId)??(B.startZoneId.startsWith("valenhold_")?"valenhold":B.startZoneId),z=`${B.name} — Speak to ${B.startNpcName}`;else if(e.status==="in_progress"){const r=B.stages[e.stage],a=r?.objective;a&&(z=`${B.name} — ${r.objectiveLabel}`,a.kind==="talk_npc"||a.kind==="deliver_item"?V=_(a.npcId)??"valenhold":a.kind==="upgrade_item"||a.kind==="complete_pq"?V="valenhold":"zoneId"in a&&a.zoneId&&(V=a.zoneId.startsWith("valenhold_")?"valenhold":a.zoneId))}}const y=Math.max(0,Math.ceil(((l.homeTeleportReadyAt??0)-A)/1e3)),c=Math.max(0,Math.ceil(((l.fastTravelReadyAt??0)-A)/1e3)),d=l.inventory.find(e=>e.templateId==="town_return_scroll"),I=Fe(l,"town_return_scroll"),v=l.zoneId.startsWith("valenhold_")?"valenhold":l.zoneId,P=!ae[v],g=(e,r)=>{const a=ae[e];if(!a)return;t.selectedWorldMapZoneId=e;const L=E.has(a.id),M=!!(a.requiresQuestUnlock&&!Me(l,a.requiresQuestUnlock)),O=l.zoneId===a.id,f=v==="valenhold"?0:Xe,H=!P&&!O&&L&&!M&&c===0&&(f===0||l.gold>=f);let m=s(`Fast Travel (${f===0?"Free":`${f}g`})`);P?m="Exit Dungeon First":O?m="Current Zone":M?m=`${h("lock","px-icon-xs")} Quest Sealed`:L?c>0&&(m=`Waystone (${c}s)`):m="Walk Here Once to Unlock";const C=j.get(a.id)??[];let G="";if(k&&k.zoneId===a.id)if(k.state==="active"){const S=Math.max(0,Math.ceil((k.expiresAt-A)/1e3)),K=Math.max(0,Math.min(100,Math.round(k.hp/Math.max(1,k.maxHp)*100)));G=`<div class="wm-wb-callout is-active">${h("crown","px-icon-sm")} <strong>WORLD BOSS LIVE:</strong> ${s(k.bossName)} (Lv.${k.level}) • ${K}% HP • ${Math.floor(S/60)}m ${S%60}s left</div>`}else if(k.state==="upcoming"){const S=Math.max(0,Math.ceil((k.startsAt-A)/1e3));G=`<div class="wm-wb-callout">${h("crown","px-icon-sm")} <strong>WORLD BOSS ARRIVING IN ${S}s:</strong> ${s(k.bossName)} (Lv.${k.level})</div>`}else{const S=Math.max(0,Math.ceil((k.nextSpawnAt-A)/1e3)),K=Math.floor(S/60),F=S%60;G=`<div class="wm-wb-callout" style="opacity:0.85;">${h("crown","px-icon-sm")} Next World Boss: <strong>${s(k.bossName)}</strong> in ${K}m ${String(F).padStart(2,"0")}s</div>`}let N="";if(q&&q.state==="active"&&q.zoneId===a.id){const S=Math.max(0,Math.ceil((q.endsAt-A)/1e3));N=`<div class="wm-event-callout" style="border-color:${q.accentColor}88;">${h(Se(q.skill),"px-icon-sm")} <strong style="color:${q.accentColor};">${s(q.name)} LIVE:</strong> +${q.bonusXpPct}% ${s(q.skill.toUpperCase())} XP • ${Math.floor(S/60)}m ${String(S%60).padStart(2,"0")}s left</div>`}const te=u.activeWaypointZoneId===a.id,D=u.onSetWaypoint&&!O?`<button type="button" class="btn-secondary btn-xs" id="btn-set-waypoint">${te?"✕ Clear Waypoint":"✦ Set Waypoint"}</button>`:"",Q=`
      <div class="equip-tooltip-title-row">
        <strong style="color:${a.accentColor}; font-size:0.84rem;">${s(a.name)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="equip-tooltip-badges">
        <span class="item-rarity-pill">${s(a.levelLabel)}</span>
        ${O?'<span class="item-rarity-pill" style="color:#6ee787;">You Are Here</span>':""}
        ${te?'<span class="item-rarity-pill" style="color:#38bdf8; border-color:rgba(56,189,248,0.55);">✦ Waypoint</span>':""}
      </div>
      <div class="equip-tooltip-stats">${s(a.subtitle)}</div>
      <div class="worldmap-activities" style="margin:2px 0;">
        ${a.activities.map(S=>`<span class="worldmap-act-chip">${s(S)}</span>`).join("")}
      </div>
      ${V===a.id&&z?`<div style="font-size:0.68rem; color:#fde047;">★ <strong>Main Story:</strong> ${s(z)}</div>`:""}
      ${G}
      ${N}
      ${C.length>0?`<div style="font-size:0.68rem; color:#6ee787;">Party Allies Here: <strong>${s(C.join(", "))}</strong></div>`:""}
      ${$===a.id&&l.slayerTask?`<div style="font-size:0.68rem; color:#fda4af;">${h("npc_slayer_master","px-icon-xs")} Active Slayer Target: <strong>${s(l.slayerTask.monsterName)} (${l.slayerTask.killed}/${l.slayerTask.required})</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${D}
        <button type="button" class="btn-primary btn-xs" id="btn-fast-travel" ${H?"":"disabled"}>
          ${m}
        </button>
      </div>`;me({owner:"world_map",key:`worldmap:${e}`,anchorEl:r,html:Q,borderColor:a.accentColor,preferredSide:"right",wide:!0,ariaLabel:a.name,bindEvents:S=>{S.querySelector("[data-close-tt]")?.addEventListener("click",()=>{T("world_map")}),S.querySelector("#btn-set-waypoint")?.addEventListener("click",()=>{T("world_map"),u.onSetWaypoint?.(te?null:a.id)}),S.querySelector("#btn-fast-travel")?.addEventListener("click",()=>{T("world_map"),u.send({type:"fast_travel",targetZoneId:a.id})})}})},o=Ze.map(([e,r])=>{const a=ae[e],L=ae[r];if(!a||!L)return"";const M=E.has(e)&&E.has(r);return`<line x1="${a.mapX}%" y1="${a.mapY}%" x2="${L.mapX}%" y2="${L.mapY}%" stroke="${M?"rgba(229, 190, 106, 0.58)":"rgba(130, 114, 90, 0.28)"}" stroke-width="${M?2.2:1.5}" stroke-dasharray="${M?"5 4":"3 5"}" />`}).join(""),i=Ie.map(e=>{const r=v===e.id,a=t.activeEquipTooltipOwner==="world_map"&&t.selectedWorldMapZoneId===e.id,L=E.has(e.id),M=!!(e.requiresQuestUnlock&&!Me(l,e.requiresQuestUnlock)),O=j.get(e.id)??[],f=$===e.id,H=x===e.id,m=w===e.id,C=u.activeWaypointZoneId===e.id,G=V===e.id;let N="";const D=[...ke[e.id]?.npcs??[]];if(e.id==="valenhold")for(const[S,K]of Object.entries(ke))S.startsWith("valenhold_")&&D.push(...K.npcs);if(D.length>0){let S=!1,K=!1,F=!1,Y=!1,se=!1;for(const _e of D){const J=Ve(l,_e.id);J&&(J.storyLine==="main"&&J.kind==="turnin"?S=!0:J.storyLine==="main"&&J.kind==="available"?K=!0:J.kind==="turnin"?F=!0:J.kind==="available"&&J.storyLine==="hunt"?Y=!0:J.kind==="available"&&(se=!0))}S?N='<span class="wm-badge wm-badge-main" title="Main Story Turn-In Ready">★?</span>':K?N='<span class="wm-badge wm-badge-main" title="Main Story Available">★!</span>':F?N='<span class="wm-badge wm-badge-turnin" title="Quest Turn-In Ready">?</span>':Y?N='<span class="wm-badge wm-badge-hunt" title="Hunting Bounty Available">!</span>':se&&(N='<span class="wm-badge wm-badge-quest" title="Quest Available">!</span>')}!N&&G&&(N=`<span class="wm-badge wm-badge-main" title="${s(z||"Main Story Objective")}">★</span>`);const Q=[C?'<span class="wm-badge wm-badge-waypoint" title="Active Compass Waypoint">✦</span>':"",H?`<span class="wm-badge wm-badge-wb" title="World Boss: ${s(k.bossName)} (${k.state==="active"?"LIVE!":"Spawning soon"})">${h("crown","px-icon-xs")}</span>`:"",m?`<span class="wm-badge wm-badge-event" title="World Event: ${s(q.name)} (+${q.bonusXpPct}% ${s(q.skill.toUpperCase())} XP)">${h(Se(q.skill),"px-icon-xs")}</span>`:"",r?'<span class="wm-badge wm-badge-you" title="You are here">YOU</span>':"",O.length>0?`<span class="wm-badge wm-badge-party" title="Party: ${s(O.join(", "))}">P×${O.length}</span>`:"",f?`<span class="wm-badge wm-badge-slayer" title="Active Slayer Task Zone">${h("npc_slayer_master","px-icon-xs")}</span>`:"",N].filter(Boolean).join("");return`
      <button
        type="button"
        class="worldmap-node${a?" is-selected":""}${r?" is-current":""}${G?" is-main-story":""}${C?" is-waypoint":""}${H?" is-wb-zone":""}${m?" is-event-zone":""}${!L||M?" is-undiscovered":""}"
        data-map-zone="${e.id}"
        data-tt-anchor="1"
        data-tt-owner="world_map"
        style="left:${e.mapX}%; top:${e.mapY}%; --zone-accent:${e.accentColor};"
        title="${s(e.name)} — ${s(e.levelLabel)}"
      >
        ${Q?`<span class="worldmap-node-badges">${Q}</span>`:""}
        <span class="worldmap-node-name">${M?`${h("lock","px-icon-xs")} `:L?"":"? "}${s(e.shortName)}</span>
        <span class="worldmap-node-lvl">${s(e.levelLabel)}</span>
      </button>`}).join(""),b=u.activeWaypointZoneId?ae[u.activeWaypointZoneId]:null;if(n.innerHTML=`
    <div class="worldmap-top-bar">
      <button type="button" class="btn-primary btn-xs" id="btn-home-teleport" ${P||y>0||l.zoneId==="valenhold"?"disabled":""}>
        ${l.zoneId==="valenhold"?"In Valenhold ✓":y>0?`Home Teleport (${y}s)`:`${h("sparkle","px-icon-xs")} Home Teleport (Free)`}
      </button>
      ${b?`<button type="button" class="btn-secondary btn-xs wm-wp-clear-btn" id="btn-clear-waypoint" title="Clear active compass waypoint">✦ ${s(b.shortName)} ✕</button>`:""}
      ${d&&I>0?`<button type="button" class="btn-secondary btn-xs" id="btn-use-return-scroll" ${P||l.zoneId==="valenhold"?"disabled":""}>${h("scroll","px-icon-xs")} Return Scroll (×${I})</button>`:`<span style="font-size:0.68rem; color:var(--ink-muted);">Waystones: ${E.size}/${Ie.length} • Tap a zone for Waypoint or Fast Travel</span>`}
    </div>

    <div class="worldmap-scroll-wrap">
      <div class="worldmap-canvas" role="region" aria-label="Realm of Lutik World Map">
        <svg class="worldmap-edges-svg" aria-hidden="true">${o}</svg>
        ${i}
      </div>
    </div>

    <div class="worldmap-legend" aria-label="Map Legend">
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-main">★</span> Main Story</span>
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-turnin">?</span> Turn-In</span>
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-quest">!</span> Quest</span>
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-hunt">!</span> Hunt Bounty</span>
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-waypoint">✦</span> Waypoint</span>
    </div>
  `,we(n,"world_map"),n.querySelectorAll("[data-map-zone]").forEach(e=>{e.addEventListener("click",()=>{const r=e.dataset.mapZone??"valenhold";t.activeEquipTooltipOwner==="world_map"&&t.activeEquipTooltipKey===`worldmap:${r}`?T("world_map"):g(r,e)})}),n.querySelector("#btn-home-teleport")?.addEventListener("click",()=>{T("world_map"),u.send({type:"home_teleport"})}),n.querySelector("#btn-clear-waypoint")?.addEventListener("click",()=>{u.onSetWaypoint?.(null)}),n.querySelector("#btn-use-return-scroll")?.addEventListener("click",()=>{d&&(T("world_map"),u.send({type:"use_item",itemId:d.id}))}),t.pendingFocusWorldMapTooltip&&t.selectedWorldMapZoneId){const e=t.selectedWorldMapZoneId;t.pendingFocusWorldMapTooltip=!1,requestAnimationFrame(()=>{const r=n.querySelector(`[data-map-zone="${e}"]`);r&&r.isConnected&&g(e,r)})}else if(t.activeEquipTooltipOwner==="world_map"&&t.selectedWorldMapZoneId){const e=n.querySelector(`[data-map-zone="${t.selectedWorldMapZoneId}"]`);e?g(t.selectedWorldMapZoneId,e):T("world_map")}}function ot(n,u){const{player:l,petsTab:R}=u,A=new Set(l.ownedPets??[]),k=new Set(l.ownedMounts??[]),q=l.activePetId??null,E=l.activeMountId??null,W=l.selectedMountId??l.ownedMounts?.[0]??null,j=`
    <div class="ge-gold-strip" style="margin-bottom:6px;">
      <span>${h("npc_pet_keeper","px-icon-sm")} <strong>Keeper Willow's Pet Sanctuary</strong> — Companions &amp; Royal Stables</span>
    </div>
    <div class="talents-tabs" role="tablist" aria-label="Pets and Mounts Tabs">
      <button type="button" role="tab" class="talents-tab-btn${R==="pets"?" active":""}" data-pets-tab="pets" id="tab-pets-list">
        Pets (${A.size}/${ve.length})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${R==="mounts"?" active":""}" data-pets-tab="mounts" id="tab-mounts-list">
        Mounts (${k.size}/${$e.length})${E?' <span class="tab-badge tab-badge-gold">RIDING</span>':""}
      </button>
    </div>
  `;if(R==="mounts"){const c=E?he[E]:null,d=W?he[W]:null,I=c??d??he.meadow_pony,v=c?`
        <div class="pet-active-banner" style="border-color:${c.accentColor}99;">
          <div class="pet-portrait-box mount-portrait-box" style="border-color:${c.accentColor};">
            <img src="${de(c.id)}" alt="${s(c.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div style="flex:1; min-width:0;">
            <strong style="color:${c.accentColor}; font-size:0.84rem;">★ Riding: ${s(c.name)} (+${Math.round(c.speedBonus*100)}% SPD)</strong>
            <div style="font-size:0.69rem; color:var(--ink-muted);">Ride or dismount anytime via <strong>☰ Menu → Mount</strong> or <strong>V</strong>! Combat is disabled while riding.</div>
          </div>
          <button type="button" class="btn-secondary btn-xs" id="btn-mount-dismount">Dismount</button>
        </div>`:!!(c||d)&&d?`
          <div class="pet-active-banner" style="border-color:${d.accentColor}66;">
            <div class="pet-portrait-box mount-portrait-box" style="border-color:${d.accentColor};">
              <img src="${de(d.id)}" alt="${s(d.name)}" class="mount-portrait-img" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:${d.accentColor}; font-size:0.84rem;">Ready Steed: ${s(d.name)} (+${Math.round(d.speedBonus*100)}% SPD)</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Summon anytime from <strong>☰ Menu → Mount</strong> or press <strong>V</strong>. Visit Keeper Willow here to adopt or swap steeds.</div>
            </div>
            <button type="button" class="btn-primary btn-xs" id="btn-mount-ride-selected">Mount (V)</button>
          </div>`:`
          <div class="pet-active-banner">
            <div class="pet-portrait-box mount-portrait-box">
              <img src="${de(I.id)}" alt="Mount" class="mount-portrait-img" style="opacity:0.45;" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:var(--gold-bright); font-size:0.84rem;">Collectible Realm Mounts</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Adopt a Valenhold Meadow Pony (250g) or earn rare mounts from Diaries, Slayer, Bosses &amp; Rifts! Boosts speed (+30%–50%), no attacking while mounted.</div>
            </div>
          </div>`,P=$e.map(g=>{const o=k.has(g.id),i=E===g.id,b=W===g.id,e=Z[g.rarity],r=Math.round(g.speedBonus*100);let a="";return i?a='<button type="button" class="btn-secondary btn-xs" data-mount-dismount="1">Dismount</button>':o?a=`
          <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn-primary btn-xs" data-mount-ride="${g.id}">Ride (+${r}%)</button>
            ${b?'<span class="diary-claimed-tag">Default ✓</span>':`<button type="button" class="btn-secondary btn-xs" data-mount-select="${g.id}">Set Default</button>`}
          </div>`:g.adoptCostGold?a=`<button type="button" class="btn-primary btn-xs" data-mount-adopt="${g.id}" ${l.gold<g.adoptCostGold?"disabled":""}>Adopt (${g.adoptCostGold}g)</button>`:a=`<span style="font-size:0.64rem; color:var(--ink-muted);">${h("lock","px-icon-xs")} ${s(g.sourceLabel)}</span>`,`
        <div class="pet-card mount-card${i?" is-active":""}${o?"":" is-locked"}" style="border-color:${i?"#facc15":o?`${g.accentColor}77`:"rgba(130, 114, 90, 0.36)"};">
          <div class="pet-portrait-box mount-portrait-box" style="width:48px; height:42px; border-color:${o?g.accentColor:"rgba(130,114,90,0.4)"};">
            <img src="${de(g.id)}" alt="${s(g.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div class="pet-card-body">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:4px; flex-wrap:wrap;">
              <strong style="font-size:0.78rem; color:${o?g.accentColor:"var(--ink)"};">${s(g.name)}</strong>
              <div style="display:flex; gap:4px; align-items:center;">
                <span class="mount-speed-pill">+${r}% SPD</span>
                <span class="item-rarity-pill" style="color:${e.color};">${e.label}</span>
              </div>
            </div>
            <div style="font-size:0.65rem; color:var(--ink-muted);">${s(g.tagline)}</div>
            <div style="margin-top:4px;">${a}</div>
          </div>
        </div>`}).join("");n.innerHTML=`
      ${j}
      ${v}
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">Royal Stable (${k.size} / ${$e.length})</h3>
          <span class="gold-pill">${l.gold}g</span>
        </div>
        <div class="pet-grid">${P}</div>
      </div>
    `,n.querySelectorAll("[data-pets-tab]").forEach(g=>{g.addEventListener("click",()=>{const o=g.dataset.petsTab;o&&u.onSetPetsTab(o)})}),n.querySelector("#btn-mount-dismount")?.addEventListener("click",()=>{u.send({type:"mount_toggle",mountId:null})}),n.querySelector("#btn-mount-ride-selected")?.addEventListener("click",()=>{u.send({type:"mount_toggle"})}),n.querySelectorAll("[data-mount-dismount]").forEach(g=>{g.addEventListener("click",()=>u.send({type:"mount_toggle",mountId:null}))}),n.querySelectorAll("[data-mount-ride]").forEach(g=>{g.addEventListener("click",()=>{const o=g.dataset.mountRide;o&&u.send({type:"mount_toggle",mountId:o})})}),n.querySelectorAll("[data-mount-select]").forEach(g=>{g.addEventListener("click",()=>{const o=g.dataset.mountSelect;o&&u.send({type:"mount_select",mountId:o})})}),n.querySelectorAll("[data-mount-adopt]").forEach(g=>{g.addEventListener("click",()=>{const o=g.dataset.mountAdopt;o&&u.send({type:"mount_adopt",mountId:o})})});return}const $=q?De[q]:null,x=l.petAutoLoot!==!1,w=l.petAutoFeedThreshold??35,[_]=He(l),B=ne[_]?.name??_,V=$?`
      <div class="pet-active-banner" style="border-color:${$.accentColor}88;">
        <div class="pet-portrait-box" style="border-color:${$.accentColor};">
          <img src="${ye($.id)}" alt="${s($.name)}" class="pet-portrait-img" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:${$.accentColor}; font-size:0.86rem;">★ Active Companion: ${s($.name)}</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">${s($.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${h("sparkle","px-icon-xs")} ${s($.perk.summary)}</span></div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-pet-dismiss">Dismiss</button>
      </div>`:`
      <div class="pet-active-banner">
        <div class="pet-portrait-box">
          <img src="${ye("valen_pup")}" alt="Pet" class="pet-portrait-img" style="opacity:0.45;" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:var(--gold-bright); font-size:0.84rem;">No Active Follower Pet</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">Adopt a Valenhold Sanctuary dog or cat below, or hunt rare trophy pets for Auto-Loot, Auto-Feed &amp; passive perks!</div>
        </div>
      </div>`,z=Ye.map(c=>`<button type="button" class="settings-preset-btn${w===c?" active":""}" data-pet-feed="${c}">${c===0?"Off":`≤ ${c}% HP`}</button>`).join(""),y=ve.map(c=>{const d=A.has(c.id),I=q===c.id,p=Z[c.rarity];let v="";I?v='<span class="diary-claimed-tag">Following ✓</span>':d?v=`<button type="button" class="btn-primary btn-xs" data-pet-summon="${c.id}">Summon</button>`:c.adoptCostGold?v=`<button type="button" class="btn-primary btn-xs" data-pet-adopt="${c.id}" ${l.gold<c.adoptCostGold?"disabled":""}>Adopt (${c.adoptCostGold}g)</button>`:v=`<span style="font-size:0.64rem; color:var(--ink-muted);">${h("lock","px-icon-xs")} ${s(c.sourceLabel)}</span>`;const P=!d&&!c.adoptCostGold;return`
      <div class="pet-card${I?" is-active":""}${P?" is-locked":""}" style="border-color:${I?"#facc15":d?`${c.accentColor}77`:c.adoptCostGold?`${c.accentColor}55`:"rgba(130, 114, 90, 0.36)"};">
        <div class="pet-portrait-box" style="width:42px; height:42px; border-color:${d||c.adoptCostGold?c.accentColor:"rgba(130,114,90,0.4)"};">
          <img src="${ye(c.id)}" alt="${s(c.name)}" class="pet-portrait-img" style="width:32px; height:32px;" draggable="false" />
        </div>
        <div class="pet-card-body">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:4px;">
            <strong style="font-size:0.78rem; color:${d||c.adoptCostGold?c.accentColor:"var(--ink)"};">${s(c.name)}</strong>
            <span class="item-rarity-pill" style="color:${p.color};">${p.label}</span>
          </div>
          <div style="font-size:0.65rem; color:var(--ink-muted);">${s(c.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${h("sparkle","px-icon-xs")} ${s(c.perk.summary)}</span></div>
          <div style="margin-top:4px;">${v}</div>
        </div>
      </div>`}).join("");n.innerHTML=`
    ${j}
    ${V}

    <div class="pet-perks-card">
      <div class="settings-toggle-row" style="padding:0; border:none;">
        <div class="settings-toggle-info">
          <strong>Companion Auto-Loot</strong>
          <span class="settings-toggle-desc">Summoned pet automatically sweeps nearby coins &amp; loot within 3.2 tiles.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Pet Auto-Loot">
          <input id="toggle-pet-autoloot" type="checkbox" ${x?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="pet-threshold-row">
        <div class="settings-toggle-info">
          <strong>Auto-Feed (Q Slot: ${s(B)})</strong>
          <span class="settings-toggle-desc">Automatically feeds your Q-slot healing potion/food below HP%.</span>
        </div>
        <div class="settings-size-presets" style="margin:0;">${z}</div>
      </div>
    </div>

    <div>
      <div class="bag-section-bar">
        <h3 class="section-heading" style="margin:0;">Follower Menagerie (${A.size} / ${ve.length})</h3>
        <span class="gold-pill">${l.gold}g</span>
      </div>
      <div class="pet-grid">${y}</div>
    </div>
  `,n.querySelectorAll("[data-pets-tab]").forEach(c=>{c.addEventListener("click",()=>{const d=c.dataset.petsTab;d&&u.onSetPetsTab(d)})}),n.querySelector("#btn-pet-dismiss")?.addEventListener("click",()=>{u.send({type:"pet_set_active",petId:null})}),n.querySelector("#toggle-pet-autoloot")?.addEventListener("change",c=>{u.send({type:"pet_set_settings",autoLoot:c.currentTarget.checked})}),n.querySelectorAll("[data-pet-feed]").forEach(c=>{c.addEventListener("click",()=>{u.send({type:"pet_set_settings",autoFeedThreshold:Number(c.dataset.petFeed)})})}),n.querySelectorAll("[data-pet-adopt]").forEach(c=>{c.addEventListener("click",()=>{const d=c.dataset.petAdopt;d&&u.send({type:"pet_adopt",petId:d})})}),n.querySelectorAll("[data-pet-summon]").forEach(c=>{c.addEventListener("click",()=>{const d=c.dataset.petSummon;d&&u.send({type:"pet_set_active",petId:d})})})}export{pe as renderCodex,le as renderMarket,ot as renderPets,at as renderSlayer,lt as renderWorldMap};
