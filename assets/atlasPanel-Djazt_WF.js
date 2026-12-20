import{u as f,H as oe,J as pe,t as ae}from"./sprites-CSVwTHQL.js";import{m as t,o as l,F as ve,d as L,z as ne,v as te,A as K,I as $e,B as qe,H as de,y as ue,J as Me,K as Ie,C as Te}from"./modals-CEuk1i8W.js";import{cG as Ee,cH as _e,I as X,cI as ie,cJ as Ce,bS as me,bR as ye,w as ge,R,aO as Pe,c3 as Ae,cK as he,cL as fe,cM as ke,bx as Le,cw as Be,cB as Re,d as J,aP as Oe,W as Ne,cN as Se,s as xe,Z as He,v as ze,a0 as be,cO as se,cP as Ge,cQ as Ue,b7 as De,cR as we}from"./shared-eH2S14AO.js";function re(r,c){const o=Ee(c.player),B=`
    <div class="ge-gold-strip" style="margin-bottom:6px;">
      <span>${f("npc_librarian","px-icon-sm")} <strong>Archivist Aldous's Grand Library</strong> — Bestiary &amp; Drop Archives</span>
    </div>
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${t.codexTab==="bestiary"?" active":""}" data-codex-tab="bestiary">
        ${f("scroll","px-icon-xs")} Bestiary (${o.discoveredCount}/${o.totalCount})
      </button>
      <button type="button" class="talents-tab-btn${t.codexTab==="rates"?" active":""}" data-codex-tab="rates">
        ${f("sparkle","px-icon-xs")} Rarity &amp; Rates
      </button>
    </div>
  `;if(t.codexTab==="bestiary"){const b=_e(c.player),S=[{id:"all",label:"All"},{id:"meadows",label:"Meadows"},{id:"briarwood_thicket",label:"Briarwood"},{id:"goblin_outpost",label:"Goblin Camp"},{id:"sunken_catacombs",label:"Catacombs"},{id:"ruins",label:"Ruins"},{id:"ashen_citadel",label:"Citadel"},{id:"sunscorched_dunes",label:"Dunes"},{id:"mirage_canyon",label:"Mirage"},{id:"frostpeak_summit",label:"Frostpeak"},{id:"glacier_ridge",label:"Glacier"},{id:"obsidian_caldera",label:"Caldera"},{id:"caldera_core",label:"Core"},{id:"pq",label:"Dungeons"},{id:"world_boss",label:"World Boss"}],I=t.bestiarySearch.trim().toLowerCase(),w=b.filter(p=>t.bestiaryZoneFilter!=="all"&&p.primaryZoneTag!==t.bestiaryZoneFilter?!1:!I||p.name.toLowerCase().includes(I)||p.zoneLabel.toLowerCase().includes(I)?!0:p.drops.some(A=>(X[A.templateId]?.name??A.name).toLowerCase().includes(I))),q=(p,A)=>{const $=b.find(y=>y.templateId===p);if(!$)return;t.selectedBestiaryId=p;const F=c.getMonsterIconUrl($.sprite),n=$.bonus.nextKills,h=n?Math.min(100,Math.round($.kills/n*100)):100,G=$.drops.map(y=>{const H=R[y.rarity].color,i=ae(y.templateId),a=!$.discovered&&y.rarity!=="common",s=qe(y.templateId);return`
            <span class="codex-drop-pill" style="border-color:${H}55;" title="${l(a?"Defeat this monster once to reveal rare drop details":`${y.name} (${s.label}) — ${y.chancePct}% drop rate (${R[y.rarity].label}+)`)}">
              <img src="${i}" alt="" class="codex-drop-icon${a?" is-mystery":""}" draggable="false" />
              <span>${a?"???":l(y.name)} <strong style="color:${H}">${y.chancePct}%</strong>${y.obtainedBefore?" ✓":""}</span>
              ${a?"":K(y.templateId,c.player,{mini:!0})}
            </span>`}).join(""),v=`
        <div class="equip-tooltip-head" style="align-items:flex-start;">
          <div class="bestiary-detail-avatar" style="width:44px; height:44px; flex-shrink:0;">
            <img src="${F}" alt="${l($.name)}" class="bestiary-detail-sprite${$.discovered?"":" is-mystery"}" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright);">${l($.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="lvl-tag">Lv.${$.level}</span>
              <span class="bestiary-style-pill">${l($.combatStyle)}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">
          ${f("pin","px-icon-xs")} ${l($.zoneLabel)} • ${f("heart","px-icon-xs")} ${$.maxHp} HP • ${f("sword_cross","px-icon-xs")} ${$.attack} ATK • ${f("shield","px-icon-xs")} ${$.defense} DEF • ${f("coin","px-icon-xs")} ${$.goldMin}–${$.goldMax}g • ${f("sparkle","px-icon-xs")} ${$.xpReward} XP
        </div>
        <div class="bestiary-mastery-row" style="font-size:0.66rem;">
          <span>Mastery: <strong style="color:var(--gold-bright);">${l($.bonus.tierLabel)}</strong> (${$.kills}${n?` / ${n}`:" MAX"})</span>
          <span style="color:#86efac;">${$.bonus.tier>0?`+${Math.round(($.bonus.goldMult-1)*100)}% Gold${$.bonus.dropMult>1?` • +${Math.round(($.bonus.dropMult-1)*100)}% Drops`:""}`:"10 → +3% Gold • 25 → +5% Drops"}</span>
        </div>
        <div class="skill-xp-track" style="margin:2px 0 4px;"><div class="skill-xp-fill" style="width:${h}%; background:linear-gradient(90deg,#f59e0b,#fde047);"></div></div>
        <div class="bestiary-drops-wrap" style="margin-top:2px;">
          <div class="item-stats-line" style="font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Drop Table (${$.drops.length} entries)</div>
          <div class="codex-drop-list">${G||'<span style="color:var(--ink-muted)">Gold coins only</span>'}</div>
        </div>`;de({owner:"codex",key:`bestiary:${p}`,anchorEl:A,html:v,borderColor:"#e5b864",preferredSide:"right",wide:!0,ariaLabel:$.name,bindEvents:y=>{y.querySelector("[data-close-tt]")?.addEventListener("click",()=>{L("codex")})}})},N=S.map(p=>`<button type="button" class="bestiary-filter-chip${t.bestiaryZoneFilter===p.id?" active":""}" data-bestiary-zone="${p.id}">${p.label}</button>`).join(""),x=w.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; grid-column:1 / -1; margin:8px 0;">No monsters or drops match "${l(t.bestiarySearch)}".</p>`:w.map(p=>{const A=c.getMonsterIconUrl(p.sprite),$=t.activeEquipTooltipOwner==="codex"&&t.selectedBestiaryId===p.templateId,F="★".repeat(p.bonus.tier)+"☆".repeat(Math.max(0,3-p.bonus.tier));return`
                <button
                  type="button"
                  class="bestiary-icon-card${$?" is-selected":""}${p.discovered?"":" is-undiscovered"}"
                  data-bestiary-id="${p.templateId}"
                  data-tt-anchor="1"
                  data-tt-owner="codex"
                  title="${l(p.discovered?`${p.name} (Lv.${p.level}) • ${p.kills} slain • ${p.bonus.tierLabel}`:`${p.name} (Lv.${p.level}) • Defeat 1 to unlock full intel`)}"
                >
                  <img src="${A}" alt="${l(p.name)}" class="bestiary-sprite-img" draggable="false" />
                  <span class="bestiary-card-lv">Lv.${p.level}</span>
                  <span class="bestiary-card-name">${l(p.name)}</span>
                  <span class="bestiary-card-stars">${p.discovered?`${F} ${p.kills}`:"Undiscovered"}</span>
                </button>`}).join("");r.innerHTML=`
      ${B}
      <div class="bestiary-summary-strip">
        <span>Discovered: <strong style="color:var(--gold-bright);">${o.discoveredCount}/${o.totalCount}</strong></span>
        <span>Mastered (50+): <strong style="color:#86efac;">${o.masteredCount}</strong></span>
        <span>Total Slain: <strong>${o.totalKills}</strong></span>
      </div>
      <div class="ge-toolbar" style="margin-bottom:6px;">
        <input id="bestiary-search-input" class="ge-search-input" type="search" placeholder="Search monster, zone, or drop item..." value="${l(t.bestiarySearch)}" />
      </div>
      <div class="bestiary-filter-row is-scroll-strip">${N}</div>
      <div class="compact-inspector-hint">Tap any monster card to view its stats, mastery &amp; drop table.</div>
      <div class="bestiary-icon-grid">${x}</div>
    `,ve(r,"codex");const P=r.querySelector("#bestiary-search-input");if(P?.addEventListener("input",()=>{t.bestiarySearch=P.value,L("codex"),re(r,c);const p=r.querySelector("#bestiary-search-input");p&&(p.focus(),p.setSelectionRange(p.value.length,p.value.length))}),r.querySelectorAll("[data-codex-tab]").forEach(p=>{p.addEventListener("click",()=>{L("codex"),t.codexTab=p.dataset.codexTab,re(r,c)})}),r.querySelectorAll("[data-bestiary-zone]").forEach(p=>{p.addEventListener("click",()=>{L("codex"),t.bestiaryZoneFilter=p.dataset.bestiaryZone??"all",re(r,c)})}),r.querySelectorAll("[data-bestiary-id]").forEach(p=>{p.addEventListener("click",()=>{const A=p.dataset.bestiaryId??"";A&&(t.activeEquipTooltipOwner==="codex"&&t.activeEquipTooltipKey===`bestiary:${A}`?L("codex"):q(A,p))})}),t.activeEquipTooltipOwner==="codex"&&t.selectedBestiaryId){const p=r.querySelector(`[data-bestiary-id="${t.selectedBestiaryId}"]`);p?q(t.selectedBestiaryId,p):L("codex")}return}const C=De.map(b=>{const S=R[b];return`
      <tr>
        <td style="color:${S.color}; font-weight:700;">${S.label}</td>
        <td>${S.weight}%</td>
        <td>${Math.round(S.statMultiplier*100)}%</td>
        <td>+${S.bonusAffixCount} random affixes</td>
      </tr>`}).join(""),k=Object.values(Le).filter(b=>!b.isTrainingDummy).map(b=>{const S=b.drops.map(w=>{const q=X[w.templateId],N=w.minRarity?` (${R[w.minRarity].label}+)`:"",x=w.minRarity?R[w.minRarity].color:"#e2d7c5",P=ae(w.templateId);return`<span class="codex-drop-pill" style="border-color:${x}44;"><img src="${P}" alt="" class="codex-drop-icon" draggable="false" /><span>${l(q?.name??w.templateId)} <strong style="color:${x}">${Math.round(w.chance*100)}%</strong>${N}</span>${K(w.templateId,c.player,{mini:!0})}</span>`}).join(""),I=b.combatRole?` • ${l(b.combatRole)}`:"";return`
        <tr>
          <td><strong>${l(b.name)}</strong>${b.isBoss?` ${f("crown","px-icon-xs")}`:""}<br/><span style="color:var(--ink-muted)">Lv.${b.level} • ${b.maxHp} HP • ${b.xpReward} XP${I}</span></td>
          <td><div class="codex-drop-list">${S}</div></td>
        </tr>`}).join("");r.innerHTML=`
    ${B}
    <div>
      <h3 class="section-heading">Item Rarity Drop Weights</h3>
      <table class="codex-table">
        <thead><tr><th>Rarity</th><th>Base Weight</th><th>Stat Scale</th><th>Bonus Rolls</th></tr></thead>
        <tbody>${C}</tbody>
      </table>
    </div>
    <div>
      <h3 class="section-heading">Monster &amp; Boss Drop Rates</h3>
      <table class="codex-table">
        <thead><tr><th>Creature</th><th>Drop Table</th></tr></thead>
        <tbody>${k}</tbody>
      </table>
    </div>
  `,r.querySelectorAll("[data-codex-tab]").forEach(b=>{b.addEventListener("click",()=>{t.codexTab=b.dataset.codexTab,re(r,c)})})}function ee(r,c){const{player:o,market:B,compactPhone:C,serverNow:k}=c,b=B?.listings??[],S=B?.myListings??[],I=B?.buyOrders??[],w=B?.myBuyOrders??[],q=B?.mailbox??[],N=B?.recentSales??[],x=B?.priceStats??{},P=a=>{if(!a)return"72h";const s=Math.max(0,a-k),u=Math.ceil(s/36e5);return u<=1?"<1h left":`${u}h left`},p=a=>{const s=x[a];return s?`<span class="item-rarity-pill" style="color:#93c5fd; border-color:rgba(147,197,253,0.4);" title="Rolling 60-sale median ${s.medianUnitPrice.toLocaleString()}g, avg ${s.avgUnitPrice.toLocaleString()}g (${s.volume} sold)">Med ${s.medianUnitPrice.toLocaleString()}g</span>`:""},A=`
    <div class="talents-tabs" role="tablist">
      <button type="button" class="talents-tab-btn${t.marketTab==="browse"?" active":""}" data-ge-tab="browse" id="tab-ge-browse">
        Browse (${b.length})
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="buy_orders"?" active":""}" data-ge-tab="buy_orders" id="tab-ge-buy-orders">
        Buy Orders (${I.length})
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="sell"?" active":""}" data-ge-tab="sell" id="tab-ge-sell">
        Sell (${S.length}/${ie})
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="mailbox"?" active":""}" data-ge-tab="mailbox" id="tab-ge-mailbox">
        Mailbox${q.length>0?` <span class="tab-badge-gold">${q.length}</span>`:" (0)"}
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="recent"?" active":""}" data-ge-tab="recent" id="tab-ge-recent">
        Sales (${N.length})
      </button>
    </div>
  `;let $=null;const F=a=>{const s=a.trim().toLowerCase(),u=b.filter(e=>{if(t.marketCategoryFilter!=="all"&&e.category!==t.marketCategoryFilter)return!1;if(t.marketClassOnly){const d=X[e.item.templateId],m=e.item.classRestriction??d?.classRestriction;if(m&&m!==o.classId)return!1}return!(s&&!e.item.name.toLowerCase().includes(s)&&!e.sellerName.toLowerCase().includes(s))}).sort((e,d)=>t.marketSort==="price_asc"?e.priceGold-d.priceGold:t.marketSort==="price_desc"?d.priceGold-e.priceGold:(d.listedAt??0)-(e.listedAt??0));return u.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No active listings match this filter. List an item under Sell or post a Buy Order!</p>':u.map(e=>{const d=e.item,m=R[d.rarity],_=d.upgradeLevel>0?` +${d.upgradeLevel}`:"",T=d.quantity>1?` ×${d.quantity}`:"",U=d.kind==="equipment"?be(d):void 0,O=e.sellerId===o.id,Z=o.gold>=e.priceGold,g=t.activeEquipTooltipOwner==="market"&&t.inspectedMarketListingId===e.id,E=!C&&d.kind==="equipment"&&d.slot?ne(o,U,d.slot,!0):"";return`
          <div class="ge-listing-card${g?" is-selected":""}" style="border-color:${g?"#ffe07d":`${m.color}55`};">
            <button
              type="button"
              class="ge-listing-inspect-btn"
              data-ge-inspect="${e.id}"
              data-tt-anchor="1"
              data-tt-owner="market"
              title="Tap to inspect full item stats"
            >
              ${te(d.templateId,d.rarity,{upgradeLevel:d.upgradeLevel,quantity:d.quantity,compact:!0,viewerClassId:o.classId})}
            </button>
            <div class="ge-listing-info" data-ge-inspect="${e.id}" style="cursor:pointer;">
              <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                <strong style="color:${m.color}">${l(d.name)}${_}${T}</strong>
                ${K(d,o)}
                ${p(d.templateId)}
              </div>
              <span class="ge-listing-sub">${d.kind==="equipment"?ue(U??{}):l(d.description)}</span>
              ${E}
              <span class="ge-listing-seller">Seller: <strong>${l(e.sellerName)}</strong>${O?" (You)":""} • ${P(e.expiresAt)}</span>
            </div>
            <div class="ge-listing-actions">
              <span class="ge-price-tag">${e.priceGold.toLocaleString()}g</span>
              ${O?`<button type="button" class="btn-secondary btn-xs" data-ge-cancel="${e.id}">Cancel</button>`:`<button type="button" class="btn-primary btn-xs" data-ge-buy="${e.id}" data-ge-price="${e.priceGold}" ${Z?"":"disabled"}>Buy</button>`}
            </div>
          </div>`}).join("")};let n="",h=null;if(t.marketTab==="browse"){$=(u,e)=>{const d=b.find(E=>E.id===u);if(!d)return;t.inspectedMarketListingId=d.id;const m=d.item,_=R[m.rarity],T=m.kind==="equipment"?be(m):void 0,U=m.kind==="equipment"&&m.slot?ne(o,T,m.slot,!1):"",O=d.sellerId===o.id,Z=o.gold>=d.priceGold,g=`
        <div class="equip-tooltip-head">
          ${te(m.templateId,m.rarity,{upgradeLevel:m.upgradeLevel,quantity:m.quantity,compact:!0,viewerClassId:o.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${_.color}">${l(m.name)}${m.upgradeLevel>0?` +${m.upgradeLevel}`:""}${m.quantity>1?` ×${m.quantity}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${_.color};">${_.label}</span>
              ${K(m,o)}
              ${Me(m)}
              ${p(m.templateId)}
            </div>
          </div>
        </div>
        ${T?`<div class="equip-tooltip-stats">${ue(T)}</div>`:`<div class="equip-tooltip-stats">${l(m.description)}</div>`}
        ${Ie(m,!1)}
        ${U}
        <div style="font-size:0.68rem; color:var(--ink-muted); margin-top:2px;">
          Seller: <strong>${l(d.sellerName)}</strong> • Price: <strong style="color:var(--gold-bright);">${d.priceGold.toLocaleString()}g</strong> • ${P(d.expiresAt)}
        </div>
        <div class="equip-tooltip-actions">
          ${O?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-tt-cancel">Cancel Listing</button>':`<button type="button" class="btn-primary btn-xs" id="btn-ge-tt-buy" data-ge-price="${d.priceGold}" ${Z?"":"disabled"}>Buy (${d.priceGold.toLocaleString()}g)</button>`}
        </div>`;de({owner:"market",key:`ge-browse:${d.id}`,anchorEl:e,html:g,borderColor:_.color,preferredSide:"right",wide:!0,ariaLabel:m.name,bindEvents:E=>{E.querySelector("[data-close-tt]")?.addEventListener("click",()=>{L("market")}),E.querySelector("#btn-ge-tt-cancel")?.addEventListener("click",()=>{L("market"),c.send({type:"market_cancel",listingId:d.id})});const D=E.querySelector("#btn-ge-tt-buy");D?.addEventListener("click",()=>{if(d.priceGold>=250&&D.dataset.confirmed!=="1"){D.dataset.confirmed="1",D.textContent=`Confirm ${d.priceGold.toLocaleString()}g?`,D.classList.add("btn-danger");return}L("market"),c.send({type:"market_buy",listingId:d.id})})}})};const a=Ce.map(u=>`<button type="button" class="hs-cat-pill${t.marketCategoryFilter===u.id?" active":""}" data-ge-cat="${u.id}">${l(u.label)}</button>`).join(""),s=[{id:"newest",label:"Newest"},{id:"price_asc",label:"Price ↑"},{id:"price_desc",label:"Price ↓"}].map(u=>`<button type="button" class="hs-cat-pill${t.marketSort===u.id?" active":""}" data-ge-sort="${u.id}">${u.label}</button>`).join("");n=`
      <div class="ge-toolbar">
        <input id="ge-search-input" class="ge-search-input" type="search" placeholder="Search item or seller..." value="${l(t.marketSearchQuery)}" />
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${a}</div>
      <div class="ge-sort-row">
        <div class="ge-sort-pills">${s}</div>
        <button type="button" class="hs-cat-pill${t.marketClassOnly?" active":""}" id="btn-ge-class-only" title="Hide gear restricted to other classes">My Class</button>
      </div>
      <div id="ge-listings-wrap" class="ge-list">${F(t.marketSearchQuery)}</div>
    `}else if(t.marketTab==="buy_orders"){const a=Object.values(X).filter(g=>g.kind!=="quest").sort((g,E)=>g.name.localeCompare(E.name)),s=t.marketBuyOrderSearch.trim().toLowerCase(),u=s?a.filter(g=>g.name.toLowerCase().includes(s)||g.id.toLowerCase().includes(s)):a,e=u.find(g=>g.id===t.marketBuyOrderTemplateId)??u[0]??a[0];e&&t.marketBuyOrderTemplateId!==e.id&&(t.marketBuyOrderTemplateId=e.id);const d=e?x[e.id]:void 0,m=e?.stackable?Math.max(1,Math.min(99,t.marketBuyOrderQty)):1,_=Math.max(1,Math.floor(Number(t.marketBuyOrderPrice)||1)),T=m*_,U=!!e&&w.length<se&&o.gold>=T,O=w.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active Buy Orders (${se} slots free).</p>`:w.map(g=>{const E=R[g.rarity]??R.common;return`
                <div class="ge-listing-card" style="border-color:${E.color}55;">
                  ${te(g.templateId,g.rarity,{quantity:g.quantity-g.filledQuantity,compact:!0,viewerClassId:o.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${E.color}">${l(g.itemName)}</strong>
                      <span class="item-rarity-pill">${g.filledQuantity}/${g.quantity} filled</span>
                    </div>
                    <span class="ge-listing-sub">Max <strong style="color:var(--gold-bright)">${g.maxUnitPrice.toLocaleString()}g</strong> ea • Escrow: ${g.escrowedGold.toLocaleString()}g • ${P(g.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel-order="${g.id}">Cancel</button>
                </div>`}).join(""),Z=I.length===0?'<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No standing Buy Orders yet. Post a bid above — matching listings auto-fill instantly!</p>':I.slice(0,20).map(g=>{const E=R[g.rarity]??R.common,D=Math.max(1,g.quantity-g.filledQuantity);return`
                <div class="ge-sale-row">
                  <img src="${ae(g.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${E.color}; font-size:0.76rem;">${l(g.itemName)} ×${D}</strong>
                    <div style="font-size:0.65rem; color:var(--ink-muted);">Buyer: ${l(g.buyerName)} • ${P(g.expiresAt)}</div>
                  </div>
                  <span class="ge-price-tag">${g.maxUnitPrice.toLocaleString()}g/ea</span>
                </div>`}).join("");n=`
      <div class="pq-card" style="margin-bottom:8px;">
        <div class="pq-card-head">
          <strong>Post Buy Order (72h Escrow)</strong>
          <span class="item-rarity-pill">${w.length}/${se}</span>
        </div>
        <div style="font-size:0.7rem; color:var(--ink-muted); margin-bottom:6px;">
          Matches cheaper Sell listings immediately and refunds any price savings! Unfilled bids auto-refund after 72h.
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <input id="ge-bo-search" class="ge-search-input" type="search" placeholder="Filter item catalog..." value="${l(t.marketBuyOrderSearch)}" />
          <select id="ge-bo-select" style="width:100%; padding:6px 8px; border-radius:6px; background:rgba(16,13,10,0.85); border:1px solid rgba(229,190,106,0.35); color:#f4ecdf; font-size:0.78rem;">
            ${u.slice(0,120).map(g=>`<option value="${l(g.id)}"${e?.id===g.id?" selected":""}>${l(g.name)}${x[g.id]?` (Med ${x[g.id].medianUnitPrice}g)`:""}</option>`).join("")}
          </select>
          <div class="ge-sell-controls">
            <label class="ge-field">
              <span>Qty${e?.stackable?" (1-99)":" (1)"}</span>
              <input id="ge-bo-qty" type="number" min="1" max="${e?.stackable?99:1}" value="${m}" ${e?.stackable?"":"disabled"} />
            </label>
            <label class="ge-field">
              <span>Max Gold / Unit</span>
              <input id="ge-bo-price" type="number" min="1" max="9999999" value="${l(t.marketBuyOrderPrice)}" />
            </label>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap; font-size:0.7rem; color:var(--ink-muted);">
            <span id="ge-bo-escrow-preview">Escrow Total: <strong style="color:var(--gold-bright);">${T.toLocaleString()}g</strong>${d?` • Recent Med: ${d.medianUnitPrice.toLocaleString()}g`:""}</span>
            <button type="button" class="btn-primary btn-xs" id="btn-ge-post-buy-order" ${U?"":"disabled"}>Post Buy Order</button>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Your Buy Orders (${w.length}/${se})</h3>
        <div class="ge-list">${O}</div>
      </div>
      <div>
        <h3 class="section-heading">Realm Open Bids (${I.length})</h3>
        <div class="ge-list">${Z}</div>
      </div>
    `}else if(t.marketTab==="sell"){const a=o.inventory.filter(e=>!e.locked);h=(e,d)=>{const m=x[e.templateId];if(t.selectedSellItemId!==e.id){t.selectedSellItemId=e.id;const z=m?.medianUnitPrice??Math.max(10,e.sellValue*3);t.selectedSellUnitPrice=z,t.selectedSellPrice=String(z*Math.max(1,e.quantity)),t.selectedSellQty=e.quantity}const T=!!(X[e.templateId]?.stackable&&e.quantity>1),U=Math.max(1,Math.floor(Number(t.selectedSellPrice)||1)),{feeGold:O,sellerNetGold:Z}=we(U),g=R[e.rarity],E=e.kind==="equipment"?be(e):void 0,D=e.kind==="equipment"&&e.slot?ne(o,E,e.slot,!0):"",M=I.filter(z=>z.templateId===e.templateId&&z.buyerId!==o.id).sort((z,Q)=>Q.maxUnitPrice-z.maxUnitPrice)[0],Y=`
        <div class="equip-tooltip-head">
          ${te(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,quantity:e.quantity,compact:!0,viewerClassId:o.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${g.color}">${l(e.name)}${e.upgradeLevel>0?` +${e.upgradeLevel}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${K(e,o)}
              <span class="item-rarity-pill">Vendor ${e.sellValue}g</span>
              ${m?`<span class="item-rarity-pill" style="color:#93c5fd;">Med ${m.medianUnitPrice.toLocaleString()}g (${m.volume} sold)</span>`:""}
            </div>
          </div>
        </div>
        ${E?`<div class="equip-tooltip-stats">${ue(E)}</div>`:""}
        ${D}
        ${M?`<div style="font-size:0.68rem; color:#86efac; margin-top:2px;">Top Buy Order: <strong>${M.maxUnitPrice.toLocaleString()}g/ea</strong> (×${M.quantity-M.filledQuantity}) — pricing ≤ that fills instantly!</div>`:""}
        <div style="font-size:0.66rem; color:var(--ink-muted);">5% GE fee on sales ≥ 20g • Expires in 72h</div>
        <div class="ge-sell-controls" style="margin-top:2px;">
          ${T?`<label class="ge-field"><span>Qty (1-${e.quantity})</span><input id="ge-sell-qty" type="number" min="1" max="${e.quantity}" value="${Math.min(e.quantity,Math.max(1,t.selectedSellQty))}" /></label>`:""}
          <label class="ge-field">
            <span>Total Price (Gold)</span>
            <input id="ge-sell-price" type="number" min="1" max="9999999" value="${l(t.selectedSellPrice)}" />
          </label>
        </div>
        <div id="ge-fee-preview" style="font-size:0.68rem; color:var(--ink-muted);">
          Estimated payout: <strong style="color:#6ee787;">+${Z.toLocaleString()}g</strong>${O>0?` (after ${O.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}
        </div>
        <div class="equip-tooltip-actions">
          ${M?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-bid">Match Top Bid</button>':""}
          ${m?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-median">Match Med</button>':""}
          <button type="button" class="btn-primary btn-xs" id="btn-ge-list-submit" ${S.length>=ie?"disabled":""}>
            List on Exchange
          </button>
        </div>`;de({owner:"market",key:`ge-sell:${e.id}`,anchorEl:d,html:Y,borderColor:g.color,preferredSide:"right",wide:!0,ariaLabel:`List ${e.name}`,bindEvents:z=>{z.querySelector("[data-close-tt]")?.addEventListener("click",()=>{L("market")});const Q=z.querySelector("#ge-sell-price"),V=z.querySelector("#ge-sell-qty"),le=()=>{const j=z.querySelector("#ge-fee-preview");if(j){const W=Math.max(1,Math.floor(Number(t.selectedSellPrice)||1)),ce=we(W);j.innerHTML=`Estimated payout: <strong style="color:#6ee787;">+${ce.sellerNetGold.toLocaleString()}g</strong>${ce.feeGold>0?` (after ${ce.feeGold.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}`}};Q?.addEventListener("input",()=>{t.selectedSellPrice=Q.value;const j=V?Math.max(1,Math.floor(Number(V.value)||1)):Math.max(1,e.quantity),W=Math.max(1,Math.floor(Number(Q.value)||1));t.selectedSellUnitPrice=W/j,le()}),V?.addEventListener("input",()=>{const j=Math.min(e.quantity,Math.max(1,Math.floor(Number(V.value)||1)));if(t.selectedSellQty=j,Q&&t.selectedSellUnitPrice>0){const W=Math.max(1,Math.round(t.selectedSellUnitPrice*j));t.selectedSellPrice=String(W),Q.value=String(W),le()}}),z.querySelector("#btn-ge-match-bid")?.addEventListener("click",()=>{if(!M||!Q)return;const j=V?Math.min(e.quantity,Math.max(1,Math.floor(Number(V.value)||1))):e.quantity;t.selectedSellUnitPrice=M.maxUnitPrice;const W=Math.max(1,M.maxUnitPrice*j);t.selectedSellPrice=String(W),Q.value=String(W),le()}),z.querySelector("#btn-ge-match-median")?.addEventListener("click",()=>{if(!m||!Q)return;const j=V?Math.min(e.quantity,Math.max(1,Math.floor(Number(V.value)||1))):e.quantity;t.selectedSellUnitPrice=m.medianUnitPrice;const W=Math.max(1,m.medianUnitPrice*j);t.selectedSellPrice=String(W),Q.value=String(W),le()}),z.querySelector("#btn-ge-list-submit")?.addEventListener("click",()=>{const j=Math.floor(Number(Q?.value??t.selectedSellPrice)),W=V?Math.floor(Number(V.value)):void 0;L("market"),c.send({type:"market_list_item",itemId:e.id,priceGold:j,quantity:W})})}})};const s=S.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active listings yet (${ie} slots free).</p>`:S.map(e=>{const d=R[e.item.rarity],m=e.item.quantity>1?` ×${e.item.quantity}`:"",_=e.item.upgradeLevel>0?` +${e.item.upgradeLevel}`:"";return`
                <div class="ge-listing-card" style="border-color:${d.color}55;">
                  ${te(e.item.templateId,e.item.rarity,{upgradeLevel:e.item.upgradeLevel,quantity:e.item.quantity,compact:!0,viewerClassId:o.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${d.color}">${l(e.item.name)}${_}${m}</strong>
                      ${K(e.item,o)}
                    </div>
                    <span class="ge-listing-sub">Listed for <strong style="color:var(--gold-bright)">${e.priceGold.toLocaleString()}g</strong> • ${P(e.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel="${e.id}">Cancel</button>
                </div>`}).join("");n=`
      <div>
        <h3 class="section-heading">List Item from Backpack</h3>
        ${a.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:6px 0;">No unlocked items in your Backpack to list. Unlock items in Bag to trade them.</p>':`
          <div class="compact-inspector-hint" style="margin-bottom:6px;">Tap any unlocked Backpack item below to see Price Guide &amp; list it.</div>
          <div class="compact-icon-grid" style="margin-bottom:8px;">
            ${a.map(e=>{const d=R[e.rarity],m=qe(e),_=t.activeEquipTooltipOwner==="market"&&t.selectedSellItemId===e.id;return`
                  <button
                    type="button"
                    class="compact-icon-tile${_?" is-selected":""}"
                    data-ge-pick="${e.id}"
                    data-tt-anchor="1"
                    data-tt-owner="market"
                    data-base-border-color="${d.color}"
                    style="border-color:${_?"#ffe07d":d.color};"
                    title="${l(e.name)} • ${l(m.label)}"
                  >
                    <img src="${ae(e.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${e.upgradeLevel>0?`<span class="compact-tile-upg">+${e.upgradeLevel}</span>`:""}
                    ${e.quantity>1?`<span class="compact-tile-qty">×${e.quantity}</span>`:Te(e,o.classId,"is-br")}
                  </button>`}).join("")}
          </div>`}
      </div>
      <div>
        <h3 class="section-heading">Your Active Listings (${S.length}/${ie})</h3>
        <div class="ge-list">${s}</div>
      </div>
    `}else if(t.marketTab==="mailbox"){const a=q.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">Your Grand Exchange Mailbox is empty. Gold from sales, filled Buy Orders &amp; 72h returns arrive here!</p>':q.map(s=>{const u=s.kind==="sale_gold"||s.kind==="buy_order_refund",e=s.kind==="sale_gold"?`${f("coin","px-icon-xs")} +${(s.gold??0).toLocaleString()}g Sale Payout`:s.kind==="buy_order_refund"?`${f("coin","px-icon-xs")} +${(s.gold??0).toLocaleString()}g Buy Order Refund`:s.kind==="buy_order_item"?`${f("crate","px-icon-xs")} Bought: ${l(s.item?.name??"Item")}${(s.item?.quantity??1)>1?` ×${s.item.quantity}`:""}`:`${f("crate","px-icon-xs")} Returned: ${l(s.item?.name??"Item")}`;return`
                <div class="ge-listing-card">
                  <div class="ge-listing-info">
                    <strong style="color:${u?"#fde047":"#7dd3fc"};">${e}</strong>
                    <span class="ge-listing-sub">${l(s.summary)}</span>
                  </div>
                  <button type="button" class="btn-primary btn-xs" data-ge-claim="${s.id}">Claim</button>
                </div>`}).join("");n=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Sales &amp; Buy Orders complete even while offline!</span>
        <button type="button" class="btn-primary btn-xs" id="btn-ge-claim-all" ${q.length===0?"disabled":""}>Claim All (${q.length})</button>
      </div>
      <div class="ge-list">${a}</div>
    `}else n=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Recent completed Realm trades (powers Price Guide)</span>
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="ge-list">${N.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No completed Grand Exchange trades recorded yet.</p>':N.map(s=>{const u=R[s.rarity]??R.common;return`
                <div class="ge-sale-row">
                  <img src="${ae(s.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${u.color}; font-size:0.78rem;">${l(s.itemName)}${s.quantity>1?` ×${s.quantity}`:""}</strong>
                    <div style="font-size:0.66rem; color:var(--ink-muted);">${l(s.sellerName)} → ${l(s.buyerName)}</div>
                  </div>
                  <span class="ge-price-tag">${s.priceGold.toLocaleString()}g</span>
                </div>`}).join("")}</div>
    `;r.innerHTML=`
    <div class="ge-gold-strip">
      <span>${f("npc_exchange_clerk","px-icon-sm")} <strong>Clerk Aurelia's Grand Exchange</strong></span>
      <span style="color:var(--gold-bright); font-weight:700;">${f("coin","px-icon-xs")} ${o.gold.toLocaleString()}g</span>
    </div>
    ${A}
    ${n}
  `,ve(r,"market"),r.querySelectorAll("[data-ge-tab]").forEach(a=>{a.addEventListener("click",()=>{L("market"),t.marketTab=a.dataset.geTab,ee(r,c)})}),r.querySelectorAll("[data-ge-cat]").forEach(a=>{a.addEventListener("click",()=>{L("market"),t.marketCategoryFilter=a.dataset.geCat??"all",ee(r,c)})}),r.querySelectorAll("[data-ge-sort]").forEach(a=>{a.addEventListener("click",()=>{L("market"),t.marketSort=a.dataset.geSort??"newest",ee(r,c)})}),r.querySelector("#btn-ge-class-only")?.addEventListener("click",()=>{L("market"),t.marketClassOnly=!t.marketClassOnly,ee(r,c)});const G=a=>{a.querySelectorAll("[data-ge-buy]").forEach(s=>{s.addEventListener("click",()=>{const u=s.dataset.geBuy,e=Number(s.dataset.gePrice??0);if(u){if(e>=250&&s.dataset.confirmed!=="1"){s.dataset.confirmed="1",s.textContent=`Confirm ${e.toLocaleString()}g?`,s.classList.add("btn-danger");return}L("market"),c.send({type:"market_buy",listingId:u})}})}),a.querySelectorAll("[data-ge-cancel]").forEach(s=>{s.addEventListener("click",()=>{const u=s.dataset.geCancel;u&&(L("market"),c.send({type:"market_cancel",listingId:u}))})}),a.querySelectorAll("[data-ge-inspect]").forEach(s=>{s.addEventListener("click",()=>{const u=s.dataset.geInspect;if(!u||!$)return;const e=s.closest(".ge-listing-card")?.querySelector("button[data-ge-inspect]")??s;t.activeEquipTooltipOwner==="market"&&t.activeEquipTooltipKey===`ge-browse:${u}`?L("market"):$(u,e)})})};G(r);const v=r.querySelector("#ge-search-input");v?.addEventListener("input",()=>{t.marketSearchQuery=v.value;const a=r.querySelector("#ge-listings-wrap");a&&(a.innerHTML=F(t.marketSearchQuery),G(a))});const y=r.querySelector("#ge-bo-search");y?.addEventListener("input",()=>{t.marketBuyOrderSearch=y.value,ee(r,c);const a=r.querySelector("#ge-bo-search");a&&(a.focus(),a.setSelectionRange(a.value.length,a.value.length))});const H=r.querySelector("#ge-bo-select");H?.addEventListener("change",()=>{t.marketBuyOrderTemplateId=H.value;const a=x[H.value];a&&(t.marketBuyOrderPrice=String(a.medianUnitPrice)),ee(r,c)});const i=()=>{const a=r.querySelector("#ge-bo-qty"),s=r.querySelector("#ge-bo-price"),u=r.querySelector("#ge-bo-escrow-preview"),e=r.querySelector("#btn-ge-post-buy-order"),d=Math.max(1,Math.min(99,Math.floor(Number(a?.value)||1))),m=Math.max(1,Math.floor(Number(s?.value)||1));t.marketBuyOrderQty=d,t.marketBuyOrderPrice=s?.value??String(m);const _=d*m,T=x[t.marketBuyOrderTemplateId];u&&(u.innerHTML=`Escrow Total: <strong style="color:var(--gold-bright);">${_.toLocaleString()}g</strong>${T?` • Recent Med: ${T.medianUnitPrice.toLocaleString()}g`:""}`),e&&(e.disabled=w.length>=se||o.gold<_)};if(r.querySelector("#ge-bo-qty")?.addEventListener("input",i),r.querySelector("#ge-bo-price")?.addEventListener("input",i),r.querySelector("#btn-ge-post-buy-order")?.addEventListener("click",()=>{const a=H?.value??t.marketBuyOrderTemplateId,s=Math.max(1,Math.floor(Number(r.querySelector("#ge-bo-qty")?.value)||1)),u=Math.max(1,Math.floor(Number(r.querySelector("#ge-bo-price")?.value)||1));c.send({type:"market_place_buy_order",templateId:a,quantity:s,maxUnitPrice:u})}),r.querySelectorAll("[data-ge-cancel-order]").forEach(a=>{a.addEventListener("click",()=>{const s=a.dataset.geCancelOrder;s&&c.send({type:"market_cancel_buy_order",orderId:s})})}),r.querySelector("#btn-ge-refresh")?.addEventListener("click",()=>{c.send({type:"market_query"})}),r.querySelectorAll("[data-ge-pick]").forEach(a=>{a.addEventListener("click",()=>{const s=a.dataset.gePick,u=o.inventory.find(e=>e.id===s&&!e.locked);!u||!h||(t.activeEquipTooltipOwner==="market"&&t.activeEquipTooltipKey===`ge-sell:${s}`?L("market"):h(u,a))})}),r.querySelector("#btn-ge-claim-all")?.addEventListener("click",()=>{c.send({type:"market_claim"})}),r.querySelectorAll("[data-ge-claim]").forEach(a=>{a.addEventListener("click",()=>{const s=a.dataset.geClaim;s&&c.send({type:"market_claim",mailboxId:s})})}),t.marketTab==="sell"&&t.activeEquipTooltipOwner==="market"&&t.selectedSellItemId&&h){const a=!!document.activeElement?.closest("#equip-stat-tooltip"),s=o.inventory.find(u=>u.id===t.selectedSellItemId&&!u.locked);if(!s)L("market");else if(!a){const u=r.querySelector(`[data-ge-pick="${t.selectedSellItemId}"]`);u?h(s,u):L("market")}}else if(t.marketTab==="browse"&&t.activeEquipTooltipOwner==="market"&&t.inspectedMarketListingId&&$){const a=r.querySelector(`button[data-ge-inspect="${t.inspectedMarketListingId}"]`);a?$(t.inspectedMarketListingId,a):L("market")}}function je(r,c){const{player:o,compactPhone:B,canAssignSlayerTask:C}=c,k=o.skills.slayer??{level:1,xp:0,xpToNext:100},b=Math.min(100,Math.round(k.xp/Math.max(1,k.xpToNext)*100)),S=o.slayerPoints??0,I=o.slayerStreak??0,w=o.slayerCompletedTotal??0,q=o.slayerBlockedMonsters??[],N=new Set(o.slayerUnlocks??[]),x=o.slayerTask??null,P=o.equipment.helm?.templateId,p=P==="slayer_helm_obsidian"?{name:"Obsidian Slayer Helm",bonus:"+22% DMG & +14% CRIT"}:P==="slayer_helm_imbued"?{name:"Imbued Slayer Warhelm",bonus:"+18% DMG & +12% CRIT"}:P==="slayer_helm"?{name:"Black Slayer Helm",bonus:"+15% DMG & +10% CRIT"}:null,A=c.getNpcSpriteUrl("npc_slayer"),$=I%10===9?"Next task: 5× Streak Bonus!":I%5===4?"Next task: 3× Streak Bonus!":"5th task = 3× • 10th task = 5× Pts";let F="";if(x){const v=Math.min(100,Math.round(x.killed/Math.max(1,x.required)*100)),y=Math.max(0,x.required-x.killed);F=`
      <div class="slayer-task-card is-active">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">${x.isBossTask?"BOSS SLAYER CONTRACT • 2× PTS":"ACTIVE SLAYER CONTRACT"}${x.extended?" • EXTENDED":""}</span>
            <strong class="slayer-task-title">${f(x.isBossTask?"crown":"npc_slayer_master","px-icon-sm")} Slay ${x.required} ${l(x.monsterName)}</strong>
            <div class="slayer-task-zone">Hunting Ground: <strong>${l(x.zoneName)}</strong> • ${y} remaining</div>
          </div>
          <span class="slayer-count-pill">${x.killed} / ${x.required}</span>
        </div>
        <div class="skill-xp-track" style="margin:6px 0;">
          <div class="skill-xp-fill" style="width:${v}%; background: linear-gradient(90deg, #e11d48, #fb7185);"></div>
        </div>
        ${p?`<div class="slayer-helm-active-note">${f("sword_cross","px-icon-xs")} ${l(p.name)} Active: <strong>${l(p.bonus)}</strong> against ${l(x.monsterName)}!</div>`:N.has("slayer_helm")||N.has("imbued_slayer_helm")||N.has("obsidian_slayer_helm")?'<div class="slayer-helm-hint-note">Tip: Equip your Slayer Helm for bonus damage &amp; crit on this task.</div>':""}
        <div class="item-actions" style="margin-top:6px;">
          <button
            type="button"
            class="btn-secondary btn-xs"
            id="btn-slayer-skip"
            ${!C||S<he?"disabled":""}
            title="${C?"Reroll task without breaking your streak":"Talk to Vex the Slayer Master in Valenhold Haven to skip and receive a new task"}"
          >
            ${C?`Skip Task (${he} pts)`:"Skip Task (Talk to Vex)"}
          </button>
          <button type="button" class="btn-danger btn-xs" id="btn-slayer-block" ${S<fe||q.length>=ke?"disabled":""} title="Permanently block this monster from future assignments">
            Block Monster (${fe} pts)
          </button>
        </div>
      </div>`}else F=`
      <div class="slayer-task-card is-empty">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">NO ACTIVE CONTRACT</span>
            <strong class="slayer-task-title">${C?"Ready for your next hunt?":"Visit Vex the Slayer Master"}</strong>
            <div class="slayer-task-zone">${C?"Vex assigns monsters scaled to your Hero &amp; Slayer level.":"Speak with Vex the Slayer Master in Valenhold Haven to start a new Slayer task."}</div>
          </div>
          ${C?'<button type="button" class="btn-primary" id="btn-slayer-assign">Get Slayer Task</button>':`<span class="slayer-npc-required-pill" title="Talk to Vex the Slayer Master in Valenhold Haven to get tasks">${f("npc_slayer_master","px-icon-xs")} Talk to Vex in Valenhold</span>`}
        </div>
      </div>`;const n=q.length>0?`
        <div class="slayer-block-bar">
          <span class="section-heading" style="margin:0;">Blocked List (${q.length}/${ke})</span>
          <div class="slayer-block-chips">
            ${q.map(v=>{const y=Le[v]?.name??v;return`<button type="button" class="slayer-block-chip" data-slayer-unblock="${v}" title="Click to unblock ${l(y)}">${l(y)} ✕</button>`}).join("")}
          </div>
        </div>`:"",h=Be.map(v=>{const y=N.has(v.id);return`
      <div class="slayer-unlock-card${y?" is-owned":""}">
        <div class="slayer-unlock-top">
          <div>
            <strong>${l(v.name)}</strong>
            <span class="slayer-unlock-badge">${l(v.badge)}</span>
          </div>
          ${y?'<span class="diary-claimed-tag">Unlocked ✓</span>':`<button type="button" class="btn-primary btn-xs" data-slayer-unlock="${v.id}" ${S<v.cost?"disabled":""}>Unlock (${v.cost} pts)</button>`}
        </div>
        ${B?"":`<div class="item-stats-line">${l(v.description)}</div>`}
      </div>`}).join(""),G=Re.map(v=>{const y=X[v.templateId];if(!y)return"";const H=y.defaultRarity??(v.templateId==="safe_charm"?"rare":"uncommon"),i=R[H],a=!!(v.requiresUnlock&&!N.has(v.requiresUnlock)),s=!a&&S>=v.pointCost,u=y.kind==="equipment"&&y.slot&&y.baseStats?ne(o,y.baseStats,y.slot,B):"";return`
      <div class="item-card item-card-with-sprite" style="border-color:${i.color}55;">
        ${te(v.templateId,H,{compact:!0,viewerClassId:o.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${i.color}">${l(y.name)}</span>
            <span class="item-card-pills">
              ${K(y,o)}
              <span class="item-rarity-pill" style="color:#fb7185;">${v.pointCost} Pts</span>
            </span>
          </div>
          <div class="item-stats-line">${l(v.note)}</div>
          ${u}
          <div class="item-actions">
            <button type="button" class="btn-secondary btn-xs" data-slayer-buy="${v.templateId}" ${s?"":"disabled"}>
              ${a?`${f("lock","px-icon-xs")} Unlock Mastery First`:`Redeem (${v.pointCost} pts)`}
            </button>
          </div>
        </div>
      </div>`}).join("");r.innerHTML=`
    <div class="slayer-hero-banner">
      ${A?`<img src="${A}" alt="Vex" class="slayer-vex-portrait" draggable="false" />`:""}
      <div class="slayer-hero-meta">
        <div class="slayer-hero-top">
          <strong>Slayer Lv.${k.level}</strong>
          <span class="slayer-pts-pill">${f("npc_slayer_master","px-icon-xs")} ${S} Slayer Pts</span>
        </div>
        <div class="skill-xp-track" style="margin:3px 0;">
          <div class="skill-xp-fill" style="width:${b}%; background: linear-gradient(90deg, #be123c, #fb7185);"></div>
        </div>
        <div class="slayer-stats-sub">
          <span>XP ${k.xp}/${k.xpToNext}</span>
          <span>•</span>
          <span>Streak: <strong>${I}</strong></span>
          <span>•</span>
          <span>Done: <strong>${w}</strong></span>
        </div>
        ${B?"":`<div class="slayer-milestone-hint">${$}</div>`}
      </div>
    </div>

    ${F}
    ${n}

    <div>
      <h3 class="section-heading">Slayer Mastery Unlocks</h3>
      <div style="display:flex; flex-direction:column; gap:6px;">${h}</div>
    </div>

    <div>
      <h3 class="section-heading">Vex's Slayer Point Rewards</h3>
      <div style="display:flex; flex-direction:column; gap:7px;">${G}</div>
    </div>
  `,r.querySelector("#btn-slayer-assign")?.addEventListener("click",()=>{c.send({type:"slayer_assign_task"})}),r.querySelector("#btn-slayer-skip")?.addEventListener("click",()=>{c.send({type:"slayer_skip_task"})}),r.querySelector("#btn-slayer-block")?.addEventListener("click",()=>{c.send({type:"slayer_block_task"})}),r.querySelectorAll("[data-slayer-unblock]").forEach(v=>{v.addEventListener("click",()=>{const y=v.dataset.slayerUnblock;y&&c.send({type:"slayer_unblock_monster",monsterTemplateId:y})})}),r.querySelectorAll("[data-slayer-unlock]").forEach(v=>{v.addEventListener("click",()=>{const y=v.dataset.slayerUnlock;y&&c.send({type:"slayer_buy_unlock",unlockId:y})})}),r.querySelectorAll("[data-slayer-buy]").forEach(v=>{v.addEventListener("click",()=>{const y=v.dataset.slayerBuy;y&&c.send({type:"slayer_buy_reward",templateId:y})})})}function Qe(r,c){const{player:o,parties:B,serverNow:C,worldBoss:k,miniEvent:b}=c,S=new Set(o.discoveredZones??["valenhold"]);S.add("valenhold"),J[o.zoneId]&&S.add(o.zoneId);const I=o.partyId?B.find(i=>i.id===o.partyId)??null:null,w=new Map;if(I)for(const i of I.members){if(i.id===o.id)continue;const a=w.get(i.zoneId)??[];a.push(i.name),w.set(i.zoneId,a)}const q=o.slayerTask&&o.slayerTask.killed<o.slayerTask.required?o.slayerTask.zoneId:null,N=k&&(k.state==="active"||k.state==="upcoming")?k.zoneId:null,x=b&&b.state==="active"?b.zoneId:null,P=Math.max(0,Math.ceil(((o.homeTeleportReadyAt??0)-C)/1e3)),p=Math.max(0,Math.ceil(((o.fastTravelReadyAt??0)-C)/1e3)),A=o.inventory.find(i=>i.templateId==="town_return_scroll"),$=Oe(o,"town_return_scroll"),n=o.zoneId.startsWith("valenhold_")?"valenhold":o.zoneId,h=!J[n],G=(i,a)=>{const s=J[i];if(!s)return;t.selectedWorldMapZoneId=i;const u=S.has(s.id),e=!!(s.requiresQuestUnlock&&!xe(o,s.requiresQuestUnlock)),d=o.zoneId===s.id,m=n==="valenhold"?0:Ue,_=!h&&!d&&u&&!e&&p===0&&(m===0||o.gold>=m);let T=l(`Fast Travel (${m===0?"Free":`${m}g`})`);h?T="Exit Dungeon First":d?T="Current Zone":e?T=`${f("lock","px-icon-xs")} Quest Sealed`:u?p>0&&(T=`Waystone (${p}s)`):T="Walk Here Once to Unlock";const U=w.get(s.id)??[];let O="";if(k&&k.zoneId===s.id)if(k.state==="active"){const M=Math.max(0,Math.ceil((k.expiresAt-C)/1e3)),Y=Math.max(0,Math.min(100,Math.round(k.hp/Math.max(1,k.maxHp)*100)));O=`<div class="wm-wb-callout is-active">${f("crown","px-icon-sm")} <strong>WORLD BOSS LIVE:</strong> ${l(k.bossName)} (Lv.${k.level}) • ${Y}% HP • ${Math.floor(M/60)}m ${M%60}s left</div>`}else if(k.state==="upcoming"){const M=Math.max(0,Math.ceil((k.startsAt-C)/1e3));O=`<div class="wm-wb-callout">${f("crown","px-icon-sm")} <strong>WORLD BOSS ARRIVING IN ${M}s:</strong> ${l(k.bossName)} (Lv.${k.level})</div>`}else{const M=Math.max(0,Math.ceil((k.nextSpawnAt-C)/1e3)),Y=Math.floor(M/60),z=M%60;O=`<div class="wm-wb-callout" style="opacity:0.85;">${f("crown","px-icon-sm")} Next World Boss: <strong>${l(k.bossName)}</strong> in ${Y}m ${String(z).padStart(2,"0")}s</div>`}let Z="";if(b&&b.state==="active"&&b.zoneId===s.id){const M=Math.max(0,Math.ceil((b.endsAt-C)/1e3));Z=`<div class="wm-event-callout" style="border-color:${b.accentColor}88;">${f($e(b.skill),"px-icon-sm")} <strong style="color:${b.accentColor};">${l(b.name)} LIVE:</strong> +${b.bonusXpPct}% ${l(b.skill.toUpperCase())} XP • ${Math.floor(M/60)}m ${String(M%60).padStart(2,"0")}s left</div>`}const g=c.activeWaypointZoneId===s.id,E=c.onSetWaypoint&&!d?`<button type="button" class="btn-secondary btn-xs" id="btn-set-waypoint">${g?"✕ Clear Waypoint":"✦ Set Waypoint"}</button>`:"",D=`
      <div class="equip-tooltip-title-row">
        <strong style="color:${s.accentColor}; font-size:0.84rem;">${l(s.name)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="equip-tooltip-badges">
        <span class="item-rarity-pill">${l(s.levelLabel)}</span>
        ${d?'<span class="item-rarity-pill" style="color:#6ee787;">You Are Here</span>':""}
        ${g?'<span class="item-rarity-pill" style="color:#38bdf8; border-color:rgba(56,189,248,0.55);">✦ Waypoint</span>':""}
      </div>
      <div class="equip-tooltip-stats">${l(s.subtitle)}</div>
      <div class="worldmap-activities" style="margin:2px 0;">
        ${s.activities.map(M=>`<span class="worldmap-act-chip">${l(M)}</span>`).join("")}
      </div>
      ${O}
      ${Z}
      ${U.length>0?`<div style="font-size:0.68rem; color:#6ee787;">Party Allies Here: <strong>${l(U.join(", "))}</strong></div>`:""}
      ${q===s.id&&o.slayerTask?`<div style="font-size:0.68rem; color:#fda4af;">${f("npc_slayer_master","px-icon-xs")} Active Slayer Target: <strong>${l(o.slayerTask.monsterName)} (${o.slayerTask.killed}/${o.slayerTask.required})</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${E}
        <button type="button" class="btn-primary btn-xs" id="btn-fast-travel" ${_?"":"disabled"}>
          ${T}
        </button>
      </div>`;de({owner:"world_map",key:`worldmap:${i}`,anchorEl:a,html:D,borderColor:s.accentColor,preferredSide:"right",wide:!0,ariaLabel:s.name,bindEvents:M=>{M.querySelector("[data-close-tt]")?.addEventListener("click",()=>{L("world_map")}),M.querySelector("#btn-set-waypoint")?.addEventListener("click",()=>{L("world_map"),c.onSetWaypoint?.(g?null:s.id)}),M.querySelector("#btn-fast-travel")?.addEventListener("click",()=>{L("world_map"),c.send({type:"fast_travel",targetZoneId:s.id})})}})},v=Ne.map(([i,a])=>{const s=J[i],u=J[a];if(!s||!u)return"";const e=S.has(i)&&S.has(a);return`<line x1="${s.mapX}%" y1="${s.mapY}%" x2="${u.mapX}%" y2="${u.mapY}%" stroke="${e?"rgba(229, 190, 106, 0.58)":"rgba(130, 114, 90, 0.28)"}" stroke-width="${e?2.2:1.5}" stroke-dasharray="${e?"5 4":"3 5"}" />`}).join(""),y=Se.map(i=>{const a=n===i.id,s=t.activeEquipTooltipOwner==="world_map"&&t.selectedWorldMapZoneId===i.id,u=S.has(i.id),e=!!(i.requiresQuestUnlock&&!xe(o,i.requiresQuestUnlock)),d=w.get(i.id)??[],m=q===i.id,_=N===i.id,T=x===i.id,U=c.activeWaypointZoneId===i.id;let O="";const Z=He[i.id];if(Z){let E=!1,D=!1;for(const M of Z.npcs){const Y=ze(o,M.id);Y==="turnin"?E=!0:Y==="available"&&(D=!0)}E?O='<span class="wm-badge wm-badge-turnin" title="Quest Turn-In Ready">?</span>':D&&(O='<span class="wm-badge wm-badge-quest" title="Quest Available">!</span>')}const g=[U?'<span class="wm-badge wm-badge-waypoint" title="Active Compass Waypoint">✦</span>':"",_?`<span class="wm-badge wm-badge-wb" title="World Boss: ${l(k.bossName)} (${k.state==="active"?"LIVE!":"Spawning soon"})">${f("crown","px-icon-xs")}</span>`:"",T?`<span class="wm-badge wm-badge-event" title="World Event: ${l(b.name)} (+${b.bonusXpPct}% ${l(b.skill.toUpperCase())} XP)">${f($e(b.skill),"px-icon-xs")}</span>`:"",a?'<span class="wm-badge wm-badge-you" title="You are here">YOU</span>':"",d.length>0?`<span class="wm-badge wm-badge-party" title="Party: ${l(d.join(", "))}">P×${d.length}</span>`:"",m?`<span class="wm-badge wm-badge-slayer" title="Active Slayer Task Zone">${f("npc_slayer_master","px-icon-xs")}</span>`:"",O].filter(Boolean).join("");return`
      <button
        type="button"
        class="worldmap-node${s?" is-selected":""}${a?" is-current":""}${U?" is-waypoint":""}${_?" is-wb-zone":""}${T?" is-event-zone":""}${!u||e?" is-undiscovered":""}"
        data-map-zone="${i.id}"
        data-tt-anchor="1"
        data-tt-owner="world_map"
        style="left:${i.mapX}%; top:${i.mapY}%; --zone-accent:${i.accentColor};"
        title="${l(i.name)} — ${l(i.levelLabel)}"
      >
        ${g?`<span class="worldmap-node-badges">${g}</span>`:""}
        <span class="worldmap-node-name">${e?`${f("lock","px-icon-xs")} `:u?"":"? "}${l(i.shortName)}</span>
        <span class="worldmap-node-lvl">${l(i.levelLabel)}</span>
      </button>`}).join(""),H=c.activeWaypointZoneId?J[c.activeWaypointZoneId]:null;if(r.innerHTML=`
    <div class="worldmap-top-bar">
      <button type="button" class="btn-primary btn-xs" id="btn-home-teleport" ${h||P>0||o.zoneId==="valenhold"?"disabled":""}>
        ${o.zoneId==="valenhold"?"In Valenhold ✓":P>0?`Home Teleport (${P}s)`:`${f("sparkle","px-icon-xs")} Home Teleport (Free)`}
      </button>
      ${H?`<button type="button" class="btn-secondary btn-xs wm-wp-clear-btn" id="btn-clear-waypoint" title="Clear active compass waypoint">✦ ${l(H.shortName)} ✕</button>`:""}
      ${A&&$>0?`<button type="button" class="btn-secondary btn-xs" id="btn-use-return-scroll" ${h||o.zoneId==="valenhold"?"disabled":""}>${f("scroll","px-icon-xs")} Return Scroll (×${$})</button>`:`<span style="font-size:0.68rem; color:var(--ink-muted);">Waystones: ${S.size}/${Se.length} • Tap a zone for Waypoint or Fast Travel</span>`}
    </div>

    <div class="worldmap-scroll-wrap">
      <div class="worldmap-canvas" role="region" aria-label="Realm of Lutik World Map">
        <svg class="worldmap-edges-svg" aria-hidden="true">${v}</svg>
        ${y}
      </div>
    </div>
  `,ve(r,"world_map"),r.querySelectorAll("[data-map-zone]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.mapZone??"valenhold";t.activeEquipTooltipOwner==="world_map"&&t.activeEquipTooltipKey===`worldmap:${a}`?L("world_map"):G(a,i)})}),r.querySelector("#btn-home-teleport")?.addEventListener("click",()=>{L("world_map"),c.send({type:"home_teleport"})}),r.querySelector("#btn-clear-waypoint")?.addEventListener("click",()=>{c.onSetWaypoint?.(null)}),r.querySelector("#btn-use-return-scroll")?.addEventListener("click",()=>{A&&(L("world_map"),c.send({type:"use_item",itemId:A.id}))}),t.pendingFocusWorldMapTooltip&&t.selectedWorldMapZoneId){const i=t.selectedWorldMapZoneId;t.pendingFocusWorldMapTooltip=!1,requestAnimationFrame(()=>{const a=r.querySelector(`[data-map-zone="${i}"]`);a&&a.isConnected&&G(i,a)})}else if(t.activeEquipTooltipOwner==="world_map"&&t.selectedWorldMapZoneId){const i=r.querySelector(`[data-map-zone="${t.selectedWorldMapZoneId}"]`);i?G(t.selectedWorldMapZoneId,i):L("world_map")}}function Ve(r,c){const{player:o,petsTab:B}=c,C=new Set(o.ownedPets??[]),k=new Set(o.ownedMounts??[]),b=o.activePetId??null,S=o.activeMountId??null,I=o.selectedMountId??o.ownedMounts?.[0]??null,w=`
    <div class="ge-gold-strip" style="margin-bottom:6px;">
      <span>${f("npc_pet_keeper","px-icon-sm")} <strong>Keeper Willow's Pet Sanctuary</strong> — Companions &amp; Royal Stables</span>
    </div>
    <div class="talents-tabs" role="tablist" aria-label="Pets and Mounts Tabs">
      <button type="button" role="tab" class="talents-tab-btn${B==="pets"?" active":""}" data-pets-tab="pets" id="tab-pets-list">
        Pets (${C.size}/${me.length})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${B==="mounts"?" active":""}" data-pets-tab="mounts" id="tab-mounts-list">
        Mounts (${k.size}/${ye.length})${S?' <span class="tab-badge tab-badge-gold">RIDING</span>':""}
      </button>
    </div>
  `;if(B==="mounts"){const n=S?ge[S]:null,h=I?ge[I]:null,G=n??h??ge.meadow_pony,y=n?`
        <div class="pet-active-banner" style="border-color:${n.accentColor}99;">
          <div class="pet-portrait-box mount-portrait-box" style="border-color:${n.accentColor};">
            <img src="${oe(n.id)}" alt="${l(n.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div style="flex:1; min-width:0;">
            <strong style="color:${n.accentColor}; font-size:0.84rem;">★ Riding: ${l(n.name)} (+${Math.round(n.speedBonus*100)}% SPD)</strong>
            <div style="font-size:0.69rem; color:var(--ink-muted);">Ride or dismount anytime via <strong>☰ Menu → Mount</strong> or <strong>V</strong>! Combat is disabled while riding.</div>
          </div>
          <button type="button" class="btn-secondary btn-xs" id="btn-mount-dismount">Dismount</button>
        </div>`:!!(n||h)&&h?`
          <div class="pet-active-banner" style="border-color:${h.accentColor}66;">
            <div class="pet-portrait-box mount-portrait-box" style="border-color:${h.accentColor};">
              <img src="${oe(h.id)}" alt="${l(h.name)}" class="mount-portrait-img" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:${h.accentColor}; font-size:0.84rem;">Ready Steed: ${l(h.name)} (+${Math.round(h.speedBonus*100)}% SPD)</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Summon anytime from <strong>☰ Menu → Mount</strong> or press <strong>V</strong>. Visit Keeper Willow here to adopt or swap steeds.</div>
            </div>
            <button type="button" class="btn-primary btn-xs" id="btn-mount-ride-selected">Mount (V)</button>
          </div>`:`
          <div class="pet-active-banner">
            <div class="pet-portrait-box mount-portrait-box">
              <img src="${oe(G.id)}" alt="Mount" class="mount-portrait-img" style="opacity:0.45;" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:var(--gold-bright); font-size:0.84rem;">Collectible Realm Mounts</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Adopt a Valenhold Meadow Pony (250g) or earn rare mounts from Diaries, Slayer, Bosses &amp; Rifts! Boosts speed (+30%–50%), no attacking while mounted.</div>
            </div>
          </div>`,H=ye.map(i=>{const a=k.has(i.id),s=S===i.id,u=I===i.id,e=R[i.rarity],d=Math.round(i.speedBonus*100);let m="";return s?m='<button type="button" class="btn-secondary btn-xs" data-mount-dismount="1">Dismount</button>':a?m=`
          <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn-primary btn-xs" data-mount-ride="${i.id}">Ride (+${d}%)</button>
            ${u?'<span class="diary-claimed-tag">Default ✓</span>':`<button type="button" class="btn-secondary btn-xs" data-mount-select="${i.id}">Set Default</button>`}
          </div>`:i.adoptCostGold?m=`<button type="button" class="btn-primary btn-xs" data-mount-adopt="${i.id}" ${o.gold<i.adoptCostGold?"disabled":""}>Adopt (${i.adoptCostGold}g)</button>`:m=`<span style="font-size:0.64rem; color:var(--ink-muted);">${f("lock","px-icon-xs")} ${l(i.sourceLabel)}</span>`,`
        <div class="pet-card mount-card${s?" is-active":""}${a?"":" is-locked"}" style="border-color:${s?"#facc15":a?`${i.accentColor}77`:"rgba(130, 114, 90, 0.36)"};">
          <div class="pet-portrait-box mount-portrait-box" style="width:48px; height:42px; border-color:${a?i.accentColor:"rgba(130,114,90,0.4)"};">
            <img src="${oe(i.id)}" alt="${l(i.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div class="pet-card-body">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:4px; flex-wrap:wrap;">
              <strong style="font-size:0.78rem; color:${a?i.accentColor:"var(--ink)"};">${l(i.name)}</strong>
              <div style="display:flex; gap:4px; align-items:center;">
                <span class="mount-speed-pill">+${d}% SPD</span>
                <span class="item-rarity-pill" style="color:${e.color};">${e.label}</span>
              </div>
            </div>
            <div style="font-size:0.65rem; color:var(--ink-muted);">${l(i.tagline)}</div>
            <div style="margin-top:4px;">${m}</div>
          </div>
        </div>`}).join("");r.innerHTML=`
      ${w}
      ${y}
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">Royal Stable (${k.size} / ${ye.length})</h3>
          <span class="gold-pill">${o.gold}g</span>
        </div>
        <div class="pet-grid">${H}</div>
      </div>
    `,r.querySelectorAll("[data-pets-tab]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.petsTab;a&&c.onSetPetsTab(a)})}),r.querySelector("#btn-mount-dismount")?.addEventListener("click",()=>{c.send({type:"mount_toggle",mountId:null})}),r.querySelector("#btn-mount-ride-selected")?.addEventListener("click",()=>{c.send({type:"mount_toggle"})}),r.querySelectorAll("[data-mount-dismount]").forEach(i=>{i.addEventListener("click",()=>c.send({type:"mount_toggle",mountId:null}))}),r.querySelectorAll("[data-mount-ride]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.mountRide;a&&c.send({type:"mount_toggle",mountId:a})})}),r.querySelectorAll("[data-mount-select]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.mountSelect;a&&c.send({type:"mount_select",mountId:a})})}),r.querySelectorAll("[data-mount-adopt]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.mountAdopt;a&&c.send({type:"mount_adopt",mountId:a})})});return}const q=b?Ae[b]:null,N=o.petAutoLoot!==!1,x=o.petAutoFeedThreshold??35,[P]=Pe(o),p=X[P]?.name??P,A=q?`
      <div class="pet-active-banner" style="border-color:${q.accentColor}88;">
        <div class="pet-portrait-box" style="border-color:${q.accentColor};">
          <img src="${pe(q.id)}" alt="${l(q.name)}" class="pet-portrait-img" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:${q.accentColor}; font-size:0.86rem;">★ Active Companion: ${l(q.name)}</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">${l(q.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${f("sparkle","px-icon-xs")} ${l(q.perk.summary)}</span></div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-pet-dismiss">Dismiss</button>
      </div>`:`
      <div class="pet-active-banner">
        <div class="pet-portrait-box">
          <img src="${pe("valen_pup")}" alt="Pet" class="pet-portrait-img" style="opacity:0.45;" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:var(--gold-bright); font-size:0.84rem;">No Active Follower Pet</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">Adopt a Valenhold Sanctuary dog or cat below, or hunt rare trophy pets for Auto-Loot, Auto-Feed &amp; passive perks!</div>
        </div>
      </div>`,$=Ge.map(n=>`<button type="button" class="settings-preset-btn${x===n?" active":""}" data-pet-feed="${n}">${n===0?"Off":`≤ ${n}% HP`}</button>`).join(""),F=me.map(n=>{const h=C.has(n.id),G=b===n.id,v=R[n.rarity];let y="";G?y='<span class="diary-claimed-tag">Following ✓</span>':h?y=`<button type="button" class="btn-primary btn-xs" data-pet-summon="${n.id}">Summon</button>`:n.adoptCostGold?y=`<button type="button" class="btn-primary btn-xs" data-pet-adopt="${n.id}" ${o.gold<n.adoptCostGold?"disabled":""}>Adopt (${n.adoptCostGold}g)</button>`:y=`<span style="font-size:0.64rem; color:var(--ink-muted);">${f("lock","px-icon-xs")} ${l(n.sourceLabel)}</span>`;const H=!h&&!n.adoptCostGold;return`
      <div class="pet-card${G?" is-active":""}${H?" is-locked":""}" style="border-color:${G?"#facc15":h?`${n.accentColor}77`:n.adoptCostGold?`${n.accentColor}55`:"rgba(130, 114, 90, 0.36)"};">
        <div class="pet-portrait-box" style="width:42px; height:42px; border-color:${h||n.adoptCostGold?n.accentColor:"rgba(130,114,90,0.4)"};">
          <img src="${pe(n.id)}" alt="${l(n.name)}" class="pet-portrait-img" style="width:32px; height:32px;" draggable="false" />
        </div>
        <div class="pet-card-body">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:4px;">
            <strong style="font-size:0.78rem; color:${h||n.adoptCostGold?n.accentColor:"var(--ink)"};">${l(n.name)}</strong>
            <span class="item-rarity-pill" style="color:${v.color};">${v.label}</span>
          </div>
          <div style="font-size:0.65rem; color:var(--ink-muted);">${l(n.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${f("sparkle","px-icon-xs")} ${l(n.perk.summary)}</span></div>
          <div style="margin-top:4px;">${y}</div>
        </div>
      </div>`}).join("");r.innerHTML=`
    ${w}
    ${A}

    <div class="pet-perks-card">
      <div class="settings-toggle-row" style="padding:0; border:none;">
        <div class="settings-toggle-info">
          <strong>Companion Auto-Loot</strong>
          <span class="settings-toggle-desc">Summoned pet automatically sweeps nearby coins &amp; loot within 3.2 tiles.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Pet Auto-Loot">
          <input id="toggle-pet-autoloot" type="checkbox" ${N?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="pet-threshold-row">
        <div class="settings-toggle-info">
          <strong>Auto-Feed (Q Slot: ${l(p)})</strong>
          <span class="settings-toggle-desc">Automatically feeds your Q-slot healing potion/food below HP%.</span>
        </div>
        <div class="settings-size-presets" style="margin:0;">${$}</div>
      </div>
    </div>

    <div>
      <div class="bag-section-bar">
        <h3 class="section-heading" style="margin:0;">Follower Menagerie (${C.size} / ${me.length})</h3>
        <span class="gold-pill">${o.gold}g</span>
      </div>
      <div class="pet-grid">${F}</div>
    </div>
  `,r.querySelectorAll("[data-pets-tab]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.petsTab;h&&c.onSetPetsTab(h)})}),r.querySelector("#btn-pet-dismiss")?.addEventListener("click",()=>{c.send({type:"pet_set_active",petId:null})}),r.querySelector("#toggle-pet-autoloot")?.addEventListener("change",n=>{c.send({type:"pet_set_settings",autoLoot:n.currentTarget.checked})}),r.querySelectorAll("[data-pet-feed]").forEach(n=>{n.addEventListener("click",()=>{c.send({type:"pet_set_settings",autoFeedThreshold:Number(n.dataset.petFeed)})})}),r.querySelectorAll("[data-pet-adopt]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.petAdopt;h&&c.send({type:"pet_adopt",petId:h})})}),r.querySelectorAll("[data-pet-summon]").forEach(n=>{n.addEventListener("click",()=>{const h=n.dataset.petSummon;h&&c.send({type:"pet_set_active",petId:h})})})}export{re as renderCodex,ee as renderMarket,Ve as renderPets,je as renderSlayer,Qe as renderWorldMap};
