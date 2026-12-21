import{t as f,G as ie,H as ue,s as ne}from"./sprites-D-vA4xwN.js";import{m as t,o as s,F as he,d as I,z as ce,v as le,A as X,I as fe,B as Me,H as pe,y as me,J as _e,K as Ee,C as Ce}from"./modals-BQo_of0S.js";import{cV as Pe,cW as Ae,I as J,cX as re,cY as Be,c4 as ye,c3 as ge,y as be,R as H,aZ as Re,ci as Oe,cZ as ke,c_ as Se,c$ as xe,bL as Ie,cL as Ne,cQ as He,e as se,aG as ze,f as Ge,bG as Ue,W as De,d0 as we,u as qe,Z as ve,x as We,a4 as $e,d1 as oe,d2 as Ze,h as je,d3 as Qe,bk as Fe,d4 as Le}from"./shared-DZmtqahL.js";function de(i,p){const o=Pe(p.player),B=`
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
  `;if(t.codexTab==="bestiary"){const g=Ae(p.player),S=[{id:"all",label:"All"},{id:"meadows",label:"Meadows"},{id:"briarwood_thicket",label:"Briarwood"},{id:"goblin_outpost",label:"Goblin Camp"},{id:"sunken_catacombs",label:"Catacombs"},{id:"ruins",label:"Ruins"},{id:"ashen_citadel",label:"Citadel"},{id:"sunscorched_dunes",label:"Dunes"},{id:"mirage_canyon",label:"Mirage"},{id:"frostpeak_summit",label:"Frostpeak"},{id:"glacier_ridge",label:"Glacier"},{id:"obsidian_caldera",label:"Caldera"},{id:"caldera_core",label:"Core"},{id:"pq",label:"Dungeons"},{id:"world_boss",label:"World Boss"}],C=t.bestiarySearch.trim().toLowerCase(),q=g.filter(c=>t.bestiaryZoneFilter!=="all"&&c.primaryZoneTag!==t.bestiaryZoneFilter?!1:!C||c.name.toLowerCase().includes(C)||c.zoneLabel.toLowerCase().includes(C)?!0:c.drops.some(_=>(J[_.templateId]?.name??_.name).toLowerCase().includes(C))),L=(c,_)=>{const b=g.find(u=>u.templateId===c);if(!b)return;t.selectedBestiaryId=c;const j=p.getMonsterIconUrl(b.sprite),d=b.bonus.nextKills,h=d?Math.min(100,Math.round(b.kills/d*100)):100,F=b.drops.map(u=>{const N=H[u.rarity].color,v=ne(u.templateId),l=!b.discovered&&u.rarity!=="common",n=Me(u.templateId);return`
            <span class="codex-drop-pill" style="border-color:${N}55;" title="${s(l?"Defeat this monster once to reveal rare drop details":`${u.name} (${n.label}) — ${u.chancePct}% drop rate (${H[u.rarity].label}+)`)}">
              <img src="${v}" alt="" class="codex-drop-icon${l?" is-mystery":""}" draggable="false" />
              <span>${l?"???":s(u.name)} <strong style="color:${N}">${u.chancePct}%</strong>${u.obtainedBefore?" ✓":""}</span>
              ${l?"":X(u.templateId,p.player,{mini:!0})}
            </span>`}).join(""),$=`
        <div class="equip-tooltip-head" style="align-items:flex-start;">
          <div class="bestiary-detail-avatar" style="width:44px; height:44px; flex-shrink:0;">
            <img src="${j}" alt="${s(b.name)}" class="bestiary-detail-sprite${b.discovered?"":" is-mystery"}" draggable="false" />
          </div>
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:var(--gold-bright);">${s(b.name)}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="lvl-tag">Lv.${b.level}</span>
              <span class="bestiary-style-pill">${s(b.combatStyle)}</span>
            </div>
          </div>
        </div>
        <div class="equip-tooltip-stats">
          ${f("pin","px-icon-xs")} ${s(b.zoneLabel)} • ${f("heart","px-icon-xs")} ${b.maxHp} HP • ${f("sword_cross","px-icon-xs")} ${b.attack} ATK • ${f("shield","px-icon-xs")} ${b.defense} DEF • ${f("coin","px-icon-xs")} ${b.goldMin}–${b.goldMax}g • ${f("sparkle","px-icon-xs")} ${b.xpReward} XP
        </div>
        <div class="bestiary-mastery-row" style="font-size:0.66rem;">
          <span>Mastery: <strong style="color:var(--gold-bright);">${s(b.bonus.tierLabel)}</strong> (${b.kills}${d?` / ${d}`:" MAX"})</span>
          <span style="color:#86efac;">${b.bonus.tier>0?`+${Math.round((b.bonus.goldMult-1)*100)}% Gold${b.bonus.dropMult>1?` • +${Math.round((b.bonus.dropMult-1)*100)}% Drops`:""}`:"10 → +3% Gold • 25 → +5% Drops"}</span>
        </div>
        <div class="skill-xp-track" style="margin:2px 0 4px;"><div class="skill-xp-fill" style="width:${h}%; background:linear-gradient(90deg,#f59e0b,#fde047);"></div></div>
        <div class="bestiary-drops-wrap" style="margin-top:2px;">
          <div class="item-stats-line" style="font-weight:700; color:var(--gold-bright); margin-bottom:4px;">Drop Table (${b.drops.length} entries)</div>
          <div class="codex-drop-list">${F||'<span style="color:var(--ink-muted)">Gold coins only</span>'}</div>
        </div>`;pe({owner:"codex",key:`bestiary:${c}`,anchorEl:_,html:$,borderColor:"#e5b864",preferredSide:"right",wide:!0,ariaLabel:b.name,bindEvents:u=>{u.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("codex")})}})},G=S.map(c=>`<button type="button" class="bestiary-filter-chip${t.bestiaryZoneFilter===c.id?" active":""}" data-bestiary-zone="${c.id}">${c.label}</button>`).join(""),w=q.length===0?`<p style="color:var(--ink-muted); font-size:0.76rem; grid-column:1 / -1; margin:8px 0;">No monsters or drops match "${s(t.bestiarySearch)}".</p>`:q.map(c=>{const _=p.getMonsterIconUrl(c.sprite),b=t.activeEquipTooltipOwner==="codex"&&t.selectedBestiaryId===c.templateId,j="★".repeat(c.bonus.tier)+"☆".repeat(Math.max(0,3-c.bonus.tier));return`
                <button
                  type="button"
                  class="bestiary-icon-card${b?" is-selected":""}${c.discovered?"":" is-undiscovered"}"
                  data-bestiary-id="${c.templateId}"
                  data-tt-anchor="1"
                  data-tt-owner="codex"
                  title="${s(c.discovered?`${c.name} (Lv.${c.level}) • ${c.kills} slain • ${c.bonus.tierLabel}`:`${c.name} (Lv.${c.level}) • Defeat 1 to unlock full intel`)}"
                >
                  <img src="${_}" alt="${s(c.name)}" class="bestiary-sprite-img" draggable="false" />
                  <span class="bestiary-card-lv">Lv.${c.level}</span>
                  <span class="bestiary-card-name">${s(c.name)}</span>
                  <span class="bestiary-card-stars">${c.discovered?`${j} ${c.kills}`:"Undiscovered"}</span>
                </button>`}).join("");i.innerHTML=`
      ${B}
      <div class="bestiary-summary-strip">
        <span>Discovered: <strong style="color:var(--gold-bright);">${o.discoveredCount}/${o.totalCount}</strong></span>
        <span>Mastered (50+): <strong style="color:#86efac;">${o.masteredCount}</strong></span>
        <span>Total Slain: <strong>${o.totalKills}</strong></span>
      </div>
      <div class="ge-toolbar" style="margin-bottom:6px;">
        <input id="bestiary-search-input" class="ge-search-input" type="search" placeholder="Search monster, zone, or drop item..." value="${s(t.bestiarySearch)}" />
      </div>
      <div class="bestiary-filter-row is-scroll-strip">${G}</div>
      <div class="compact-inspector-hint">Tap any monster card to view its stats, mastery &amp; drop table.</div>
      <div class="bestiary-icon-grid">${w}</div>
    `,he(i,"codex");const R=i.querySelector("#bestiary-search-input");if(R?.addEventListener("input",()=>{t.bestiarySearch=R.value,I("codex"),de(i,p);const c=i.querySelector("#bestiary-search-input");c&&(c.focus(),c.setSelectionRange(c.value.length,c.value.length))}),i.querySelectorAll("[data-codex-tab]").forEach(c=>{c.addEventListener("click",()=>{I("codex"),t.codexTab=c.dataset.codexTab,de(i,p)})}),i.querySelectorAll("[data-bestiary-zone]").forEach(c=>{c.addEventListener("click",()=>{I("codex"),t.bestiaryZoneFilter=c.dataset.bestiaryZone??"all",de(i,p)})}),i.querySelectorAll("[data-bestiary-id]").forEach(c=>{c.addEventListener("click",()=>{const _=c.dataset.bestiaryId??"";_&&(t.activeEquipTooltipOwner==="codex"&&t.activeEquipTooltipKey===`bestiary:${_}`?I("codex"):L(_,c))})}),t.activeEquipTooltipOwner==="codex"&&t.selectedBestiaryId){const c=i.querySelector(`[data-bestiary-id="${t.selectedBestiaryId}"]`);c?L(t.selectedBestiaryId,c):I("codex")}return}const P=Fe.map(g=>{const S=H[g];return`
      <tr>
        <td style="color:${S.color}; font-weight:700;">${S.label}</td>
        <td>${S.weight}%</td>
        <td>${Math.round(S.statMultiplier*100)}%</td>
        <td>+${S.bonusAffixCount} random affixes</td>
      </tr>`}).join(""),k=Object.values(Ie).filter(g=>!g.isTrainingDummy).map(g=>{const S=g.drops.map(q=>{const L=J[q.templateId],G=q.minRarity?` (${H[q.minRarity].label}+)`:"",w=q.minRarity?H[q.minRarity].color:"#e2d7c5",R=ne(q.templateId);return`<span class="codex-drop-pill" style="border-color:${w}44;"><img src="${R}" alt="" class="codex-drop-icon" draggable="false" /><span>${s(L?.name??q.templateId)} <strong style="color:${w}">${Math.round(q.chance*100)}%</strong>${G}</span>${X(q.templateId,p.player,{mini:!0})}</span>`}).join(""),C=g.combatRole?` • ${s(g.combatRole)}`:"";return`
        <tr>
          <td><strong>${s(g.name)}</strong>${g.isBoss?` ${f("crown","px-icon-xs")}`:""}<br/><span style="color:var(--ink-muted)">Lv.${g.level} • ${g.maxHp} HP • ${g.xpReward} XP${C}</span></td>
          <td><div class="codex-drop-list">${S}</div></td>
        </tr>`}).join("");i.innerHTML=`
    ${B}
    <div>
      <h3 class="section-heading">Item Rarity Drop Weights</h3>
      <table class="codex-table">
        <thead><tr><th>Rarity</th><th>Base Weight</th><th>Stat Scale</th><th>Bonus Rolls</th></tr></thead>
        <tbody>${P}</tbody>
      </table>
    </div>
    <div>
      <h3 class="section-heading">Monster &amp; Boss Drop Rates</h3>
      <table class="codex-table">
        <thead><tr><th>Creature</th><th>Drop Table</th></tr></thead>
        <tbody>${k}</tbody>
      </table>
    </div>
  `,i.querySelectorAll("[data-codex-tab]").forEach(g=>{g.addEventListener("click",()=>{t.codexTab=g.dataset.codexTab,de(i,p)})})}function ae(i,p){const{player:o,market:B,compactPhone:P,serverNow:k}=p,g=B?.listings??[],S=B?.myListings??[],C=B?.buyOrders??[],q=B?.myBuyOrders??[],L=B?.mailbox??[],G=B?.recentSales??[],w=B?.priceStats??{},R=l=>{if(!l)return"72h";const n=Math.max(0,l-k),m=Math.ceil(n/36e5);return m<=1?"<1h left":`${m}h left`},c=l=>{const n=w[l];return n?`<span class="item-rarity-pill" style="color:#93c5fd; border-color:rgba(147,197,253,0.4);" title="Rolling 60-sale median ${n.medianUnitPrice.toLocaleString()}g, avg ${n.avgUnitPrice.toLocaleString()}g (${n.volume} sold)">Med ${n.medianUnitPrice.toLocaleString()}g</span>`:""},_=`
    <div class="talents-tabs" role="tablist">
      <button type="button" class="talents-tab-btn${t.marketTab==="browse"?" active":""}" data-ge-tab="browse" id="tab-ge-browse">
        Browse (${g.length})
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="buy_orders"?" active":""}" data-ge-tab="buy_orders" id="tab-ge-buy-orders">
        Buy Orders (${C.length})
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="sell"?" active":""}" data-ge-tab="sell" id="tab-ge-sell">
        Sell (${S.length}/${re})
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="mailbox"?" active":""}" data-ge-tab="mailbox" id="tab-ge-mailbox">
        Mailbox${L.length>0?` <span class="tab-badge-gold">${L.length}</span>`:" (0)"}
      </button>
      <button type="button" class="talents-tab-btn${t.marketTab==="recent"?" active":""}" data-ge-tab="recent" id="tab-ge-recent">
        Sales (${G.length})
      </button>
    </div>
  `;let b=null;const j=l=>{const n=l.trim().toLowerCase(),m=g.filter(e=>{if(t.marketCategoryFilter!=="all"&&e.category!==t.marketCategoryFilter)return!1;if(t.marketClassOnly){const r=J[e.item.templateId],a=e.item.classRestriction??r?.classRestriction;if(a&&a!==o.classId)return!1}return!(n&&!e.item.name.toLowerCase().includes(n)&&!e.sellerName.toLowerCase().includes(n))}).sort((e,r)=>t.marketSort==="price_asc"?e.priceGold-r.priceGold:t.marketSort==="price_desc"?r.priceGold-e.priceGold:(r.listedAt??0)-(e.listedAt??0));return m.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No active listings match this filter. List an item under Sell or post a Buy Order!</p>':m.map(e=>{const r=e.item,a=H[r.rarity],M=r.upgradeLevel>0?` +${r.upgradeLevel}`:"",T=r.quantity>1?` ×${r.quantity}`:"",U=r.kind==="equipment"?$e(r):void 0,Q=e.sellerId===o.id,Y=o.gold>=e.priceGold,y=t.activeEquipTooltipOwner==="market"&&t.inspectedMarketListingId===e.id,E=!P&&r.kind==="equipment"&&r.slot?ce(o,U,r.slot,!0):"";return`
          <div class="ge-listing-card${y?" is-selected":""}" style="border-color:${y?"#ffe07d":`${a.color}55`};">
            <button
              type="button"
              class="ge-listing-inspect-btn"
              data-ge-inspect="${e.id}"
              data-tt-anchor="1"
              data-tt-owner="market"
              title="Tap to inspect full item stats"
            >
              ${le(r.templateId,r.rarity,{upgradeLevel:r.upgradeLevel,quantity:r.quantity,compact:!0,viewerClassId:o.classId})}
            </button>
            <div class="ge-listing-info" data-ge-inspect="${e.id}" style="cursor:pointer;">
              <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                <strong style="color:${a.color}">${s(r.name)}${M}${T}</strong>
                ${X(r,o)}
                ${c(r.templateId)}
              </div>
              <span class="ge-listing-sub">${r.kind==="equipment"?me(U??{}):s(r.description)}</span>
              ${E}
              <span class="ge-listing-seller">Seller: <strong>${s(e.sellerName)}</strong>${Q?" (You)":""} • ${R(e.expiresAt)}</span>
            </div>
            <div class="ge-listing-actions">
              <span class="ge-price-tag">${e.priceGold.toLocaleString()}g</span>
              ${Q?`<button type="button" class="btn-secondary btn-xs" data-ge-cancel="${e.id}">Cancel</button>`:`<button type="button" class="btn-primary btn-xs" data-ge-buy="${e.id}" data-ge-price="${e.priceGold}" ${Y?"":"disabled"}>Buy</button>`}
            </div>
          </div>`}).join("")};let d="",h=null;if(t.marketTab==="browse"){b=(m,e)=>{const r=g.find(E=>E.id===m);if(!r)return;t.inspectedMarketListingId=r.id;const a=r.item,M=H[a.rarity],T=a.kind==="equipment"?$e(a):void 0,U=a.kind==="equipment"&&a.slot?ce(o,T,a.slot,!1):"",Q=r.sellerId===o.id,Y=o.gold>=r.priceGold,y=`
        <div class="equip-tooltip-head">
          ${le(a.templateId,a.rarity,{upgradeLevel:a.upgradeLevel,quantity:a.quantity,compact:!0,viewerClassId:o.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${M.color}">${s(a.name)}${a.upgradeLevel>0?` +${a.upgradeLevel}`:""}${a.quantity>1?` ×${a.quantity}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              <span class="item-rarity-pill" style="color:${M.color};">${M.label}</span>
              ${X(a,o)}
              ${_e(a)}
              ${c(a.templateId)}
            </div>
          </div>
        </div>
        ${T?`<div class="equip-tooltip-stats">${me(T)}</div>`:`<div class="equip-tooltip-stats">${s(a.description)}</div>`}
        ${Ee(a,!1)}
        ${U}
        <div style="font-size:0.68rem; color:var(--ink-muted); margin-top:2px;">
          Seller: <strong>${s(r.sellerName)}</strong> • Price: <strong style="color:var(--gold-bright);">${r.priceGold.toLocaleString()}g</strong> • ${R(r.expiresAt)}
        </div>
        <div class="equip-tooltip-actions">
          ${Q?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-tt-cancel">Cancel Listing</button>':`<button type="button" class="btn-primary btn-xs" id="btn-ge-tt-buy" data-ge-price="${r.priceGold}" ${Y?"":"disabled"}>Buy (${r.priceGold.toLocaleString()}g)</button>`}
        </div>`;pe({owner:"market",key:`ge-browse:${r.id}`,anchorEl:e,html:y,borderColor:M.color,preferredSide:"right",wide:!0,ariaLabel:a.name,bindEvents:E=>{E.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("market")}),E.querySelector("#btn-ge-tt-cancel")?.addEventListener("click",()=>{I("market"),p.send({type:"market_cancel",listingId:r.id})});const D=E.querySelector("#btn-ge-tt-buy");D?.addEventListener("click",()=>{if(r.priceGold>=250&&D.dataset.confirmed!=="1"){D.dataset.confirmed="1",D.textContent=`Confirm ${r.priceGold.toLocaleString()}g?`,D.classList.add("btn-danger");return}I("market"),p.send({type:"market_buy",listingId:r.id})})}})};const l=Be.map(m=>`<button type="button" class="hs-cat-pill${t.marketCategoryFilter===m.id?" active":""}" data-ge-cat="${m.id}">${s(m.label)}</button>`).join(""),n=[{id:"newest",label:"Newest"},{id:"price_asc",label:"Price ↑"},{id:"price_desc",label:"Price ↓"}].map(m=>`<button type="button" class="hs-cat-pill${t.marketSort===m.id?" active":""}" data-ge-sort="${m.id}">${m.label}</button>`).join("");d=`
      <div class="ge-toolbar">
        <input id="ge-search-input" class="ge-search-input" type="search" placeholder="Search item or seller..." value="${s(t.marketSearchQuery)}" />
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="hs-cat-group">${l}</div>
      <div class="ge-sort-row">
        <div class="ge-sort-pills">${n}</div>
        <button type="button" class="hs-cat-pill${t.marketClassOnly?" active":""}" id="btn-ge-class-only" title="Hide gear restricted to other classes">My Class</button>
      </div>
      <div id="ge-listings-wrap" class="ge-list">${j(t.marketSearchQuery)}</div>
    `}else if(t.marketTab==="buy_orders"){const l=Object.values(J).filter(y=>y.kind!=="quest").sort((y,E)=>y.name.localeCompare(E.name)),n=t.marketBuyOrderSearch.trim().toLowerCase(),m=n?l.filter(y=>y.name.toLowerCase().includes(n)||y.id.toLowerCase().includes(n)):l,e=m.find(y=>y.id===t.marketBuyOrderTemplateId)??m[0]??l[0];e&&t.marketBuyOrderTemplateId!==e.id&&(t.marketBuyOrderTemplateId=e.id);const r=e?w[e.id]:void 0,a=e?.stackable?Math.max(1,Math.min(99,t.marketBuyOrderQty)):1,M=Math.max(1,Math.floor(Number(t.marketBuyOrderPrice)||1)),T=a*M,U=!!e&&q.length<oe&&o.gold>=T,Q=q.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active Buy Orders (${oe} slots free).</p>`:q.map(y=>{const E=H[y.rarity]??H.common;return`
                <div class="ge-listing-card" style="border-color:${E.color}55;">
                  ${le(y.templateId,y.rarity,{quantity:y.quantity-y.filledQuantity,compact:!0,viewerClassId:o.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${E.color}">${s(y.itemName)}</strong>
                      <span class="item-rarity-pill">${y.filledQuantity}/${y.quantity} filled</span>
                    </div>
                    <span class="ge-listing-sub">Max <strong style="color:var(--gold-bright)">${y.maxUnitPrice.toLocaleString()}g</strong> ea • Escrow: ${y.escrowedGold.toLocaleString()}g • ${R(y.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel-order="${y.id}">Cancel</button>
                </div>`}).join(""),Y=C.length===0?'<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No standing Buy Orders yet. Post a bid above — matching listings auto-fill instantly!</p>':C.slice(0,20).map(y=>{const E=H[y.rarity]??H.common,D=Math.max(1,y.quantity-y.filledQuantity);return`
                <div class="ge-sale-row">
                  <img src="${ne(y.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${E.color}; font-size:0.76rem;">${s(y.itemName)} ×${D}</strong>
                    <div style="font-size:0.65rem; color:var(--ink-muted);">Buyer: ${s(y.buyerName)} • ${R(y.expiresAt)}</div>
                  </div>
                  <span class="ge-price-tag">${y.maxUnitPrice.toLocaleString()}g/ea</span>
                </div>`}).join("");d=`
      <div class="pq-card" style="margin-bottom:8px;">
        <div class="pq-card-head">
          <strong>Post Buy Order (72h Escrow)</strong>
          <span class="item-rarity-pill">${q.length}/${oe}</span>
        </div>
        <div style="font-size:0.7rem; color:var(--ink-muted); margin-bottom:6px;">
          Matches cheaper Sell listings immediately and refunds any price savings! Unfilled bids auto-refund after 72h.
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <input id="ge-bo-search" class="ge-search-input" type="search" placeholder="Filter item catalog..." value="${s(t.marketBuyOrderSearch)}" />
          <select id="ge-bo-select" style="width:100%; padding:6px 8px; border-radius:6px; background:rgba(16,13,10,0.85); border:1px solid rgba(229,190,106,0.35); color:#f4ecdf; font-size:0.78rem;">
            ${m.slice(0,120).map(y=>`<option value="${s(y.id)}"${e?.id===y.id?" selected":""}>${s(y.name)}${w[y.id]?` (Med ${w[y.id].medianUnitPrice}g)`:""}</option>`).join("")}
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
            <span id="ge-bo-escrow-preview">Escrow Total: <strong style="color:var(--gold-bright);">${T.toLocaleString()}g</strong>${r?` • Recent Med: ${r.medianUnitPrice.toLocaleString()}g`:""}</span>
            <button type="button" class="btn-primary btn-xs" id="btn-ge-post-buy-order" ${U?"":"disabled"}>Post Buy Order</button>
          </div>
        </div>
      </div>
      <div>
        <h3 class="section-heading">Your Buy Orders (${q.length}/${oe})</h3>
        <div class="ge-list">${Q}</div>
      </div>
      <div>
        <h3 class="section-heading">Realm Open Bids (${C.length})</h3>
        <div class="ge-list">${Y}</div>
      </div>
    `}else if(t.marketTab==="sell"){const l=o.inventory.filter(e=>!e.locked);h=(e,r)=>{const a=w[e.templateId];if(t.selectedSellItemId!==e.id){t.selectedSellItemId=e.id;const A=a?.medianUnitPrice??Math.max(10,e.sellValue*3);t.selectedSellUnitPrice=A,t.selectedSellPrice=String(A*Math.max(1,e.quantity)),t.selectedSellQty=e.quantity}const T=!!(J[e.templateId]?.stackable&&e.quantity>1),U=Math.max(1,Math.floor(Number(t.selectedSellPrice)||1)),{feeGold:Q,sellerNetGold:Y}=Le(U),y=H[e.rarity],E=e.kind==="equipment"?$e(e):void 0,D=e.kind==="equipment"&&e.slot?ce(o,E,e.slot,!0):"",O=C.filter(A=>A.templateId===e.templateId&&A.buyerId!==o.id).sort((A,W)=>W.maxUnitPrice-A.maxUnitPrice)[0],ee=`
        <div class="equip-tooltip-head">
          ${le(e.templateId,e.rarity,{upgradeLevel:e.upgradeLevel,quantity:e.quantity,compact:!0,viewerClassId:o.classId})}
          <div class="equip-tooltip-title-col">
            <div class="equip-tooltip-title-row">
              <strong style="color:${y.color}">${s(e.name)}${e.upgradeLevel>0?` +${e.upgradeLevel}`:""}</strong>
              <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
            </div>
            <div class="equip-tooltip-badges">
              ${X(e,o)}
              <span class="item-rarity-pill">Vendor ${e.sellValue}g</span>
              ${a?`<span class="item-rarity-pill" style="color:#93c5fd;">Med ${a.medianUnitPrice.toLocaleString()}g (${a.volume} sold)</span>`:""}
            </div>
          </div>
        </div>
        ${E?`<div class="equip-tooltip-stats">${me(E)}</div>`:""}
        ${D}
        ${O?`<div style="font-size:0.68rem; color:#86efac; margin-top:2px;">Top Buy Order: <strong>${O.maxUnitPrice.toLocaleString()}g/ea</strong> (×${O.quantity-O.filledQuantity}) — pricing ≤ that fills instantly!</div>`:""}
        <div style="font-size:0.66rem; color:var(--ink-muted);">5% GE fee on sales ≥ 20g • Expires in 72h</div>
        <div class="ge-sell-controls" style="margin-top:2px;">
          ${T?`<label class="ge-field"><span>Qty (1-${e.quantity})</span><input id="ge-sell-qty" type="number" min="1" max="${e.quantity}" value="${Math.min(e.quantity,Math.max(1,t.selectedSellQty))}" /></label>`:""}
          <label class="ge-field">
            <span>Total Price (Gold)</span>
            <input id="ge-sell-price" type="number" min="1" max="9999999" value="${s(t.selectedSellPrice)}" />
          </label>
        </div>
        <div id="ge-fee-preview" style="font-size:0.68rem; color:var(--ink-muted);">
          Estimated payout: <strong style="color:#6ee787;">+${Y.toLocaleString()}g</strong>${Q>0?` (after ${Q.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}
        </div>
        <div class="equip-tooltip-actions">
          ${O?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-bid">Match Top Bid</button>':""}
          ${a?'<button type="button" class="btn-secondary btn-xs" id="btn-ge-match-median">Match Med</button>':""}
          <button type="button" class="btn-primary btn-xs" id="btn-ge-list-submit" ${S.length>=re?"disabled":""}>
            List on Exchange
          </button>
        </div>`;pe({owner:"market",key:`ge-sell:${e.id}`,anchorEl:r,html:ee,borderColor:y.color,preferredSide:"right",wide:!0,ariaLabel:`List ${e.name}`,bindEvents:A=>{A.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("market")});const W=A.querySelector("#ge-sell-price"),x=A.querySelector("#ge-sell-qty"),V=()=>{const z=A.querySelector("#ge-fee-preview");if(z){const Z=Math.max(1,Math.floor(Number(t.selectedSellPrice)||1)),te=Le(Z);z.innerHTML=`Estimated payout: <strong style="color:#6ee787;">+${te.sellerNetGold.toLocaleString()}g</strong>${te.feeGold>0?` (after ${te.feeGold.toLocaleString()}g 5% fee)`:" (no fee under 20g)"}`}};W?.addEventListener("input",()=>{t.selectedSellPrice=W.value;const z=x?Math.max(1,Math.floor(Number(x.value)||1)):Math.max(1,e.quantity),Z=Math.max(1,Math.floor(Number(W.value)||1));t.selectedSellUnitPrice=Z/z,V()}),x?.addEventListener("input",()=>{const z=Math.min(e.quantity,Math.max(1,Math.floor(Number(x.value)||1)));if(t.selectedSellQty=z,W&&t.selectedSellUnitPrice>0){const Z=Math.max(1,Math.round(t.selectedSellUnitPrice*z));t.selectedSellPrice=String(Z),W.value=String(Z),V()}}),A.querySelector("#btn-ge-match-bid")?.addEventListener("click",()=>{if(!O||!W)return;const z=x?Math.min(e.quantity,Math.max(1,Math.floor(Number(x.value)||1))):e.quantity;t.selectedSellUnitPrice=O.maxUnitPrice;const Z=Math.max(1,O.maxUnitPrice*z);t.selectedSellPrice=String(Z),W.value=String(Z),V()}),A.querySelector("#btn-ge-match-median")?.addEventListener("click",()=>{if(!a||!W)return;const z=x?Math.min(e.quantity,Math.max(1,Math.floor(Number(x.value)||1))):e.quantity;t.selectedSellUnitPrice=a.medianUnitPrice;const Z=Math.max(1,a.medianUnitPrice*z);t.selectedSellPrice=String(Z),W.value=String(Z),V()}),A.querySelector("#btn-ge-list-submit")?.addEventListener("click",()=>{const z=Math.floor(Number(W?.value??t.selectedSellPrice)),Z=x?Math.floor(Number(x.value)):void 0;I("market"),p.send({type:"market_list_item",itemId:e.id,priceGold:z,quantity:Z})})}})};const n=S.length===0?`<p style="color:var(--ink-muted); font-size:0.74rem; margin:4px 0;">No active listings yet (${re} slots free).</p>`:S.map(e=>{const r=H[e.item.rarity],a=e.item.quantity>1?` ×${e.item.quantity}`:"",M=e.item.upgradeLevel>0?` +${e.item.upgradeLevel}`:"";return`
                <div class="ge-listing-card" style="border-color:${r.color}55;">
                  ${le(e.item.templateId,e.item.rarity,{upgradeLevel:e.item.upgradeLevel,quantity:e.item.quantity,compact:!0,viewerClassId:o.classId})}
                  <div class="ge-listing-info">
                    <div style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
                      <strong style="color:${r.color}">${s(e.item.name)}${M}${a}</strong>
                      ${X(e.item,o)}
                    </div>
                    <span class="ge-listing-sub">Listed for <strong style="color:var(--gold-bright)">${e.priceGold.toLocaleString()}g</strong> • ${R(e.expiresAt)}</span>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-ge-cancel="${e.id}">Cancel</button>
                </div>`}).join("");d=`
      <div>
        <h3 class="section-heading">List Item from Backpack</h3>
        ${l.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:6px 0;">No unlocked items in your Backpack to list. Unlock items in Bag to trade them.</p>':`
          <div class="compact-inspector-hint" style="margin-bottom:6px;">Tap any unlocked Backpack item below to see Price Guide &amp; list it.</div>
          <div class="compact-icon-grid" style="margin-bottom:8px;">
            ${l.map(e=>{const r=H[e.rarity],a=Me(e),M=t.activeEquipTooltipOwner==="market"&&t.selectedSellItemId===e.id;return`
                  <button
                    type="button"
                    class="compact-icon-tile${M?" is-selected":""}"
                    data-ge-pick="${e.id}"
                    data-tt-anchor="1"
                    data-tt-owner="market"
                    data-base-border-color="${r.color}"
                    style="border-color:${M?"#ffe07d":r.color};"
                    title="${s(e.name)} • ${s(a.label)}"
                  >
                    <img src="${ne(e.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${e.upgradeLevel>0?`<span class="compact-tile-upg">+${e.upgradeLevel}</span>`:""}
                    ${e.quantity>1?`<span class="compact-tile-qty">×${e.quantity}</span>`:Ce(e,o.classId,"is-br")}
                  </button>`}).join("")}
          </div>`}
      </div>
      <div>
        <h3 class="section-heading">Your Active Listings (${S.length}/${re})</h3>
        <div class="ge-list">${n}</div>
      </div>
    `}else if(t.marketTab==="mailbox"){const l=L.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">Your Grand Exchange Mailbox is empty. Gold from sales, filled Buy Orders &amp; 72h returns arrive here!</p>':L.map(n=>{const m=n.kind==="sale_gold"||n.kind==="buy_order_refund",e=n.kind==="sale_gold"?`${f("coin","px-icon-xs")} +${(n.gold??0).toLocaleString()}g Sale Payout`:n.kind==="buy_order_refund"?`${f("coin","px-icon-xs")} +${(n.gold??0).toLocaleString()}g Buy Order Refund`:n.kind==="buy_order_item"?`${f("crate","px-icon-xs")} Bought: ${s(n.item?.name??"Item")}${(n.item?.quantity??1)>1?` ×${n.item.quantity}`:""}`:`${f("crate","px-icon-xs")} Returned: ${s(n.item?.name??"Item")}`;return`
                <div class="ge-listing-card">
                  <div class="ge-listing-info">
                    <strong style="color:${m?"#fde047":"#7dd3fc"};">${e}</strong>
                    <span class="ge-listing-sub">${s(n.summary)}</span>
                  </div>
                  <button type="button" class="btn-primary btn-xs" data-ge-claim="${n.id}">Claim</button>
                </div>`}).join("");d=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Sales &amp; Buy Orders complete even while offline!</span>
        <button type="button" class="btn-primary btn-xs" id="btn-ge-claim-all" ${L.length===0?"disabled":""}>Claim All (${L.length})</button>
      </div>
      <div class="ge-list">${l}</div>
    `}else d=`
      <div class="ge-toolbar" style="justify-content:space-between;">
        <span style="font-size:0.74rem; color:var(--ink-muted);">Recent completed Realm trades (powers Price Guide)</span>
        <button type="button" class="btn-secondary btn-xs" id="btn-ge-refresh">Refresh</button>
      </div>
      <div class="ge-list">${G.length===0?'<p style="color:var(--ink-muted); font-size:0.78rem; margin:8px 0;">No completed Grand Exchange trades recorded yet.</p>':G.map(n=>{const m=H[n.rarity]??H.common;return`
                <div class="ge-sale-row">
                  <img src="${ne(n.templateId)}" alt="" class="cook-ing-icon" style="width:22px; height:22px;" draggable="false" />
                  <div style="flex:1; min-width:0;">
                    <strong style="color:${m.color}; font-size:0.78rem;">${s(n.itemName)}${n.quantity>1?` ×${n.quantity}`:""}</strong>
                    <div style="font-size:0.66rem; color:var(--ink-muted);">${s(n.sellerName)} → ${s(n.buyerName)}</div>
                  </div>
                  <span class="ge-price-tag">${n.priceGold.toLocaleString()}g</span>
                </div>`}).join("")}</div>
    `;i.innerHTML=`
    <div class="ge-gold-strip">
      <span>${f("npc_exchange_clerk","px-icon-sm")} <strong>Clerk Aurelia's Grand Exchange</strong></span>
      <span style="color:var(--gold-bright); font-weight:700;">${f("coin","px-icon-xs")} ${o.gold.toLocaleString()}g</span>
    </div>
    ${_}
    ${d}
  `,he(i,"market"),i.querySelectorAll("[data-ge-tab]").forEach(l=>{l.addEventListener("click",()=>{I("market"),t.marketTab=l.dataset.geTab,ae(i,p)})}),i.querySelectorAll("[data-ge-cat]").forEach(l=>{l.addEventListener("click",()=>{I("market"),t.marketCategoryFilter=l.dataset.geCat??"all",ae(i,p)})}),i.querySelectorAll("[data-ge-sort]").forEach(l=>{l.addEventListener("click",()=>{I("market"),t.marketSort=l.dataset.geSort??"newest",ae(i,p)})}),i.querySelector("#btn-ge-class-only")?.addEventListener("click",()=>{I("market"),t.marketClassOnly=!t.marketClassOnly,ae(i,p)});const F=l=>{l.querySelectorAll("[data-ge-buy]").forEach(n=>{n.addEventListener("click",()=>{const m=n.dataset.geBuy,e=Number(n.dataset.gePrice??0);if(m){if(e>=250&&n.dataset.confirmed!=="1"){n.dataset.confirmed="1",n.textContent=`Confirm ${e.toLocaleString()}g?`,n.classList.add("btn-danger");return}I("market"),p.send({type:"market_buy",listingId:m})}})}),l.querySelectorAll("[data-ge-cancel]").forEach(n=>{n.addEventListener("click",()=>{const m=n.dataset.geCancel;m&&(I("market"),p.send({type:"market_cancel",listingId:m}))})}),l.querySelectorAll("[data-ge-inspect]").forEach(n=>{n.addEventListener("click",()=>{const m=n.dataset.geInspect;if(!m||!b)return;const e=n.closest(".ge-listing-card")?.querySelector("button[data-ge-inspect]")??n;t.activeEquipTooltipOwner==="market"&&t.activeEquipTooltipKey===`ge-browse:${m}`?I("market"):b(m,e)})})};F(i);const $=i.querySelector("#ge-search-input");$?.addEventListener("input",()=>{t.marketSearchQuery=$.value;const l=i.querySelector("#ge-listings-wrap");l&&(l.innerHTML=j(t.marketSearchQuery),F(l))});const u=i.querySelector("#ge-bo-search");u?.addEventListener("input",()=>{t.marketBuyOrderSearch=u.value,ae(i,p);const l=i.querySelector("#ge-bo-search");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))});const N=i.querySelector("#ge-bo-select");N?.addEventListener("change",()=>{t.marketBuyOrderTemplateId=N.value;const l=w[N.value];l&&(t.marketBuyOrderPrice=String(l.medianUnitPrice)),ae(i,p)});const v=()=>{const l=i.querySelector("#ge-bo-qty"),n=i.querySelector("#ge-bo-price"),m=i.querySelector("#ge-bo-escrow-preview"),e=i.querySelector("#btn-ge-post-buy-order"),r=Math.max(1,Math.min(99,Math.floor(Number(l?.value)||1))),a=Math.max(1,Math.floor(Number(n?.value)||1));t.marketBuyOrderQty=r,t.marketBuyOrderPrice=n?.value??String(a);const M=r*a,T=w[t.marketBuyOrderTemplateId];m&&(m.innerHTML=`Escrow Total: <strong style="color:var(--gold-bright);">${M.toLocaleString()}g</strong>${T?` • Recent Med: ${T.medianUnitPrice.toLocaleString()}g`:""}`),e&&(e.disabled=q.length>=oe||o.gold<M)};if(i.querySelector("#ge-bo-qty")?.addEventListener("input",v),i.querySelector("#ge-bo-price")?.addEventListener("input",v),i.querySelector("#btn-ge-post-buy-order")?.addEventListener("click",()=>{const l=N?.value??t.marketBuyOrderTemplateId,n=Math.max(1,Math.floor(Number(i.querySelector("#ge-bo-qty")?.value)||1)),m=Math.max(1,Math.floor(Number(i.querySelector("#ge-bo-price")?.value)||1));p.send({type:"market_place_buy_order",templateId:l,quantity:n,maxUnitPrice:m})}),i.querySelectorAll("[data-ge-cancel-order]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.geCancelOrder;n&&p.send({type:"market_cancel_buy_order",orderId:n})})}),i.querySelector("#btn-ge-refresh")?.addEventListener("click",()=>{p.send({type:"market_query"})}),i.querySelectorAll("[data-ge-pick]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.gePick,m=o.inventory.find(e=>e.id===n&&!e.locked);!m||!h||(t.activeEquipTooltipOwner==="market"&&t.activeEquipTooltipKey===`ge-sell:${n}`?I("market"):h(m,l))})}),i.querySelector("#btn-ge-claim-all")?.addEventListener("click",()=>{p.send({type:"market_claim"})}),i.querySelectorAll("[data-ge-claim]").forEach(l=>{l.addEventListener("click",()=>{const n=l.dataset.geClaim;n&&p.send({type:"market_claim",mailboxId:n})})}),t.marketTab==="sell"&&t.activeEquipTooltipOwner==="market"&&t.selectedSellItemId&&h){const l=!!document.activeElement?.closest("#equip-stat-tooltip"),n=o.inventory.find(m=>m.id===t.selectedSellItemId&&!m.locked);if(!n)I("market");else if(!l){const m=i.querySelector(`[data-ge-pick="${t.selectedSellItemId}"]`);m?h(n,m):I("market")}}else if(t.marketTab==="browse"&&t.activeEquipTooltipOwner==="market"&&t.inspectedMarketListingId&&b){const l=i.querySelector(`button[data-ge-inspect="${t.inspectedMarketListingId}"]`);l?b(t.inspectedMarketListingId,l):I("market")}}function Xe(i,p){const{player:o,compactPhone:B,canAssignSlayerTask:P}=p,k=o.skills.slayer??{level:1,xp:0,xpToNext:100},g=Math.min(100,Math.round(k.xp/Math.max(1,k.xpToNext)*100)),S=o.slayerPoints??0,C=o.slayerStreak??0,q=o.slayerCompletedTotal??0,L=o.slayerBlockedMonsters??[],G=new Set(o.slayerUnlocks??[]),w=o.slayerTask??null,R=o.equipment.helm?.templateId,c=R==="slayer_helm_obsidian"?{name:"Obsidian Slayer Helm",bonus:"+22% DMG & +14% CRIT"}:R==="slayer_helm_imbued"?{name:"Imbued Slayer Warhelm",bonus:"+18% DMG & +12% CRIT"}:R==="slayer_helm"?{name:"Black Slayer Helm",bonus:"+15% DMG & +10% CRIT"}:null,_=p.getNpcSpriteUrl("npc_slayer"),b=C%10===9?"Next task: 5× Streak Bonus!":C%5===4?"Next task: 3× Streak Bonus!":"5th task = 3× • 10th task = 5× Pts";let j="";if(w){const $=Math.min(100,Math.round(w.killed/Math.max(1,w.required)*100)),u=Math.max(0,w.required-w.killed);j=`
      <div class="slayer-task-card is-active">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">${w.isBossTask?"BOSS SLAYER CONTRACT • 2× PTS":"ACTIVE SLAYER CONTRACT"}${w.extended?" • EXTENDED":""}</span>
            <strong class="slayer-task-title">${f(w.isBossTask?"crown":"npc_slayer_master","px-icon-sm")} Slay ${w.required} ${s(w.monsterName)}</strong>
            <div class="slayer-task-zone">Hunting Ground: <strong>${s(w.zoneName)}</strong> • ${u} remaining</div>
          </div>
          <span class="slayer-count-pill">${w.killed} / ${w.required}</span>
        </div>
        <div class="skill-xp-track" style="margin:6px 0;">
          <div class="skill-xp-fill" style="width:${$}%; background: linear-gradient(90deg, #e11d48, #fb7185);"></div>
        </div>
        ${c?`<div class="slayer-helm-active-note">${f("sword_cross","px-icon-xs")} ${s(c.name)} Active: <strong>${s(c.bonus)}</strong> against ${s(w.monsterName)}!</div>`:G.has("slayer_helm")||G.has("imbued_slayer_helm")||G.has("obsidian_slayer_helm")?'<div class="slayer-helm-hint-note">Tip: Equip your Slayer Helm for bonus damage &amp; crit on this task.</div>':""}
        <div class="item-actions" style="margin-top:6px;">
          <button
            type="button"
            class="btn-secondary btn-xs"
            id="btn-slayer-skip"
            ${!P||S<ke?"disabled":""}
            title="${P?"Reroll task without breaking your streak":"Talk to Vex the Slayer Master in Valenhold Haven to skip and receive a new task"}"
          >
            ${P?`Skip Task (${ke} pts)`:"Skip Task (Talk to Vex)"}
          </button>
          <button type="button" class="btn-danger btn-xs" id="btn-slayer-block" ${S<Se||L.length>=xe?"disabled":""} title="Permanently block this monster from future assignments">
            Block Monster (${Se} pts)
          </button>
        </div>
      </div>`}else j=`
      <div class="slayer-task-card is-empty">
        <div class="slayer-task-head">
          <div>
            <span class="slayer-kicker">NO ACTIVE CONTRACT</span>
            <strong class="slayer-task-title">${P?"Ready for your next hunt?":"Visit Vex the Slayer Master"}</strong>
            <div class="slayer-task-zone">${P?"Vex assigns monsters scaled to your Hero &amp; Slayer level.":"Speak with Vex the Slayer Master in Valenhold Haven to start a new Slayer task."}</div>
          </div>
          ${P?'<button type="button" class="btn-primary" id="btn-slayer-assign">Get Slayer Task</button>':`<span class="slayer-npc-required-pill" title="Talk to Vex the Slayer Master in Valenhold Haven to get tasks">${f("npc_slayer_master","px-icon-xs")} Talk to Vex in Valenhold</span>`}
        </div>
      </div>`;const d=L.length>0?`
        <div class="slayer-block-bar">
          <span class="section-heading" style="margin:0;">Blocked List (${L.length}/${xe})</span>
          <div class="slayer-block-chips">
            ${L.map($=>{const u=Ie[$]?.name??$;return`<button type="button" class="slayer-block-chip" data-slayer-unblock="${$}" title="Click to unblock ${s(u)}">${s(u)} ✕</button>`}).join("")}
          </div>
        </div>`:"",h=Ne.map($=>{const u=G.has($.id);return`
      <div class="slayer-unlock-card${u?" is-owned":""}">
        <div class="slayer-unlock-top">
          <div>
            <strong>${s($.name)}</strong>
            <span class="slayer-unlock-badge">${s($.badge)}</span>
          </div>
          ${u?'<span class="diary-claimed-tag">Unlocked ✓</span>':`<button type="button" class="btn-primary btn-xs" data-slayer-unlock="${$.id}" ${S<$.cost?"disabled":""}>Unlock (${$.cost} pts)</button>`}
        </div>
        ${B?"":`<div class="item-stats-line">${s($.description)}</div>`}
      </div>`}).join(""),F=He.map($=>{const u=J[$.templateId];if(!u)return"";const N=u.defaultRarity??($.templateId==="safe_charm"?"rare":"uncommon"),v=H[N],l=!!($.requiresUnlock&&!G.has($.requiresUnlock)),n=!l&&S>=$.pointCost,m=u.kind==="equipment"&&u.slot&&u.baseStats?ce(o,u.baseStats,u.slot,B):"";return`
      <div class="item-card item-card-with-sprite" style="border-color:${v.color}55;">
        ${le($.templateId,N,{compact:!0,viewerClassId:o.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${v.color}">${s(u.name)}</span>
            <span class="item-card-pills">
              ${X(u,o)}
              <span class="item-rarity-pill" style="color:#fb7185;">${$.pointCost} Pts</span>
            </span>
          </div>
          <div class="item-stats-line">${s($.note)}</div>
          ${m}
          <div class="item-actions">
            <button type="button" class="btn-secondary btn-xs" data-slayer-buy="${$.templateId}" ${n?"":"disabled"}>
              ${l?`${f("lock","px-icon-xs")} Unlock Mastery First`:`Redeem (${$.pointCost} pts)`}
            </button>
          </div>
        </div>
      </div>`}).join("");i.innerHTML=`
    <div class="slayer-hero-banner">
      ${_?`<img src="${_}" alt="Vex" class="slayer-vex-portrait" draggable="false" />`:""}
      <div class="slayer-hero-meta">
        <div class="slayer-hero-top">
          <strong>Slayer Lv.${k.level}</strong>
          <span class="slayer-pts-pill">${f("npc_slayer_master","px-icon-xs")} ${S} Slayer Pts</span>
        </div>
        <div class="skill-xp-track" style="margin:3px 0;">
          <div class="skill-xp-fill" style="width:${g}%; background: linear-gradient(90deg, #be123c, #fb7185);"></div>
        </div>
        <div class="slayer-stats-sub">
          <span>XP ${k.xp}/${k.xpToNext}</span>
          <span>•</span>
          <span>Streak: <strong>${C}</strong></span>
          <span>•</span>
          <span>Done: <strong>${q}</strong></span>
        </div>
        ${B?"":`<div class="slayer-milestone-hint">${b}</div>`}
      </div>
    </div>

    ${j}
    ${d}

    <div>
      <h3 class="section-heading">Slayer Mastery Unlocks</h3>
      <div style="display:flex; flex-direction:column; gap:6px;">${h}</div>
    </div>

    <div>
      <h3 class="section-heading">Vex's Slayer Point Rewards</h3>
      <div style="display:flex; flex-direction:column; gap:7px;">${F}</div>
    </div>
  `,i.querySelector("#btn-slayer-assign")?.addEventListener("click",()=>{p.send({type:"slayer_assign_task"})}),i.querySelector("#btn-slayer-skip")?.addEventListener("click",()=>{p.send({type:"slayer_skip_task"})}),i.querySelector("#btn-slayer-block")?.addEventListener("click",()=>{p.send({type:"slayer_block_task"})}),i.querySelectorAll("[data-slayer-unblock]").forEach($=>{$.addEventListener("click",()=>{const u=$.dataset.slayerUnblock;u&&p.send({type:"slayer_unblock_monster",monsterTemplateId:u})})}),i.querySelectorAll("[data-slayer-unlock]").forEach($=>{$.addEventListener("click",()=>{const u=$.dataset.slayerUnlock;u&&p.send({type:"slayer_buy_unlock",unlockId:u})})}),i.querySelectorAll("[data-slayer-buy]").forEach($=>{$.addEventListener("click",()=>{const u=$.dataset.slayerBuy;u&&p.send({type:"slayer_buy_reward",templateId:u})})})}function Je(i,p){const{player:o,parties:B,serverNow:P,worldBoss:k,miniEvent:g}=p,S=new Set(o.discoveredZones??["valenhold"]);S.add("valenhold"),se[o.zoneId]&&S.add(o.zoneId);const C=o.partyId?B.find(e=>e.id===o.partyId)??null:null,q=new Map;if(C)for(const e of C.members){if(e.id===o.id)continue;const r=q.get(e.zoneId)??[];r.push(e.name),q.set(e.zoneId,r)}const L=o.slayerTask&&o.slayerTask.killed<o.slayerTask.required?o.slayerTask.zoneId:null,G=k&&(k.state==="active"||k.state==="upcoming")?k.zoneId:null,w=g&&g.state==="active"?g.zoneId:null,R=e=>{const r=e==="npc_job_instructor"?je(o.classId):e;for(const[a,M]of Object.entries(ve))if(M.npcs.some(T=>T.id===r))return a.startsWith("valenhold_")?"valenhold":a;return null},c=ze(o);let _=null,b="";if(c){const e=Ge(o,c.id);if(e.status==="not_started")_=R(c.startNpcId)??(c.startZoneId.startsWith("valenhold_")?"valenhold":c.startZoneId),b=`${c.name} — Speak to ${c.startNpcName}`;else if(e.status==="in_progress"){const r=c.stages[e.stage],a=r?.objective;a&&(b=`${c.name} — ${r.objectiveLabel}`,a.kind==="talk_npc"||a.kind==="deliver_item"?_=R(a.npcId)??"valenhold":a.kind==="upgrade_item"||a.kind==="complete_pq"?_="valenhold":"zoneId"in a&&a.zoneId&&(_=a.zoneId.startsWith("valenhold_")?"valenhold":a.zoneId))}}const j=Math.max(0,Math.ceil(((o.homeTeleportReadyAt??0)-P)/1e3)),d=Math.max(0,Math.ceil(((o.fastTravelReadyAt??0)-P)/1e3)),h=o.inventory.find(e=>e.templateId==="town_return_scroll"),F=Ue(o,"town_return_scroll"),u=o.zoneId.startsWith("valenhold_")?"valenhold":o.zoneId,N=!se[u],v=(e,r)=>{const a=se[e];if(!a)return;t.selectedWorldMapZoneId=e;const M=S.has(a.id),T=!!(a.requiresQuestUnlock&&!qe(o,a.requiresQuestUnlock)),U=o.zoneId===a.id,Q=u==="valenhold"?0:Qe,Y=!N&&!U&&M&&!T&&d===0&&(Q===0||o.gold>=Q);let y=s(`Fast Travel (${Q===0?"Free":`${Q}g`})`);N?y="Exit Dungeon First":U?y="Current Zone":T?y=`${f("lock","px-icon-xs")} Quest Sealed`:M?d>0&&(y=`Waystone (${d}s)`):y="Walk Here Once to Unlock";const E=q.get(a.id)??[];let D="";if(k&&k.zoneId===a.id)if(k.state==="active"){const x=Math.max(0,Math.ceil((k.expiresAt-P)/1e3)),V=Math.max(0,Math.min(100,Math.round(k.hp/Math.max(1,k.maxHp)*100)));D=`<div class="wm-wb-callout is-active">${f("crown","px-icon-sm")} <strong>WORLD BOSS LIVE:</strong> ${s(k.bossName)} (Lv.${k.level}) • ${V}% HP • ${Math.floor(x/60)}m ${x%60}s left</div>`}else if(k.state==="upcoming"){const x=Math.max(0,Math.ceil((k.startsAt-P)/1e3));D=`<div class="wm-wb-callout">${f("crown","px-icon-sm")} <strong>WORLD BOSS ARRIVING IN ${x}s:</strong> ${s(k.bossName)} (Lv.${k.level})</div>`}else{const x=Math.max(0,Math.ceil((k.nextSpawnAt-P)/1e3)),V=Math.floor(x/60),z=x%60;D=`<div class="wm-wb-callout" style="opacity:0.85;">${f("crown","px-icon-sm")} Next World Boss: <strong>${s(k.bossName)}</strong> in ${V}m ${String(z).padStart(2,"0")}s</div>`}let O="";if(g&&g.state==="active"&&g.zoneId===a.id){const x=Math.max(0,Math.ceil((g.endsAt-P)/1e3));O=`<div class="wm-event-callout" style="border-color:${g.accentColor}88;">${f(fe(g.skill),"px-icon-sm")} <strong style="color:${g.accentColor};">${s(g.name)} LIVE:</strong> +${g.bonusXpPct}% ${s(g.skill.toUpperCase())} XP • ${Math.floor(x/60)}m ${String(x%60).padStart(2,"0")}s left</div>`}const ee=p.activeWaypointZoneId===a.id,A=p.onSetWaypoint&&!U?`<button type="button" class="btn-secondary btn-xs" id="btn-set-waypoint">${ee?"✕ Clear Waypoint":"✦ Set Waypoint"}</button>`:"",W=`
      <div class="equip-tooltip-title-row">
        <strong style="color:${a.accentColor}; font-size:0.84rem;">${s(a.name)}</strong>
        <button type="button" class="equip-tooltip-close" data-close-tt="1" aria-label="Close">✕</button>
      </div>
      <div class="equip-tooltip-badges">
        <span class="item-rarity-pill">${s(a.levelLabel)}</span>
        ${U?'<span class="item-rarity-pill" style="color:#6ee787;">You Are Here</span>':""}
        ${ee?'<span class="item-rarity-pill" style="color:#38bdf8; border-color:rgba(56,189,248,0.55);">✦ Waypoint</span>':""}
      </div>
      <div class="equip-tooltip-stats">${s(a.subtitle)}</div>
      <div class="worldmap-activities" style="margin:2px 0;">
        ${a.activities.map(x=>`<span class="worldmap-act-chip">${s(x)}</span>`).join("")}
      </div>
      ${_===a.id&&b?`<div style="font-size:0.68rem; color:#fde047;">★ <strong>Main Story:</strong> ${s(b)}</div>`:""}
      ${D}
      ${O}
      ${E.length>0?`<div style="font-size:0.68rem; color:#6ee787;">Party Allies Here: <strong>${s(E.join(", "))}</strong></div>`:""}
      ${L===a.id&&o.slayerTask?`<div style="font-size:0.68rem; color:#fda4af;">${f("npc_slayer_master","px-icon-xs")} Active Slayer Target: <strong>${s(o.slayerTask.monsterName)} (${o.slayerTask.killed}/${o.slayerTask.required})</strong></div>`:""}
      <div class="equip-tooltip-actions">
        ${A}
        <button type="button" class="btn-primary btn-xs" id="btn-fast-travel" ${Y?"":"disabled"}>
          ${y}
        </button>
      </div>`;pe({owner:"world_map",key:`worldmap:${e}`,anchorEl:r,html:W,borderColor:a.accentColor,preferredSide:"right",wide:!0,ariaLabel:a.name,bindEvents:x=>{x.querySelector("[data-close-tt]")?.addEventListener("click",()=>{I("world_map")}),x.querySelector("#btn-set-waypoint")?.addEventListener("click",()=>{I("world_map"),p.onSetWaypoint?.(ee?null:a.id)}),x.querySelector("#btn-fast-travel")?.addEventListener("click",()=>{I("world_map"),p.send({type:"fast_travel",targetZoneId:a.id})})}})},l=De.map(([e,r])=>{const a=se[e],M=se[r];if(!a||!M)return"";const T=S.has(e)&&S.has(r);return`<line x1="${a.mapX}%" y1="${a.mapY}%" x2="${M.mapX}%" y2="${M.mapY}%" stroke="${T?"rgba(229, 190, 106, 0.58)":"rgba(130, 114, 90, 0.28)"}" stroke-width="${T?2.2:1.5}" stroke-dasharray="${T?"5 4":"3 5"}" />`}).join(""),n=we.map(e=>{const r=u===e.id,a=t.activeEquipTooltipOwner==="world_map"&&t.selectedWorldMapZoneId===e.id,M=S.has(e.id),T=!!(e.requiresQuestUnlock&&!qe(o,e.requiresQuestUnlock)),U=q.get(e.id)??[],Q=L===e.id,Y=G===e.id,y=w===e.id,E=p.activeWaypointZoneId===e.id,D=_===e.id;let O="";const A=[...ve[e.id]?.npcs??[]];if(e.id==="valenhold")for(const[x,V]of Object.entries(ve))x.startsWith("valenhold_")&&A.push(...V.npcs);if(A.length>0){let x=!1,V=!1,z=!1,Z=!1,te=!1;for(const Te of A){const K=We(o,Te.id);K&&(K.storyLine==="main"&&K.kind==="turnin"?x=!0:K.storyLine==="main"&&K.kind==="available"?V=!0:K.kind==="turnin"?z=!0:K.kind==="available"&&K.storyLine==="hunt"?Z=!0:K.kind==="available"&&(te=!0))}x?O='<span class="wm-badge wm-badge-main" title="Main Story Turn-In Ready">★?</span>':V?O='<span class="wm-badge wm-badge-main" title="Main Story Available">★!</span>':z?O='<span class="wm-badge wm-badge-turnin" title="Quest Turn-In Ready">?</span>':Z?O='<span class="wm-badge wm-badge-hunt" title="Hunting Bounty Available">!</span>':te&&(O='<span class="wm-badge wm-badge-quest" title="Quest Available">!</span>')}!O&&D&&(O=`<span class="wm-badge wm-badge-main" title="${s(b||"Main Story Objective")}">★</span>`);const W=[E?'<span class="wm-badge wm-badge-waypoint" title="Active Compass Waypoint">✦</span>':"",Y?`<span class="wm-badge wm-badge-wb" title="World Boss: ${s(k.bossName)} (${k.state==="active"?"LIVE!":"Spawning soon"})">${f("crown","px-icon-xs")}</span>`:"",y?`<span class="wm-badge wm-badge-event" title="World Event: ${s(g.name)} (+${g.bonusXpPct}% ${s(g.skill.toUpperCase())} XP)">${f(fe(g.skill),"px-icon-xs")}</span>`:"",r?'<span class="wm-badge wm-badge-you" title="You are here">YOU</span>':"",U.length>0?`<span class="wm-badge wm-badge-party" title="Party: ${s(U.join(", "))}">P×${U.length}</span>`:"",Q?`<span class="wm-badge wm-badge-slayer" title="Active Slayer Task Zone">${f("npc_slayer_master","px-icon-xs")}</span>`:"",O].filter(Boolean).join("");return`
      <button
        type="button"
        class="worldmap-node${a?" is-selected":""}${r?" is-current":""}${D?" is-main-story":""}${E?" is-waypoint":""}${Y?" is-wb-zone":""}${y?" is-event-zone":""}${!M||T?" is-undiscovered":""}"
        data-map-zone="${e.id}"
        data-tt-anchor="1"
        data-tt-owner="world_map"
        style="left:${e.mapX}%; top:${e.mapY}%; --zone-accent:${e.accentColor};"
        title="${s(e.name)} — ${s(e.levelLabel)}"
      >
        ${W?`<span class="worldmap-node-badges">${W}</span>`:""}
        <span class="worldmap-node-name">${T?`${f("lock","px-icon-xs")} `:M?"":"? "}${s(e.shortName)}</span>
        <span class="worldmap-node-lvl">${s(e.levelLabel)}</span>
      </button>`}).join(""),m=p.activeWaypointZoneId?se[p.activeWaypointZoneId]:null;if(i.innerHTML=`
    <div class="worldmap-top-bar">
      <button type="button" class="btn-primary btn-xs" id="btn-home-teleport" ${N||j>0||o.zoneId==="valenhold"?"disabled":""}>
        ${o.zoneId==="valenhold"?"In Valenhold ✓":j>0?`Home Teleport (${j}s)`:`${f("sparkle","px-icon-xs")} Home Teleport (Free)`}
      </button>
      ${m?`<button type="button" class="btn-secondary btn-xs wm-wp-clear-btn" id="btn-clear-waypoint" title="Clear active compass waypoint">✦ ${s(m.shortName)} ✕</button>`:""}
      ${h&&F>0?`<button type="button" class="btn-secondary btn-xs" id="btn-use-return-scroll" ${N||o.zoneId==="valenhold"?"disabled":""}>${f("scroll","px-icon-xs")} Return Scroll (×${F})</button>`:`<span style="font-size:0.68rem; color:var(--ink-muted);">Waystones: ${S.size}/${we.length} • Tap a zone for Waypoint or Fast Travel</span>`}
    </div>

    <div class="worldmap-scroll-wrap">
      <div class="worldmap-canvas" role="region" aria-label="Realm of Lutik World Map">
        <svg class="worldmap-edges-svg" aria-hidden="true">${l}</svg>
        ${n}
      </div>
    </div>

    <div class="worldmap-legend" aria-label="Map Legend">
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-main">★</span> Main Story</span>
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-turnin">?</span> Turn-In</span>
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-quest">!</span> Quest</span>
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-hunt">!</span> Hunt Bounty</span>
      <span class="worldmap-legend-item"><span class="wm-badge wm-badge-waypoint">✦</span> Waypoint</span>
    </div>
  `,he(i,"world_map"),i.querySelectorAll("[data-map-zone]").forEach(e=>{e.addEventListener("click",()=>{const r=e.dataset.mapZone??"valenhold";t.activeEquipTooltipOwner==="world_map"&&t.activeEquipTooltipKey===`worldmap:${r}`?I("world_map"):v(r,e)})}),i.querySelector("#btn-home-teleport")?.addEventListener("click",()=>{I("world_map"),p.send({type:"home_teleport"})}),i.querySelector("#btn-clear-waypoint")?.addEventListener("click",()=>{p.onSetWaypoint?.(null)}),i.querySelector("#btn-use-return-scroll")?.addEventListener("click",()=>{h&&(I("world_map"),p.send({type:"use_item",itemId:h.id}))}),t.pendingFocusWorldMapTooltip&&t.selectedWorldMapZoneId){const e=t.selectedWorldMapZoneId;t.pendingFocusWorldMapTooltip=!1,requestAnimationFrame(()=>{const r=i.querySelector(`[data-map-zone="${e}"]`);r&&r.isConnected&&v(e,r)})}else if(t.activeEquipTooltipOwner==="world_map"&&t.selectedWorldMapZoneId){const e=i.querySelector(`[data-map-zone="${t.selectedWorldMapZoneId}"]`);e?v(t.selectedWorldMapZoneId,e):I("world_map")}}function et(i,p){const{player:o,petsTab:B}=p,P=new Set(o.ownedPets??[]),k=new Set(o.ownedMounts??[]),g=o.activePetId??null,S=o.activeMountId??null,C=o.selectedMountId??o.ownedMounts?.[0]??null,q=`
    <div class="ge-gold-strip" style="margin-bottom:6px;">
      <span>${f("npc_pet_keeper","px-icon-sm")} <strong>Keeper Willow's Pet Sanctuary</strong> — Companions &amp; Royal Stables</span>
    </div>
    <div class="talents-tabs" role="tablist" aria-label="Pets and Mounts Tabs">
      <button type="button" role="tab" class="talents-tab-btn${B==="pets"?" active":""}" data-pets-tab="pets" id="tab-pets-list">
        Pets (${P.size}/${ye.length})
      </button>
      <button type="button" role="tab" class="talents-tab-btn${B==="mounts"?" active":""}" data-pets-tab="mounts" id="tab-mounts-list">
        Mounts (${k.size}/${ge.length})${S?' <span class="tab-badge tab-badge-gold">RIDING</span>':""}
      </button>
    </div>
  `;if(B==="mounts"){const d=S?be[S]:null,h=C?be[C]:null,F=d??h??be.meadow_pony,u=d?`
        <div class="pet-active-banner" style="border-color:${d.accentColor}99;">
          <div class="pet-portrait-box mount-portrait-box" style="border-color:${d.accentColor};">
            <img src="${ie(d.id)}" alt="${s(d.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div style="flex:1; min-width:0;">
            <strong style="color:${d.accentColor}; font-size:0.84rem;">★ Riding: ${s(d.name)} (+${Math.round(d.speedBonus*100)}% SPD)</strong>
            <div style="font-size:0.69rem; color:var(--ink-muted);">Ride or dismount anytime via <strong>☰ Menu → Mount</strong> or <strong>V</strong>! Combat is disabled while riding.</div>
          </div>
          <button type="button" class="btn-secondary btn-xs" id="btn-mount-dismount">Dismount</button>
        </div>`:!!(d||h)&&h?`
          <div class="pet-active-banner" style="border-color:${h.accentColor}66;">
            <div class="pet-portrait-box mount-portrait-box" style="border-color:${h.accentColor};">
              <img src="${ie(h.id)}" alt="${s(h.name)}" class="mount-portrait-img" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:${h.accentColor}; font-size:0.84rem;">Ready Steed: ${s(h.name)} (+${Math.round(h.speedBonus*100)}% SPD)</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Summon anytime from <strong>☰ Menu → Mount</strong> or press <strong>V</strong>. Visit Keeper Willow here to adopt or swap steeds.</div>
            </div>
            <button type="button" class="btn-primary btn-xs" id="btn-mount-ride-selected">Mount (V)</button>
          </div>`:`
          <div class="pet-active-banner">
            <div class="pet-portrait-box mount-portrait-box">
              <img src="${ie(F.id)}" alt="Mount" class="mount-portrait-img" style="opacity:0.45;" draggable="false" />
            </div>
            <div style="flex:1; min-width:0;">
              <strong style="color:var(--gold-bright); font-size:0.84rem;">Collectible Realm Mounts</strong>
              <div style="font-size:0.69rem; color:var(--ink-muted);">Adopt a Valenhold Meadow Pony (250g) or earn rare mounts from Diaries, Slayer, Bosses &amp; Rifts! Boosts speed (+30%–50%), no attacking while mounted.</div>
            </div>
          </div>`,N=ge.map(v=>{const l=k.has(v.id),n=S===v.id,m=C===v.id,e=H[v.rarity],r=Math.round(v.speedBonus*100);let a="";return n?a='<button type="button" class="btn-secondary btn-xs" data-mount-dismount="1">Dismount</button>':l?a=`
          <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
            <button type="button" class="btn-primary btn-xs" data-mount-ride="${v.id}">Ride (+${r}%)</button>
            ${m?'<span class="diary-claimed-tag">Default ✓</span>':`<button type="button" class="btn-secondary btn-xs" data-mount-select="${v.id}">Set Default</button>`}
          </div>`:v.adoptCostGold?a=`<button type="button" class="btn-primary btn-xs" data-mount-adopt="${v.id}" ${o.gold<v.adoptCostGold?"disabled":""}>Adopt (${v.adoptCostGold}g)</button>`:a=`<span style="font-size:0.64rem; color:var(--ink-muted);">${f("lock","px-icon-xs")} ${s(v.sourceLabel)}</span>`,`
        <div class="pet-card mount-card${n?" is-active":""}${l?"":" is-locked"}" style="border-color:${n?"#facc15":l?`${v.accentColor}77`:"rgba(130, 114, 90, 0.36)"};">
          <div class="pet-portrait-box mount-portrait-box" style="width:48px; height:42px; border-color:${l?v.accentColor:"rgba(130,114,90,0.4)"};">
            <img src="${ie(v.id)}" alt="${s(v.name)}" class="mount-portrait-img" draggable="false" />
          </div>
          <div class="pet-card-body">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:4px; flex-wrap:wrap;">
              <strong style="font-size:0.78rem; color:${l?v.accentColor:"var(--ink)"};">${s(v.name)}</strong>
              <div style="display:flex; gap:4px; align-items:center;">
                <span class="mount-speed-pill">+${r}% SPD</span>
                <span class="item-rarity-pill" style="color:${e.color};">${e.label}</span>
              </div>
            </div>
            <div style="font-size:0.65rem; color:var(--ink-muted);">${s(v.tagline)}</div>
            <div style="margin-top:4px;">${a}</div>
          </div>
        </div>`}).join("");i.innerHTML=`
      ${q}
      ${u}
      <div>
        <div class="bag-section-bar">
          <h3 class="section-heading" style="margin:0;">Royal Stable (${k.size} / ${ge.length})</h3>
          <span class="gold-pill">${o.gold}g</span>
        </div>
        <div class="pet-grid">${N}</div>
      </div>
    `,i.querySelectorAll("[data-pets-tab]").forEach(v=>{v.addEventListener("click",()=>{const l=v.dataset.petsTab;l&&p.onSetPetsTab(l)})}),i.querySelector("#btn-mount-dismount")?.addEventListener("click",()=>{p.send({type:"mount_toggle",mountId:null})}),i.querySelector("#btn-mount-ride-selected")?.addEventListener("click",()=>{p.send({type:"mount_toggle"})}),i.querySelectorAll("[data-mount-dismount]").forEach(v=>{v.addEventListener("click",()=>p.send({type:"mount_toggle",mountId:null}))}),i.querySelectorAll("[data-mount-ride]").forEach(v=>{v.addEventListener("click",()=>{const l=v.dataset.mountRide;l&&p.send({type:"mount_toggle",mountId:l})})}),i.querySelectorAll("[data-mount-select]").forEach(v=>{v.addEventListener("click",()=>{const l=v.dataset.mountSelect;l&&p.send({type:"mount_select",mountId:l})})}),i.querySelectorAll("[data-mount-adopt]").forEach(v=>{v.addEventListener("click",()=>{const l=v.dataset.mountAdopt;l&&p.send({type:"mount_adopt",mountId:l})})});return}const L=g?Oe[g]:null,G=o.petAutoLoot!==!1,w=o.petAutoFeedThreshold??35,[R]=Re(o),c=J[R]?.name??R,_=L?`
      <div class="pet-active-banner" style="border-color:${L.accentColor}88;">
        <div class="pet-portrait-box" style="border-color:${L.accentColor};">
          <img src="${ue(L.id)}" alt="${s(L.name)}" class="pet-portrait-img" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:${L.accentColor}; font-size:0.86rem;">★ Active Companion: ${s(L.name)}</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">${s(L.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${f("sparkle","px-icon-xs")} ${s(L.perk.summary)}</span></div>
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-pet-dismiss">Dismiss</button>
      </div>`:`
      <div class="pet-active-banner">
        <div class="pet-portrait-box">
          <img src="${ue("valen_pup")}" alt="Pet" class="pet-portrait-img" style="opacity:0.45;" draggable="false" />
        </div>
        <div style="flex:1; min-width:0;">
          <strong style="color:var(--gold-bright); font-size:0.84rem;">No Active Follower Pet</strong>
          <div style="font-size:0.7rem; color:var(--ink-muted);">Adopt a Valenhold Sanctuary dog or cat below, or hunt rare trophy pets for Auto-Loot, Auto-Feed &amp; passive perks!</div>
        </div>
      </div>`,b=Ze.map(d=>`<button type="button" class="settings-preset-btn${w===d?" active":""}" data-pet-feed="${d}">${d===0?"Off":`≤ ${d}% HP`}</button>`).join(""),j=ye.map(d=>{const h=P.has(d.id),F=g===d.id,$=H[d.rarity];let u="";F?u='<span class="diary-claimed-tag">Following ✓</span>':h?u=`<button type="button" class="btn-primary btn-xs" data-pet-summon="${d.id}">Summon</button>`:d.adoptCostGold?u=`<button type="button" class="btn-primary btn-xs" data-pet-adopt="${d.id}" ${o.gold<d.adoptCostGold?"disabled":""}>Adopt (${d.adoptCostGold}g)</button>`:u=`<span style="font-size:0.64rem; color:var(--ink-muted);">${f("lock","px-icon-xs")} ${s(d.sourceLabel)}</span>`;const N=!h&&!d.adoptCostGold;return`
      <div class="pet-card${F?" is-active":""}${N?" is-locked":""}" style="border-color:${F?"#facc15":h?`${d.accentColor}77`:d.adoptCostGold?`${d.accentColor}55`:"rgba(130, 114, 90, 0.36)"};">
        <div class="pet-portrait-box" style="width:42px; height:42px; border-color:${h||d.adoptCostGold?d.accentColor:"rgba(130,114,90,0.4)"};">
          <img src="${ue(d.id)}" alt="${s(d.name)}" class="pet-portrait-img" style="width:32px; height:32px;" draggable="false" />
        </div>
        <div class="pet-card-body">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:4px;">
            <strong style="font-size:0.78rem; color:${h||d.adoptCostGold?d.accentColor:"var(--ink)"};">${s(d.name)}</strong>
            <span class="item-rarity-pill" style="color:${$.color};">${$.label}</span>
          </div>
          <div style="font-size:0.65rem; color:var(--ink-muted);">${s(d.tagline)}</div>
          <div style="margin-top:3px;"><span class="pet-perk-pill">${f("sparkle","px-icon-xs")} ${s(d.perk.summary)}</span></div>
          <div style="margin-top:4px;">${u}</div>
        </div>
      </div>`}).join("");i.innerHTML=`
    ${q}
    ${_}

    <div class="pet-perks-card">
      <div class="settings-toggle-row" style="padding:0; border:none;">
        <div class="settings-toggle-info">
          <strong>Companion Auto-Loot</strong>
          <span class="settings-toggle-desc">Summoned pet automatically sweeps nearby coins &amp; loot within 3.2 tiles.</span>
        </div>
        <label class="settings-switch" aria-label="Toggle Pet Auto-Loot">
          <input id="toggle-pet-autoloot" type="checkbox" ${G?"checked":""} />
          <span class="settings-switch-slider"></span>
        </label>
      </div>
      <div class="pet-threshold-row">
        <div class="settings-toggle-info">
          <strong>Auto-Feed (Q Slot: ${s(c)})</strong>
          <span class="settings-toggle-desc">Automatically feeds your Q-slot healing potion/food below HP%.</span>
        </div>
        <div class="settings-size-presets" style="margin:0;">${b}</div>
      </div>
    </div>

    <div>
      <div class="bag-section-bar">
        <h3 class="section-heading" style="margin:0;">Follower Menagerie (${P.size} / ${ye.length})</h3>
        <span class="gold-pill">${o.gold}g</span>
      </div>
      <div class="pet-grid">${j}</div>
    </div>
  `,i.querySelectorAll("[data-pets-tab]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.petsTab;h&&p.onSetPetsTab(h)})}),i.querySelector("#btn-pet-dismiss")?.addEventListener("click",()=>{p.send({type:"pet_set_active",petId:null})}),i.querySelector("#toggle-pet-autoloot")?.addEventListener("change",d=>{p.send({type:"pet_set_settings",autoLoot:d.currentTarget.checked})}),i.querySelectorAll("[data-pet-feed]").forEach(d=>{d.addEventListener("click",()=>{p.send({type:"pet_set_settings",autoFeedThreshold:Number(d.dataset.petFeed)})})}),i.querySelectorAll("[data-pet-adopt]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.petAdopt;h&&p.send({type:"pet_adopt",petId:h})})}),i.querySelectorAll("[data-pet-summon]").forEach(d=>{d.addEventListener("click",()=>{const h=d.dataset.petSummon;h&&p.send({type:"pet_set_active",petId:h})})})}export{de as renderCodex,ae as renderMarket,et as renderPets,Xe as renderSlayer,Je as renderWorldMap};
