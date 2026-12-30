/* ------------------------------------------------------------------
   EDIT YOUR CONTENT HERE
   Swap the placeholder name, links, videos, schedule, and loadouts.
   Set brand.live to false when you are offline.
------------------------------------------------------------------- */
const SITE_CONFIG = {
  brand: {
    name: "NOVA",
    displayName: "Nova",
    live: true,
    livePlatform: "Twitch",
    liveUrl: "https://www.twitch.tv/bk_manager",
    channelUrl: "https://www.youtube.com/@bk_manager",
    streamHandle: "twitch.tv/bk_manager",
    liveTitle: "Ranked grind & chat loadouts",
    liveViewers: "1.2K"
  },

  socials: [
    { id: "youtube", name: "YouTube", handle: "@bk_manager", note: "Videos & VODs", url: "https://www.youtube.com/@bk_manager" },
    { id: "twitch", name: "Twitch", handle: "@bk_manager", note: "Live 4 nights a week", url: "https://www.twitch.tv/bk_manager" },
    { id: "tiktok", name: "TikTok", handle: "@yourhandle", note: "Clips & hot takes", url: "https://www.tiktok.com/" },
    { id: "x", name: "X", handle: "@yourhandle", note: "Meta drops & updates", url: "https://x.com/" },
    { id: "instagram", name: "Instagram", handle: "@yourhandle", note: "Behind the scenes", url: "https://www.instagram.com/" },
    { id: "discord", name: "Discord", handle: "The Squad", note: "Games with the community", url: "https://discord.com/" }
  ],

  metaFilters: [
    { key: "all", label: "All" },
    { key: "s", label: "S-Tier" },
    { key: "ar", label: "AR" },
    { key: "smg", label: "SMG" },
    { key: "sniper", label: "Sniper" },
    { key: "shotgun", label: "Shotgun" }
  ],

  /* Sample loadouts — replace names and attachments with your own builds. */
  metas: [
    {
      id: "striker",
      weapon: "Striker",
      className: "SMG",
      classKey: "smg",
      tier: "S",
      bestFor: "Resurgence",
      role: "Close-range shredder",
      attachments: ["XRK Cyclone barrel", "No stock", "40 Round Mag", "Sakin ZX grip", "Recoil Reduction"]
    },
    {
      id: "mcw",
      weapon: "MCW",
      className: "AR",
      classKey: "ar",
      tier: "S",
      bestFor: "Ranked Play",
      role: "All-round laser beam",
      attachments: ["16.5″ Cyclone barrel", "Hiss Short Light stock", "40 Round Mag", "DR-6 handstop", "VLK LZR 7MW"]
    },
    {
      id: "katt-amr",
      weapon: "KATT-AMR",
      className: "Sniper",
      classKey: "sniper",
      tier: "A",
      bestFor: "Battle Royale",
      role: "One-shot problem solver",
      attachments: ["Zang-34 Barrel", "FSS OLE-V Laser", "Sonic Suppressor XL", "No Stock", "Quick Bolt"]
    },
    {
      id: "lockwood-680",
      weapon: "Lockwood 680",
      className: "Shotgun",
      classKey: "shotgun",
      tier: "A",
      bestFor: "Resurgence",
      role: "Tight-quarters bully",
      attachments: ["Lockwood Defender barrel", "Sawed-off Stock", "Express Light Bolt", "Matuzek 812 Barrel", "FTAC Ripper 56"]
    }
  ],

  videos: [
    {
      title: "The only Striker build you need this season",
      category: "Meta breakdown",
      duration: "08:42",
      views: "128K views",
      date: "2 days ago",
      image: "assets/video-1.jpg",
      url: "https://www.youtube.com/@bk_manager"
    },
    {
      title: "Controller vs. mouse & keyboard: what actually wins in WZ?",
      category: "Loadout test",
      duration: "12:16",
      views: "64K views",
      date: "5 days ago",
      image: "assets/video-2.jpg",
      url: "https://www.youtube.com/@bk_manager"
    },
    {
      title: "Chat picks my loadout — 1v4 clutch edition",
      category: "Stream highlight",
      duration: "01:08",
      views: "212K views",
      date: "1 week ago",
      image: "assets/stream-hero.jpg",
      url: "https://www.youtube.com/@bk_manager"
    }
  ],

  /* Settings — replace with your real setup and the pros you rate. */
  settings: {
    mine: {
      platform: "PC · Controller",
      groups: [
        {
          label: "Aim",
          items: [
            { name: "Sensitivity", value: "6 – 6" },
            { name: "Aim response curve", value: "Dynamic" },
            { name: "ADS multiplier", value: "0.85" },
            { name: "Stick deadzone", value: "0.03" }
          ]
        },
        {
          label: "View & movement",
          items: [
            { name: "Field of view", value: "110" },
            { name: "ADS FOV", value: "Affected" },
            { name: "Sprint behavior", value: "Slide" },
            { name: "Auto mantle", value: "On" }
          ]
        },
        {
          label: "Audio",
          items: [
            { name: "Audio mix", value: "Headphones" },
            { name: "Master volume", value: "70" },
            { name: "Music volume", value: "0" },
            { name: "Spatial audio", value: "On" }
          ]
        },
        {
          label: "Controller",
          items: [
            { name: "Button layout", value: "Bumper ping" },
            { name: "ADS behavior", value: "Hold" },
            { name: "Slide behavior", value: "Tap" },
            { name: "Parachute", value: "Auto-deploy" }
          ]
        }
      ]
    },
    pros: [
      {
        id: "vex",
        name: "Vex",
        input: "Controller",
        role: "Aggressive slayer",
        settings: [
          { label: "Sensitivity", value: "7 – 7" },
          { label: "Field of view", value: "112" },
          { label: "Aim curve", value: "Dynamic" },
          { label: "Deadzone", value: "0.02" },
          { label: "Audio mix", value: "Headphones" }
        ]
      },
      {
        id: "kilo",
        name: "Kilo",
        input: "Controller",
        role: "Ranked IGL",
        settings: [
          { label: "Sensitivity", value: "6 – 6" },
          { label: "Field of view", value: "105" },
          { label: "Aim curve", value: "Standard" },
          { label: "Deadzone", value: "0.04" },
          { label: "Audio mix", value: "Headphones" }
        ]
      },
      {
        id: "nyx",
        name: "Nyx",
        input: "Mouse & keyboard",
        role: "Long-range sniper",
        settings: [
          { label: "Sensitivity", value: "4.8" },
          { label: "DPI", value: "800" },
          { label: "Field of view", value: "120" },
          { label: "ADS multiplier", value: "0.9" },
          { label: "Audio mix", value: "Headphones" }
        ]
      }
    ]
  },

  streams: [
    { day: "MON", time: "8 PM ET", title: "Ranked grind + chat loadouts" },
    { day: "WED", time: "8 PM ET", title: "Meta testing night" },
    { day: "FRI", time: "9 PM ET", title: "Community customs" },
    { day: "SUN", time: "7 PM ET", title: "Chill ranked & VOD review" }
  ]
};

/* ------------------------------------------------------------------
   Icons
------------------------------------------------------------------- */
const SOCIAL_PATHS = {
  youtube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12Z" fill="currentColor"/>',
  twitch: '<path d="M4.3 2 2 6.3v13.2h4.8V22h2.8l2.5-2.5h3.9L21.5 14V2Zm15.4 11.2-2.9 2.9h-4.6l-2.5 2.5v-2.5H6.3V3.9h13.4ZM15.7 7v5h-1.9V7Zm-5 0v5H8.8V7Z" fill="currentColor"/>',
  tiktok: '<path d="M16.6 2h-3.3v13.1a2.6 2.6 0 1 1-2.2-2.6V9.1a5.9 5.9 0 1 0 5.5 5.9V8.6a7.4 7.4 0 0 0 4.2 1.4V6.7a4.5 4.5 0 0 1-4.2-4.7Z" fill="currentColor"/>',
  x: '<path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.9Zm-1.1 16.2h1.7L7.4 4.7H5.6Z" fill="currentColor"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/>',
  discord: '<path d="M19.6 5.3A16 16 0 0 0 15.7 4l-.5 1a14.7 14.7 0 0 0-6.4 0L8.3 4a16 16 0 0 0-3.9 1.3C2 9 1.4 12.7 1.7 16.3a16.1 16.1 0 0 0 4.9 2.5l1-1.6a10.4 10.4 0 0 1-1.6-.8l.4-.3a11.5 11.5 0 0 0 9.2 0l.4.3a10.4 10.4 0 0 1-1.6.8l1 1.6a16.1 16.1 0 0 0 4.9-2.5c.4-4.2-.7-7.9-3.7-11ZM8.5 14.1c-1 0-1.7-.9-1.7-1.9s.8-1.9 1.7-1.9 1.8.9 1.7 1.9c0 1-.8 1.9-1.7 1.9Zm7 0c-1 0-1.7-.9-1.7-1.9s.8-1.9 1.7-1.9 1.8.9 1.7 1.9c0 1-.7 1.9-1.7 1.9Z" fill="currentColor"/>',
  generic: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2Z" fill="currentColor"/>'
};

const UI_ICONS = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
  arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  copy: '<svg class="icon-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>',
  check: '<svg class="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>'
};

const WEAPON_SVGS = {
  ar: '<svg viewBox="0 0 260 90" fill="currentColor" aria-hidden="true"><path d="M4 34 16 27h24v22H19L8 44Z"/><rect x="38" y="27" width="98" height="23" rx="4"/><path d="M58 50h18l-8 28H50Z"/><path d="M92 50h24l-6 30H84Z"/><rect x="134" y="29" width="76" height="15" rx="4"/><rect x="208" y="31" width="42" height="7" rx="3"/><rect x="246" y="28" width="11" height="13" rx="2"/><rect x="54" y="21" width="96" height="6" rx="2"/><rect x="92" y="8" width="42" height="13" rx="5"/><rect x="99" y="21" width="8" height="4"/><rect x="120" y="21" width="8" height="4"/><path d="m150 29 4-11h5l2 11Z"/><path d="M78 50q8 12 16 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
  smg: '<svg viewBox="0 0 260 90" fill="currentColor" aria-hidden="true"><rect x="4" y="26" width="11" height="28" rx="3"/><rect x="14" y="31" width="28" height="9" rx="3"/><rect x="38" y="25" width="98" height="25" rx="5"/><rect x="136" y="32" width="58" height="9" rx="4"/><rect x="192" y="28" width="14" height="17" rx="3"/><path d="M56 50h18l-7 28H50Z"/><rect x="98" y="48" width="20" height="38" rx="4" transform="rotate(-8 108 62)"/><rect x="140" y="41" width="13" height="25" rx="4"/><rect x="54" y="19" width="62" height="6" rx="2"/><rect x="76" y="9" width="26" height="11" rx="4"/><path d="M80 50q9 12 19 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
  sniper: '<svg viewBox="0 0 260 90" fill="currentColor" aria-hidden="true"><path d="M2 36 16 28h32v22H18L6 45Z"/><rect x="26" y="17" width="44" height="10" rx="4"/><rect x="48" y="27" width="102" height="21" rx="4"/><rect x="150" y="31" width="94" height="6" rx="3"/><rect x="242" y="26" width="14" height="16" rx="2"/><rect x="86" y="6" width="62" height="11" rx="5.5"/><rect x="96" y="17" width="7" height="8"/><rect x="132" y="17" width="7" height="8"/><rect x="76" y="43" width="7" height="16" rx="3"/><circle cx="79" cy="62" r="5"/><rect x="98" y="48" width="25" height="17" rx="3"/><path d="M60 48h18l-8 30H52Z"/><path d="M82 50q9 10 16 1" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
  shotgun: '<svg viewBox="0 0 260 90" fill="currentColor" aria-hidden="true"><path d="M4 34 16 27h26v22H19L8 44Z"/><rect x="40" y="27" width="76" height="23" rx="4"/><rect x="112" y="27" width="140" height="8" rx="4"/><rect x="112" y="38" width="114" height="8" rx="4"/><rect x="154" y="34" width="46" height="16" rx="6"/><path d="M58 50h18l-8 28H50Z"/><rect x="48" y="20" width="60" height="6" rx="2"/><path d="m138 27 3-8h6l2 8Z"/><path d="M82 50q9 12 18 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>'
};

const esc = (value = "") =>
  String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

const socialIcon = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true">${SOCIAL_PATHS[id] || SOCIAL_PATHS.generic}</svg>`;

const copyText = async (text) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {}

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();

  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (error) {}
  area.remove();
  return ok;
};

function init() {
  const { brand, socials, metaFilters, metas, settings, videos, streams } = SITE_CONFIG;
  const header = document.getElementById("site-header");
  const nav = document.getElementById("site-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const year = document.getElementById("year");

  if (year) year.textContent = String(new Date().getFullYear());

  /* Brand text and links */
  document.title = `${brand.name} — WZ Metas, Livestreams & Videos`;
  document.querySelectorAll("[data-brand]").forEach((el) => { el.textContent = brand.name.toUpperCase(); });
  document.querySelectorAll("[data-brand-display]").forEach((el) => { el.textContent = brand.displayName; });
  document.querySelectorAll("[data-channel-link]").forEach((el) => { el.href = brand.channelUrl; });

  /* Live / offline state */
  const live = Boolean(brand.live);
  const platform = brand.livePlatform || "Twitch";
  document.body.classList.toggle("is-offline", !live);

  document.querySelectorAll(".js-live-link").forEach((link) => {
    link.href = brand.liveUrl;
    if (link.classList.contains("stream-frame")) {
      link.setAttribute("aria-label", `${live ? "Watch live" : "Watch"} on ${platform} (opens in a new tab)`);
    }
  });
  document.querySelectorAll("[data-live-cta-label]").forEach((el) => {
    el.textContent = live ? "Watch live" : `Watch on ${platform}`;
  });
  document.querySelectorAll("[data-live-badge]").forEach((badge) => {
    badge.classList.toggle("is-offline", !live);
    const label = badge.querySelector("[data-live-label]");
    if (label) label.textContent = live ? "LIVE NOW" : "OFFLINE";
  });
  document.querySelectorAll("[data-live-title]").forEach((el) => {
    el.textContent = live ? brand.liveTitle : "Back soon — follow to get pinged";
  });
  document.querySelectorAll("[data-live-kicker]").forEach((el) => {
    el.textContent = live ? "On stream right now" : "Next stream coming up";
  });
  document.querySelectorAll("[data-live-viewers]").forEach((el) => { el.textContent = brand.liveViewers || ""; });
  document.querySelectorAll("[data-live-viewers-wrap]").forEach((el) => { el.hidden = !live; });
  document.querySelectorAll("[data-stream-handle]").forEach((el) => { el.textContent = brand.streamHandle || ""; });
  const streamCta = document.querySelector("[data-stream-cta]");
  if (streamCta) streamCta.textContent = live ? `Watch live on ${platform}` : `Watch on ${platform}`;
  const liveStatus = document.querySelector("[data-live-status]");
  if (liveStatus) {
    liveStatus.classList.toggle("is-offline", !live);
    const text = liveStatus.querySelector("[data-live-status-text]");
    if (text) text.textContent = live ? `Live now — ${brand.liveTitle}` : "Offline — follow to catch the next stream";
  }

  /* Social links (hero icons + full grid) */
  const heroSocials = document.getElementById("hero-socials");
  if (heroSocials) {
    heroSocials.innerHTML = socials.map((social) => `
      <a class="social-icon-btn" href="${esc(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(social.name)} (opens in a new tab)" title="${esc(social.name)}">${socialIcon(social.id)}</a>
    `).join("");
  }

  const socialGrid = document.getElementById("social-grid");
  if (socialGrid) {
    socialGrid.innerHTML = socials.map((social) => `
      <a class="social-card" href="${esc(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(social.name)}: ${esc(social.handle)} — ${esc(social.note)} (opens in a new tab)">
        <span class="social-icon" aria-hidden="true">${socialIcon(social.id)}</span>
        <span class="social-info">
          <strong>${esc(social.name)}</strong>
          <span>${esc(social.handle)}</span>
          <em>${esc(social.note)}</em>
        </span>
        <span class="social-go" aria-hidden="true">${UI_ICONS.arrowUpRight}</span>
      </a>
    `).join("");
  }

  /* Meta loadouts */
  const metaGrid = document.getElementById("meta-grid");
  const filterWrap = document.getElementById("meta-filters");
  const metaCount = document.getElementById("meta-count");
  const copyTimers = new WeakMap();

  if (metaGrid) {
    metaGrid.innerHTML = metas.map((meta, index) => `
      <article class="meta-card reveal" data-class="${esc(meta.classKey)}" data-tier="${esc(String(meta.tier).toLowerCase())}" style="--delay: ${Math.min(index, 3) * 60}ms">
        <div class="meta-card-top">
          <div class="meta-labels">
            <span class="meta-class">${esc(meta.className)}</span>
            <span class="meta-sep" aria-hidden="true"></span>
            <span>${esc(meta.bestFor)}</span>
          </div>
          <span class="tier tier--${esc(String(meta.tier).toLowerCase())}"><b>${esc(meta.tier)}</b> Tier</span>
        </div>
        <div class="meta-card-head">
          <h3>${esc(meta.weapon)}</h3>
          <p>${esc(meta.role)}</p>
        </div>
        <div class="meta-art">
          <span class="meta-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <div class="meta-weapon" aria-hidden="true">${WEAPON_SVGS[meta.classKey] || WEAPON_SVGS.ar}</div>
          <span class="meta-art-label">${esc(meta.bestFor)}</span>
        </div>
        <div class="meta-details">
          <div class="meta-attach-head"><span>Attachments</span><span>${meta.attachments.length} slots</span></div>
          <ul class="attach-list">
            ${meta.attachments.map((item) => `<li><span aria-hidden="true">+</span>${esc(item)}</li>`).join("")}
          </ul>
        </div>
        <div class="meta-card-foot">
          <button class="copy-btn" type="button" data-copy-id="${esc(meta.id)}">
            <span class="copy-label">Copy loadout</span>
            ${UI_ICONS.copy}${UI_ICONS.check}
          </button>
          <span class="meta-verified"><i aria-hidden="true"></i> Ranked-tested</span>
        </div>
      </article>
    `).join("");
  }

  if (filterWrap) {
    filterWrap.innerHTML = metaFilters.map((filter, index) => `
      <button class="filter-btn" type="button" data-filter="${esc(filter.key)}" aria-pressed="${index === 0 ? "true" : "false"}">${esc(filter.label)}</button>
    `).join("");

    const cards = metaGrid ? Array.from(metaGrid.querySelectorAll(".meta-card")) : [];

    const matchesFilter = (meta, key) => {
      if (key === "all") return true;
      if (key === "s") return String(meta.tier).toLowerCase() === "s";
      return meta.classKey === key;
    };

    const applyFilter = (key) => {
      let visible = 0;
      cards.forEach((card, index) => {
        const show = matchesFilter(metas[index], key);
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (metaCount) metaCount.textContent = `${visible} of ${metas.length} loadouts`;
    };

    filterWrap.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;
      filterWrap.querySelectorAll("button[data-filter]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn === button));
      });
      applyFilter(button.dataset.filter);
    });

    applyFilter(metaFilters[0] ? metaFilters[0].key : "all");
  }

  if (metaGrid) {
    metaGrid.addEventListener("click", async (event) => {
      const button = event.target.closest(".copy-btn");
      if (!button) return;
      const meta = metas.find((item) => item.id === button.dataset.copyId);
      if (!meta) return;

      const text = [
        `${meta.weapon} — ${meta.tier}-Tier ${meta.className} (${meta.bestFor})`,
        ...meta.attachments.map((item, index) => `${index + 1}. ${item}`)
      ].join("\n");

      const ok = await copyText(text);
      const label = button.querySelector(".copy-label");
      button.classList.toggle("is-copied", ok);
      if (label) label.textContent = ok ? "Copied!" : "Copy failed";
      button.setAttribute("aria-label", ok ? `${meta.weapon} loadout copied to clipboard` : `Could not copy ${meta.weapon} loadout`);

      clearTimeout(copyTimers.get(button));
      copyTimers.set(button, setTimeout(() => {
        button.classList.remove("is-copied");
        if (label) label.textContent = "Copy loadout";
        button.removeAttribute("aria-label");
      }, 2000));
    });
  }

  /* Videos */
  const videoGrid = document.getElementById("video-grid");
  if (videoGrid) {
    videoGrid.innerHTML = videos.map((video, index) => {
      const featured = index === 0;
      return `
        <a class="video-card ${featured ? "video-card--featured" : "video-card--side"} reveal" href="${esc(video.url)}" target="_blank" rel="noopener noreferrer" style="--delay: ${Math.min(index, 2) * 80}ms" aria-label="${esc(video.title)} — watch video (opens in a new tab)">
          <span class="video-thumb">
            <img src="${esc(video.image)}" alt="" loading="lazy" width="1200" height="648">
            <span class="video-cat">${esc(video.category)}</span>
            <span class="play-orb" aria-hidden="true">${UI_ICONS.play}</span>
            <span class="video-duration">${esc(video.duration)}</span>
          </span>
          <span class="video-body">
            <strong class="video-title">${esc(video.title)}</strong>
            <span class="video-meta"><span>${esc(video.views)}</span><i aria-hidden="true"></i><span>${esc(video.date)}</span></span>
          </span>
        </a>
      `;
    }).join("");
  }

  /* Settings */
  if (settings) {
    const mine = settings.mine || {};
    document.querySelectorAll("[data-settings-platform]").forEach((el) => {
      el.textContent = mine.platform || "";
    });

    const mineGroups = document.getElementById("my-settings-groups");
    if (mineGroups) {
      mineGroups.innerHTML = (mine.groups || []).map((group) => `
        <div class="setting-group">
          <h4>${esc(group.label)}</h4>
          <dl class="setting-list">
            ${(group.items || []).map((item) => `
              <div>
                <dt>${esc(item.name)}</dt>
                <dd>${esc(item.value)}</dd>
              </div>
            `).join("")}
          </dl>
        </div>
      `).join("");
    }

    const proGrid = document.getElementById("pro-grid");
    if (proGrid) {
      proGrid.innerHTML = (settings.pros || []).map((pro, index) => {
        const inputKey = String(pro.input || "").toLowerCase().includes("mouse") ? "mnk" : "controller";
        return `
          <article class="pro-card reveal" style="--delay: ${Math.min(index, 2) * 70}ms">
            <div class="pro-card-top">
              <span class="pro-input pro-input--${inputKey}">${esc(pro.input)}</span>
              <span class="pro-num" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
            </div>
            <div class="pro-card-head">
              <h4>${esc(pro.name)}</h4>
              <p>${esc(pro.role)}</p>
            </div>
            <dl class="pro-list">
              ${(pro.settings || []).map((item) => `
                <div>
                  <dt>${esc(item.label)}</dt>
                  <dd>${esc(item.value)}</dd>
                </div>
              `).join("")}
            </dl>
          </article>
        `;
      }).join("");
    }
  }

  /* Stream schedule */
  const scheduleList = document.getElementById("schedule-list");
  if (scheduleList) {
    const today = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"][new Date().getDay()];
    scheduleList.innerHTML = streams.map((stream) => {
      const isToday = String(stream.day).toUpperCase() === today;
      return `
        <li>
          <a class="schedule-row${isToday ? " is-today" : ""}" href="${esc(brand.liveUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(stream.title)}, ${esc(stream.day)} at ${esc(stream.time)} on ${esc(platform)} (opens in a new tab)">
            <span class="schedule-day" aria-hidden="true">${esc(stream.day)}</span>
            <span class="schedule-info">
              <strong>${esc(stream.title)}${isToday ? ' <span class="today-tag">Today</span>' : ""}</strong>
              <span>${esc(stream.time)}</span>
            </span>
            <span class="schedule-go" aria-hidden="true">${UI_ICONS.arrowUpRight}</span>
          </a>
        </li>
      `;
    }).join("");
  }

  /* Header + mobile menu */
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (header && nav && menuToggle) {
    const setMenu = (open) => {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", open);
    };

    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (document.body.classList.contains("nav-open") && !header.contains(event.target)) setMenu(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* Reveal on scroll */
  const revealItems = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealItems.length) {
    if ("IntersectionObserver" in window && !reducedMotion) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
      revealItems.forEach((item) => observer.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  }
}

init();
