/**
 * ============================================================================
 * ỨNG DỤNG TRANG QUÀ GIÁNG SINH & SINH NHẬT TUỔI 21 CỦA LINH
 * Game-style Sequential Quest Menu · Dual Timezone · Vanilla JS
 * ============================================================================
 */

(function () {
  "use strict";

  const CONFIG = window.GIFT_CONFIG;
  if (!CONFIG) return;

  // ---------- Storage Keys ----------
  const STORAGE_KEYS = {
    quests: "linh21_completed_quests_v1",
    vouchers: "linh21_saved_vouchers_v1",
    envelopes: "linh21_opened_envelopes_v1"
  };

  // ---------- State ----------
  const deTargetMs = Date.parse(CONFIG.deTargetTime);

  let forcedStage = parsePreviewStage(); // null | 0 | 1 | 2
  let isUnlocked = null; // null | boolean (true when >= 00:00 25/12 Germany or preview >= 1)
  let activeQuestId = null; // null = Hub Menu, or quest.id

  let activeFilter = "all";
  let albumExpanded = false;
  let currentFilteredPhotos = [];
  let lightboxIndex = 0;

  let completedQuests = loadJsonSet(STORAGE_KEYS.quests);
  let savedVouchers = loadJsonSet(STORAGE_KEYS.vouchers);
  let openedEnvelopes = loadJsonSet(STORAGE_KEYS.envelopes);

  let musicMode = "none"; // "none" | "mp3" | "youtube"
  let isMusicPlaying = false;
  let userPausedMusic = false;
  let bgMusicSuspendedForVoice = false;
  let isMusicDrawerOpen = false;
  let ytPlayer = null;
  let ytPlayerReady = false;
  let ytPendingPlay = false;
  let ytFallbackTimer = null;

  let cakeBlown = false;
  let micStream = null;
  let micAudioCtx = null;
  let micRafId = null;

  let toastTimer = null;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Helpers ----------
  function $(id) {
    return document.getElementById(id);
  }

  function loadJsonSet(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveJsonSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch (_) {}
  }

  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  function parsePreviewStage() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has("stage")) {
        const val = params.get("stage");
        if (val === "0" || val === "1" || val === "2") {
          return Number(val);
        }
      }
      if (params.get("preview") === "true") {
        return 1;
      }
    } catch (_) {}
    return null;
  }

  function computeUnlocked(nowMs) {
    if (forcedStage !== null) {
      return forcedStage >= 1;
    }
    return nowMs >= deTargetMs;
  }

  function splitRemaining(diffMs) {
    const safe = Math.max(0, diffMs);
    const totalSec = Math.floor(safe / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;
    return { days, hours, minutes, seconds };
  }

  function capitalizeFirst(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg, durationMs) {
    const el = $("warm-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-shown");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-shown");
    }, durationMs || 3200);
  }

  // ---------- Populate Static Content from CONFIG ----------
  function populateStaticContent() {
    const h = CONFIG.header;
    $("header-eyebrow").textContent = h.eyebrow;
    $("header-title").textContent = h.title;
    $("header-subtitle").textContent = h.subtitle;
    $("vn-city").textContent = h.vnLocation.city;
    $("vn-country").textContent = h.vnLocation.country;
    $("de-city").textContent = h.deLocation.city;
    $("de-country").textContent = h.deLocation.country;
    $("bridge-text-desktop").textContent = h.bridgeText;
    $("bridge-text-mobile").textContent = h.bridgeText;

    $("de-cd-label").textContent = h.countdownCard.label;
    $("de-cd-sub").textContent = h.countdownCard.subLabel;
    $("de-cd-unlocked-text").textContent = h.countdownCard.unlockedBadge;

    // Waiting notice
    const w = CONFIG.waitingNotice;
    $("wait-badge").textContent = w.badge;
    $("wait-title").textContent = w.title;
    $("wait-message").textContent = w.message;

    // Portraits
    const fp = CONFIG.featuredPhoto;
    $("featured-photo-img").src = fp.src;
    $("featured-photo-img").alt = fp.alt;
    $("featured-photo-caption").textContent = fp.caption;

    const bp = CONFIG.birthdayPortrait;
    $("birthday-portrait-img").src = bp.src;
    $("birthday-portrait-img").alt = bp.alt;
    $("birthday-portrait-caption").textContent = bp.caption;

    // Stage 1 copy
    const s1 = CONFIG.stage1;
    $("s1-badge").textContent = s1.badge;
    $("s1-title").textContent = s1.title;
    $("s1-paragraphs").innerHTML = s1.greetingParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    $("album-heading").textContent = s1.albumTitle;
    $("album-subtitle").textContent = s1.albumSubtitle;

    // Media copy
    const m = CONFIG.media;
    $("video-title").textContent = m.videoTitle;
    $("video-subtitle").textContent = m.videoSubtitle;
    $("video-ph-title").textContent = m.videoPlaceholderTitle;
    $("video-ph-text").textContent = m.videoPlaceholderText;
    $("music-fab-label").textContent = m.musicLabel || "Nhạc nền";
    if ($("music-drawer-title")) $("music-drawer-title").textContent = m.musicTitle || m.musicLabel || "Nhạc nền";
    if ($("music-drawer-artist")) $("music-drawer-artist").textContent = m.musicArtist || "";
    if ($("bday-voice-title") && m.birthdaySongTitle) $("bday-voice-title").textContent = m.birthdaySongTitle;
    if ($("bday-voice-hint") && m.birthdaySongHint) $("bday-voice-hint").textContent = m.birthdaySongHint;

    // Stage 2 copy
    const s2 = CONFIG.stage2;
    $("s2-badge").textContent = s2.badge;
    $("s2-title").textContent = s2.title;
    $("s2-subtitle").textContent = s2.subtitle;
    $("cake-wish-prompt").textContent = s2.cakePrompt;
    $("cake-blown-title").textContent = s2.blownTitle;
    $("cake-blown-msg").textContent = s2.blownMessage;
    $("s2-envelopes-heading").textContent = s2.envelopesTitle;
    $("s2-envelopes-subtitle").textContent = s2.envelopesSubtitle;
    $("vouchers-heading").textContent = s2.vouchersTitle;
    $("vouchers-subtitle").textContent = s2.vouchersSubtitle;

    // Footer
    $("footer-quote").textContent = CONFIG.footer.quote;
    $("footer-signature").textContent = CONFIG.footer.signature;
    $("footer-year").textContent = CONFIG.footer.yearNote;

    if (forcedStage !== null) {
      if (forcedStage === 2) {
        // Shortcut preview: mark Chặng 1 complete so Chặng 2 (Bánh kem tuổi 21) is immediately ready
        getQuestsForStage(1).forEach((q) => completedQuests.add(q.id));
        saveJsonSet(STORAGE_KEYS.quests, completedQuests);
      }
      setupPreviewBar();
    }
  }

  // ---------- Preview Mode Bar (ONLY when URL has ?stage= or ?preview=true) ----------
  function setupPreviewBar() {
    const bar = $("preview-bar");
    if (!bar) return;
    bar.classList.remove("hidden");
    updatePreviewBarUI();

    bar.addEventListener("click", (e) => {
      const unlockBtn = e.target.closest("#preview-unlock-all");
      if (unlockBtn) {
        CONFIG.quests.forEach((q) => completedQuests.add(q.id));
        saveJsonSet(STORAGE_KEYS.quests, completedQuests);
        forcedStage = 2;
        try {
          const url = new URL(window.location.href);
          url.searchParams.delete("preview");
          url.searchParams.set("stage", "2");
          window.history.replaceState({}, "", url.toString());
        } catch (_) {}
        updatePreviewBarUI();
        isUnlocked = null;
        tickClockAndStage();
        renderQuestHub();
        if (activeQuestId) updateQuestFooterButton();
        showToast("Đã mở khóa toàn bộ 7 màn quà để anh xem nhanh!");
        return;
      }

      const resetBtn = e.target.closest("#preview-reset-progress");
      if (resetBtn) {
        completedQuests.clear();
        openedEnvelopes.clear();
        savedVouchers.clear();
        saveJsonSet(STORAGE_KEYS.quests, completedQuests);
        saveJsonSet(STORAGE_KEYS.envelopes, openedEnvelopes);
        saveJsonSet(STORAGE_KEYS.vouchers, savedVouchers);
        relightCandles();
        renderEnvelopes();
        renderVouchers();
        if (forcedStage === 2) {
          forcedStage = 1;
          try {
            const url = new URL(window.location.href);
            url.searchParams.set("stage", "1");
            window.history.replaceState({}, "", url.toString());
          } catch (_) {}
          updatePreviewBarUI();
        }
        closeQuestToHub();
        renderQuestHub();
        showToast("Đã đặt lại tiến độ về 0 / 7 món quà như lúc Linh mới mở!");
        return;
      }

      const link = e.target.closest("a");
      if (!link) return;
      e.preventDefault();

      if (link.dataset.previewStage !== undefined) {
        const nextForced = Number(link.dataset.previewStage);
        forcedStage = nextForced;
        if (nextForced === 2) {
          getQuestsForStage(1).forEach((q) => completedQuests.add(q.id));
          saveJsonSet(STORAGE_KEYS.quests, completedQuests);
        }
        try {
          const url = new URL(window.location.href);
          url.searchParams.delete("preview");
          url.searchParams.set("stage", String(nextForced));
          window.history.replaceState({}, "", url.toString());
        } catch (_) {}
        updatePreviewBarUI();

        if (activeQuestId) {
          closeQuestToHub();
        }
        isUnlocked = null;
        tickClockAndStage();
        renderQuestHub();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (link.dataset.previewLive) {
        forcedStage = null;
        bar.classList.add("hidden");
        try {
          const url = new URL(window.location.href);
          url.searchParams.delete("stage");
          url.searchParams.delete("preview");
          window.history.replaceState({}, "", url.pathname + url.hash);
        } catch (_) {}
        closeQuestToHub();
        isUnlocked = null;
        tickClockAndStage();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  function updatePreviewBarUI() {
    const bar = $("preview-bar");
    if (!bar || forcedStage === null) return;
    const labels = {
      0: "Xem trước · Chờ 00:00 Đức",
      1: "Xem trước · Đúng 00:00 Đức",
      2: "Xem trước · Đã qua Chặng 1 → Chặng 2"
    };
    $("preview-bar-label").textContent = labels[forcedStage] || "Chế độ xem trước";
    bar.querySelectorAll(".preview-link").forEach((link) => {
      const isActive = Number(link.dataset.previewStage) === forcedStage;
      link.classList.toggle("bg-burgundy", isActive);
      link.classList.toggle("border-gold", isActive);
      link.classList.toggle("text-gold-bright", isActive);
      link.classList.toggle("font-semibold", isActive);
    });
  }

  // ---------- Dual Live Clocks & Dual Countdowns ----------
  const vnTimeFmt = new Intl.DateTimeFormat("vi-VN", {
    timeZone: CONFIG.header.vnLocation.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });
  const vnDateFmt = new Intl.DateTimeFormat("vi-VN", {
    timeZone: CONFIG.header.vnLocation.timeZone,
    weekday: "long",
    day: "2-digit",
    month: "2-digit"
  });
  const vnHourFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: CONFIG.header.vnLocation.timeZone,
    hour: "2-digit",
    hour12: false
  });

  const deTimeFmt = new Intl.DateTimeFormat("vi-VN", {
    timeZone: CONFIG.header.deLocation.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });
  const deDateFmt = new Intl.DateTimeFormat("vi-VN", {
    timeZone: CONFIG.header.deLocation.timeZone,
    weekday: "long",
    day: "2-digit",
    month: "2-digit"
  });
  const deHourFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: CONFIG.header.deLocation.timeZone,
    hour: "2-digit",
    hour12: false
  });

  function updateDualClocks(nowDate) {
    $("vn-clock-time").textContent = vnTimeFmt.format(nowDate);
    $("vn-clock-date").textContent = capitalizeFirst(vnDateFmt.format(nowDate));
    const vnHr = Number(vnHourFmt.format(nowDate));
    $("vn-day-icon").textContent = vnHr >= 6 && vnHr < 18 ? "☀️" : "🌙";

    $("de-clock-time").textContent = deTimeFmt.format(nowDate);
    $("de-clock-date").textContent = capitalizeFirst(deDateFmt.format(nowDate));
    const deHr = Number(deHourFmt.format(nowDate));
    $("de-day-icon").textContent = deHr >= 7 && deHr < 17 ? "🌤️" : "❄️";
  }

  function updateCountdownUI(nowMs, unlocked) {
    $("de-cd-timer").classList.toggle("hidden", unlocked);
    $("de-cd-unlocked").classList.toggle("hidden", !unlocked);
    if (!unlocked) {
      const rem = splitRemaining(deTargetMs - nowMs);
      $("de-d").textContent = pad2(rem.days);
      $("de-h").textContent = pad2(rem.hours);
      $("de-m").textContent = pad2(rem.minutes);
      $("de-s").textContent = pad2(rem.seconds);
    }
  }

  function applyUnlockState(nextUnlocked, isLiveTransition) {
    const prevUnlocked = isUnlocked;
    isUnlocked = nextUnlocked;

    $("stage-0-waiting").classList.toggle("hidden", nextUnlocked);

    renderQuestHub();

    if (isLiveTransition && prevUnlocked === false && nextUnlocked === true) {
      launchConfetti("celebration", 125);
      showToast(
        "★ Đã sang 00:00 ngày 25/12 tại Reutlingen rồi! Chạm vào Màn 1.1 để mở hành trình tuổi 21 nhé!",
        5200
      );
    } else if (prevUnlocked === null && nextUnlocked === true) {
      setTimeout(() => launchConfetti("creamGold", 65), 450);
    }
  }

  function tickClockAndStage() {
    const nowMs = Date.now();
    const nowDate = new Date(nowMs);
    updateDualClocks(nowDate);

    const nextUnlocked = computeUnlocked(nowMs);
    if (nextUnlocked !== isUnlocked) {
      applyUnlockState(nextUnlocked, isUnlocked !== null);
    }
    updateCountdownUI(nowMs, nextUnlocked);
  }

  // ---------- Game-Style Sequential Quest Menu Engine (1.1 → 1.4 → 2.1 → 2.3) ----------
  function getQuestById(id) {
    return (CONFIG.quests || []).find((q) => q.id === id);
  }

  function getQuestsForStage(stageNum) {
    return (CONFIG.quests || []).filter((q) => q.stage === stageNum);
  }

  /**
   * Continuous 7-quest chain unlocked at 00:00 25/12 Germany:
   * Returns "time-locked" | "step-locked" | "ready" | "completed"
   */
  function getQuestState(quest, unlocked) {
    if (!unlocked) {
      return "time-locked";
    }
    if (completedQuests.has(quest.id)) {
      return "completed";
    }
    const all = CONFIG.quests || [];
    const globalIdx = all.findIndex((q) => q.id === quest.id);
    if (globalIdx <= 0 || completedQuests.has(all[globalIdx - 1].id)) {
      return "ready";
    }
    return "step-locked";
  }

  function renderQuestHub() {
    const unlocked = isUnlocked !== null ? isUnlocked : computeUnlocked(Date.now());
    const allQuests = CONFIG.quests || [];
    const total = allQuests.length;
    const doneCount = allQuests.filter((q) => completedQuests.has(q.id)).length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    $("quest-progress-text").textContent = `${doneCount} / ${total} món quà`;
    $("quest-progress-bar").style.width = `${pct}%`;

    const hintEl = $("quest-progress-hint");
    if (!unlocked) {
      hintEl.textContent =
        "Hành trình gồm 7 món quà chia làm 2 chặng nối tiếp nhau — tự động mở khóa đúng 00:00 ngày 25/12 tại Reutlingen (06:00 sáng bên anh).";
    } else if (doneCount === total) {
      hintEl.textContent = "Tất cả 7 món quà đã được mở khóa. Chạm vào bất kỳ màn nào để xem lại nhé.";
    } else if (doneCount < 4) {
      hintEl.textContent =
        "Chạm vào ô đang sáng viền vàng bên dưới để mở lần lượt từng món quà — hoàn thành Chặng 1 sẽ mở khóa Chặng 2 (Bánh kem tuổi 21)!";
    } else {
      hintEl.textContent =
        "Em đã mở khóa Chặng 2 rồi! Chạm vào ô đang sáng viền vàng bên dưới để tiếp tục đón tuổi 21 nhé.";
    }

    $("all-clear-banner").classList.toggle("hidden", doneCount < total);

    // Chapter 1 status pill
    const ch1Quests = getQuestsForStage(1);
    const ch1Done = ch1Quests.filter((q) => completedQuests.has(q.id)).length;
    const ch1Status = $("chapter-1-status");
    if (!unlocked) {
      ch1Status.textContent = "🔒 Mở lúc 00:00 Đức";
    } else if (ch1Done === ch1Quests.length) {
      ch1Status.textContent = "✓ Hoàn thành (4/4)";
    } else {
      ch1Status.textContent = `✦ Đang mở (${ch1Done}/4)`;
    }

    // Chapter 2 status pill
    const ch2Quests = getQuestsForStage(2);
    const ch2Done = ch2Quests.filter((q) => completedQuests.has(q.id)).length;
    const ch2Status = $("chapter-2-status");
    if (!unlocked) {
      ch2Status.textContent = "🔒 Mở lúc 00:00 Đức";
    } else if (ch1Done < ch1Quests.length && ch2Done === 0) {
      ch2Status.textContent = "🔒 Mở sau Màn 1.4";
    } else if (ch2Done === ch2Quests.length) {
      ch2Status.textContent = "★ Hoàn thành (3/3)";
    } else {
      ch2Status.textContent = `🎂 Đang mở (${ch2Done}/3)`;
    }

    renderChapterList($("chapter-1-list"), ch1Quests, unlocked);
    renderChapterList($("chapter-2-list"), ch2Quests, unlocked);
  }

  function renderChapterList(container, quests, unlocked) {
    if (!container) return;
    const allQuests = CONFIG.quests || [];

    container.innerHTML = quests
      .map((q) => {
        const state = getQuestState(q, unlocked);
        const cardClass =
          state === "ready"
            ? "quest-card quest-card--ready"
            : state === "completed"
            ? "quest-card quest-card--completed"
            : "quest-card quest-card--locked";

        let badgeContent = q.icon;
        let statusTag = "";
        let subLine = q.subtitle;

        if (state === "time-locked") {
          badgeContent = "🔒";
          statusTag = `<span class="shrink-0 rounded-full border border-gold/20 bg-black/35 px-2.5 py-1 text-[10px] font-medium text-cream-soft/65">Chờ 00:00 Đức</span>`;
        } else if (state === "step-locked") {
          badgeContent = "🔒";
          const globalIdx = allQuests.findIndex((item) => item.id === q.id);
          const prev = globalIdx > 0 ? allQuests[globalIdx - 1] : null;
          subLine = prev
            ? `Mở xong ${prev.code} (${prev.title}) để mở khóa món quà này`
            : "Hoàn thành màn trước để mở khóa";
          statusTag = `<span class="shrink-0 rounded-full border border-gold/20 bg-black/35 px-2.5 py-1 text-[10px] font-medium text-cream-soft/65">Chưa mở</span>`;
        } else if (state === "ready") {
          statusTag = `<span class="shrink-0 inline-flex items-center gap-1 rounded-full bg-gold/25 border border-gold/65 px-2.5 py-1 text-[11px] font-semibold text-gold-bright"><span class="inline-block h-1.5 w-1.5 rounded-full bg-gold-bright animate-pulse"></span>Mở ngay →</span>`;
        } else {
          badgeContent = "✓";
          statusTag = `<span class="shrink-0 rounded-full border border-[#67b987]/40 bg-[#25593c]/40 px-2.5 py-1 text-[10px] font-medium text-[#c5f0d4]">Đã mở · Xem lại</span>`;
        }

        return `
          <button
            type="button"
            class="${cardClass}"
            data-quest-id="${escapeHtml(q.id)}"
            data-quest-state="${state}"
          >
            <span class="quest-node-badge ${state === "completed" ? "text-[#b6ecc8] font-bold" : ""}" aria-hidden="true">${badgeContent}</span>
            <span class="min-w-0 flex-1">
              <span class="block text-[10px] font-semibold uppercase tracking-[0.16em] ${
                state === "ready" ? "text-gold-bright" : "text-gold/75"
              }">${escapeHtml(q.code)}</span>
              <span class="mt-0.5 block font-serif-display text-lg font-semibold leading-snug text-cream sm:text-xl">${escapeHtml(q.title)}</span>
              <span class="mt-0.5 block text-xs leading-relaxed text-cream-soft/75">${escapeHtml(subLine)}</span>
            </span>
            ${statusTag}
          </button>
        `;
      })
      .join("");

    container.querySelectorAll("button[data-quest-id]").forEach((btn) => {
      btn.addEventListener("click", () => handleQuestCardClick(btn));
    });
  }

  function handleQuestCardClick(btn) {
    const id = btn.dataset.questId;
    const state = btn.dataset.questState;
    const quest = getQuestById(id);
    if (!quest) return;

    if (state === "time-locked") {
      shakeElement(btn);
      showToast("Đợi đến đúng 00:00 ngày 25/12 bên em (06:00 sáng bên anh) để mở hành trình tuổi 21 nhé!");
      return;
    }

    if (state === "step-locked") {
      shakeElement(btn);
      const all = CONFIG.quests || [];
      const globalIdx = all.findIndex((q) => q.id === quest.id);
      const prev = globalIdx > 0 ? all[globalIdx - 1] : null;
      showToast(
        prev
          ? `Em mở ${prev.code} (${prev.title}) trước rồi món quà này sẽ tự mở khóa nhé!`
          : "Hãy mở món quà trước đó để tiếp tục hành trình nhé!"
      );
      return;
    }

    openQuest(id);
  }

  function shakeElement(el) {
    el.classList.remove("is-shaking");
    void el.offsetWidth;
    el.classList.add("is-shaking");
  }

  function openQuest(questId) {
    const quest = getQuestById(questId);
    if (!quest) return;

    if (activeQuestId === "q2_cake" && questId !== "q2_cake") {
      stopBirthdayVoice(true);
    }

    activeQuestId = questId;
    $("hub-view").classList.add("hidden");
    $("quest-stage-view").classList.remove("hidden");

    $("quest-nav-code").textContent = quest.code;
    $("quest-nav-title").textContent = quest.title;

    document.querySelectorAll("[data-quest-panel]").forEach((panel) => {
      const isMatch = panel.dataset.questPanel === questId;
      panel.classList.toggle("hidden", !isMatch);
    });

    updateQuestFooterButton();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function closeQuestToHub() {
    stopMicListening();
    stopBirthdayVoice(true);
    activeQuestId = null;
    $("quest-stage-view").classList.add("hidden");
    $("hub-view").classList.remove("hidden");
    renderQuestHub();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateQuestFooterButton() {
    const btn = $("quest-next-btn");
    if (!btn || !activeQuestId) return;
    const quest = getQuestById(activeQuestId);
    if (!quest) return;

    // Special interactive gate on Cake quest: blow out candles first!
    if (quest.id === "q2_cake" && !cakeBlown && !completedQuests.has("q2_cake")) {
      btn.textContent = "🕯️ Hãy ước & thổi tắt nến trước để mở quà tiếp theo";
      btn.className =
        "btn-wine-outline w-full min-h-[48px] rounded-full px-6 py-3 text-sm text-gold-bright/90 sm:w-auto";
      return;
    }

    btn.className = "btn-gold w-full min-h-[48px] rounded-full px-6 py-3 text-sm sm:w-auto";
    btn.textContent = quest.nextLabel;
  }

  function setupQuestNavigation() {
    $("quest-back-top-btn").addEventListener("click", closeQuestToHub);
    $("quest-back-bottom-btn").addEventListener("click", closeQuestToHub);

    $("quest-next-btn").addEventListener("click", () => {
      if (!activeQuestId) return;
      const quest = getQuestById(activeQuestId);
      if (!quest) return;

      // Require blowing out candles on Cake screen first
      if (quest.id === "q2_cake" && !cakeBlown && !completedQuests.has("q2_cake")) {
        const cakeWrap = $("cake-wrapper");
        if (cakeWrap) cakeWrap.scrollIntoView({ behavior: "smooth", block: "center" });
        showToast("Chạm nút 'Ước & Thổi nến' hoặc thổi vào micro để thổi tắt nến trước nhé!");
        return;
      }

      const wasFirstTime = !completedQuests.has(quest.id);
      completedQuests.add(quest.id);
      saveJsonSet(STORAGE_KEYS.quests, completedQuests);

      if (wasFirstTime) {
        launchConfetti("creamGold", 42);
      }

      const all = CONFIG.quests || [];
      const globalIdx = all.findIndex((q) => q.id === quest.id);

      // Advance continuously along the full 7-quest chain (1.1 → 1.4 → 2.1 → 2.3)
      if (globalIdx >= 0 && globalIdx + 1 < all.length) {
        const nextQuest = all[globalIdx + 1];
        openQuest(nextQuest.id);
        if (nextQuest.id === "q2_cake") {
          showToast("🎂 Chào mừng Linh bước vào Chặng 2 — Thổi nến sinh nhật tuổi 21!", 3400);
        } else if (wasFirstTime) {
          showToast(`✦ Đã mở khóa ${nextQuest.code}: ${nextQuest.title}!`, 2600);
        }
        return;
      }

      // Completed final quest (2.3) -> return to Menu Hub
      const allDone = all.every((q) => completedQuests.has(q.id));
      closeQuestToHub();
      if (allDone && wasFirstTime) {
        launchConfetti("celebration", 125);
        showToast("★ Tuyệt vời! Linh đã mở trọn vẹn cả 7 món quà Giáng Sinh & Tuổi 21!", 4500);
      }
    });
  }

  // ---------- Polaroid Photo Album & Lightbox ----------
  const TILTS = [-1.8, 1.3, -1.0, 1.6, -1.4, 0.9, -0.7, 1.5];

  function setupAlbum() {
    const photos = CONFIG.photos || [];
    const snowCount = photos.filter((p) => p.category === "snow").length;
    const portraitCount = photos.filter((p) => p.category === "portrait").length;
    const callCount = photos.filter((p) => p.category === "videocall").length;

    $("count-all").textContent = photos.length;
    if ($("count-snow")) $("count-snow").textContent = snowCount;
    $("count-portrait").textContent = portraitCount;
    $("count-videocall").textContent = callCount;

    $("album-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      albumExpanded = false;
      $("album-filters").querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderAlbum();
    });

    $("album-toggle-btn").addEventListener("click", () => {
      albumExpanded = !albumExpanded;
      renderAlbum();
      if (!albumExpanded) {
        $("album-heading").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    $("lightbox-close-btn").addEventListener("click", closeLightbox);
    $("lightbox-prev-btn").addEventListener("click", () => stepLightbox(-1));
    $("lightbox-next-btn").addEventListener("click", () => stepLightbox(1));

    $("lightbox-modal").addEventListener("click", (e) => {
      if (e.target === $("lightbox-modal") || e.target === $("lightbox-stage")) {
        closeLightbox();
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    const lbStage = $("lightbox-stage");
    lbStage.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    lbStage.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    renderAlbum();
  }

  function renderAlbum() {
    const allPhotos = CONFIG.photos || [];
    currentFilteredPhotos =
      activeFilter === "all"
        ? allPhotos
        : allPhotos.filter((p) => p.category === activeFilter);

    const limit = CONFIG.stage1.initialVisiblePhotos || 12;
    const visiblePhotos = albumExpanded
      ? currentFilteredPhotos
      : currentFilteredPhotos.slice(0, limit);

    const grid = $("polaroid-grid");
    grid.innerHTML = visiblePhotos
      .map((photo, idx) => {
        const tilt = TILTS[idx % TILTS.length];
        const tapeRot = idx % 2 === 0 ? -3 : 2.5;
        const wrapClass =
          photo.aspect === "wide"
            ? "polaroid-photo-wrap polaroid-photo-wrap--wide"
            : "polaroid-photo-wrap";
        const posStyle = photo.position
          ? ` style="object-position: ${escapeHtml(photo.position)};"`
          : "";
        return `
          <figure
            class="polaroid-card group"
            style="--tilt: ${tilt}deg; --tape-rot: ${tapeRot}deg;"
            tabindex="0"
            role="button"
            data-photo-index="${idx}"
            aria-label="Phóng to ảnh: ${escapeHtml(photo.caption)}"
          >
            <span class="polaroid-tape" aria-hidden="true"></span>
            <div class="${wrapClass}">
              <img
                src="${escapeHtml(photo.src)}"
                alt="${escapeHtml(photo.alt || photo.caption)}"${posStyle}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption class="mt-2.5 px-0.5 font-serif-display text-[13px] font-medium leading-snug text-[#3c1e26] sm:text-sm line-clamp-3">
              ${escapeHtml(photo.caption)}
            </figcaption>
          </figure>
        `;
      })
      .join("");

    grid.querySelectorAll(".polaroid-card").forEach((card) => {
      const idx = Number(card.dataset.photoIndex);
      card.addEventListener("click", () => openLightbox(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    const toggleWrap = $("album-toggle-wrap");
    const toggleBtn = $("album-toggle-btn");
    const toggleText = $("album-toggle-text");
    const toggleIcon = $("album-toggle-icon");

    if (currentFilteredPhotos.length <= limit) {
      toggleBtn.classList.add("hidden");
    } else {
      toggleBtn.classList.remove("hidden");
      if (albumExpanded) {
        toggleText.textContent = "Thu gọn album";
        toggleIcon.style.transform = "rotate(180deg)";
      } else {
        const remaining = currentFilteredPhotos.length - limit;
        toggleText.textContent = `Xem thêm ${remaining} khoảnh khắc (trọn bộ ${currentFilteredPhotos.length} ảnh)`;
        toggleIcon.style.transform = "rotate(0deg)";
      }
    }
    toggleWrap.classList.toggle("hidden", currentFilteredPhotos.length === 0);
  }

  function openLightbox(index) {
    if (!currentFilteredPhotos.length) return;
    lightboxIndex = (index + currentFilteredPhotos.length) % currentFilteredPhotos.length;
    updateLightboxView();
    const modal = $("lightbox-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    const modal = $("lightbox-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("no-scroll");
  }

  function stepLightbox(delta) {
    if (!currentFilteredPhotos.length) return;
    lightboxIndex = (lightboxIndex + delta + currentFilteredPhotos.length) % currentFilteredPhotos.length;
    updateLightboxView();
  }

  function updateLightboxView() {
    const photo = currentFilteredPhotos[lightboxIndex];
    if (!photo) return;
    const img = $("lightbox-img");
    img.style.opacity = "0.25";
    img.src = photo.src;
    img.alt = photo.alt || photo.caption;
    img.onload = () => {
      img.style.opacity = "1";
    };
    $("lightbox-caption").textContent = photo.caption;
    $("lightbox-counter").textContent = `${lightboxIndex + 1} / ${currentFilteredPhotos.length}`;

    const nextPhoto = currentFilteredPhotos[(lightboxIndex + 1) % currentFilteredPhotos.length];
    const prevPhoto =
      currentFilteredPhotos[
        (lightboxIndex - 1 + currentFilteredPhotos.length) % currentFilteredPhotos.length
      ];
    if (nextPhoto) new Image().src = nextPhoto.src;
    if (prevPhoto) new Image().src = prevPhoto.src;
  }

  // ---------- Optional Video & Background Music Detection ----------
  function setupOptionalMedia() {
    const videoSrc = CONFIG.media && CONFIG.media.videoSrc;
    const musicSrc = CONFIG.media && CONFIG.media.musicSrc;

    if (videoSrc) {
      checkAssetExists(videoSrc, (exists) => {
        if (!exists) return;
        const videoEl = $("recap-video");
        videoEl.src = videoSrc;
        videoEl.addEventListener("loadedmetadata", () => {
          const frame = $("video-frame");
          if (videoEl.videoHeight > videoEl.videoWidth) {
            frame.classList.remove("max-w-xl");
            frame.classList.add("max-w-[330px]", "sm:max-w-[370px]");
          } else {
            frame.classList.remove("max-w-[330px]", "sm:max-w-[370px]");
            frame.classList.add("max-w-2xl");
          }
          $("video-placeholder-wrap").classList.add("hidden");
          $("video-player-wrap").classList.remove("hidden");
        });
        videoEl.addEventListener("error", () => {
          $("video-player-wrap").classList.add("hidden");
          $("video-placeholder-wrap").classList.remove("hidden");
        });
      });
    }

    const ytId = CONFIG.media && CONFIG.media.musicYoutubeId;

    if (musicSrc) {
      checkAssetExists(musicSrc, (exists) => {
        if (exists) {
          initLocalMp3Music(musicSrc);
        } else if (ytId) {
          initYoutubeMusic(ytId);
        }
      });
    } else if (ytId) {
      initYoutubeMusic(ytId);
    }
  }

  function initLocalMp3Music(musicSrc) {
    const audio = $("bg-audio");
    const fab = $("music-fab");
    audio.src = musicSrc;
    audio.volume = 0.45;
    musicMode = "mp3";
    fab.classList.remove("hidden");
    setMusicPlayingUI(false);

    fab.addEventListener("click", () => toggleLocalMp3(true));
    audio.addEventListener("error", () => {
      musicMode = "none";
      fab.classList.add("hidden");
    });

    // Try autoplay immediately, and unlock on very first user gesture if browser blocks initial autoplay
    audio
      .play()
      .then(() => setMusicPlayingUI(true))
      .catch(() => bindFirstGestureAutoplay());
  }

  function toggleLocalMp3(isManual) {
    if (musicMode !== "mp3") return;
    const audio = $("bg-audio");
    if (audio.paused) {
      userPausedMusic = false;
      audio
        .play()
        .then(() => setMusicPlayingUI(true))
        .catch(() => {});
    } else {
      if (isManual) userPausedMusic = true;
      audio.pause();
      setMusicPlayingUI(false);
    }
  }

  function bindFirstGestureAutoplay() {
    const onFirstInteraction = (e) => {
      // Do not fight explicit clicks on music toggle, voice players, or cake blow button
      if (
        e.target &&
        e.target.closest &&
        e.target.closest("#music-fab, #music-drawer, #letter-voice-card, #birthday-voice-card, #blow-btn")
      ) {
        return;
      }
      if (userPausedMusic || isMusicPlaying || isAnyVoicePlaying()) {
        cleanup();
        return;
      }
      if (musicMode === "mp3") {
        const audio = $("bg-audio");
        audio
          .play()
          .then(() => {
            setMusicPlayingUI(true);
            cleanup();
          })
          .catch(() => {});
      } else if (musicMode === "youtube") {
        playYoutubeSoftly(false);
        cleanup();
      }
    };

    const cleanup = () => {
      document.removeEventListener("pointerdown", onFirstInteraction, true);
      document.removeEventListener("keydown", onFirstInteraction, true);
    };

    document.addEventListener("pointerdown", onFirstInteraction, true);
    document.addEventListener("keydown", onFirstInteraction, true);
  }

  function initYoutubeMusic(videoId) {
    const fab = $("music-fab");
    const drawer = $("music-drawer");
    const minBtn = $("music-drawer-min-btn");
    const ytToggleBtn = $("music-yt-toggle-btn");
    if (!fab || !drawer) return;

    musicMode = "youtube";
    fab.classList.remove("hidden");
    setMusicPlayingUI(false);
    bindFirstGestureAutoplay();

    // Load YouTube IFrame Player API cleanly once
    window.onYouTubeIframeAPIReady = function () {
      if (ytPlayer) return;
      ytPlayer = new window.YT.Player("yt-music-mount", {
        videoId: videoId,
        playerVars: {
          autoplay: 1,
          playsinline: 1,
          loop: 1,
          playlist: videoId,
          rel: 0,
          modestbranding: 1,
          controls: 1,
          origin: window.location.origin
        },
        events: {
          onReady: function (ev) {
            ytPlayerReady = true;
            try {
              ev.target.setVolume(65);
              if (!userPausedMusic) {
                ev.target.playVideo();
              }
            } catch (_) {}
            if (ytPendingPlay && !userPausedMusic) {
              ytPendingPlay = false;
              try {
                ev.target.playVideo();
              } catch (_) {}
            }
          },
          onStateChange: function (ev) {
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED, 3 = BUFFERING
            if (ev.data === 1) {
              if (ytFallbackTimer) {
                clearTimeout(ytFallbackTimer);
                ytFallbackTimer = null;
              }
              setMusicPlayingUI(true);
              // Auto-tuck fallback drawer smoothly once playback starts
              if (isMusicDrawerOpen) {
                setTimeout(() => setMusicDrawerOpen(false), 900);
              }
            } else if (ev.data === 2 || ev.data === 0) {
              setMusicPlayingUI(false);
            }
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      window.onYouTubeIframeAPIReady();
    } else {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.head.appendChild(tag);
    }

    // Direct 1-tap Play / Pause toggle on the floating pill button
    fab.addEventListener("click", () => {
      if (isMusicPlaying) {
        userPausedMusic = true;
        bgMusicSuspendedForVoice = false;
        setMusicDrawerOpen(false);
        if (ytPlayer && ytPlayerReady) {
          try {
            ytPlayer.pauseVideo();
          } catch (_) {}
        }
        setMusicPlayingUI(false);
      } else {
        userPausedMusic = false;
        bgMusicSuspendedForVoice = false;
        stopLetterVoice(false);
        stopBirthdayVoice(false);
        playYoutubeSoftly(true);
      }
    });

    minBtn.addEventListener("click", () => setMusicDrawerOpen(false));

    ytToggleBtn.addEventListener("click", () => {
      if (!ytPlayer || !ytPlayerReady) {
        ytPendingPlay = true;
        return;
      }
      if (isMusicPlaying) {
        userPausedMusic = true;
        ytPlayer.pauseVideo();
      } else {
        userPausedMusic = false;
        ytPlayer.playVideo();
      }
    });
  }

  function setMusicDrawerOpen(open) {
    isMusicDrawerOpen = open;
    const drawer = $("music-drawer");
    if (drawer) {
      drawer.classList.toggle("is-open", open);
    }
  }

  function playYoutubeSoftly(showFallbackDrawerIfBlocked) {
    if (ytPlayer && ytPlayerReady) {
      try {
        ytPlayer.playVideo();
      } catch (_) {}

      // On strict iOS Safari, if external playVideo() doesn't start within 1.4s, open compact drawer so user can tap Play directly
      if (showFallbackDrawerIfBlocked) {
        if (ytFallbackTimer) clearTimeout(ytFallbackTimer);
        ytFallbackTimer = setTimeout(() => {
          ytFallbackTimer = null;
          if (!ytPlayer || userPausedMusic) return;
          let st = -1;
          try {
            st = ytPlayer.getPlayerState();
          } catch (_) {}
          if (st !== 1 && st !== 3) {
            setMusicDrawerOpen(true);
            showToast("Chạm nút ▶ trên khung nhạc nhỏ để bật nhạc trên điện thoại nhé!", 3200);
          }
        }, 1400);
      }
    } else {
      ytPendingPlay = true;
      if (showFallbackDrawerIfBlocked) {
        setMusicDrawerOpen(true);
      }
    }
  }

  function setMusicPlayingUI(playing) {
    isMusicPlaying = playing;
    const fab = $("music-fab");
    const label = $("music-fab-label");
    const ytToggleText = $("music-yt-toggle-text");
    const title = CONFIG.media.musicLabel || "Nhạc nền";
    if (fab) {
      fab.classList.toggle("is-playing", playing);
      fab.setAttribute("aria-pressed", playing ? "true" : "false");
    }
    if (label) {
      label.textContent = playing ? `⏸ ${title}` : `▶ ${title}`;
    }
    if (ytToggleText) {
      ytToggleText.textContent = playing ? "⏸ Tạm dừng" : "▶ Phát nhạc";
    }
  }

  function checkAssetExists(url, callback) {
    if (window.location.protocol === "file:") {
      const isAudio = /\.(mp3|m4a|ogg|wav)$/i.test(url);
      const probe = document.createElement(isAudio ? "audio" : "video");
      probe.preload = "metadata";
      probe.onloadedmetadata = () => callback(true);
      probe.onerror = () => callback(false);
      probe.src = url;
      return;
    }
    fetch(url, { method: "HEAD" })
      .then((res) => callback(res.ok))
      .catch(() => callback(false));
  }

  function tryStartMusicSoftly() {
    if (isMusicPlaying || userPausedMusic || isAnyVoicePlaying()) return;
    if (musicMode === "mp3") {
      toggleLocalMp3(false);
    } else if (musicMode === "youtube") {
      playYoutubeSoftly(false);
    }
  }

  function isAnyVoicePlaying() {
    const lv = $("letter-voice-audio");
    const bv = $("bday-voice-audio");
    return (lv && !lv.paused) || (bv && !bv.paused);
  }

  function pauseBgMusicForVoice() {
    if (!isMusicPlaying) return;
    bgMusicSuspendedForVoice = true;
    if (musicMode === "mp3") {
      const audio = $("bg-audio");
      if (audio && !audio.paused) audio.pause();
      setMusicPlayingUI(false);
    } else if (musicMode === "youtube" && ytPlayer && ytPlayerReady) {
      try {
        ytPlayer.pauseVideo();
      } catch (_) {}
      setMusicPlayingUI(false);
    }
  }

  function resumeBgMusicAfterVoice() {
    if (!bgMusicSuspendedForVoice || userPausedMusic || isAnyVoicePlaying()) return;
    bgMusicSuspendedForVoice = false;
    if (musicMode === "mp3") {
      const audio = $("bg-audio");
      if (audio) {
        audio.play().then(() => setMusicPlayingUI(true)).catch(() => {});
      }
    } else if (musicMode === "youtube") {
      playYoutubeSoftly(false);
    }
  }

  function formatAudioTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  // ---------- Voice Players (4 Letter Voice Notes + 1 Birthday Singing Track) ----------
  function bindCustomVoicePlayer(opts) {
    const audio = $(opts.audioId);
    const card = $(opts.cardId);
    const playBtn = $(opts.playBtnId);
    const iconPlay = $(opts.iconPlayId);
    const iconPause = $(opts.iconPauseId);
    const seek = $(opts.seekId);
    const timeEl = $(opts.timeId);
    if (!audio || !card || !playBtn || !seek || !timeEl) return;

    function syncUI() {
      const playing = !audio.paused && !audio.ended;
      card.classList.toggle("is-voice-playing", playing);
      iconPlay.classList.toggle("hidden", playing);
      iconPause.classList.toggle("hidden", !playing);
      const cur = audio.currentTime || 0;
      const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
      seek.value = dur > 0 ? String((cur / dur) * 100) : "0";
      timeEl.textContent = `${formatAudioTime(cur)} / ${formatAudioTime(dur)}`;
    }

    playBtn.addEventListener("click", () => {
      if (!audio.src) return;
      if (audio.paused) {
        if (opts.onBeforePlay) opts.onBeforePlay();
        pauseBgMusicForVoice();
        audio.play().catch(() => {
          showToast("Chạm lại nút ▶ để phát bản ghi âm nhé!");
        });
      } else {
        audio.pause();
        resumeBgMusicAfterVoice();
      }
    });

    seek.addEventListener("input", () => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
      audio.currentTime = (Number(seek.value) / 100) * audio.duration;
      syncUI();
    });

    audio.addEventListener("loadedmetadata", syncUI);
    audio.addEventListener("timeupdate", syncUI);
    audio.addEventListener("play", syncUI);
    audio.addEventListener("pause", syncUI);
    audio.addEventListener("ended", () => {
      syncUI();
      resumeBgMusicAfterVoice();
    });
  }

  function setupVoicePlayers() {
    bindCustomVoicePlayer({
      audioId: "letter-voice-audio",
      cardId: "letter-voice-card",
      playBtnId: "letter-voice-play-btn",
      iconPlayId: "letter-voice-icon-play",
      iconPauseId: "letter-voice-icon-pause",
      seekId: "letter-voice-seek",
      timeId: "letter-voice-time",
      onBeforePlay: () => stopBirthdayVoice(false)
    });

    bindCustomVoicePlayer({
      audioId: "bday-voice-audio",
      cardId: "birthday-voice-card",
      playBtnId: "bday-voice-play-btn",
      iconPlayId: "bday-voice-icon-play",
      iconPauseId: "bday-voice-icon-pause",
      seekId: "bday-voice-seek",
      timeId: "bday-voice-time",
      onBeforePlay: () => stopLetterVoice(false)
    });

    // Load Birthday Singing Voice Track
    const bdaySrc = CONFIG.media && CONFIG.media.birthdaySongSrc;
    const bdayCard = $("birthday-voice-card");
    const bdayAudio = $("bday-voice-audio");
    if (bdaySrc && bdayAudio && bdayCard) {
      bdayAudio.src = bdaySrc;
      bdayCard.classList.remove("hidden");
    } else if (bdayCard) {
      bdayCard.classList.add("hidden");
    }
  }

  function stopLetterVoice(shouldResumeBg) {
    const audio = $("letter-voice-audio");
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
    }
    try {
      audio.currentTime = 0;
    } catch (_) {}
    if (shouldResumeBg) {
      resumeBgMusicAfterVoice();
    }
  }

  function stopBirthdayVoice(shouldResumeBg) {
    const audio = $("bday-voice-audio");
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
    }
    try {
      audio.currentTime = 0;
    } catch (_) {}
    if (shouldResumeBg) {
      resumeBgMusicAfterVoice();
    }
  }

  function playBirthdaySongOnBlow() {
    const bdayAudio = $("bday-voice-audio");
    if (!bdayAudio || !bdayAudio.src) {
      tryStartMusicSoftly();
      return;
    }
    // If already playing (e.g. Linh started listening while candles were lit), let it continue seamlessly!
    if (!bdayAudio.paused) return;
    stopLetterVoice(false);
    pauseBgMusicForVoice();
    try {
      bdayAudio.currentTime = 0;
    } catch (_) {}
    bdayAudio.play().catch(() => {});
  }

  // ---------- Digital Envelopes & Letter Modal ----------
  function renderEnvelopes() {
    const stage1List = CONFIG.envelopes.filter((e) => e.stage === 1);
    const stage2List = CONFIG.envelopes.filter((e) => e.stage === 2);

    renderEnvelopeGroup($("stage-1-envelopes"), stage1List);
    renderEnvelopeGroup($("stage-2-envelopes"), stage2List);
  }

  function renderEnvelopeGroup(container, list) {
    if (!container) return;
    container.innerHTML = list
      .map((env) => {
        const isOpened = openedEnvelopes.has(env.id);
        return `
          <button
            type="button"
            class="envelope-card group flex w-full flex-col justify-between p-5 text-left sm:p-6"
            data-envelope-id="${escapeHtml(env.id)}"
          >
            <div class="flex items-start justify-between gap-3">
              <div class="wax-seal font-serif-display text-sm font-semibold transition-transform duration-300 group-hover:scale-105">
                ${escapeHtml(env.sealLabel)}
              </div>
              <span class="rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                isOpened
                  ? "border-[#2f6948]/30 bg-[#2f6948]/10 text-[#245539]"
                  : "border-[#86182c]/25 bg-[#86182c]/10 text-[#7d1a2d]"
              }">
                ${isOpened ? "Đã đọc ✓" : "Chạm để mở"}
              </span>
            </div>

            <div class="mt-4">
              <p class="text-[11px] font-medium uppercase tracking-wider text-[#8e2236]/85">
                ${escapeHtml(env.tag)}
              </p>
              <h3 class="font-serif-display mt-1 text-xl font-semibold leading-snug text-[#2f141b] sm:text-2xl">
                ${escapeHtml(env.title)}
              </h3>
              <p class="mt-2 text-xs leading-relaxed text-[#5c363e] sm:text-sm">
                ${escapeHtml(env.preview)}
              </p>
              ${
                env.voiceSrc
                  ? `<div class="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#86182c]/20 bg-[#86182c]/8 px-2.5 py-0.5 text-[11px] font-medium text-[#7a1b2e]">
                      <span>🎙️</span>
                      <span>Đọc chữ &amp; nghe giọng anh đọc</span>
                    </div>`
                  : ""
              }
            </div>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll("button[data-envelope-id]").forEach((btn) => {
      btn.addEventListener("click", () => openLetterModal(btn.dataset.envelopeId));
    });
  }

  function openLetterModal(id) {
    const env = CONFIG.envelopes.find((e) => e.id === id);
    if (!env) return;

    $("letter-modal-seal").textContent = env.sealLabel;
    $("letter-modal-tag").textContent = env.tag;
    $("letter-modal-title").textContent = env.title;
    $("letter-modal-salutation").textContent = env.salutation;
    $("letter-modal-body").innerHTML = env.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    $("letter-modal-closing").textContent = env.closing;
    $("letter-modal-signature").textContent = env.signature;

    // Configure optional parallel voice recording for this letter
    const voiceCard = $("letter-voice-card");
    const voiceAudio = $("letter-voice-audio");
    const voiceLabel = $("letter-voice-label");
    stopLetterVoice(false);
    if (env.voiceSrc && voiceCard && voiceAudio) {
      voiceCard.classList.remove("hidden");
      voiceCard.classList.remove("is-voice-playing");
      if (voiceLabel) {
        voiceLabel.textContent = `🎙️ ${env.voiceLabel || "Nghe giọng anh đọc bức thư này"}`;
      }
      $("letter-voice-icon-play").classList.remove("hidden");
      $("letter-voice-icon-pause").classList.add("hidden");
      $("letter-voice-seek").value = "0";
      $("letter-voice-time").textContent = "0:00 / 0:00";
      voiceAudio.src = env.voiceSrc;
      voiceAudio.load();
    } else if (voiceCard) {
      voiceCard.classList.add("hidden");
    }

    const modal = $("letter-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("no-scroll");

    if (!openedEnvelopes.has(env.id)) {
      openedEnvelopes.add(env.id);
      saveJsonSet(STORAGE_KEYS.envelopes, openedEnvelopes);
      renderEnvelopes();
    }
  }

  function closeLetterModal() {
    stopLetterVoice(true);
    const modal = $("letter-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("no-scroll");
  }

  function setupLetterModal() {
    $("letter-close-btn").addEventListener("click", closeLetterModal);
    $("letter-modal").addEventListener("click", (e) => {
      if (e.target === $("letter-modal")) {
        closeLetterModal();
      }
    });
  }

  // ---------- 21st Birthday Cake Interaction (Tap + Web Audio Mic Blow) ----------
  function setupCake() {
    $("blow-btn").addEventListener("click", () => {
      stopMicListening();
      extinguishCandles();
    });

    $("mic-btn").addEventListener("click", startMicListening);
    $("mic-cancel-btn").addEventListener("click", stopMicListening);
    $("relight-btn").addEventListener("click", relightCandles);
  }

  function extinguishCandles() {
    if (cakeBlown) return;
    cakeBlown = true;
    $("cake-wrapper").classList.add("cake-blown");
    $("cake-wish-prompt").classList.add("hidden");
    $("cake-controls").classList.add("hidden");
    $("cake-blown-card").classList.remove("hidden");

    // Automatically unlock next Stage 2 quest once candles are blown out!
    const wasFirstBlow = !completedQuests.has("q2_cake");
    completedQuests.add("q2_cake");
    saveJsonSet(STORAGE_KEYS.quests, completedQuests);
    updateQuestFooterButton();
    renderQuestHub();

    launchConfetti("celebration", 130);
    setTimeout(() => launchConfetti("creamGold", 70), 420);
    setTimeout(() => launchConfetti("celebration", 65), 860);

    if (wasFirstBlow) {
      showToast("✦ Điều ước đã gửi đi — Màn 2.2 (Hai phong thư Tuổi 21) đã mở khóa!", 4200);
    }

    // Play Nguyên Anh's Happy Birthday singing recording right when the candles go out!
    playBirthdaySongOnBlow();
  }

  function relightCandles() {
    cakeBlown = false;
    $("cake-wrapper").classList.remove("cake-blown");
    $("cake-wish-prompt").classList.remove("hidden");
    $("cake-controls").classList.remove("hidden");
    $("cake-blown-card").classList.add("hidden");
    $("mic-fallback-note").classList.add("hidden");
    if (activeQuestId === "q2_cake") {
      updateQuestFooterButton();
    }
  }

  async function startMicListening() {
    const note = $("mic-fallback-note");
    note.classList.add("hidden");

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !AudioCtx) {
      showMicFallback(
        "Trình duyệt này chưa hỗ trợ thổi qua micro — không sao đâu, em chạm nút 'Ước & Thổi nến' ngay bên trên để thổi tắt nến nhé!"
      );
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      });

      micAudioCtx = new AudioCtx();
      if (micAudioCtx.state === "suspended") {
        await micAudioCtx.resume();
      }

      const source = micAudioCtx.createMediaStreamSource(micStream);
      const analyser = micAudioCtx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.45;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.fftSize);
      const meterBox = $("mic-meter-box");
      const meterFill = $("mic-meter-fill");

      meterBox.classList.remove("hidden");
      $("mic-btn").classList.add("hidden");

      const startedAt = performance.now();
      let highFrames = 0;

      const sample = () => {
        if (!micStream || cakeBlown) return;
        analyser.getByteTimeDomainData(dataArray);

        let sumSq = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const v = (dataArray[i] - 128) / 128;
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / dataArray.length);
        const pct = Math.min(100, Math.round(rms * 380));
        meterFill.style.width = `${pct}%`;

        if (performance.now() - startedAt > 350) {
          if (rms > 0.14) {
            highFrames += 1;
          } else {
            highFrames = Math.max(0, highFrames - 1);
          }
          if (highFrames >= 6) {
            stopMicListening();
            extinguishCandles();
            return;
          }
        }
        micRafId = requestAnimationFrame(sample);
      };

      micRafId = requestAnimationFrame(sample);
    } catch (_) {
      stopMicListening();
      showMicFallback(
        "Em chưa bật quyền micro hoặc trình duyệt từ chối — không sao cả, em chạm ngay nút 'Ước & Thổi nến' màu vàng bên trên để thổi nến nha!"
      );
    }
  }

  function stopMicListening() {
    if (micRafId) {
      cancelAnimationFrame(micRafId);
      micRafId = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (micAudioCtx) {
      micAudioCtx.close().catch(() => {});
      micAudioCtx = null;
    }
    const meterBox = $("mic-meter-box");
    const meterFill = $("mic-meter-fill");
    const micBtn = $("mic-btn");
    if (meterBox) meterBox.classList.add("hidden");
    if (meterFill) meterFill.style.width = "0%";
    if (micBtn) micBtn.classList.remove("hidden");
  }

  function showMicFallback(msg) {
    const note = $("mic-fallback-note");
    note.textContent = msg;
    note.classList.remove("hidden");
  }

  // ---------- 4 3D-Flipping Privilege Vouchers ----------
  function getVoucherIconSvg(iconName) {
    switch (iconName) {
      case "utensils":
        return `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`;
      case "scooter":
        return `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M9 17.5h6"/><path d="M6.5 15l2.5-6h4l2 4h3.5"/><path d="M13 6h2.5"/></svg>`;
      case "headphones":
        return `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`;
      case "gift":
        return `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5" rx="1"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`;
      default:
        return `<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M12 14.5l1.1 1.1 2.4-2.4"/></svg>`;
    }
  }

  function renderVouchers() {
    const grid = $("vouchers-grid");
    if (!grid) return;

    const list = CONFIG.vouchers || [];
    grid.innerHTML = list
      .map((v) => {
        const isSaved = savedVouchers.has(v.id);
        return `
          <div class="voucher-scene">
            <div
              class="voucher-card"
              data-voucher-id="${escapeHtml(v.id)}"
              tabindex="0"
              role="button"
              aria-label="Lật phiếu đặc quyền: ${escapeHtml(v.frontTitle)}"
            >
              <div class="voucher-face voucher-face--front">
                <div class="flex items-center justify-between">
                  <span class="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-black/25 px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-gold-bright">
                    ${escapeHtml(v.number)}
                  </span>
                  <span class="voucher-saved-pill ${
                    isSaved ? "inline-flex" : "hidden"
                  } items-center gap-1 rounded-full bg-gold/25 border border-gold/55 px-2.5 py-0.5 text-[10px] font-medium text-gold-bright">
                    ✓ Đã lưu
                  </span>
                  <span class="voucher-icon-badge ${
                    isSaved ? "hidden" : "flex"
                  } h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-black/25 text-gold-bright">
                    ${getVoucherIconSvg(v.icon)}
                  </span>
                </div>

                <div class="my-3 text-left">
                  <p class="text-[10px] uppercase tracking-[0.18em] text-gold/80">Phiếu Đặc Quyền</p>
                  <h3 class="font-serif-display mt-1 text-2xl font-semibold leading-snug text-cream">
                    ${escapeHtml(v.frontTitle)}
                  </h3>
                  <p class="mt-1.5 text-xs leading-relaxed text-cream-soft/80">
                    ${escapeHtml(v.frontSub)}
                  </p>
                </div>

                <div class="flex items-center justify-between border-t border-gold/20 pt-2.5 text-[11px] text-gold-bright/85">
                  <span>Dành riêng cho Linh</span>
                  <span class="font-medium">Chạm để lật ↻</span>
                </div>
              </div>

              <div class="voucher-face voucher-face--back">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="text-[11px] font-semibold uppercase tracking-wider text-[#8c1f34]">
                      ${escapeHtml(v.number)} · Chi tiết
                    </span>
                    <span class="text-[11px] text-[#7a4b54]">Chạm để úp lại ↺</span>
                  </div>
                  <h4 class="font-serif-display mt-1.5 text-xl font-bold text-[#33131b]">
                    ${escapeHtml(v.backTitle)}
                  </h4>
                  <p class="mt-1.5 text-xs leading-relaxed text-[#4b2730] sm:text-[13px]">
                    ${escapeHtml(v.backDesc)}
                  </p>
                </div>

                <div class="mt-3 flex items-center justify-between gap-2 border-t border-[#c4984c]/35 pt-3">
                  <span class="text-[10px] font-medium text-[#75434d]">${escapeHtml(v.validity)}</span>
                  <button
                    type="button"
                    data-save-voucher="${escapeHtml(v.id)}"
                    class="voucher-save-btn shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      isSaved
                        ? "bg-[#25593c] text-[#f9f4eb]"
                        : "bg-[#7e1c30] text-[#faf2e6] hover:bg-[#99223b]"
                    }"
                  >
                    ${isSaved ? "Đã lưu giữ ✓" : "Lưu giữ thẻ"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    updateVoucherCounter();

    grid.querySelectorAll(".voucher-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".voucher-save-btn")) return;
        card.classList.toggle("is-flipped");
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.classList.toggle("is-flipped");
        }
      });
    });

    grid.querySelectorAll(".voucher-save-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.saveVoucher;
        const card = btn.closest(".voucher-card");
        const pill = card.querySelector(".voucher-saved-pill");
        const iconBadge = card.querySelector(".voucher-icon-badge");

        if (savedVouchers.has(id)) {
          savedVouchers.delete(id);
          btn.textContent = "Lưu giữ thẻ";
          btn.className =
            "voucher-save-btn shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition bg-[#7e1c30] text-[#faf2e6] hover:bg-[#99223b]";
          pill.classList.add("hidden");
          pill.classList.remove("inline-flex");
          iconBadge.classList.remove("hidden");
          iconBadge.classList.add("flex");
        } else {
          savedVouchers.add(id);
          btn.textContent = "Đã lưu giữ ✓";
          btn.className =
            "voucher-save-btn shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition bg-[#25593c] text-[#f9f4eb]";
          pill.classList.remove("hidden");
          pill.classList.add("inline-flex");
          iconBadge.classList.add("hidden");
          iconBadge.classList.remove("flex");
          launchConfetti("creamGold", 35);
        }

        saveJsonSet(STORAGE_KEYS.vouchers, savedVouchers);
        updateVoucherCounter();
      });
    });
  }

  function updateVoucherCounter() {
    const total = (CONFIG.vouchers || []).length;
    const el = $("voucher-saved-counter");
    if (el) {
      el.textContent = `Đã lưu ${savedVouchers.size} / ${total} phiếu đặc quyền`;
    }
  }

  // ---------- Global Keyboard Navigation ----------
  function setupKeyboardShortcuts() {
    document.addEventListener("keydown", (e) => {
      const lbOpen = !$("lightbox-modal").classList.contains("hidden");
      const letterOpen = !$("letter-modal").classList.contains("hidden");

      if (e.key === "Escape") {
        if (lbOpen) closeLightbox();
        else if (letterOpen) closeLetterModal();
        else if (activeQuestId) closeQuestToHub();
      } else if (lbOpen && e.key === "ArrowRight") {
        stepLightbox(1);
      } else if (lbOpen && e.key === "ArrowLeft") {
        stepLightbox(-1);
      }
    });
  }

  // ---------- Lightweight Snowfall Canvas ----------
  function startSnowfall() {
    if (prefersReducedMotion) return;
    const canvas = $("snow-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 38 : 64;
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    function createFlake(randomY) {
      const isWarmGold = Math.random() < 0.22;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10,
        r: Math.random() * 2.1 + 0.8,
        speedY: Math.random() * 0.55 + 0.28,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: Math.random() * 0.012 + 0.005,
        driftAmp: Math.random() * 0.45 + 0.18,
        alpha: Math.random() * 0.48 + 0.2,
        color: isWarmGold ? "247, 223, 167" : "250, 242, 230"
      };
    }

    function loop() {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.driftPhase += f.driftSpeed;
        f.x += Math.sin(f.driftPhase) * f.driftAmp;

        if (f.y > height + 8) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${f.color}, ${f.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(loop);
      }
    });
    rafId = requestAnimationFrame(loop);
  }

  // ---------- On-Demand Confetti Engine ----------
  const confettiParticles = [];
  let confettiRaf = null;

  function launchConfetti(paletteName, count) {
    if (prefersReducedMotion) return;
    const canvas = $("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palettes = {
      creamGold: ["#f7dfa7", "#e6c27a", "#faf2e6", "#d4a24c", "#ffecc2"],
      celebration: ["#f7dfa7", "#e6c27a", "#faf2e6", "#c63751", "#8d1d34", "#ffd57e"]
    };
    const colors = palettes[paletteName] || palettes.creamGold;

    for (let i = 0; i < count; i++) {
      const fromSide = Math.random() < 0.35;
      confettiParticles.push({
        x: fromSide ? (Math.random() < 0.5 ? width * 0.15 : width * 0.85) : Math.random() * width,
        y: fromSide ? height * 0.32 : -15 - Math.random() * 140,
        vx: (Math.random() - 0.5) * (fromSide ? 7.5 : 3.2),
        vy: fromSide ? -(Math.random() * 6 + 2.5) : Math.random() * 2.5 + 1.8,
        size: Math.random() * 6 + 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() < 0.35 ? "circle" : "rect",
        life: 1,
        decay: Math.random() * 0.0055 + 0.0045
      });
    }

    if (!confettiRaf) {
      const step = () => {
        ctx.clearRect(0, 0, width, height);
        for (let i = confettiParticles.length - 1; i >= 0; i--) {
          const p = confettiParticles[i];
          p.x += p.vx;
          p.vy += 0.11;
          p.vx *= 0.992;
          p.y += p.vy;
          p.rot += p.vRot;
          p.life -= p.decay;

          if (p.life <= 0 || p.y > height + 30) {
            confettiParticles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = Math.min(1, p.life * 1.4);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === "circle") {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
          }
          ctx.restore();
        }

        if (confettiParticles.length > 0) {
          confettiRaf = requestAnimationFrame(step);
        } else {
          ctx.clearRect(0, 0, width, height);
          confettiRaf = null;
        }
      };
      confettiRaf = requestAnimationFrame(step);
    }
  }

  // ---------- Bootstrap ----------
  function init() {
    populateStaticContent();
    setupQuestNavigation();
    setupAlbum();
    renderEnvelopes();
    setupLetterModal();
    setupCake();
    renderVouchers();
    setupVoicePlayers();
    setupOptionalMedia();
    setupKeyboardShortcuts();
    startSnowfall();

    tickClockAndStage();
    setInterval(tickClockAndStage, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
