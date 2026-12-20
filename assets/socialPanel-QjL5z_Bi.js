import{u as w,D as ke,J as Ce,H as Pe,t as se,e as Ae,c as Me}from"./sprites-BGUX-PbJ.js";import{o as s,l as Le,m as y,q as ce,t as qe,L as Re,R as Ge,u as Ne,v as Y,w as Se,d as V,x as J,y as $e,z as oe,A as re,B as He,C as Be,E as ze,F as Oe}from"./modals-uUov_nGC.js";import{bz as De,C as K,a7 as Z,bW as je,a2 as Fe,bX as pe,bY as ee,bZ as We,b_ as Ue,b$ as Xe,c0 as Qe,c1 as Ee,c2 as ue,c3 as Ve,w as Ye,R as O,a0 as fe,aE as Ke,c4 as W,c5 as Ze,c6 as Je,aP as et,c7 as tt,I as he,c8 as xe,c9 as at,ca as st,cb as we,cc as me,aR as lt,by as Te,cd as it,ce as Ie,cf as ve}from"./shared-xkh90k2I.js";let te="party",ae="all";const be=[{id:"pq",label:"Party Quests"},{id:"rift",label:"Arcane Rifts"},{id:"trial",label:"Endless Trial"},{id:"world_boss",label:"World Boss"},{id:"open_world",label:"Open World"}];function ge(e,a){const{player:l,parties:o,pendingPartyInvites:P,nearbyPlayers:R}=a,k=o.find(t=>t.id===l.partyId)??null,L=!!(k&&k.leaderId===l.id),B=o.filter(t=>!!t.lfg).sort((t,v)=>(v.lfg?.postedAt??0)-(t.lfg?.postedAt??0)),u=`
    <div class="talents-tabs" role="tablist">
      <button type="button" role="tab" class="talents-tab-btn${te==="party"?" active":""}" data-party-tab="party">
        Party &amp; Dungeons
      </button>
      <button type="button" role="tab" class="talents-tab-btn${te==="lfg"?" active":""}" data-party-tab="lfg">
        Party Finder (${B.length})
      </button>
    </div>
  `;if(te==="lfg"){const t=!k||L,v=k?.lfg??null,T=[`<button type="button" class="hs-cat-pill${ae==="all"?" active":""}" data-lfg-filter="all">All (${B.length})</button>`,...be.map($=>{const H=B.filter(g=>g.lfg?.activity===$.id).length;return`<button type="button" class="hs-cat-pill${ae===$.id?" active":""}" data-lfg-filter="${$.id}">${s($.label)}${H>0?` (${H})`:""}</button>`})].join(""),i=ae==="all"?B:B.filter($=>$.lfg?.activity===ae),p=i.length===0?'<div class="pq-card" style="color:var(--ink-muted); font-size:0.78rem;">No open listings match this filter yet. Post your own group above so nearby and online heroes can 1-tap join!</div>':i.map($=>{const H=$.lfg,g=be.find(Q=>Q.id===H.activity)?.label??H.activity,D=k?.id===$.id,X=$.members.length>=W,ie=!D&&l.level<H.minLevel,de=$.members.map(Q=>{const _e=Q.subClass?Z[Q.subClass]?.name:K[Q.classId].name;return`<span class="item-rarity-pill">${Q.id===$.leaderId?"★ ":""}${s(Q.name)} Lv.${Q.level} ${s(_e)}</span>`}).join("");return`
                <div class="pq-card" style="border-color:${D?"var(--gold-bright)":"rgba(255,215,130,0.22)"};">
                  <div class="pq-card-head">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <span class="lfg-activity-pill is-${H.activity}">${s(g)}</span>
                      <strong>${s($.name)}</strong>
                    </div>
                    <span class="item-rarity-pill" style="color:${X?"#f87171":"#6ee787"};">${$.members.length}/${W} • Lv.${H.minLevel}+</span>
                  </div>
                  ${H.note?`<div class="item-stats-line" style="color:var(--ink-main);">“${s(H.note)}”</div>`:""}
                  <div style="display:flex; flex-wrap:wrap; gap:4px; margin-top:4px;">${de}</div>
                  <div class="item-actions" style="margin-top:8px;">
                    ${D?L?'<button type="button" class="btn-danger btn-xs" id="btn-lfg-unlist-inline">Remove Listing</button>':'<span class="item-rarity-pill" style="color:var(--gold-bright);">Your Current Party</span>':`<button type="button" class="btn-primary btn-xs" data-lfg-join="${$.id}" ${X||ie?"disabled":""}>
                             ${X?"Party Full":ie?`Requires Lv.${H.minLevel}+`:"Join Group"}
                           </button>`}
                  </div>
                </div>`}).join("");e.innerHTML=`
      ${u}
      <div class="pq-card lfg-form-card">
        <div class="pq-card-head">
          <strong>${v?"Manage Your Party Finder Listing":"Post a Group to Party Finder"}</strong>
          ${v?'<span class="item-rarity-pill" style="color:#6ee787;">Live</span>':""}
        </div>
        ${t?`
          <form id="lfg-post-form" class="lfg-form-card">
            <div class="lfg-form-row">
              <select id="lfg-activity-select" class="lfg-select" aria-label="Activity">
                ${be.map($=>`<option value="${$.id}"${(v?.activity??"pq")===$.id?" selected":""}>${s($.label)}</option>`).join("")}
              </select>
              <input id="lfg-min-level" class="lfg-level-input" type="number" min="1" max="60" value="${v?.minLevel??Math.max(1,l.level-3)}" title="Minimum Level" placeholder="Min Lv" />
              <input id="lfg-note-input" class="lfg-note-input" type="text" maxlength="60" placeholder="Note (e.g. Fast Rift Tier 2, Need Tank)..." value="${s(v?.note??"")}" />
            </div>
            <div class="item-actions" style="margin:0;">
              <button type="submit" class="btn-primary btn-xs">${v?"Update Listing":"Post to Party Finder"}</button>
              ${v?'<button type="button" class="btn-danger btn-xs" id="btn-lfg-unlist">Unlist</button>':""}
            </div>
          </form>`:'<div class="item-stats-line">Only the Party Leader can post or update your party’s listing.</div>'}
      </div>
      <div class="hs-cat-group">${T}</div>
      <div style="display:flex; flex-direction:column; gap:8px;">${p}</div>
    `,e.querySelectorAll("[data-party-tab]").forEach($=>{$.addEventListener("click",()=>{te=$.dataset.partyTab==="lfg"?"lfg":"party",ge(e,a)})}),e.querySelectorAll("[data-lfg-filter]").forEach($=>{$.addEventListener("click",()=>{ae=$.dataset.lfgFilter??"all",ge(e,a)})}),e.querySelector("#lfg-post-form")?.addEventListener("submit",$=>{$.preventDefault();const H=e.querySelector("#lfg-activity-select"),g=e.querySelector("#lfg-min-level"),D=e.querySelector("#lfg-note-input"),X=H?.value??"pq",ie=Math.max(1,Math.min(60,Math.floor(Number(g?.value)||1))),de=D?.value.trim()??"";a.send({type:"party_set_lfg",lfg:{activity:X,minLevel:ie,note:de}})});const m=()=>a.send({type:"party_set_lfg",lfg:null});e.querySelector("#btn-lfg-unlist")?.addEventListener("click",m),e.querySelector("#btn-lfg-unlist-inline")?.addEventListener("click",m),e.querySelectorAll("[data-lfg-join]").forEach($=>{$.addEventListener("click",()=>a.send({type:"party_join",partyId:$.dataset.lfgJoin}))});return}const h=k?k.members.filter(t=>t.zoneId===l.zoneId).length:1,x=Te(h),C=[1,2,3,4].map(t=>{const v=Te(t),T=it(t),i=Math.round(T/t*100);return`
        <div class="party-xp-tier${(k?h===t:t===1)?" is-active":""}">
          <span class="party-xp-size">${t}/${W}</span>
          <strong class="party-xp-bonus">${v===0?"Base":`+${v}% Pool`}</strong>
          <span class="party-xp-each">${i}% each</span>
        </div>`}).join(""),r=`
    <div class="party-xp-card">
      <div class="quick-slots-head" style="margin-bottom:6px;">
        <span style="font-size:0.78rem; font-weight:700; color:var(--gold-bright);">Cooperative Party XP Scaling (Max ${W})</span>
        <span class="item-rarity-pill" style="color:${x>0?"#4ade80":"var(--ink-muted)"};">
          ${x>0?`Active: +${x}% Pool`:"Solo (100%)"}
        </span>
      </div>
      <div class="party-xp-grid">${C}</div>
      <div class="item-stats-line" style="margin-top:6px;">
        XP splits across party allies in the same zone — bigger parties earn a bigger bonus pool and auto-share party buffs!
      </div>
    </div>`,q=P.length>0?`
        <div class="pq-card" style="border-color:#38bdf8;">
          <div class="pq-card-head">
            <strong style="color:#7dd3fc;">Incoming Party Invites (${P.length})</strong>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${P.map(t=>`
                <div class="social-row">
                  <div>
                    <strong>${s(t.partyName)}</strong>
                    <div class="item-stats-line">Invited by ${s(t.inviterName)} (${t.memberCount}/${W})</div>
                  </div>
                  <div class="item-actions" style="margin:0;">
                    <button type="button" class="btn-primary btn-xs" data-accept-party="${t.partyId}">Accept</button>
                    <button type="button" class="btn-secondary btn-xs" data-decline-party="${t.partyId}">Decline</button>
                  </div>
                </div>`).join("")}
          </div>
        </div>`:"",_=R.filter(t=>t.id!==l.id&&(!k||!k.members.some(v=>v.id===t.id))),G=!k||L&&k.members.length<W?`
      <form id="party-invite-form" class="social-inline-form">
        <input id="party-invite-input" type="text" maxlength="20" placeholder="Invite player by name..." autocomplete="off" />
        <button type="submit" class="btn-primary btn-xs">Invite</button>
      </form>
      ${_.length>0?`<div class="nearby-quick-row">
              <span class="nearby-quick-label">Nearby:</span>
              ${_.slice(0,6).map(t=>`<button type="button" class="btn-secondary btn-xs" data-quick-party-invite="${s(t.name)}">+ ${s(t.name)} (Lv.${t.level})</button>`).join("")}
            </div>`:""}`:"",n=k?`
      <div class="pq-card" style="border-color:var(--gold-bright);">
        <div class="pq-card-head">
          <strong>${s(k.name)}</strong>
          <span class="item-rarity-pill" style="color:var(--gold-bright);">${k.members.length} / ${W}</span>
        </div>
        <div class="social-roster-list">
          ${k.members.map(t=>{const v=t.subClass?Z[t.subClass]?.name:null,T=Math.max(0,Math.min(100,Math.round(t.hp/Math.max(1,t.maxHp)*100))),i=t.zoneId===l.zoneId;return`
                <div class="social-roster-row">
                  <div class="social-roster-main">
                    <div class="social-roster-name">
                      <strong>${s(t.name)}</strong>
                      ${t.id===k.leaderId?'<span class="rank-pill rank-leader">★ Leader</span>':""}
                      <span class="item-rarity-pill">Lv.${t.level} ${s(v??K[t.classId].name)}</span>
                      <span class="zone-sync-pill${i?" is-same":""}">${i?"In Zone":s(t.zoneId)}</span>
                    </div>
                    <div class="skill-xp-track" style="height:6px; margin-top:4px;">
                      <div class="skill-xp-fill" style="width:${T}%; background:#4ade80;"></div>
                    </div>
                  </div>
                  ${L&&t.id!==l.id?`<div class="item-actions" style="margin:0;">
                          <button type="button" class="btn-secondary btn-xs" data-party-promote="${t.id}">Promote</button>
                          <button type="button" class="btn-danger btn-xs" data-party-kick="${t.id}">Kick</button>
                        </div>`:""}
                </div>`}).join("")}
        </div>
        ${G}
        <div class="item-actions" style="margin-top:8px;">
          ${L&&k.members.length>=2?'<button type="button" class="btn-primary btn-xs" id="btn-party-ready-check">✓ Ready Check</button>':""}
          <button type="button" class="btn-danger btn-xs" id="btn-party-leave">Leave Party</button>
        </div>
      </div>`:`
      <div class="pq-card">
        <div class="item-stats-line">Create a party (up to ${W} heroes) or invite an online hero directly to start earning scaling Party XP bonuses!</div>
        <div class="item-actions">
          <button type="button" class="btn-primary" style="height:36px; padding:0 14px; font-size:0.8rem;" id="btn-party-create">Create Party</button>
        </div>
        ${G}
        ${o.length>0?`<div style="display:flex; flex-direction:column; gap:6px; margin-top:8px;">
                <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">Open Parties:</div>
                ${o.map(t=>`
                  <div class="social-row">
                    <span style="font-size:0.78rem;"><strong>${s(t.name)}</strong> (${t.members.length}/${W})</span>
                    <button type="button" class="btn-secondary btn-xs" data-join-party="${t.id}" ${t.members.length>=W?"disabled":""}>${t.members.length>=W?"Full":"Join"}</button>
                  </div>`).join("")}
              </div>`:'<div style="font-size:0.74rem; color:var(--ink-muted); margin-top:4px;">No open parties yet — create one, invite a friend, or enter a Party Quest solo!</div>'}
      </div>`,d=!!(k&&L&&k.members.length>=2),c=l.highestRiftTier??0,I=Math.min(me,c+1),N=Ze.map(t=>{const v=t.tier>I,T=t.tier<=c,i=O[t.minRewardRarity];return`
      <div class="pq-card rift-tier-card${v?" is-locked":T?" is-cleared":""}">
        <div class="pq-card-head">
          <strong>${s(t.name)}</strong>
          <span class="item-rarity-pill" style="color:${T?"#6ee787":v?"#94a3b8":"#f59e0b"}">
            ${T?"Cleared ✓":v?`Clear Tier ${t.tier-1}`:`Rec. Lv.${t.recommendedLevel}`}
          </span>
        </div>
        <div class="item-stats-line">
          Multi-chamber dungeon • Fog-of-War Minimap • ${t.eliteAffixCount}-Affix Elites • Shrines • Gilded Goblin
        </div>
        <div class="item-stats-line" style="color:var(--gold-bright);">
          Clear Bounty: +${t.rewardXp} XP • +${t.rewardGold}g • +${t.rewardStones} Stones • Scroll • Guaranteed
          <span style="color:${i.color}; font-weight:700;">${i.label}+</span> Gear${t.minRewardRarity!=="rare"?" (★ Aspect)":""}
        </div>
        <div class="item-actions">
          ${d&&!v?`<button type="button" class="btn-primary" style="height:36px; padding:0 14px; font-size:0.78rem;" data-rc-rift="${t.tier}" data-rc-label="${s(t.name)}">✓ Ready Check &amp; Enter Tier ${t.tier}</button>
                 <button type="button" class="btn-secondary btn-xs" data-enter-rift="${t.tier}">Launch Now</button>`:`<button type="button" class="btn-primary" style="height:36px; padding:0 14px; font-size:0.78rem;" data-enter-rift="${t.tier}" ${v?"disabled":""}>
                   ${v?`Locked (Clear Tier ${t.tier-1})`:k?`Open Rift Tier ${t.tier} with Party`:`Enter Rift Tier ${t.tier}`}
                 </button>`}
        </div>
      </div>`}).join(""),F=Je.map(t=>{const v=l.level<t.minLevel;return`
      <div class="pq-card">
        <div class="pq-card-head">
          <strong>${s(t.name)}</strong>
          <span class="item-rarity-pill">Lv.${t.minLevel}+ • ${t.recommendedParty}</span>
        </div>
        <div class="item-stats-line">${s(t.description)}</div>
        <div class="item-stats-line" style="color:var(--gold-bright);">
          Rewards: +${t.rewardXp} XP • +${t.rewardGold}g • +${t.rewardTokens} PQ Tokens • +${t.rewardStones} Stones • Guaranteed ${O[t.guaranteedMinRarity].label}+ Relic
        </div>
        <div class="item-actions">
          ${d&&!v?`<button type="button" class="btn-primary" style="height:38px; padding:0 14px; font-size:0.8rem;" data-rc-pq="${t.id}" data-rc-label="${s(t.name)}">✓ Ready Check &amp; Launch PQ</button>
                 <button type="button" class="btn-secondary btn-xs" data-enter-pq="${t.id}">Launch Now</button>`:`<button type="button" class="btn-primary" style="height:38px; padding:0 14px; font-size:0.8rem;" data-enter-pq="${t.id}" ${v?"disabled":""}>
                   ${v?`Requires Lv.${t.minLevel}`:k?"Launch PQ with Party":"Enter Instanced PQ"}
                 </button>`}
        </div>
      </div>`}).join(""),f=et(l,"pq_token"),S=tt.map(t=>{const v=he[t.templateId];if(!v)return"";const T=v.defaultRarity??"epic",i=O[T],p=f>=t.tokenCost,m=v.kind==="equipment"&&v.slot&&v.baseStats?oe(l,v.baseStats,v.slot,!1):"";return`
      <div class="item-card item-card-with-sprite" style="border-color:${i.color}55;">
        ${Y(t.templateId,T,{compact:!0,viewerClassId:l.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${i.color}">${s(v.name)}</span>
            <span class="item-card-pills">
              ${re(v,l)}
              <span class="item-rarity-pill" style="color:#38bdf8;">${t.tokenCost} PQ Tokens</span>
            </span>
          </div>
          <div class="item-stats-line">${s(t.note)}</div>
          ${m}
          <div class="item-stats-line" style="color:var(--ink-muted);">${s(v.description)}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-pq-buy="${t.templateId}" ${p?"":"disabled"}>
              ${p?`Redeem (${t.tokenCost} Tokens)`:`Need ${t.tokenCost} Tokens`}
            </button>
          </div>
        </div>
      </div>`}).join(""),b=l.bestTrialWave??0,A=l.arenaTokens??0,M=b>=we,z=(l.ownedMounts??[]).includes("arena_charger")||b>=xe,j=at.map(t=>`<span class="trial-mod-chip" style="border-color:${t.color}77; color:${t.color};" title="${s(t.desc)}">${s(t.name)}</span>`).join(""),U=st.map(t=>{const v=he[t.templateId];if(!v)return"";const T=v.defaultRarity??"rare",i=O[T],p=A>=t.tokenCost;return`
      <div class="item-card item-card-with-sprite" style="border-color:${i.color}55;">
        ${Y(t.templateId,T,{compact:!0,viewerClassId:l.classId})}
        <div class="item-card-content">
          <div class="item-card-top">
            <span class="item-name" style="color:${i.color}">${s(v.name)}</span>
            <span class="item-rarity-pill" style="color:#fda4af;">${t.tokenCost} Arena Tokens</span>
          </div>
          <div class="item-stats-line">${s(t.note)}</div>
          <div class="item-actions">
            <button type="button" class="btn-primary btn-xs" data-trial-buy="${t.templateId}" ${p?"":"disabled"}>
              ${p?`Redeem (${t.tokenCost} Tokens)`:`Need ${t.tokenCost} Tokens`}
            </button>
          </div>
        </div>
      </div>`}).join(""),le=`
    <div class="pq-card trial-arena-card">
      <div class="pq-card-head">
        <strong style="color:#fda4af;">${w("sword_cross","px-icon-sm")} Endless Trial Arena (Wave Challenge)</strong>
        <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
          <span class="item-rarity-pill" style="color:#fda4af;">Tokens: <strong>${A}</strong></span>
          <span class="item-rarity-pill" style="color:#fde047;">Best Wave: <strong>${b}</strong></span>
        </div>
      </div>
      <div class="item-stats-line">
        Battle escalating solo or party waves (Waves 1–25+) with rotating modifiers and a Boss Wave every 3rd round! Earn Arena Tokens every wave to redeem Mythic rewards below.
      </div>
      <div class="trial-milestones-row">
        <span class="trial-milestone-pill${M?" is-done":""}">
          ${M?"✓":w("lock","px-icon-xs")} Wave ${we}: ${w("sword_cross","px-icon-xs")} Gladiator Damage Skin
        </span>
        <span class="trial-milestone-pill${z?" is-done":""}">
          ${z?"✓":w("lock","px-icon-xs")} Wave ${xe}: ${w("horse","px-icon-xs")} Gilded Arena Charger
        </span>
      </div>
      <div class="trial-mod-list">${j}</div>
      <div class="item-actions" style="margin-top:8px;">
        ${d?`<button type="button" class="btn-primary" style="height:34px; padding:0 14px; font-size:0.78rem;" id="btn-rc-trial">✓ Ready Check &amp; Enter Trial</button>
               <button type="button" class="btn-secondary btn-xs" id="btn-enter-trial">Launch Now</button>`:`<button type="button" class="btn-primary" style="height:34px; padding:0 14px; font-size:0.78rem;" id="btn-enter-trial">${w("sword_cross","px-icon-xs")} Enter Endless Trial Arena</button>`}
        <button type="button" class="btn-secondary btn-xs" id="btn-trial-hiscores">${w("trophy","px-icon-xs")} Trials Hiscores</button>
      </div>
    </div>`;e.innerHTML=`
    ${u}
    <div>
      <h3 class="section-heading">Your Party</h3>
      ${q}
      ${r}
      ${n}
    </div>
    <div>
      <h3 class="section-heading">Endless Trial Arena</h3>
      ${le}
      <div class="quick-slots-head" style="margin:8px 0 6px;">
        <h3 class="section-heading" style="margin:0;">Arena Token Reward Shop</h3>
        <span class="item-rarity-pill" style="color:#fda4af;">Arena Tokens: <strong>${A}</strong></span>
      </div>
      <div class="shop-grid">${U}</div>
    </div>
    <div>
      <div class="quick-slots-head" style="margin-bottom:6px;">
        <h3 class="section-heading" style="margin:0;">Procedural Arcane Rifts (Tiers 1–${me})</h3>
        <span class="item-rarity-pill" style="color:#f59e0b;">Highest Cleared: Tier ${c} / ${me}</span>
      </div>
      <div style="display:flex; flex-direction:column; gap:9px;">${N}</div>
    </div>
    <div>
      <h3 class="section-heading">Instanced Party Quests (Co-op Trials)</h3>
      <div style="display:flex; flex-direction:column; gap:9px;">${F}</div>
    </div>
    <div>
      <div class="quick-slots-head" style="margin-bottom:6px;">
        <h3 class="section-heading" style="margin:0;">Lyra’s PQ Commendation Token Shop</h3>
        <span class="item-rarity-pill" style="color:#38bdf8;">Your PQ Tokens: <strong>${f}</strong></span>
      </div>
      <div class="shop-grid">${S}</div>
    </div>
  `,e.querySelectorAll("[data-party-tab]").forEach(t=>{t.addEventListener("click",()=>{te=t.dataset.partyTab==="lfg"?"lfg":"party",ge(e,a)})}),e.querySelector("#btn-party-ready-check")?.addEventListener("click",()=>{a.send({type:"party_ready_check_start",activity:{kind:"general",label:"Party Ready Check"}})}),e.querySelector("#btn-rc-trial")?.addEventListener("click",()=>{a.send({type:"party_ready_check_start",activity:{kind:"trial",label:"Endless Trial Arena"}}),a.onClose()}),e.querySelector("#btn-enter-trial")?.addEventListener("click",()=>{a.send({type:"trial_enter"}),a.onClose()}),e.querySelector("#btn-trial-hiscores")?.addEventListener("click",()=>{a.onSetSkillsTab("hiscores"),a.onSelectHiscoresCategory("trials"),a.onOpenModal?.("skills")}),e.querySelectorAll("[data-trial-buy]").forEach(t=>{t.addEventListener("click",()=>{const v=t.dataset.trialBuy;v&&a.send({type:"trial_buy_reward",templateId:v})})}),e.querySelector("#btn-party-create")?.addEventListener("click",()=>a.send({type:"party_create"})),e.querySelector("#btn-party-leave")?.addEventListener("click",()=>a.send({type:"party_leave"})),e.querySelectorAll("[data-join-party]").forEach(t=>{t.addEventListener("click",()=>a.send({type:"party_join",partyId:t.dataset.joinParty}))}),e.querySelectorAll("[data-accept-party]").forEach(t=>{t.addEventListener("click",()=>a.send({type:"party_respond_invite",partyId:t.dataset.acceptParty,accept:!0}))}),e.querySelectorAll("[data-decline-party]").forEach(t=>{t.addEventListener("click",()=>a.send({type:"party_respond_invite",partyId:t.dataset.declineParty,accept:!1}))}),e.querySelector("#party-invite-form")?.addEventListener("submit",t=>{t.preventDefault();const v=e.querySelector("#party-invite-input"),T=v?.value.trim()??"";T&&(a.send({type:"party_invite",targetName:T}),v&&(v.value=""))}),e.querySelectorAll("[data-quick-party-invite]").forEach(t=>{t.addEventListener("click",()=>a.send({type:"party_invite",targetName:t.dataset.quickPartyInvite}))}),e.querySelectorAll("[data-party-promote]").forEach(t=>{t.addEventListener("click",()=>a.send({type:"party_promote",memberId:t.dataset.partyPromote}))}),e.querySelectorAll("[data-party-kick]").forEach(t=>{t.addEventListener("click",()=>a.send({type:"party_kick",memberId:t.dataset.partyKick}))}),e.querySelectorAll("[data-rc-rift]").forEach(t=>{t.addEventListener("click",()=>{const v=Number(t.dataset.rcRift||1),T=t.dataset.rcLabel||`Rift Tier ${v}`;a.send({type:"party_ready_check_start",activity:{kind:"rift",tier:v,label:T}}),a.onClose()})}),e.querySelectorAll("[data-enter-rift]").forEach(t=>{t.addEventListener("click",()=>{const v=Number(t.dataset.enterRift||1);a.send({type:"rift_enter",tier:v}),a.onClose()})}),e.querySelectorAll("[data-rc-pq]").forEach(t=>{t.addEventListener("click",()=>{const v=t.dataset.rcPq,T=t.dataset.rcLabel||"Party Quest";a.send({type:"party_ready_check_start",activity:{kind:"pq",pqId:v,label:T}}),a.onClose()})}),e.querySelectorAll("[data-enter-pq]").forEach(t=>{t.addEventListener("click",()=>{a.send({type:"pq_enter",pqId:t.dataset.enterPq}),a.onClose()})}),e.querySelectorAll("[data-pq-buy]").forEach(t=>{t.addEventListener("click",()=>{a.send({type:"pq_buy_reward",templateId:t.dataset.pqBuy})})})}function nt(e,a){const{player:l,guild:o,guildDirectory:P,pendingGuildInvites:R,nearbyPlayers:k,serverNow:L}=a;if(!o){const i=R.length>0?`
          <div class="pq-card" style="border-color:#f59e0b;">
            <div class="pq-card-head">
              <strong style="color:var(--gold-bright);">Pending Guild Invites (${R.length})</strong>
            </div>
            <div style="display:flex; flex-direction:column; gap:6px;">
              ${R.map(g=>`
                  <div class="social-row">
                    <div>
                      <strong style="color:${s(g.guildColor)};">[${s(g.guildTag)}] ${s(g.guildName)}</strong>
                      <div class="item-stats-line">Invited by ${s(g.inviterName)}</div>
                    </div>
                    <div class="item-actions" style="margin:0;">
                      <button type="button" class="btn-primary btn-xs" data-accept-guild="${g.guildId}">Join Guild</button>
                      <button type="button" class="btn-secondary btn-xs" data-decline-guild="${g.guildId}">Decline</button>
                    </div>
                  </div>`).join("")}
            </div>
          </div>`:"",p=je.map(g=>`<button type="button" class="guild-pick-btn${y.guildCreateEmblem===g.id?" active":""}" data-guild-emblem="${g.id}" title="${s(g.label)}">${w(ce(g.id),"px-icon-sm")}</button>`).join(""),m=Fe.map(g=>`<button type="button" class="guild-color-dot${y.guildCreateColor===g.hex?" active":""}" data-guild-color="${g.hex}" style="background:${g.hex};" title="${s(g.label)}" aria-label="${s(g.label)}"></button>`).join(""),$=pe.map(g=>`
        <div class="guild-perk-pill">
          <span class="guild-perk-lv">Lv.${g.level}</span>
          <div>
            <strong>${s(g.name)}</strong>
            <span>${s(g.summary)}</span>
          </div>
        </div>`).join(""),H=P.length>0?P.map(g=>{const D=w(ce(g.emblem),"px-icon-xs");return`
                <div class="social-row">
                  <div>
                    <strong style="color:${s(g.color)};">${D} [${s(g.tag)}] ${s(g.name)}</strong>
                    <div class="item-stats-line">Guild Lv.${g.level} • Leader: ${s(g.leaderName)}</div>
                  </div>
                  <span class="item-rarity-pill">${g.memberCount}/${g.maxMembers}</span>
                </div>`}).join(""):'<div style="font-size:0.76rem; color:var(--ink-muted);">No guilds founded on this realm yet — be the first to raise a banner!</div>';e.innerHTML=`
      ${i}
      <div class="pq-card" style="border-color:var(--gold-bright);">
        <div class="pq-card-head">
          <strong>Found a New Guild</strong>
          <span class="gold-pill">${ee}g</span>
        </div>
        <div class="item-stats-line">
          Unite adventurers under a shared <strong>[TAG]</strong>, earn Guild Points (GP) from monsters, quests, PQs &amp; Rifts, unlock passive perks, and sound the <strong>Guild Rally Banner</strong>!
        </div>
        <form id="guild-create-form" class="guild-create-form">
          <div class="guild-form-row">
            <input id="guild-name-input" type="text" maxlength="22" placeholder="Guild Name (e.g. Dawnblades)" autocomplete="off" required />
            <input id="guild-tag-input" type="text" maxlength="5" placeholder="TAG" style="max-width:96px; text-transform:uppercase;" autocomplete="off" required />
          </div>
          <div class="guild-picker-row">
            <span class="nearby-quick-label">Emblem:</span>
            <div class="guild-pick-group">${p}</div>
          </div>
          <div class="guild-picker-row">
            <span class="nearby-quick-label">Color:</span>
            <div class="guild-pick-group">${m}</div>
          </div>
          <div class="item-actions" style="margin-top:4px;">
            <button type="submit" class="btn-primary" id="btn-guild-create" style="height:38px; padding:0 16px;" ${l.gold<ee?"disabled":""}>
              ${l.gold<ee?`Need ${ee}g (Have ${l.gold}g)`:`Found Guild (${ee}g)`}
            </button>
          </div>
        </form>
      </div>

      <div>
        <h3 class="section-heading">Guild Level Perks</h3>
        <div class="guild-perks-grid">${$}</div>
      </div>

      <div>
        <h3 class="section-heading">Realm Guild Directory (${P.length})</h3>
        <div style="display:flex; flex-direction:column; gap:6px;">${H}</div>
      </div>
    `,e.querySelectorAll("[data-accept-guild]").forEach(g=>{g.addEventListener("click",()=>a.send({type:"guild_respond_invite",guildId:g.dataset.acceptGuild,accept:!0}))}),e.querySelectorAll("[data-decline-guild]").forEach(g=>{g.addEventListener("click",()=>a.send({type:"guild_respond_invite",guildId:g.dataset.declineGuild,accept:!1}))}),e.querySelectorAll("[data-guild-emblem]").forEach(g=>{g.addEventListener("click",()=>{y.guildCreateEmblem=g.dataset.guildEmblem,e.querySelectorAll(".guild-pick-btn").forEach(D=>D.classList.remove("active")),g.classList.add("active")})}),e.querySelectorAll("[data-guild-color]").forEach(g=>{g.addEventListener("click",()=>{y.guildCreateColor=g.dataset.guildColor,e.querySelectorAll(".guild-color-dot").forEach(D=>D.classList.remove("active")),g.classList.add("active")})}),e.querySelector("#guild-create-form")?.addEventListener("submit",g=>{g.preventDefault();const D=e.querySelector("#guild-name-input")?.value.trim()??"",X=e.querySelector("#guild-tag-input")?.value.trim()??"";!D||!X||a.send({type:"guild_create",name:D,tag:X,emblem:y.guildCreateEmblem,color:y.guildCreateColor})});return}const B=w(ce(o.emblem),"px-icon-sm"),h=o.members.find(i=>i.id===l.id)?.rank??"member",x=h==="leader",C=h==="leader"||h==="officer",r=Math.max(0,Math.min(100,Math.round(o.xp/Math.max(1,o.xpToNext)*100))),q=o.lastRallyAt?Math.max(0,We-(L-o.lastRallyAt)):0,_=q<=0,E=10+o.level*2,G=Ue(o.level),n=pe.map(i=>{const p=o.level>=i.level;return`
      <div class="guild-perk-pill${p?" is-unlocked":" is-locked"}" title="${s(`${i.name} (Guild Lv.${i.level}): ${i.summary}`)}">
        <span class="guild-perk-lv">${p?w(qe(i.icon),"px-icon-xs"):`Lv.${i.level}`}</span>
        <div>
          <strong>${s(i.name)}</strong>
          <span>${s(i.summary)}</span>
        </div>
      </div>`}).join(""),d=o.bannerBuffReadyAt?Math.max(0,o.bannerBuffReadyAt-L):0,c=G.unlocksBanner&&C&&d<=0,I=o.milestones??{monstersSlain:0,resourcesGathered:0,questsCompleted:0,claimedIds:[]},N=Xe.map(i=>{const p=I[i.stat]??0,m=I.claimedIds.includes(i.id)||p>=i.goal,$=Math.min(100,Math.round(p/Math.max(1,i.goal)*100));return`
      <div class="guild-milestone-row${m?" is-done":""}">
        <div class="guild-milestone-head">
          <span>${w(qe(i.icon),"px-icon-xs")} <strong>${s(i.label)}</strong></span>
          <span style="color:${m?"#86efac":"var(--gold-bright)"};">${m?"✓ Claimed":`${Math.min(p,i.goal)}/${i.goal} (+${i.guildXpReward} GP)`}</span>
        </div>
        <div class="skill-xp-track" style="margin-top:3px;"><div class="skill-xp-fill" style="width:${$}%; background:${m?"#4ade80":s(o.color)};"></div></div>
      </div>`}).join(""),f=[...o.members].sort((i,p)=>{const m={leader:0,officer:1,member:2};return m[i.rank]!==m[p.rank]?m[i.rank]-m[p.rank]:i.online!==p.online?i.online?-1:1:p.contributionXp-i.contributionXp}).map(i=>{const p=i.subClass?Z[i.subClass]?.name:null,m=x&&i.id!==l.id||h==="officer"&&i.rank==="member",$=i.rank==="leader"?"★ Leader":i.rank==="officer"?"◆ Officer":"Member";return`
        <div class="social-roster-row">
          <div class="social-roster-main">
            <div class="social-roster-name">
              <span class="online-dot${i.online?" is-online":""}" title="${i.online?"Online":"Offline"}"></span>
              <strong>${s(i.name)}</strong>
              <span class="rank-pill rank-${i.rank}">${$}</span>
              <span class="item-rarity-pill">Lv.${i.level} ${s(p??K[i.classId].name)}</span>
            </div>
            <div class="item-stats-line">
              ${i.online?`Online in ${s(i.zoneId??"valenhold")}`:"Offline"} • Contributed <strong>${i.contributionXp} GP</strong>
            </div>
          </div>
          <div class="item-actions" style="margin:0;">
            ${x&&i.id!==l.id?`<button type="button" class="btn-secondary btn-xs" data-guild-rank="${i.id}:${i.rank==="officer"?"member":"officer"}">${i.rank==="officer"?"Demote":"Officer"}</button>`:""}
            ${m?`<button type="button" class="btn-danger btn-xs" data-guild-kick="${i.id}">Kick</button>`:""}
          </div>
        </div>`}).join(""),S=k.filter(i=>i.id!==l.id&&!i.guildTag&&!o.members.some(p=>p.id===i.id)),b=l.zoneId===`guild_hall_${o.id}`,A=o.lastBrazierAt?Math.max(0,Qe-(L-o.lastBrazierAt)):0,M=b&&A<=0,z=o.bank??[],j=o.treasuryGold??0,U=o.weeklyBounties?.bounties??[],le=U.filter(i=>!i.claimed&&i.progress>=i.target).length,t=l.inventory.filter(i=>!i.locked),v=`
    <div class="talents-tabs" role="tablist" style="margin:6px 0 8px;">
      <button type="button" class="talents-tab-btn${y.guildTab==="overview"?" active":""}" data-guild-tab="overview">
        Overview
      </button>
      <button type="button" class="talents-tab-btn${y.guildTab==="vault"?" active":""}" data-guild-tab="vault">
        Vault &amp; Hall (${z.length}/${Ee})
      </button>
      <button type="button" class="talents-tab-btn${y.guildTab==="bounties"?" active":""}" data-guild-tab="bounties">
        Bounties${le>0?` <span class="tab-badge-gold">${le}</span>`:""}
      </button>
    </div>
  `;let T="";if(y.guildTab==="vault"){const i=z.length===0?`<div class="social-empty">Guild Vault is empty. Tap any unlocked item from your Bag below to donate it to [${s(o.tag)}]!</div>`:`<div class="compact-icon-grid">
            ${z.map(m=>{const $=O[m.rarity]??O.common;return`
                  <button type="button" class="compact-icon-tile" data-guild-bank-withdraw="${m.id}" style="border-color:${$.color};" ${C?"":"disabled"} title="${s(m.name)}${m.quantity>1?` ×${m.quantity}`:""}${C?" — Click to withdraw":" — Officers & Leader withdraw only"}">
                    <img src="${se(m.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${m.upgradeLevel>0?`<span class="compact-tile-upg">+${m.upgradeLevel}</span>`:""}
                    ${m.quantity>1?`<span class="compact-tile-qty">×${m.quantity}</span>`:""}
                  </button>`}).join("")}
          </div>`,p=t.length===0?'<div style="font-size:0.74rem; color:var(--ink-muted);">No unlocked Bag items available to deposit.</div>':`<div class="compact-icon-grid">
            ${t.map(m=>{const $=O[m.rarity]??O.common;return`
                  <button type="button" class="compact-icon-tile" data-guild-bank-deposit="${m.id}" style="border-color:${$.color};" title="Deposit ${s(m.name)}${m.quantity>1?` ×${m.quantity}`:""} into Guild Vault">
                    <img src="${se(m.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                    ${m.upgradeLevel>0?`<span class="compact-tile-upg">+${m.upgradeLevel}</span>`:""}
                    ${m.quantity>1?`<span class="compact-tile-qty">×${m.quantity}</span>`:""}
                  </button>`}).join("")}
          </div>`;T=`
      <div class="pq-card" style="border-color:${s(o.color)}88;">
        <div class="pq-card-head">
          <strong>Private Guild Hall</strong>
          <span class="item-rarity-pill">${b?"Inside Hall":"Instanced Sanctuary"}</span>
        </div>
        <div class="item-stats-line">
          Gather with guildmates around your Hearth Brazier, craft at the Hall Anvil &amp; Campfire, and test rotations on the Guild Sparring Dummy.
        </div>
        <div class="item-actions" style="margin-top:6px; flex-wrap:wrap;">
          ${b?`<button type="button" class="btn-primary btn-xs" id="btn-guild-brazier" ${M?"":"disabled"}>
                   ${M?`${w("flame","px-icon-xs")} Light Hearth Brazier (+8% XP & +10 Stats)`:`Brazier Ready in ~${Math.ceil(A/6e4)}m`}
                 </button>
                 <button type="button" class="btn-secondary btn-xs" id="btn-guild-leave-hall">Return to Valenhold</button>`:`<button type="button" class="btn-primary btn-xs" id="btn-guild-enter-hall">${w("door_enter","px-icon-xs")} Enter Guild Hall</button>`}
        </div>
      </div>

      <div class="pq-card">
        <div class="pq-card-head">
          <strong>Guild Treasury</strong>
          <span class="gold-pill">${w("coin","px-icon-xs")} ${j.toLocaleString()}g</span>
        </div>
        <div class="item-stats-line">Any member may donate gold; Officers &amp; Leader may withdraw treasury funds or construct Hall Upgrades.</div>
        <form id="guild-gold-form" class="social-inline-form" style="margin-top:6px;">
          <input id="guild-gold-input" type="number" min="1" max="10000000" placeholder="Gold amount..." />
          <button type="button" class="btn-primary btn-xs" id="btn-guild-gold-deposit">Deposit</button>
          ${C?'<button type="button" class="btn-secondary btn-xs" id="btn-guild-gold-withdraw">Withdraw</button>':""}
        </form>
      </div>

      <div>
        <h3 class="section-heading">Guild Hall Upgrades (${(o.hallUpgrades??[]).length}/${Ie.length})</h3>
        <div style="display:flex; flex-direction:column; gap:6px;">
          ${Ie.map(m=>{const $=(o.hallUpgrades??[]).includes(m.id),H=o.level>=m.minGuildLevel,g=!$&&C&&H&&j>=m.costTreasuryGold;return`
              <div class="slayer-unlock-card${$?" is-owned":""}">
                <div class="slayer-unlock-top">
                  <div>
                    <strong>${s(m.name)}</strong>
                    <span class="slayer-unlock-badge">Guild Lv.${m.minGuildLevel}+</span>
                  </div>
                  ${$?'<span class="diary-claimed-tag">Built ✓</span>':`<button
                           type="button"
                           class="btn-primary btn-xs"
                           data-guild-hall-upgrade="${m.id}"
                           ${g?"":"disabled"}
                           title="${C?H?`Build from Guild Treasury (${m.costTreasuryGold.toLocaleString()}g)`:`Requires Guild Lv.${m.minGuildLevel}`:"Officers & Leader build Guild Hall upgrades"}"
                         >
                           Build (${m.costTreasuryGold.toLocaleString()}g)
                         </button>`}
                </div>
                <div class="item-stats-line">${s(m.summary)}</div>
              </div>`}).join("")}
        </div>
      </div>

      <div>
        <h3 class="section-heading">Guild Vault (${z.length}/${Ee}) ${C?"— Tap item to withdraw":"— Officer+ withdraw"}</h3>
        ${i}
      </div>

      <div>
        <h3 class="section-heading">Deposit from Your Bag (Tap item to donate)</h3>
        ${p}
      </div>
    `}else if(y.guildTab==="bounties"){const i=U.length===0?'<div class="social-empty">Weekly Guild Bounties refresh automatically!</div>':U.map(p=>{const m=Math.min(100,Math.round(p.progress/Math.max(1,p.target)*100)),$=!p.claimed&&p.progress>=p.target;return`
                <div class="guild-milestone-row${p.claimed?" is-done":""}">
                  <div class="guild-milestone-head">
                    <span><strong>${s(p.title)}</strong> <span style="font-size:0.68rem; color:var(--ink-muted);">(${Math.min(p.progress,p.target)}/${p.target})</span></span>
                    <span style="display:flex; align-items:center; gap:6px;">
                      <span style="color:var(--gold-bright); font-size:0.7rem;">+${p.rewardGuildXp} GP • +${p.rewardTreasuryGold}g</span>
                      ${p.claimed?'<span style="color:#86efac; font-size:0.7rem;">✓ Claimed</span>':`<button type="button" class="btn-primary btn-xs" data-guild-claim-weekly="${p.id}" ${$?"":"disabled"}>Claim</button>`}
                    </span>
                  </div>
                  <div class="skill-xp-track" style="margin-top:4px;"><div class="skill-xp-fill" style="width:${m}%; background:${p.claimed?"#4ade80":s(o.color)};"></div></div>
                </div>`}).join("");T=`
      <div>
        <h3 class="section-heading">Weekly Guild Bounties (${s(o.weeklyBounties?.weekKey??"This Week")})</h3>
        <div class="guild-milestones-list">${i}</div>
      </div>
      <div>
        <h3 class="section-heading">Lifetime Cooperative Milestones</h3>
        <div class="guild-milestones-list">${N}</div>
      </div>
    `}else T=`
      <div>
        <h3 class="section-heading">Guild Perks (Active: ${G.activePerks.length}/${pe.length})</h3>
        <div class="guild-perks-grid">${n}</div>
      </div>

      ${C&&o.members.length<ue?`<div class="pq-card">
              <div class="pq-card-head"><strong>Recruit Members</strong></div>
              <form id="guild-invite-form" class="social-inline-form">
                <input id="guild-invite-input" type="text" maxlength="20" placeholder="Invite online player by name..." autocomplete="off" />
                <button type="submit" class="btn-primary btn-xs">Invite</button>
              </form>
              ${S.length>0?`<div class="nearby-quick-row">
                      <span class="nearby-quick-label">Nearby:</span>
                      ${S.slice(0,6).map(i=>`<button type="button" class="btn-secondary btn-xs" data-quick-guild-invite="${s(i.name)}">+ ${s(i.name)}</button>`).join("")}
                    </div>`:""}
            </div>`:""}

      <div>
        <h3 class="section-heading">Guild Roster (${o.members.length}/${ue})</h3>
        <div class="social-roster-list">${f}</div>
      </div>
    `;e.innerHTML=`
    <div class="guild-hero-card" style="border-color:${s(o.color)}88;">
      <div class="guild-hero-top">
        <div class="guild-crest-badge" style="border-color:${s(o.color)}; color:${s(o.color)};">${B}</div>
        <div class="guild-hero-meta">
          <div class="guild-hero-title">
            <span style="color:${s(o.color)}; font-weight:800;">[${s(o.tag)}]</span>
            <strong>${s(o.name)}</strong>
          </div>
          <div class="item-stats-line">
            Guild Lv.<strong style="color:var(--gold-bright);">${o.level}</strong>/10 • ${o.members.length}/${ue} Members • Treasury <strong style="color:var(--gold-bright);">${j.toLocaleString()}g</strong>
          </div>
          <div class="skill-xp-track" style="margin-top:5px;">
            <div class="skill-xp-fill" style="width:${r}%; background:${s(o.color)};"></div>
          </div>
          <div class="item-stats-line" style="margin-top:2px;">Guild Points: ${o.xp} / ${o.xpToNext} GP</div>
        </div>
      </div>

      <div class="guild-motd-box">
        <div class="item-stats-line" style="color:var(--gold-bright); font-weight:700;">Message of the Day</div>
        <div style="font-size:0.8rem; color:#f4ecdf; margin-top:2px;">${s(o.motd)}</div>
        ${C?`<form id="guild-motd-form" class="social-inline-form" style="margin-top:6px;">
                <input id="guild-motd-input" type="text" maxlength="140" value="${s(o.motd)}" placeholder="Update guild announcement..." autocomplete="off" />
                <button type="submit" class="btn-secondary btn-xs">Save MOTD</button>
              </form>`:""}
      </div>

      <div class="item-actions" style="margin-top:8px; flex-wrap:wrap;">
        <button type="button" class="btn-primary btn-xs" id="btn-guild-rally" ${_?"":"disabled"}>
          ${_?`${w("flag","px-icon-xs")} Rally Banner (+${E} ATK/MAG)`:`Rally (${Math.ceil(q/1e3)}s)`}
        </button>
        ${b?`<button type="button" class="btn-primary btn-xs" id="btn-guild-brazier-top" ${M?"":"disabled"}>
                 ${M?`${w("flame","px-icon-xs")} Hearth Brazier`:`Brazier (${Math.ceil(A/6e4)}m)`}
               </button>
               <button type="button" class="btn-secondary btn-xs" id="btn-guild-leave-hall-top">Exit Hall</button>`:`<button type="button" class="btn-secondary btn-xs" id="btn-guild-enter-hall-top">${w("door_enter","px-icon-xs")} Guild Hall</button>`}
        ${G.unlocksBanner&&C?`<button type="button" class="btn-primary btn-xs" id="btn-guild-sovereign-banner" ${c?"":"disabled"} title="Grant +10% All XP & +10% Gold to all online guildmates for 10m">
                ${c?`${w("flag","px-icon-xs")} Sovereign Banner`:`Sovereign (${Math.ceil(d/6e4)}m)`}
              </button>`:""}
        <button type="button" class="btn-secondary btn-xs" id="btn-open-guild-chat">Guild Chat</button>
        <button type="button" class="btn-danger btn-xs" id="btn-guild-leave">Leave Guild</button>
      </div>
    </div>

    ${v}
    ${T}
  `,e.querySelectorAll("[data-guild-tab]").forEach(i=>{i.addEventListener("click",()=>{y.guildTab=i.dataset.guildTab,nt(e,a)})}),e.querySelector("#btn-guild-rally")?.addEventListener("click",()=>a.send({type:"guild_rally"})),e.querySelector("#btn-guild-sovereign-banner")?.addEventListener("click",()=>a.send({type:"guild_activate_banner"})),e.querySelector("#btn-guild-enter-hall")?.addEventListener("click",()=>{a.send({type:"guild_enter_hall"}),a.onClose()}),e.querySelector("#btn-guild-enter-hall-top")?.addEventListener("click",()=>{a.send({type:"guild_enter_hall"}),a.onClose()}),e.querySelector("#btn-guild-leave-hall")?.addEventListener("click",()=>{a.send({type:"guild_leave_hall"}),a.onClose()}),e.querySelector("#btn-guild-leave-hall-top")?.addEventListener("click",()=>{a.send({type:"guild_leave_hall"}),a.onClose()}),e.querySelector("#btn-guild-brazier")?.addEventListener("click",()=>a.send({type:"guild_hall_brazier"})),e.querySelector("#btn-guild-brazier-top")?.addEventListener("click",()=>a.send({type:"guild_hall_brazier"})),e.querySelector("#btn-open-guild-chat")?.addEventListener("click",()=>a.onOpenModal?.("chat")),e.querySelector("#btn-guild-leave")?.addEventListener("click",()=>a.send({type:"guild_leave"})),e.querySelector("#btn-guild-gold-deposit")?.addEventListener("click",()=>{const i=Math.floor(Number(e.querySelector("#guild-gold-input")?.value));i>0&&a.send({type:"guild_gold_deposit",amount:i})}),e.querySelector("#btn-guild-gold-withdraw")?.addEventListener("click",()=>{const i=Math.floor(Number(e.querySelector("#guild-gold-input")?.value));i>0&&a.send({type:"guild_gold_withdraw",amount:i})}),e.querySelectorAll("[data-guild-hall-upgrade]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.guildHallUpgrade;p&&a.send({type:"guild_hall_upgrade",upgradeId:p})})}),e.querySelectorAll("[data-guild-bank-deposit]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.guildBankDeposit;p&&a.send({type:"guild_bank_deposit",itemId:p})})}),e.querySelectorAll("[data-guild-bank-withdraw]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.guildBankWithdraw;p&&a.send({type:"guild_bank_withdraw",itemId:p})})}),e.querySelectorAll("[data-guild-claim-weekly]").forEach(i=>{i.addEventListener("click",()=>{const p=i.dataset.guildClaimWeekly;p&&a.send({type:"guild_claim_weekly_bounty",bountyId:p})})}),e.querySelector("#guild-motd-form")?.addEventListener("submit",i=>{i.preventDefault();const p=e.querySelector("#guild-motd-input")?.value.trim()??"";p&&a.send({type:"guild_set_motd",motd:p})}),e.querySelector("#guild-invite-form")?.addEventListener("submit",i=>{i.preventDefault();const p=e.querySelector("#guild-invite-input"),m=p?.value.trim()??"";m&&(a.send({type:"guild_invite",targetName:m}),p&&(p.value=""))}),e.querySelectorAll("[data-quick-guild-invite]").forEach(i=>{i.addEventListener("click",()=>a.send({type:"guild_invite",targetName:i.dataset.quickGuildInvite}))}),e.querySelectorAll("[data-guild-rank]").forEach(i=>{i.addEventListener("click",()=>{const[p,m]=(i.dataset.guildRank??"").split(":");p&&(m==="officer"||m==="member")&&a.send({type:"guild_set_rank",memberId:p,rank:m})})}),e.querySelectorAll("[data-guild-kick]").forEach(i=>{i.addEventListener("click",()=>a.send({type:"guild_kick",memberId:i.dataset.guildKick}))})}function ye(e,a){const l=y.chatModalTab,o=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${l==="chat"?" active":""}" data-chat-modal-tab="chat" id="tab-chat-feed">
        Chat (${a.chatLog.length})
      </button>
      <button type="button" class="talents-tab-btn${l==="combat"?" active":""}" data-chat-modal-tab="combat" id="tab-chat-combat-log">
        ${w("sword_cross","px-icon-xs")} Combat Log (${a.combatLog.length})
      </button>
    </div>
  `;if(l==="combat"){const u=y.combatLogFilter,h=u==="all"?a.combatLog:a.combatLog.filter(E=>E.category===u),x=E=>{const G=new Date(E),n=String(G.getHours()).padStart(2,"0"),d=String(G.getMinutes()).padStart(2,"0"),c=String(G.getSeconds()).padStart(2,"0");return`${n}:${d}:${c}`},C={outgoing:"OUT",incoming:"IN",loot:"LOOT",xp:"XP"},r=[{id:"all",label:"All"},{id:"outgoing",label:"Outgoing"},{id:"incoming",label:"Incoming"},{id:"loot",label:"Loot"},{id:"xp",label:"XP"}],q=h.length===0?'<div style="color:var(--ink-muted); padding:8px 0;">No combat events logged yet. Attack monsters, loot drops, or train skills to populate your Combat Log!</div>':h.slice(-80).map(E=>`
                <div class="combat-log-row is-${E.category}">
                  <span class="combat-log-time">${x(E.timestamp)}</span>
                  <span class="combat-log-tag is-${E.category}">${C[E.category]}</span>
                  <span class="combat-log-text" style="color:${E.color}">${s(E.text)}</span>
                </div>`).join("");e.innerHTML=`
      ${o}
      <div class="combat-log-toolbar">
        <div class="bag-rarity-pills" role="group" aria-label="Combat Log Filter">
          ${r.map(E=>`<button type="button" class="bag-rarity-pill${u===E.id?" active":""}" data-combat-filter="${E.id}">${E.label}</button>`).join("")}
        </div>
        <button type="button" class="btn-secondary btn-xs" id="btn-clear-combat-log" ${a.combatLog.length===0?"disabled":""}>Clear</button>
      </div>
      <div id="combat-log-box" class="chat-log combat-log-list">${q}</div>
    `;const _=e.querySelector("#combat-log-box");_&&(_.scrollTop=_.scrollHeight),e.querySelectorAll("[data-chat-modal-tab]").forEach(E=>{E.addEventListener("click",()=>{y.chatModalTab=E.dataset.chatModalTab==="combat"?"combat":"chat",ye(e,a)})}),e.querySelectorAll("[data-combat-filter]").forEach(E=>{E.addEventListener("click",()=>{const G=E.dataset.combatFilter;G&&(y.combatLogFilter=G,ye(e,a))})}),e.querySelector("#btn-clear-combat-log")?.addEventListener("click",()=>{a.onClearCombatLog()});return}const P=a.chatLog.slice(-50).map(u=>{if(u.channel==="whisper"){const C=u.senderId===a.player.id,r=C?u.targetName??"Hero":u.sender,q=C?`[To ${r}]`:`[From ${u.sender}]`;return`<div class="chat-line-whisper"><button type="button" class="chat-whisper-reply-btn" data-reply-whisper="${s(r)}" title="Reply with /w ${s(r)}"><strong>${s(q)}:</strong></button> ${Le(s(u.text))}</div>`}const h=u.channel==="system"?"chat-line-system":u.channel==="party"?"chat-line-party":u.channel==="guild"?"chat-line-guild":"",x=u.channel==="party"?"[Party] ":u.channel==="guild"?"[Guild] ":u.channel==="system"?"[Realm] ":"";return`<div class="${h}"><strong>${x}${s(u.sender)}:</strong> ${Le(s(u.text))}</div>`}).join(""),R=De.map(u=>{const h=ke(u.id,0),x=ke(u.id,1);return`
      <button
        type="button"
        class="chat-emote-tile"
        style="--emote-accent:${u.accentColor};"
        data-chat-emote="${u.id}"
        title="${s(u.label)} (${s(u.slashAliases.join(", "))})"
      >
        <span class="chat-emote-frame">
          <img src="${h}" data-frame-0="${h}" data-frame-1="${x}" alt="${s(u.label)}" class="chat-emote-img" draggable="false" />
        </span>
        <span class="chat-emote-label">${s(u.label)}</span>
        <span class="chat-emote-cmd">${s(u.slashAliases[0])}</span>
      </button>`}).join("");e.innerHTML=`
    ${o}
    <div id="chat-log-box" class="chat-log">${P||'<div style="color:var(--ink-muted)">Welcome to Valenhold! Chat across the realm, tap a Pixel Emote below, or type <code>/w HeroName hi</code> to whisper.</div>'}</div>
    <div class="chat-emote-shelf" role="group" aria-label="Pixel Emotes">
      <div class="chat-emote-shelf-head">
        <span>Pixel Emotes</span>
        <span class="chat-emote-shelf-hint">Tap to display above your hero</span>
      </div>
      <div class="chat-emote-grid">${R}</div>
    </div>
    <form id="chat-send-form" class="chat-form">
      <select id="chat-channel">
        <option value="global">Global</option>
        ${a.player.partyId?'<option value="party">Party</option>':""}
        ${a.player.guildId?'<option value="guild">Guild</option>':""}
      </select>
      <input id="chat-input" type="text" maxlength="180" placeholder="Say something... or /wave, /w Name msg" autocomplete="off" />
      <button type="submit" class="btn-secondary">Send</button>
    </form>
  `;const k=e.querySelector("#chat-log-box");k&&(k.scrollTop=k.scrollHeight),e.querySelectorAll("[data-chat-modal-tab]").forEach(u=>{u.addEventListener("click",()=>{y.chatModalTab=u.dataset.chatModalTab==="combat"?"combat":"chat",ye(e,a)})});const L=e.querySelector("#chat-input");L&&a.chatPrefillText&&(L.value=a.chatPrefillText,a.onClearChatPrefill(),L.focus(),L.setSelectionRange(L.value.length,L.value.length)),e.querySelectorAll("[data-chat-emote]").forEach(u=>{const h=u.querySelector(".chat-emote-img");u.addEventListener("pointerenter",()=>{h?.dataset.frame1&&(h.src=h.dataset.frame1)}),u.addEventListener("pointerleave",()=>{h?.dataset.frame0&&(h.src=h.dataset.frame0)}),u.addEventListener("click",()=>{const x=u.dataset.chatEmote;x&&(a.send({type:"emote",emoteId:x}),u.classList.remove("is-fired"),u.offsetWidth,u.classList.add("is-fired"))})}),e.querySelectorAll("[data-reply-whisper]").forEach(u=>{u.addEventListener("click",()=>{const h=u.dataset.replyWhisper;if(!h||!L)return;const x=h.includes(" ")?`/w "${h}" `:`/w ${h} `;L.value=x,L.focus(),L.setSelectionRange(L.value.length,L.value.length)})}),e.querySelector("#chat-send-form")?.addEventListener("submit",u=>{if(u.preventDefault(),!L)return;const h=e.querySelector("#chat-channel")?.value??"global",x=L.value.trim();x&&(a.send({type:"chat",channel:h,text:x}),L.value="")})}function ne(e,a){const{player:l,friends:o,playerMail:P,nearbyPlayers:R,pendingTradeInvites:k,compactPhone:L}=a,B=new Set(o.map(n=>n.name.toLowerCase())),u=o.filter(n=>n.online).length,h=R.filter(n=>n.id!==l.id),x=l.blockedNames??[],C=P.filter(n=>!n.claimed).length||(l.unreadPlayerMailCount??0),r=`
    <div class="talents-tabs" role="tablist" style="margin-bottom:8px;">
      <button type="button" class="talents-tab-btn${y.friendsTab==="friends"?" active":""}" data-social-tab="friends" id="tab-social-friends">
        Friends (${u}/${o.length})
      </button>
      <button type="button" class="talents-tab-btn${y.friendsTab==="mail"?" active":""}" data-social-tab="mail" id="tab-social-mail">
        Mail${C>0?` <span class="tab-badge-gold">${C}</span>`:` (${P.length})`}
      </button>
      <button type="button" class="talents-tab-btn${y.friendsTab==="blocked"?" active":""}" data-social-tab="blocked" id="tab-social-blocked">
        Blocked (${x.length})
      </button>
    </div>
  `;if(y.friendsTab==="mail"){const n=l.inventory.filter(c=>!c.locked),d=P.length===0?'<div class="social-empty">Your mailbox is empty. Send letters, gold, or gear to online or offline heroes below!</div>':P.map(c=>{const I=(c.gold??0)>0||!!c.item,N=[];if(c.gold&&c.gold>0&&N.push(`<strong style="color:var(--gold-bright);">+${c.gold.toLocaleString()}g</strong>`),c.item){const F=O[c.item.rarity]??O.common;N.push(`<strong style="color:${F.color};">${s(c.item.name)}${c.item.quantity>1?` ×${c.item.quantity}`:""}</strong>`)}return`
                <div class="pq-card" style="padding:8px 10px; ${c.claimed?"opacity:0.85;":"border-color:rgba(245,197,92,0.55);"}">
                  <div class="pq-card-head" style="margin-bottom:3px;">
                    <span><strong>${s(c.subject)}</strong> <span style="font-size:0.7rem; color:var(--ink-muted);">from ${s(c.senderName)}</span></span>
                    <span style="display:flex; gap:5px; align-items:center;">
                      ${c.claimed?'<span style="font-size:0.68rem; color:#86efac;">✓ Read</span>':`<button type="button" class="btn-primary btn-xs" data-mail-claim="${c.id}">${I?"Claim":"Read"}</button>`}
                      <button type="button" class="btn-secondary btn-xs" data-mail-delete="${c.id}" ${!c.claimed&&I?'disabled title="Claim attachment first"':""}>✕</button>
                    </span>
                  </div>
                  ${c.body?`<div style="font-size:0.75rem; color:#f4ecdf; margin-bottom:4px;">${s(c.body)}</div>`:""}
                  ${N.length>0?`<div style="font-size:0.72rem; color:var(--ink-muted);">Attached: ${N.join(" • ")}</div>`:""}
                </div>`}).join("");e.innerHTML=`
      <div class="friends-panel">
        ${r}
        <div class="friends-section">
          <div class="friends-section-head">
            <span class="friends-section-label">Inbox (${P.length})</span>
            <button type="button" class="btn-secondary btn-xs" id="btn-mail-refresh">Refresh</button>
          </div>
          <div class="social-list">${d}</div>
        </div>

        <div class="pq-card" style="margin-top:8px;">
          <div class="pq-card-head">
            <strong>Compose Mail (Offline Delivery)</strong>
            <span class="gold-pill">${ve}g postage</span>
          </div>
          <form id="player-mail-form" style="display:flex; flex-direction:column; gap:6px; margin-top:6px;">
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <input id="mail-to-input" type="text" maxlength="18" placeholder="Recipient hero name..." value="${s(y.mailComposeTo)}" style="flex:1; min-width:120px;" required />
              <input id="mail-subject-input" type="text" maxlength="48" placeholder="Subject..." style="flex:1; min-width:120px;" />
            </div>
            <textarea id="mail-body-input" rows="2" maxlength="240" placeholder="Write a message (delivered even if recipient is offline)..." style="width:100%; padding:6px 8px; border-radius:6px; background:rgba(16,13,10,0.85); border:1px solid rgba(229,190,106,0.3); color:#f4ecdf; font-size:0.76rem; resize:vertical;"></textarea>
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <input id="mail-gold-input" type="number" min="0" max="1000000" placeholder="Attach Gold (0)" style="width:120px;" />
              <select id="mail-item-select" style="flex:1; min-width:140px; padding:5px 7px; border-radius:6px; background:rgba(16,13,10,0.85); border:1px solid rgba(229,190,106,0.3); color:#f4ecdf; font-size:0.74rem;">
                <option value="">No Item Attachment</option>
                ${n.map(c=>`<option value="${s(c.id)}">${s(c.name)}${c.upgradeLevel>0?` +${c.upgradeLevel}`:""}${c.quantity>1?` ×${c.quantity}`:""}</option>`).join("")}
              </select>
              <button type="submit" class="btn-primary btn-xs" ${l.gold<ve?"disabled":""}>Send Mail (${ve}g)</button>
            </div>
          </form>
        </div>
      </div>
    `,e.querySelectorAll("[data-social-tab]").forEach(c=>{c.addEventListener("click",()=>{y.friendsTab=c.dataset.socialTab,y.friendsTab==="mail"&&a.send({type:"mail_query"}),ne(e,a)})}),e.querySelector("#btn-mail-refresh")?.addEventListener("click",()=>a.send({type:"mail_query"})),e.querySelectorAll("[data-mail-claim]").forEach(c=>{c.addEventListener("click",()=>{const I=c.dataset.mailClaim;I&&a.send({type:"mail_claim",mailId:I})})}),e.querySelectorAll("[data-mail-delete]").forEach(c=>{c.addEventListener("click",()=>{const I=c.dataset.mailDelete;I&&a.send({type:"mail_delete",mailId:I})})}),e.querySelector("#player-mail-form")?.addEventListener("submit",c=>{c.preventDefault();const I=e.querySelector("#mail-to-input")?.value.trim()??"",N=e.querySelector("#mail-subject-input")?.value.trim()??"",F=e.querySelector("#mail-body-input")?.value.trim()??"",f=Math.max(0,Math.floor(Number(e.querySelector("#mail-gold-input")?.value)||0)),S=e.querySelector("#mail-item-select")?.value||void 0;I&&(y.mailComposeTo="",a.send({type:"mail_send",recipientName:I,subject:N,body:F,gold:f,itemId:S}))});return}if(y.friendsTab==="blocked"){const n=x.length===0?'<div class="social-empty">No heroes blocked. Blocked players cannot message, whisper, invite, duel, or mail you.</div>':x.map(d=>`
                <div class="social-row">
                  <div class="social-row-info">
                    <span class="social-dot is-offline"></span>
                    <strong>${s(d)}</strong>
                  </div>
                  <button type="button" class="btn-secondary btn-xs" data-unblock-name="${s(d)}">Unblock</button>
                </div>`).join("");e.innerHTML=`
      <div class="friends-panel">
        ${r}
        <form id="player-block-form" class="friend-add-form">
          <input id="player-block-input" type="text" maxlength="18" placeholder="Block hero by name..." autocomplete="off" />
          <button type="submit" class="btn-danger btn-xs">Block</button>
        </form>
        <div class="friends-section">
          <div class="friends-section-head">
            <span class="friends-section-label">Blocked Heroes (${x.length}/50)</span>
          </div>
          <div class="social-list">${n}</div>
        </div>
      </div>
    `,e.querySelectorAll("[data-social-tab]").forEach(d=>{d.addEventListener("click",()=>{y.friendsTab=d.dataset.socialTab,y.friendsTab==="mail"&&a.send({type:"mail_query"}),ne(e,a)})}),e.querySelector("#player-block-form")?.addEventListener("submit",d=>{d.preventDefault();const c=e.querySelector("#player-block-input"),I=c?.value.trim()??"";I&&(a.send({type:"player_block",targetName:I}),c&&(c.value=""))}),e.querySelectorAll("[data-unblock-name]").forEach(d=>{d.addEventListener("click",()=>{const c=d.dataset.unblockName;c&&a.send({type:"player_unblock",targetName:c})})});return}const q=k.length>0?`<div class="friends-trade-invites">
          <div class="friends-section-label">Incoming Trade Requests</div>
          ${k.map(n=>{const d=K[n.fromClassId];return`
                <div class="social-row social-row-trade-invite">
                  <div class="social-row-info">
                    <span class="social-dot is-gold"></span>
                    <div>
                      <strong>${s(n.fromName)}</strong>
                      <span class="social-meta">Lv.${n.fromLevel} ${s(d.name)} wants to trade</span>
                    </div>
                  </div>
                  <div class="social-row-actions">
                    <button type="button" class="btn-primary btn-xs" data-trade-accept="${s(n.fromPlayerId)}">Accept Trade</button>
                    <button type="button" class="btn-secondary btn-xs" data-trade-decline="${s(n.fromPlayerId)}">Decline</button>
                  </div>
                </div>`}).join("")}
        </div>`:"",_=h.length>0?h.map(n=>{const d=K[n.classId],c=n.subClass?Z[n.subClass]:null,I=B.has(n.name.toLowerCase()),N=n.guildTag?`<span class="social-guild-tag" style="color:${s(n.guildColor??"#f5c85c")}">[${s(n.guildTag)}]</span> `:"";return`
              <div class="social-row${L?" is-compact":""}">
                <div class="social-row-info">
                  <span class="social-dot is-online"></span>
                  <div>
                    <div class="social-name-line">${N}<strong>${s(n.name)}</strong> <span class="social-lvl">Lv.${n.level}</span></div>
                    <div class="social-meta">${s(c?c.name:d.name)} • Same Zone</div>
                  </div>
                </div>
                <div class="social-row-actions">
                  <button type="button" class="btn-secondary btn-xs" data-social-inspect-id="${s(n.id)}">Inspect</button>
                  <button type="button" class="btn-primary btn-xs" data-social-trade-id="${s(n.id)}">Trade</button>
                  <button type="button" class="btn-secondary btn-xs" data-social-whisper="${s(n.name)}">${L?"Msg":"Whisper"}</button>
                  ${I?'<span class="social-friend-pill">✓ Friend</span>':`<button type="button" class="btn-secondary btn-xs" data-social-add-friend="${s(n.name)}">+Friend</button>`}
                  <button type="button" class="btn-secondary btn-xs" data-social-party="${s(n.name)}">Party</button>
                </div>
              </div>`}).join(""):'<div class="social-empty">No other heroes are standing in this zone right now. Tap any hero on the map anytime to Inspect, Trade, or Whisper!</div>',E=o.length>0?o.map(n=>{const d=n.classId?K[n.classId]:null,c=n.subClass?Z[n.subClass]:null,I=!!(n.online&&n.zoneId&&n.zoneId===l.zoneId),N=n.guildTag?`<span class="social-guild-tag" style="color:${s(n.guildColor??"#f5c85c")}">[${s(n.guildTag)}]</span> `:"",F=n.online?`Lv.${n.level??1} ${s(c?c.name:d?.name??"Hero")} • ${s(n.zoneName??"Valenhold")}`:"Offline";return`
              <div class="social-row${n.online?" is-online-row":" is-offline-row"}${L?" is-compact":""}">
                <div class="social-row-info">
                  <span class="social-dot ${n.online?"is-online":"is-offline"}"></span>
                  <div>
                    <div class="social-name-line">${N}<strong>${s(n.name)}</strong></div>
                    <div class="social-meta">${F}</div>
                  </div>
                </div>
                <div class="social-row-actions">
                  ${n.online?`
                        <button type="button" class="btn-secondary btn-xs" data-social-whisper="${s(n.name)}">${L?"Msg":"Whisper"}</button>
                        <button type="button" class="btn-secondary btn-xs" data-social-inspect-name="${s(n.name)}">Inspect</button>
                        ${I?`<button type="button" class="btn-primary btn-xs" data-social-trade-name="${s(n.name)}">Trade</button>`:""}
                        <button type="button" class="btn-secondary btn-xs" data-social-party="${s(n.name)}">Party</button>
                      `:""}
                  <button type="button" class="btn-secondary btn-xs" data-social-mail="${s(n.name)}">Mail</button>
                  <button type="button" class="btn-danger btn-xs" data-social-remove-friend="${s(n.name)}" title="Remove Friend">✕</button>
                </div>
              </div>`}).join(""):`<div class="social-empty">Your Friends list is empty. Add a hero by name above to track when they're online, see their zone, whisper them, or send offline mail!</div>`;e.innerHTML=`
    <div class="friends-panel">
      ${r}
      ${q}

      <form id="friend-add-form" class="friend-add-form">
        <input id="friend-add-input" type="text" maxlength="18" placeholder="Add friend by hero name..." autocomplete="off" />
        <button type="submit" class="btn-primary btn-xs">+ Add Friend</button>
      </form>

      <div class="friends-section">
        <div class="friends-section-head">
          <span class="friends-section-label">Nearby Heroes (${h.length})</span>
          <span class="friends-tip">Tip: Tap any hero on the map!</span>
        </div>
        <div class="social-list">${_}</div>
      </div>

      <div class="friends-section">
        <div class="friends-section-head">
          <span class="friends-section-label">Friends Roster</span>
          <span class="friends-online-pill">${u} Online / ${o.length}</span>
        </div>
        <div class="social-list">${E}</div>
      </div>
    </div>
  `,e.querySelectorAll("[data-social-tab]").forEach(n=>{n.addEventListener("click",()=>{y.friendsTab=n.dataset.socialTab,y.friendsTab==="mail"&&a.send({type:"mail_query"}),ne(e,a)})}),e.querySelector("#friend-add-form")?.addEventListener("submit",n=>{n.preventDefault();const d=e.querySelector("#friend-add-input"),c=d?.value.trim()??"";c&&(a.send({type:"friend_add",targetName:c}),d&&(d.value=""))}),e.querySelectorAll("[data-trade-accept]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.tradeAccept;d&&a.send({type:"trade_respond",fromPlayerId:d,accept:!0})})}),e.querySelectorAll("[data-trade-decline]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.tradeDecline;d&&a.send({type:"trade_respond",fromPlayerId:d,accept:!1})})}),e.querySelectorAll("[data-social-inspect-id]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.socialInspectId;d&&a.send({type:"inspect_player",targetId:d})})}),e.querySelectorAll("[data-social-inspect-name]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.socialInspectName;d&&a.send({type:"inspect_player",targetName:d})})}),e.querySelectorAll("[data-social-trade-id]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.socialTradeId;d&&a.send({type:"trade_request",targetPlayerId:d})})}),e.querySelectorAll("[data-social-trade-name]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.socialTradeName;d&&a.send({type:"trade_request",targetName:d})})}),e.querySelectorAll("[data-social-whisper]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.socialWhisper;d&&a.onStartWhisper(d)})}),e.querySelectorAll("[data-social-mail]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.socialMail;d&&(y.mailComposeTo=d,y.friendsTab="mail",a.send({type:"mail_query"}),ne(e,a))})}),e.querySelectorAll("[data-social-add-friend]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.socialAddFriend;d&&a.send({type:"friend_add",targetName:d})})}),e.querySelectorAll("[data-social-remove-friend]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.socialRemoveFriend;d&&a.send({type:"friend_remove",targetName:d})})}),e.querySelectorAll("[data-social-party]").forEach(n=>{n.addEventListener("click",()=>{const d=n.dataset.socialParty;d&&a.send({type:"party_invite",targetName:d})})})}function ct(e,a){const l=a.inspectedPlayer;if(!l){e.innerHTML='<div class="social-empty">Tap any hero on the map or inside the Friends roster to inspect their equipment, stats, and progression!</div>';return}const o=K[l.classId],P=l.subClass?Z[l.subClass]:null,R=l.id===a.player.id,k=a.friends.some(f=>f.name.toLowerCase()===l.name.toLowerCase()),L=l.zoneId===a.player.zoneId,B=l.activePetId?Ve[l.activePetId]:null,u=l.activeMountId?Ye[l.activeMountId]:null,h=[...Re,...Ge],x=B?`<span class="inspect-pet-pill">
         <img src="${Ce(B.id)}" alt="" class="inspect-pet-sprite" draggable="false" />
         ${s(B.name)}
       </span>`:"",C=u?`<span class="inspect-pet-pill" style="border-color:${u.accentColor}77; color:${u.accentColor};">
         <img src="${Pe(u.id)}" alt="" class="inspect-pet-sprite" draggable="false" />
         ${s(u.name)} (+${Math.round(u.speedBonus*100)}%)
       </span>`:"",r=l.guildTag?`<span class="inspect-guild-pill" style="border-color:${s(l.guildColor??"#f5c85c")}88; color:${s(l.guildColor??"#f5c85c")}">[${s(l.guildTag)}] ${s(l.guildName??"")}</span>`:"",q=a.player.zoneId==="valenhold"&&l.zoneId==="valenhold",_=l.titleLabel?`<span class="inspect-guild-pill" style="border-color:rgba(250,204,21,0.55); color:#fde68a;">«${s(l.titleLabel)}»</span>`:"",E=(a.player.blockedNames??[]).some(f=>f.toLowerCase()===l.name.toLowerCase()),G=R?"":`<div class="inspect-actions-bar">
         <button type="button" class="btn-primary btn-xs" id="btn-inspect-trade" ${L?"":'disabled title="Must be in the same zone to trade"'}>Trade</button>
         <button type="button" class="btn-secondary btn-xs" id="btn-inspect-duel" ${q?'title="Challenge to a 1v1 Valenhold duel with selected rules"':'disabled title="Both heroes must be in Valenhold Haven to duel"'}>${w("sword_cross","px-icon-xs")} Duel</button>
         <button type="button" class="btn-secondary btn-xs" id="btn-inspect-whisper">Whisper</button>
         <button type="button" class="btn-secondary btn-xs" id="btn-inspect-friend">${k?"✓ Friend":"+ Friend"}</button>
         <button type="button" class="btn-secondary btn-xs" id="btn-inspect-party">Party Invite</button>
         <button type="button" class="btn-danger btn-xs" id="btn-inspect-block">${E?"Unblock":"Block"}</button>
       </div>
       ${q?`<div class="duel-rules-bar" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-top:5px; padding:5px 7px; border-radius:6px; background:rgba(16,13,10,0.55); border:1px solid rgba(229,190,106,0.22); font-size:0.68rem;">
                <span style="color:var(--gold-bright); font-weight:700;">Duel Rules:</span>
                <label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox" id="chk-duel-nopot" ${y.duelRuleNoPotions?"checked":""} /> No Potions</label>
                <label style="display:inline-flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox" id="chk-duel-eq" ${y.duelRuleEqualized?"checked":""} /> Equalized</label>
                <label style="display:inline-flex; align-items:center; gap:4px;">Wager: <input type="number" id="inp-duel-wager" min="0" max="500000" placeholder="0g" value="${s(y.duelRuleWager)}" style="width:66px; padding:2px 5px; font-size:0.68rem;" /></label>
              </div>`:""}`;let n="";if(a.compactPhone)n=`
      <div class="friends-section-label">Worn Equipment <span class="friends-tip">(Tap slot to compare)</span></div>
      <div class="compact-equip-grid">${h.map(S=>{const b=l.equipment[S],A=y.inspectedTargetEquipSlot===S&&y.activeEquipTooltipOwner==="inspect",z=`${b?O[b.rarity].color:"#5a4a3a"}99`;return`
          <button type="button" class="compact-slot-tile${A?" is-selected":""}${b?"":" is-empty"}" data-inspect-target-slot="${S}" data-base-border-color="${z}" style="border-color:${A?"#facc15":z}">
            ${b?Y(b.templateId,b.rarity,{upgradeLevel:b.upgradeLevel,compact:!0}):`<div class="item-icon-tile item-icon-tile-sm is-ghost"><img src="${se(Se[S])}" alt="" class="item-sprite-img" draggable="false" /></div>`}
            <span class="compact-slot-tag">${Ne[S]}</span>
          </button>`}).join("")}</div>
    `;else{y.activeEquipTooltipOwner==="inspect"&&V("inspect");const f=h.map(S=>{const b=l.equipment[S];if(!b)return`
            <div class="inspect-gear-card is-empty">
              <div class="item-icon-tile item-icon-tile-sm is-ghost">
                <img src="${se(Se[S])}" alt="" class="item-sprite-img" draggable="false" />
              </div>
              <div class="inspect-gear-meta">
                <div class="inspect-gear-slot">${J[S]}</div>
                <div class="social-meta">Empty</div>
              </div>
            </div>`;const A=fe(b),M=O[b.rarity];return`
          <div class="inspect-gear-card" style="border-color:${M.color}77">
            ${Y(b.templateId,b.rarity,{upgradeLevel:b.upgradeLevel,compact:!0})}
            <div class="inspect-gear-meta">
              <div class="inspect-gear-slot">${J[S]}${b.scrollSuccesses?` • +${b.scrollSuccesses} Scroll`:""}</div>
              <strong style="color:${M.color}">${s(b.name)}${b.upgradeLevel>0?` +${b.upgradeLevel}`:""}</strong>
              <div class="inspect-item-stats">${s($e(A))}</div>
              ${R?"":oe(a.player,A,S,!0)}
            </div>
          </div>`}).join("");n=`
      <div class="friends-section-label">Worn Equipment ${R?"":'<span class="friends-tip">(Compared vs your worn gear)</span>'}</div>
      <div class="inspect-gear-grid">${f}</div>
    `}e.innerHTML=`
    <div class="inspect-panel">
      <div class="inspect-hero-header">
        <div class="inspect-doll-box">
          <canvas id="inspect-paperdoll-canvas" width="92" height="100"></canvas>
        </div>
        <div class="inspect-hero-identity">
          <div class="inspect-name-row">
            <strong>${s(l.name)}</strong>
            <span class="lvl-tag">Lv.${l.level}</span>
            <span class="inspect-class-pill" style="border-color:${P?P.color:(l.jobTier??0)===0?"#d6cbb5":o.accentColor}; color:${P?P.color:(l.jobTier??0)===0?"#d6cbb5":o.accentColor}">
              ${s(Ke(l))}
            </span>
          </div>
          <div class="inspect-badges-row">
            <span class="inspect-zone-pill">${w("pin","px-icon-xs")} ${s(l.zoneName)}</span>
            ${_}
            ${r}
            ${x}
            ${C}
          </div>
          ${G}
        </div>
      </div>

      <div class="inspect-stats-grid">
        <div class="inspect-stat"><span>HP</span><strong>${l.maxHp}</strong></div>
        <div class="inspect-stat"><span>MP</span><strong>${l.maxMp}</strong></div>
        <div class="inspect-stat"><span>ATK</span><strong>${l.attack}</strong></div>
        <div class="inspect-stat"><span>MAG</span><strong>${l.magic}</strong></div>
        <div class="inspect-stat"><span>DEF</span><strong>${l.defense}</strong></div>
        <div class="inspect-stat"><span>CRIT</span><strong>${l.critChance}%</strong></div>
        <div class="inspect-stat"><span>Quest Pts</span><strong>${l.questPoints} QP</strong></div>
        <div class="inspect-stat"><span>Slayer</span><strong>Lv.${l.slayerLevel}</strong></div>
        <div class="inspect-stat"><span>Best Rift</span><strong>${l.highestRiftTier>0?`T${l.highestRiftTier}`:"—"}</strong></div>
        <div class="inspect-stat"><span>Duels</span><strong>${l.duelWins??0}W-${l.duelLosses??0}L</strong></div>
      </div>

      ${n}
    </div>
  `;const d=e.querySelector("#inspect-paperdoll-canvas");if(d){const f=d.getContext("2d");if(f){const S=d.width,b=d.height;f.clearRect(0,0,S,b);const A=l.weaponUpgrade>=8?"rgba(255, 213, 79, 0.34)":l.weaponUpgrade>=5?"rgba(111, 214, 255, 0.28)":"rgba(229, 190, 106, 0.18)",M=f.createRadialGradient(S*.5,b*.5,6,S*.5,b*.5,S*.46);M.addColorStop(0,A),M.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=M,f.fillRect(0,0,S,b),f.fillStyle="rgba(0,0,0,0.44)",f.beginPath(),f.ellipse(S*.5,b*.87,S*.32,b*.085,0,0,Math.PI*2),f.fill();const z=l.equipped??Ae(l.equipment),j=Me(l.classId,"idle",z,l.cosmetics),U=Math.round(S*.78);f.imageSmoothingEnabled=!1,f.drawImage(j,Math.round((S-U)/2),Math.round(b*.86-U+4),U,U)}}const c=e.querySelector("#chk-duel-nopot");c?.addEventListener("change",()=>{y.duelRuleNoPotions=c.checked});const I=e.querySelector("#chk-duel-eq");I?.addEventListener("change",()=>{y.duelRuleEqualized=I.checked});const N=e.querySelector("#inp-duel-wager");N?.addEventListener("input",()=>{y.duelRuleWager=N.value}),e.querySelector("#btn-inspect-trade")?.addEventListener("click",()=>{V("inspect"),a.send({type:"trade_request",targetPlayerId:l.id})}),e.querySelector("#btn-inspect-duel")?.addEventListener("click",()=>{V("inspect");const f=Math.max(0,Math.floor(Number(N?.value??y.duelRuleWager)||0)),S=y.duelRuleNoPotions||y.duelRuleEqualized||f>0?{noPotions:y.duelRuleNoPotions,equalized:y.duelRuleEqualized,wagerGold:f}:void 0;a.send({type:"duel_request",targetPlayerId:l.id,rules:S}),a.onClose()}),e.querySelector("#btn-inspect-block")?.addEventListener("click",()=>{E?a.send({type:"player_unblock",targetName:l.name}):a.send({type:"player_block",targetName:l.name})}),e.querySelector("#btn-inspect-whisper")?.addEventListener("click",()=>{V("inspect"),a.onStartWhisper(l.name)}),e.querySelector("#btn-inspect-friend")?.addEventListener("click",()=>{k?a.send({type:"friend_remove",targetName:l.name}):a.send({type:"friend_add",targetName:l.name})}),e.querySelector("#btn-inspect-party")?.addEventListener("click",()=>{a.send({type:"party_invite",targetName:l.name})});const F=(f,S)=>{const b=l.equipment[f],A=b?O[b.rarity].color:"#7a6852",M=b?(()=>{const z=fe(b),j=O[b.rarity];return`
            <div class="equip-tip-top">
              <div class="equip-tip-icon" style="border-color:${j.color}99;">
                <img src="${se(b.templateId)}" alt="" class="item-sprite-img" draggable="false" />
                ${Be(b,a.player.classId)}
                ${b.upgradeLevel>0?`<span class="compact-tile-upg">+${b.upgradeLevel}</span>`:""}
              </div>
              <div class="equip-tip-meta">
                <div class="equip-tip-head">
                  <strong class="equip-tip-title" style="color:${j.color}">${s(b.name)}${b.upgradeLevel>0?` +${b.upgradeLevel}`:""}</strong>
                  <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
                </div>
                <div class="equip-tip-sub">
                  <span class="item-rarity-pill" style="color:${j.color}">${j.label}</span>
                  ${re(b,a.player)}
                  <span class="equip-slot-tag">${J[f]}</span>
                  ${b.scrollSuccesses?`<span class="scroll-slot-pill">+${b.scrollSuccesses} Scroll</span>`:""}
                </div>
              </div>
            </div>
            <div class="equip-tip-stats">${s($e(z))}</div>
            ${R?"":oe(a.player,z,f,!0)}`})():`
        <div class="equip-tip-head">
          <strong class="equip-tip-title" style="color:var(--ink-muted)">${J[f]} — Empty</strong>
          <button type="button" class="compact-inspector-close" data-close-equip-inspect="1" aria-label="Close">✕</button>
        </div>
        <div class="equip-tip-stats" style="color:var(--ink-muted)">No ${J[f].toLowerCase()} equipped.</div>`;ze("inspect",S,M,A,"vertical",z=>{z.querySelector("[data-close-equip-inspect]")?.addEventListener("click",()=>{V("inspect")})}),Oe(e,"inspect")};if(e.querySelectorAll("[data-inspect-target-slot]").forEach(f=>{f.addEventListener("click",S=>{S.stopPropagation();const b=f.dataset.inspectTargetSlot;if(b){if(y.inspectedTargetEquipSlot===b&&y.activeEquipTooltipOwner==="inspect"){V("inspect");return}e.querySelectorAll("[data-inspect-target-slot]").forEach(A=>{const M=A===f;A.classList.toggle("is-selected",M),A.style.borderColor=M?"#facc15":A.dataset.baseBorderColor??"#5a4a3a99"}),y.inspectedTargetEquipSlot=b,F(b,f)}})}),a.compactPhone&&y.inspectedTargetEquipSlot&&y.activeEquipTooltipOwner==="inspect"){const f=e.querySelector(`[data-inspect-target-slot="${y.inspectedTargetEquipSlot}"]`);f?F(y.inspectedTargetEquipSlot,f):V("inspect")}}function pt(e,a){const l=a.activeTrade;if(!l){e.innerHTML='<div class="social-empty">No active trade session right now. Tap a nearby hero or open Friends to send a Trade request!</div>';return}const{player:o,compactPhone:P}=a,R=l.self.locked&&l.partner.locked,k=new Set(l.self.items.map(r=>r.id)),L=R?l.self.confirmed?`<div class="trade-banner is-ready">✓ You confirmed! Waiting for <strong>${s(l.partner.name)}</strong> to Final Confirm…</div>`:`<div class="trade-banner is-ready">${w("lock","px-icon-xs")} Both offers locked! Verify items &amp; gold carefully, then tap <strong>Final Confirm Trade</strong>.</div>`:'<div class="trade-banner">Step 1: Add items or Gold below &amp; press <strong>Lock Offer</strong>. <span class="trade-safe-note">Any edit resets both locks.</span></div>',B=(r,q)=>q?'<span class="trade-state-pill is-confirmed">✓ Confirmed</span>':r?`<span class="trade-state-pill is-locked">${w("lock","px-icon-xs")} Locked</span>`:'<span class="trade-state-pill">Editing…</span>',u=l.self.items.length>0?l.self.items.map(r=>{const q=O[r.rarity];return`
              <div class="trade-offer-item" style="border-color:${q.color}77">
                ${Y(r.templateId,r.rarity,{upgradeLevel:r.upgradeLevel,quantity:r.quantity,compact:!0,viewerClassId:o.classId})}
                <div class="trade-offer-item-meta">
                  <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap;">
                    <strong style="color:${q.color}">${s(r.name)}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}</strong>
                    ${re(r,o,{mini:!0})}
                  </div>
                  ${r.quantity>1?`<span class="social-meta">Qty ×${r.quantity}</span>`:""}
                </div>
                <button type="button" class="trade-remove-btn" data-trade-toggle-item="${s(r.id)}" title="Remove from offer">✕</button>
              </div>`}).join(""):'<div class="trade-empty-slot">No items offered yet</div>',h=l.partner.items.length>0?l.partner.items.map(r=>{const q=O[r.rarity],_=r.kind==="equipment"?fe(r):void 0,E=r.kind==="equipment"&&r.slot?oe(o,_,r.slot,!0):"";return`
              <div class="trade-offer-item is-partner-item" style="border-color:${q.color}88">
                ${Y(r.templateId,r.rarity,{upgradeLevel:r.upgradeLevel,quantity:r.quantity,compact:!0,viewerClassId:o.classId})}
                <div class="trade-offer-item-meta">
                  <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap;">
                    <strong style="color:${q.color}">${s(r.name)}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""}</strong>
                    ${re(r,o,{mini:!0})}
                  </div>
                  <div class="social-meta">${r.kind==="equipment"&&_?s($e(_)):r.quantity>1?`Qty ×${r.quantity}`:s(he[r.templateId]?.description??"")}</div>
                  ${E}
                </div>
              </div>`}).join(""):'<div class="trade-empty-slot">Partner has not added items yet</div>',x=o.inventory.length>0?o.inventory.map(r=>{const q=k.has(r.id),_=!!r.locked,E=O[r.rarity],G=He(r);return`
              <button
                type="button"
                class="trade-bag-tile${q?" is-in-trade":""}${_?" is-locked-item":""}"
                data-trade-toggle-item="${s(r.id)}"
                ${_?'disabled title="Item is locked in Bag — unlock it before trading"':`title="${s(r.name)}${r.upgradeLevel>0?` +${r.upgradeLevel}`:""} • ${s(G.label)}"`}
                style="border-color:${q?"#4ade80":`${E.color}88`}"
              >
                ${Y(r.templateId,r.rarity,{upgradeLevel:r.upgradeLevel,quantity:r.quantity,compact:!0,viewerClassId:o.classId})}
                ${q?'<span class="trade-tile-badge is-in">✓</span>':""}
                ${_?`<span class="trade-tile-badge is-lock">${w("lock","px-icon-xs")}</span>`:""}
              </button>`}).join(""):'<div class="trade-empty-slot">Your backpack is empty.</div>';e.innerHTML=`
    <div class="trade-panel${P?" is-compact":""}">
      ${L}

      <div class="trade-columns">
        <div class="trade-pane${l.self.locked?" is-locked-pane":""}">
          <div class="trade-pane-head">
            <div>
              <strong>Your Offer</strong>
              <span class="social-meta">(${l.self.items.length}/8)</span>
            </div>
            ${B(l.self.locked,l.self.confirmed)}
          </div>
          <div class="trade-gold-box">
            <form id="trade-gold-form" class="trade-gold-form">
              <label for="trade-gold-input" class="trade-gold-label">Gold:</label>
              <input id="trade-gold-input" type="number" min="0" max="${o.gold}" value="${l.self.gold}" />
              <button type="submit" class="btn-secondary btn-xs">Set</button>
            </form>
            <div class="trade-gold-chips">
              <button type="button" class="trade-chip-btn" data-trade-gold-add="10">+10g</button>
              <button type="button" class="trade-chip-btn" data-trade-gold-add="50">+50g</button>
              <button type="button" class="trade-chip-btn" data-trade-gold-add="250">+250g</button>
              <button type="button" class="trade-chip-btn" data-trade-gold-set="0">0g</button>
              <span class="trade-gold-have">Bag: ${o.gold}g</span>
            </div>
          </div>
          <div class="trade-offer-list">${u}</div>
        </div>

        <div class="trade-pane${l.partner.locked?" is-locked-pane":""}">
          <div class="trade-pane-head">
            <div>
              <strong>${s(l.partner.name)}</strong>
              <span class="social-meta">Lv.${l.partner.level} (${l.partner.items.length}/8)</span>
            </div>
            ${B(l.partner.locked,l.partner.confirmed)}
          </div>
          <div class="trade-partner-gold">
            <span>Partner Gold:</span>
            <strong class="gold-pill">${l.partner.gold}g</strong>
          </div>
          <div class="trade-offer-list">${h}</div>
        </div>
      </div>

      <div class="trade-bag-section">
        <div class="friends-section-head">
          <span class="friends-section-label">Tap Backpack Items to Offer (${o.inventory.length}/${lt})</span>
          <span class="friends-tip">${w("lock","px-icon-xs")} Locked items stay protected</span>
        </div>
        <div class="trade-bag-grid">${x}</div>
      </div>

      <div class="trade-footer-actions">
        <button type="button" id="btn-trade-cancel" class="btn-danger btn-xs">Cancel Trade</button>
        <button type="button" id="btn-trade-lock" class="btn-secondary">
          ${l.self.locked?`${w("unlock","px-icon-xs")} Unlock Offer`:`${w("lock","px-icon-xs")} Step 1: Lock Offer`}
        </button>
        <button type="button" id="btn-trade-confirm" class="btn-primary${R?" is-ready-confirm":""}" ${!R||l.self.confirmed?"disabled":""}>
          ${l.self.confirmed?"✓ Confirmed (Waiting…)":"✓ Step 2: Final Confirm"}
        </button>
      </div>
    </div>
  `,e.querySelector("#trade-gold-form")?.addEventListener("submit",r=>{r.preventDefault();const q=e.querySelector("#trade-gold-input"),_=Math.max(0,Math.min(o.gold,Math.floor(Number(q?.value??0)||0)));a.send({type:"trade_set_gold",gold:_})}),e.querySelectorAll("[data-trade-gold-add]").forEach(r=>{r.addEventListener("click",()=>{const q=Number(r.dataset.tradeGoldAdd??0),_=Math.max(0,Math.min(o.gold,l.self.gold+q));a.send({type:"trade_set_gold",gold:_})})}),e.querySelectorAll("[data-trade-gold-set]").forEach(r=>{r.addEventListener("click",()=>{const q=Math.max(0,Math.min(o.gold,Number(r.dataset.tradeGoldSet??0)));a.send({type:"trade_set_gold",gold:q})})}),e.querySelectorAll("[data-trade-toggle-item]").forEach(r=>{r.addEventListener("click",()=>{const q=r.dataset.tradeToggleItem;q&&a.send({type:"trade_toggle_item",itemId:q})})}),e.querySelector("#btn-trade-lock")?.addEventListener("click",()=>{a.send({type:"trade_lock"})}),e.querySelector("#btn-trade-confirm")?.addEventListener("click",()=>{a.send({type:"trade_confirm"})}),e.querySelector("#btn-trade-cancel")?.addEventListener("click",()=>{a.send({type:"trade_cancel"})})}export{ye as renderChat,ne as renderFriends,nt as renderGuild,ct as renderInspect,ge as renderPartyAndPq,pt as renderTrade};
