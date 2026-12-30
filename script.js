/* ------------------------------------------------------------------
   EDIT YOUR CONTENT HERE
   Swap the placeholder name, links, videos, schedule, and loadouts.
   Set brand.live to false when you are offline.
------------------------------------------------------------------- */
const SITE_CONFIG = {
  brand: {
    name: "BK",
    displayName: "BK",
    live: true,
    livePlatform: "Twitch",
    liveUrl: "https://www.twitch.tv/bk_manager",
    channelUrl: "https://www.youtube.com/@bk_manager",
    streamHandle: "twitch.tv/bk_manager",
    liveTitle: "Warzone with chat",
    liveViewers: "1.2K"
  },

  socials: [
    { id: "youtube", name: "YouTube", handle: "@bk_manager", note: "Videos, shorts & clips", url: "https://www.youtube.com/@bk_manager" },
    { id: "twitch", name: "Twitch", handle: "@bk_manager", note: "Live Warzone streams", url: "https://www.twitch.tv/bk_manager" },
    { id: "discord", name: "Discord", handle: "discord.gg/Q4fZvCPjHE", note: "Games with the community", url: "https://discord.gg/Q4fZvCPjHE" }
  ],

  metaFilters: [
    { key: "all", label: "All" },
    { key: "ar", label: "AR" },
    { key: "smg", label: "SMG" },
    { key: "marksman", label: "Marksman" },
    { key: "sniper", label: "Sniper" }
  ],

  /* MW4 Warzone meta picks — Season 1 Reloaded, updated Dec 30, 2026. */
  metas: [
    {
      id: "axion",
      weapon: "Axion",
      className: "AR",
      classKey: "ar",
      tier: "S",
      bestFor: "Long range",
      role: "The #1 AR in Warzone",
      image: "assets/weapons/axion.png",
      attachments: ["Schlager Visiv-5", "FSS TAC90 Grip", "Matuzek S5-Brace", "TA Harrow Stock", "Matuzek Lockgrip"]
    },
    {
      id: "iso-nightshade",
      weapon: "ISO Nightshade",
      className: "SMG",
      classKey: "smg",
      tier: "S",
      bestFor: "Close range",
      role: "The #1 SMG in Warzone",
      image: "assets/weapons/iso-nightshade.png",
      attachments: ["Demo STP-1", "ZLR Carbon-900", "Schlager Visiv-5", "FSS TAC90 Grip", "XRK Herder 40"]
    },
    {
      id: "mosin-nagant",
      weapon: "Mosin-Nagant",
      className: "Marksman",
      classKey: "marksman",
      tier: "S",
      bestFor: "Long range",
      role: "Top marksman rifle in MW4",
      image: "assets/weapons/mosin-nagant.png",
      attachments: ["Cronen R808", "DS RKT-90", "762 Dozor Barrel", "Lockwood Eagle Stock", "TV-Light 7-Bolt"]
    },
    {
      id: "kg-7-vulcan",
      weapon: "KG-7 Vulcan",
      className: "Sniper",
      classKey: "sniper",
      tier: "S",
      bestFor: "Long range",
      role: "The #1 sniper in Warzone",
      image: "assets/weapons/kg-7-vulcan.png",
      attachments: ["Ivanov QR600", "Cronen R808", "TT BAEM 12\"", "TT Type 40 Comb", "KT76 Light Bolt"]
    }
  ],

  /* Real videos from youtube.com/@bk_manager — thumbnails are the real YouTube images. */
  videos: [
    {
      title: "Number one Delaware warzone ps5 player",
      category: "Warzone stream",
      duration: "1:08:22",
      views: "6 views",
      date: "Oct 26, 2025",
      image: "assets/videos/warzone-stream.jpg",
      url: "https://www.youtube.com/watch?v=BQ4wIA_g3k0"
    },
    {
      title: "He thought he was hunting me. 💀",
      category: "Warzone short",
      duration: "0:46",
      views: "144 views",
      date: "Dec 23, 2026",
      image: "assets/videos/warzone-short-hunting.jpg",
      url: "https://www.youtube.com/shorts/zg_lI49C1h4"
    },
    {
      title: "Solo clutch",
      category: "Warzone clip",
      duration: "3:00",
      views: "7 views",
      date: "Mar 11, 2026",
      image: "assets/videos/warzone-clip-solo-clutch.jpg",
      url: "https://www.youtube.com/watch?v=Rv4YmzCjNLs"
    }
  ],

  /* Settings — my setup, plus real CDL pro settings (source: thecodlocker.com/mw4-pro-settings.html). */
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
        id: "dashy",
        name: "Dashy",
        input: "Controller",
        role: "OpTic Texas",
        settings: [
          { label: "Sensitivity", value: "1.70" },
          { label: "Field of view", value: "98" },
          { label: "Left stick", value: "1 to 75" },
          { label: "Right stick", value: "3 to 99" },
          { label: "Layout", value: "Default Flipped" }
        ]
      },
      {
        id: "shotzzy",
        name: "Shotzzy",
        input: "Controller",
        role: "OpTic Texas",
        settings: [
          { label: "Sensitivity", value: "1.75" },
          { label: "Field of view", value: "100" },
          { label: "Left stick", value: "0 to 75" },
          { label: "Right stick", value: "3 to 99" },
          { label: "Layout", value: "Default Flipped" }
        ]
      },
      {
        id: "simp",
        name: "Simp",
        input: "Controller",
        role: "FaZe Vegas",
        settings: [
          { label: "Sensitivity", value: "1.75" },
          { label: "Field of view", value: "103" },
          { label: "Left stick", value: "0 to 70" },
          { label: "Right stick", value: "3 to 99" },
          { label: "Layout", value: "Default" }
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
          <div class="meta-weapon" aria-hidden="true"><img src="${esc(meta.image)}" alt="" loading="lazy" width="320" height="96"></div>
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
          <span class="meta-verified"><i aria-hidden="true"></i> MW4 meta pick</span>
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
            <img src="${esc(video.image)}" alt="" loading="lazy" width="1280" height="720">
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
