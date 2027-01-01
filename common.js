/**
 * ============================================================================
 * ★ クリニック基本設定（電話番号や予約URL、採用応募URLを設定）
 * ============================================================================
 */
const CLINIC_CONFIG = {
  clinicName: "天下茶屋駅前クリニック",
  corpName: "医療法人社団適塾会",
  directorName: "伊東 友好",
  chairmanName: "岸野 文一郎",
  zipCode: "〒557-0041",
  address: "大阪府大阪市西成区岸里1-1-4",
  accessNote: "南海・大阪メトロ「天下茶屋駅」すぐ",

  // ★電話番号
  telDisplay: "06-XXXX-XXXX",
  telLink: "06XXXXXXXX",

  // ★本院の情報
  mainClinicName: "よどがわ内科クリニック",
  mainClinicUrl: "https://yodogawa-cl.com/",
  mainClinicTel: "06-6300-7145",
  mainClinicAddress: "〒532-0023 大阪府大阪市淀川区十三東2丁目9-10 十三駅前医療ビル2階",

  // ★ご指定の各予約URL
  reserveUrl: "#reserve",
  feverUrl: "#fever-reserve",     // 発熱外来URL
  shoshinUrl: "#shoshin",         // 初診URL
  saisinUrl: "#saisin",           // 再診URL
  kenkoUrl: "#kenko-reserve",     // 健診URL
  vaccineUrl: "#vaccine-reserve", // ワクチンURL

  // ★採用応募用URL（本番URLが決まったらここを書き換えてください）
  lineApplyUrl: "#line-apply",    // 公式LINE URL
  formApplyUrl: "#form-apply",    // 応募フォームURL

  // ★お知らせ用 GoogleスプレッドシートのCSV公開URL
  newsCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDP-e2qg4jIVKhiEcHhfM3CHGKzyJdCCpxFBjNnJl9psjpOdzIr1Ck2vSSXNBy_F7iGuqPaSLOLN3B/pub?gid=0&single=true&output=csv"
};

// 単色極細SVGアイコン定義
const SVG_ICONS = {
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
};

/**
 * 共通ヘッダー・フッター・スマホ固定バー・予約ナビ・お知らせ詳細モーダルの初期化
 */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  renderMobileBar();
  initReservationModal();
  initNewsModal();
  bindDynamicLinks();
  initLegalTabs();
  initNewsLoader();
});

// 現在のファイル名を取得してナビのアクティブ状態を判定
function getCurrentPage() {
  const path = window.location.pathname;
  const page = path.split("/").pop();
  return page === "" ? "index.html" : page;
}

// 1. 共通ヘッダーの描画
function renderHeader() {
  const headerPlaceholder = document.getElementById("common-header");
  if (!headerPlaceholder) return;

  const currentPage = getCurrentPage();
  const active = (page) => (currentPage === page ? " active" : "");

  headerPlaceholder.innerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <div class="site-logo">
          <a href="index.html">
            <img src="images/logo.png" alt="${CLINIC_CONFIG.clinicName} ロゴ">
            <div class="logo-text-wrap">
              <span class="logo-sub">${CLINIC_CONFIG.corpName}｜南海・天下茶屋駅すぐ</span>
              <span class="logo-main">${CLINIC_CONFIG.clinicName}</span>
            </div>
          </a>
        </div>

        <nav class="header-nav" aria-label="メインナビゲーション">
          <ul class="nav-list">
            <li class="nav-item"><a href="index.html" class="nav-link${active("index.html")}">HOME</a></li>
            <li class="nav-item"><a href="staff.html" class="nav-link${active("staff.html")}">院長紹介</a></li>
            <li class="nav-item">
              <a href="service.html" class="nav-link${active("service.html")}">診療内容 ▾</a>
              <ul class="dropdown-menu">
                <li><a href="service.html#fever">発熱外来</a></li>
                <li><a href="service.html#lifestyle">生活習慣病</a></li>
                <li><a href="service.html#respiratory">呼吸器内科</a></li>
                <li><a href="service.html#vaccine">予防接種・ワクチン</a></li>
                <li><a href="service.html#checkup">健康診断・検査</a></li>
              </ul>
            </li>
            <li class="nav-item"><a href="guide.html" class="nav-link${active("guide.html")}">受診案内</a></li>
            <li class="nav-item"><a href="access.html" class="nav-link${active("access.html")}">アクセス</a></li>
            <li class="nav-item"><a href="recruit.html" class="nav-link${active("recruit.html")}">採用情報</a></li>
          </ul>
        </nav>

        <div class="header-cta">
          <a href="tel:${CLINIC_CONFIG.telLink}" class="header-tel js-tel-link">${SVG_ICONS.phone}<span>TEL <span class="js-tel-text">${CLINIC_CONFIG.telDisplay}</span></span></a>
          <a href="#" class="btn btn-reserve js-open-reserve-navi">WEB予約はこちら →</a>
        </div>

        <button type="button" class="header-menu-btn js-open-menu-modal" aria-label="メニューを開く">
          ${SVG_ICONS.menu}
        </button>
      </div>
    </header>
  `;
}

// 2. 共通フッターの描画（PC版のみ表示・スマホではCSSで非表示）
function renderFooter() {
  const footerPlaceholder = document.getElementById("common-footer");
  if (!footerPlaceholder) return;

  footerPlaceholder.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <p style="font-size:0.82rem; color:#8bbfae;">${CLINIC_CONFIG.corpName}</p>
            <div class="footer-title">${CLINIC_CONFIG.clinicName}</div>
            <p style="font-size:0.88rem; margin-bottom:12px;">
              ${CLINIC_CONFIG.zipCode} ${CLINIC_CONFIG.address}<br>
              （${CLINIC_CONFIG.accessNote}）<br>
              TEL：<a href="tel:${CLINIC_CONFIG.telLink}" style="color:#fff; font-weight:700;">${CLINIC_CONFIG.telDisplay}</a>
            </p>
            <p style="font-size:0.84rem; color:#b8ded3;">
              本院：<a href="${CLINIC_CONFIG.mainClinicUrl}" target="_blank" rel="noopener" style="color:#fff; text-decoration:underline;">${CLINIC_CONFIG.mainClinicName}（大阪市淀川区十三）</a>
            </p>
          </div>

          <div>
            <div style="font-weight:700; color:#fff; margin-bottom:12px; font-size:0.9rem; letter-spacing:0.06em;">サイトメニュー</div>
            <ul class="footer-links">
              <li><a href="index.html">HOME</a></li>
              <li><a href="staff.html">院長・スタッフ紹介</a></li>
              <li><a href="service.html">診療内容（発熱外来・内科・呼吸器内科・健診）</a></li>
              <li><a href="guide.html">受診予定の方へ（持ち物・注意事項）</a></li>
              <li><a href="access.html">アクセス・診療時間</a></li>
              <li><a href="recruit.html">採用情報（看護師・受付医療事務）</a></li>
            </ul>
          </div>

          <div>
            <div style="font-weight:700; color:#fff; margin-bottom:12px; font-size:0.9rem; letter-spacing:0.06em;">クリニック情報・法定掲示</div>
            <ul class="footer-links">
              <li><a href="about.html#gallery">院内風景・医療機器紹介</a></li>
              <li><a href="about.html?tab=shisetsu#legal">施設基準・各種加算の掲示</a></li>
              <li><a href="about.html?tab=tokushoho#legal">特定商取引法に基づく表記</a></li>
              <li><a href="about.html?tab=privacy#legal">プライバシーポリシー</a></li>
              <li><a href="about.html?tab=terms#legal">オンライン予約 利用規約</a></li>
              <li><a href="about.html?tab=ai-policy#legal">個人情報利用目的・AIカルテ作成補助</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          &copy; ${new Date().getFullYear()} ${CLINIC_CONFIG.corpName} ${CLINIC_CONFIG.clinicName} All Rights Reserved.
        </div>
      </div>
    </footer>
  `;
}

// 3. スマホ画面下部の固定バー（単色SVGアイコン＋WEB予約ゴールド統一）
function renderMobileBar() {
  const bar = document.createElement("div");
  bar.className = "mobile-fixed-bar-3";
  bar.innerHTML = `
    <a href="tel:${CLINIC_CONFIG.telLink}" class="mobile-bar-btn mobile-bar-tel js-tel-link">
      ${SVG_ICONS.phone}
      <span>電話する</span>
    </a>
    <a href="#" class="mobile-bar-btn mobile-bar-menu js-open-menu-modal">
      ${SVG_ICONS.menu}
      <span>メニュー</span>
    </a>
    <a href="#" class="mobile-bar-btn mobile-bar-reserve js-open-reserve-navi">
      ${SVG_ICONS.calendar}
      <span>WEB予約</span>
    </a>
  `;
  document.body.appendChild(bar);
  initMenuModal();
}

// スマホ用「メニュー一覧」ポップアップモーダル
function initMenuModal() {
  const modalWrap = document.createElement("div");
  modalWrap.id = "site-menu-modal";
  modalWrap.style.cssText = `
    display: none; position: fixed; inset: 0;
    background: rgba(7, 56, 44, 0.65); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
    z-index: 2000; justify-content: center; align-items: flex-end;
  `;

  modalWrap.innerHTML = `
    <div style="background: #ffffff; width: 100%; max-height: 85vh; border-radius: 12px 12px 0 0; padding: 28px 20px calc(24px + env(safe-area-inset-bottom)); box-shadow: 0 -10px 30px rgba(0,0,0,0.2); overflow-y: auto; position: relative;">
      <button id="menu-close-btn" aria-label="メニューを閉じる" style="position: absolute; top: 16px; right: 20px; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #64748b;">✕</button>

      <div style="text-align: center; margin-bottom: 20px;">
        <span style="font-size: 0.72rem; font-weight: 700; color: #b89758; letter-spacing: 0.2em; text-transform: uppercase;">Site Menu</span>
        <h3 style="font-family: 'Shippori Mincho', serif; font-size: 1.25rem; color: #0c5241; margin-top: 4px; font-weight: 700;">メニュー一覧</h3>
      </div>

      <ul style="display: flex; flex-direction: column; gap: 8px;">
        <li><a href="index.html" style="display: block; padding: 13px 16px; background: #fafaf8; border: 1px solid #e2e0d8; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.94rem;">HOME（トップページ）</a></li>
        <li><a href="staff.html" style="display: block; padding: 13px 16px; background: #fafaf8; border: 1px solid #e2e0d8; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.94rem;">院長・スタッフ紹介</a></li>
        <li><a href="service.html" style="display: block; padding: 13px 16px; background: #fafaf8; border: 1px solid #e2e0d8; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.94rem;">診療内容（発熱外来・生活習慣病など）</a></li>
        <li><a href="guide.html" style="display: block; padding: 13px 16px; background: #fafaf8; border: 1px solid #e2e0d8; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.94rem;">受診予定の方へ（持ち物・最終受付）</a></li>
        <li><a href="access.html" style="display: block; padding: 13px 16px; background: #fafaf8; border: 1px solid #e2e0d8; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.94rem;">アクセス・診療時間</a></li>
        <li><a href="recruit.html" style="display: block; padding: 13px 16px; background: #fafaf8; border: 1px solid #e2e0d8; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.94rem;">採用情報（看護師・受付医療事務）</a></li>
        <li><a href="about.html" style="display: block; padding: 13px 16px; background: #fafaf8; border: 1px solid #e2e0d8; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.94rem;">院内ギャラリー・クリニックについて</a></li>
      </ul>

      <div style="margin-top: 18px; padding-top: 16px; border-top: 1px solid #e2e0d8;">
        <div style="font-size: 0.78rem; font-weight: 700; color: #64748b; margin-bottom: 10px;">法定掲示・規約類</div>
        <ul style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
          <li><a href="about.html?tab=shisetsu#legal" style="display: block; padding: 10px 12px; background: #eef4f2; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.82rem; text-align: center;">施設基準・掲示</a></li>
          <li><a href="about.html?tab=tokushoho#legal" style="display: block; padding: 10px 12px; background: #eef4f2; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.82rem; text-align: center;">特商法表記</a></li>
          <li><a href="about.html?tab=privacy#legal" style="display: block; padding: 10px 12px; background: #eef4f2; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.82rem; text-align: center;">プライバシー</a></li>
          <li><a href="about.html?tab=terms#legal" style="display: block; padding: 10px 12px; background: #eef4f2; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.82rem; text-align: center;">利用規約</a></li>
          <li style="grid-column: 1 / -1;"><a href="about.html?tab=ai-policy#legal" style="display: block; padding: 10px 12px; background: #eef4f2; border-radius: 3px; font-weight: 700; color: #0c5241; font-size: 0.82rem; text-align: center;">個人情報利用目的・AIカルテ作成補助</a></li>
        </ul>
      </div>
    </div>
  `;
  document.body.appendChild(modalWrap);

  const closeMenu = () => { modalWrap.style.display = "none"; };
  document.getElementById("menu-close-btn").addEventListener("click", closeMenu);
  modalWrap.addEventListener("click", (e) => { if (e.target === modalWrap) closeMenu(); });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".js-open-menu-modal");
    if (trigger) {
      e.preventDefault();
      modalWrap.style.display = "flex";
    }
  });
}

// 4. 予約ナビモーダル
function initReservationModal() {
  const modalWrap = document.createElement("div");
  modalWrap.id = "reserve-navi-modal";
  modalWrap.style.cssText = `
    display: none; position: fixed; inset: 0;
    background: rgba(7, 56, 44, 0.65); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
    z-index: 2000; justify-content: center; align-items: center; padding: 16px;
  `;

  modalWrap.innerHTML = `
    <div style="background: #ffffff; width: 100%; max-width: 600px; border-radius: 4px; padding: 36px 24px; box-shadow: 0 25px 50px rgba(0,0,0,0.2); position: relative; max-height: 90vh; overflow-y: auto;">
      <button id="navi-close-btn" aria-label="予約ナビを閉じる" style="position: absolute; top: 16px; right: 20px; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #64748b;">✕</button>

      <div style="margin-bottom: 24px; text-align: center;">
        <span style="font-size: 0.78rem; font-weight: 700; color: #b89758; letter-spacing: 0.2em; text-transform: uppercase;">Reservation Navi</span>
        <h3 style="font-family: 'Shippori Mincho', serif; font-size: 1.45rem; color: #0c5241; margin-top: 6px; font-weight: 700;">WEB予約ご案内ナビ</h3>
      </div>

      <div id="navi-step-container"></div>
    </div>
  `;
  document.body.appendChild(modalWrap);

  const closeNavi = () => { modalWrap.style.display = "none"; };
  document.getElementById("navi-close-btn").addEventListener("click", closeNavi);
  modalWrap.addEventListener("click", (e) => { if (e.target === modalWrap) closeNavi(); });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".js-open-reserve-navi");
    if (trigger) {
      e.preventDefault();
      openStep("top");
      modalWrap.style.display = "flex";
    }
  });

  window.openStep = function(stepId, historyState = null) {
    const container = document.getElementById("navi-step-container");
    let html = "";
    let backStep = historyState;

    switch (stepId) {
      case "top":
        html = `
          <p style="font-weight: 700; color: #2d3748; margin-bottom: 20px; text-align: center; font-size: 1.02rem;">ご希望の予約項目を選択してください。</p>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <button class="navi-option-btn" onclick="openStep('shisatsu_q1')"><span>診察のご予約</span></button>
            <button class="navi-option-btn" onclick="location.href='${CLINIC_CONFIG.kenkoUrl}'"><span>健康診断のご予約</span></button>
            <button class="navi-option-btn" onclick="location.href='${CLINIC_CONFIG.vaccineUrl}'"><span>ワクチン接種のご予約</span></button>
          </div>
        `;
        break;

      case "shisatsu_q1":
        html = `
          <div style="margin-bottom: 20px; text-align: center;">
            <p style="font-size: 1rem; font-weight: 700; color: #2d3748; line-height: 1.65; margin-bottom: 6px;">3日以内に37.5℃を超える発熱がありますか？</p>
            <p style="font-size: 1rem; font-weight: 700; color: #2d3748; line-height: 1.65;">またはインフルエンザ・コロナの抗原検査を希望しますか？</p>
          </div>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <button class="navi-option-btn primary" onclick="location.href='${CLINIC_CONFIG.feverUrl}'"><span>はい（発熱外来 または 抗原検査）</span></button>
            <button class="navi-option-btn" onclick="openStep('shisatsu_hatsunetsu_no', 'top')"><span>いいえ（通常診療）</span></button>
          </div>
        `;
        backStep = "top";
        break;

      case "shisatsu_hatsunetsu_no":
        html = `
          <p style="font-weight: 700; color: #2d3748; margin-bottom: 20px; text-align: center; font-size: 1.02rem;">当院へ初めて受診されますか？</p>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <button class="navi-option-btn" onclick="location.href='${CLINIC_CONFIG.shoshinUrl}'"><span>初めて受診します（初診）</span></button>
            <button class="navi-option-btn" onclick="openStep('shisatsu_riin_check', 'shisatsu_q1')"><span>以前に来院したことがある</span></button>
          </div>
        `;
        backStep = "shisatsu_q1";
        break;

      case "shisatsu_riin_check":
        html = `
          <p style="font-weight: 700; color: #2d3748; margin-bottom: 20px; text-align: center; font-size: 1.02rem;">現在の通院状況についてお選びください。</p>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <button class="navi-option-btn" onclick="location.href='${CLINIC_CONFIG.saisinUrl}'"><span>はい（定期通院中）</span></button>
            <button class="navi-option-btn" onclick="openStep('shisatsu_month_check', 'shisatsu_hatsunetsu_no')"><span>いいえ（定期通院ではない）</span></button>
          </div>
        `;
        backStep = "shisatsu_hatsunetsu_no";
        break;

      case "shisatsu_month_check":
        html = `
          <p style="font-weight: 700; color: #2d3748; margin-bottom: 20px; text-align: center; font-size: 1.02rem;">前回の来院から1ヶ月以上空いていますか？</p>
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <button class="navi-option-btn" onclick="location.href='${CLINIC_CONFIG.shoshinUrl}'"><span>はい（1ヶ月以上空いている）</span></button>
            <button class="navi-option-btn" onclick="location.href='${CLINIC_CONFIG.saisinUrl}'"><span>いいえ（1ヶ月以内である）</span></button>
          </div>
        `;
        backStep = "shisatsu_riin_check";
        break;
    }

    if (backStep) {
      html += `
        <div style="margin-top: 28px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #e2e0d8; padding-top: 16px;">
          <button onclick="openStep('${backStep}')" style="background: none; border: none; color: #0c5241; font-weight: 700; font-size: 0.94rem; cursor: pointer;">‹ 戻る</button>
          <button onclick="openStep('top')" style="background: none; border: none; color: #64748b; font-size: 0.9rem; cursor: pointer;">最初からやり直す</button>
        </div>
      `;
    }
    container.innerHTML = html;
  };
}

// 4-2. お知らせ詳細ポップアップモーダル
let NEWS_ITEMS_DATA = [];

function initNewsModal() {
  const modalWrap = document.createElement("div");
  modalWrap.id = "news-detail-modal";
  modalWrap.style.cssText = `
    display: none; position: fixed; inset: 0;
    background: rgba(7, 56, 44, 0.65); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
    z-index: 2100; justify-content: center; align-items: center; padding: 16px;
  `;

  modalWrap.innerHTML = `
    <div style="background: #ffffff; width: 100%; max-width: 600px; border-radius: 4px; padding: 36px 28px 28px; box-shadow: 0 25px 50px rgba(0,0,0,0.22); position: relative; max-height: 85vh; overflow-y: auto;">
      <button id="news-modal-close-btn" aria-label="閉じる" style="position: absolute; top: 14px; right: 18px; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: #64748b;">✕</button>

      <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
        <span id="news-modal-date" style="font-size: 0.86rem; color: #64748b; font-weight: 500;"></span>
        <span id="news-modal-tag" class="news-tag"></span>
      </div>

      <h3 id="news-modal-title" style="font-family: 'Shippori Mincho', serif; font-size: 1.3rem; color: #0c5241; font-weight: 700; line-height: 1.5; margin-bottom: 18px; padding-bottom: 12px; border-bottom: 1px solid #e2e0d8;"></h3>

      <div id="news-modal-body" style="font-size: 0.94rem; line-height: 1.85; color: #2d3748; white-space: pre-wrap;"></div>

      <div style="margin-top: 24px; text-align: center; border-top: 1px solid #e2e0d8; padding-top: 16px;">
        <button type="button" id="news-modal-close-bottom" class="btn btn-primary" style="padding: 10px 36px;">閉じる</button>
      </div>
    </div>
  `;
  document.body.appendChild(modalWrap);

  const closeModal = () => { modalWrap.style.display = "none"; };
  document.getElementById("news-modal-close-btn").addEventListener("click", closeModal);
  document.getElementById("news-modal-close-bottom").addEventListener("click", closeModal);
  modalWrap.addEventListener("click", (e) => { if (e.target === modalWrap) closeModal(); });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".js-open-news-detail");
    if (trigger) {
      e.preventDefault();
      const idx = parseInt(trigger.dataset.newsIndex, 10);
      const item = NEWS_ITEMS_DATA[idx];
      if (!item) return;

      document.getElementById("news-modal-date").textContent = item.date;
      const tagEl = document.getElementById("news-modal-tag");
      tagEl.textContent = item.category;
      tagEl.className = item.category === "重要" ? "news-tag important" : "news-tag";
      document.getElementById("news-modal-title").textContent = item.text;
      document.getElementById("news-modal-body").textContent = item.detail;

      modalWrap.style.display = "flex";
    }
  });
}

// 5. 動的リンク置換（電話番号・発熱外来・採用応募）
function bindDynamicLinks() {
  document.querySelectorAll(".js-tel-link").forEach((el) => {
    el.setAttribute("href", `tel:${CLINIC_CONFIG.telLink}`);
  });
  document.querySelectorAll(".js-tel-text").forEach((el) => {
    el.textContent = CLINIC_CONFIG.telDisplay;
  });
  document.querySelectorAll(".js-fever-link").forEach((el) => {
    el.setAttribute("href", CLINIC_CONFIG.feverUrl);
  });
  document.querySelectorAll(".js-line-apply-link").forEach((el) => {
    el.setAttribute("href", CLINIC_CONFIG.lineApplyUrl);
    if (CLINIC_CONFIG.lineApplyUrl && CLINIC_CONFIG.lineApplyUrl.startsWith("http")) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    }
  });
  document.querySelectorAll(".js-form-apply-link").forEach((el) => {
    el.setAttribute("href", CLINIC_CONFIG.formApplyUrl);
    if (CLINIC_CONFIG.formApplyUrl && CLINIC_CONFIG.formApplyUrl.startsWith("http")) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    }
  });
}

// 6. 法定掲示タブ切り替え
function initLegalTabs() {
  const tabBtns = document.querySelectorAll(".legal-tab-btn");
  const tabPanels = document.querySelectorAll(".legal-tab-panel");
  if (tabBtns.length === 0) return;

  const activateTab = (tabId) => {
    tabBtns.forEach((btn) => { btn.classList.toggle("is-active", btn.dataset.tab === tabId); });
    tabPanels.forEach((panel) => { panel.classList.toggle("is-active", panel.id === `panel-${tabId}`); });
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => { activateTab(btn.dataset.tab); });
  });

  const params = new URLSearchParams(window.location.search);
  const targetTab = params.get("tab");
  if (targetTab) { activateTab(targetTab); }
}

// 7. お知らせCSV読み込み（Googleスプレッドシート公開CSV対応・詳細ポップアップ対応）
function initNewsLoader() {
  const container = document.getElementById("news-list-container");
  if (!container) return;

  const baseUrl = (CLINIC_CONFIG.newsCsvUrl && CLINIC_CONFIG.newsCsvUrl.trim() !== "")
    ? CLINIC_CONFIG.newsCsvUrl.trim()
    : "news.csv";

  const separator = baseUrl.includes("?") ? "&" : "?";
  const fetchUrl = `${baseUrl}${separator}_t=${Date.now()}`;

  fetch(fetchUrl)
    .then(response => {
      if (!response.ok) throw new Error("CSV読み込み失敗");
      return response.text();
    })
    .then(csvText => {
      const rows = parseCsv(csvText);
      NEWS_ITEMS_DATA = [];
      let html = "";

      for (let i = 1; i < rows.length; i++) {
        const cols = rows[i];
        if (!cols || cols.length === 0) continue;

        const date = (cols[0] || "").trim();
        const category = (cols[1] || "").trim();
        const text = (cols[2] || "").trim();
        const url = (cols[3] || "").trim();
        const detail = (cols[4] || "").trim();

        if (!date || !text) continue;

        const itemIndex = NEWS_ITEMS_DATA.length;
        NEWS_ITEMS_DATA.push({ date, category, text, url, detail });

        let tagClass = "news-tag";
        if (category === "重要") { tagClass += " important"; }

        let textHtml = "";
        if (detail !== "") {
          // E列（詳細）がある場合はポップアップを開く
          textHtml = `<a href="#" class="news-text js-open-news-detail" data-news-index="${itemIndex}" style="color: inherit; text-decoration: underline;">${escapeHtml(text)}</a>`;
        } else if (url && url !== "#") {
          // 詳細が空欄で、URLがある場合のみリンクにする
          textHtml = `<a href="${escapeHtml(url)}" class="news-text" style="color: inherit; text-decoration: underline;">${escapeHtml(text)}</a>`;
        } else {
          // 両方空欄なら通常のテキスト
          textHtml = `<span class="news-text">${escapeHtml(text)}</span>`;
        }

        html += `
          <li>
            <span class="news-date">${escapeHtml(date)}</span>
            <span class="${tagClass}">${escapeHtml(category)}</span>
            ${textHtml}
          </li>
        `;
      }

      container.innerHTML = (html !== "") ? html : '<li><span class="news-text">現在、お知らせはありません。</span></li>';
    })
    .catch(error => {
      console.error(error);
      container.innerHTML = '<li><span class="news-text" style="color: var(--danger);">お知らせの読み込みに失敗しました。</span></li>';
    });
}

// ダブルクォーテーション・カンマ・セル内改行に対応したCSVパーサー
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field);
        field = "";
      } else if (ch === "\r" && next === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

// HTMLエスケープ
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
