import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './style.css';

document.querySelector('#app').innerHTML = `
<nav class="navbar navbar-expand-lg navbar-dark fixed-top nav-glass">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#home"><span class="brand-mark">B</span> Bootstrap<span class="text-warning">.</span></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="切換導覽列">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
        <li class="nav-item"><a class="nav-link" href="#about">認識 Bootstrap</a></li>
        <li class="nav-item"><a class="nav-link" href="#features">特色</a></li>
        <li class="nav-item"><a class="nav-link" href="#components">常用元件</a></li>
        <li class="nav-item ms-lg-2"><a class="btn btn-warning btn-sm rounded-pill px-3 fw-semibold" href="#start">開始學習 <i class="bi bi-arrow-right ms-1"></i></a></li>
      </ul>
    </div>
  </div>
</nav>

<header id="home" class="hero-section">
  <div class="hero-orb orb-one"></div><div class="hero-orb orb-two"></div>
  <div class="container position-relative">
    <div class="row align-items-center min-vh-100 py-5">
      <div class="col-lg-7 text-white pt-5">
        <span class="eyebrow"><i class="bi bi-stars me-2"></i>FRONT-END TOOLKIT</span>
        <h1 class="display-3 fw-bold lh-sm mt-4">用 Bootstrap<br><span class="gradient-text">打造你的網頁想像</span></h1>
        <p class="lead text-white-50 mt-4 mb-4 hero-copy">從格線系統到互動元件，快速建立美觀、整齊又能適應不同裝置的響應式網站。</p>
        <div class="d-flex flex-wrap gap-3">
          <a href="#about" class="btn btn-warning btn-lg rounded-pill px-4 fw-semibold">探索 Bootstrap <i class="bi bi-arrow-down-right ms-2"></i></a>
          <a href="#components" class="btn btn-outline-light btn-lg rounded-pill px-4">看看元件</a>
        </div>
        <div class="d-flex gap-4 mt-5 small text-white-50">
          <span><i class="bi bi-check-circle-fill text-warning me-2"></i>快速開發</span>
          <span><i class="bi bi-check-circle-fill text-warning me-2"></i>響應式設計</span>
          <span><i class="bi bi-check-circle-fill text-warning me-2"></i>開源免費</span>
        </div>
      </div>
      <div class="col-lg-5 mt-5 mt-lg-0">
        <div class="code-window shadow-lg">
          <div class="window-top"><span></span><span></span><span></span><small>index.html</small></div>
          <div class="code-content">
            <div><span class="code-muted">01</span> <span class="code-pink">&lt;div</span> <span class="code-blue">class</span>=<span class="code-green">"container"</span><span class="code-pink">&gt;</span></div>
            <div><span class="code-muted">02</span> &nbsp;&nbsp;<span class="code-pink">&lt;div</span> <span class="code-blue">class</span>=<span class="code-green">"row"</span><span class="code-pink">&gt;</span></div>
            <div><span class="code-muted">03</span> &nbsp;&nbsp;&nbsp;&nbsp;<span class="code-pink">&lt;div</span> <span class="code-blue">class</span>=<span class="code-green">"col-md-6"</span><span class="code-pink">&gt;</span></div>
            <div><span class="code-muted">04</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="code-yellow">Hello, Bootstrap!</span></div>
            <div><span class="code-muted">05</span> &nbsp;&nbsp;&nbsp;&nbsp;<span class="code-pink">&lt;/div&gt;</span></div>
            <div><span class="code-muted">06</span> &nbsp;&nbsp;<span class="code-pink">&lt;/div&gt;</span></div>
            <div><span class="code-muted">07</span> <span class="code-pink">&lt;/div&gt;</span></div>
            <div class="mt-3 code-comment">/* Less code, more creativity. */</div>
          </div>
          <div class="code-footer"><span class="pulse-dot"></span> Ready to build <span class="ms-auto">HTML · CSS · JS</span></div>
        </div>
        <div class="floating-tag"><i class="bi bi-phone me-2"></i>Responsive by default</div>
      </div>
    </div>
  </div>
  <a href="#about" class="scroll-cue"><i class="bi bi-chevron-down"></i></a>
</header>

<section id="about" class="section-pad bg-white">
  <div class="container">
    <div class="row align-items-center g-5">
      <div class="col-lg-6">
        <div class="section-kicker">01 / INTRODUCTION</div>
        <h2 class="section-title mt-3">Bootstrap 是什麼？</h2>
        <p class="text-secondary lh-lg mt-3">Bootstrap 是一套免費、開源的前端框架，提供現成的 CSS 樣式與 JavaScript 元件。開發者不必從零開始設計每個按鈕、導覽列或版面，就能更有效率地完成網站。</p>
        <p class="text-secondary lh-lg">它採用 Mobile First（行動裝置優先）的設計理念，讓網頁能依照手機、平板與電腦的螢幕尺寸自動調整。</p>
        <a href="https://getbootstrap.com/" target="_blank" rel="noreferrer" class="text-decoration-none fw-semibold purple-link">前往 Bootstrap 官方網站 <i class="bi bi-box-arrow-up-right ms-1"></i></a>
      </div>
      <div class="col-lg-6">
        <div class="about-panel">
          <div class="about-icon"><i class="bi bi-bootstrap-fill"></i></div>
          <div class="display-5 fw-bold text-dark mt-3">Build fast.<br><span class="text-purple">Build responsive.</span></div>
          <div class="d-flex gap-2 flex-wrap mt-4"><span class="tech-pill">HTML</span><span class="tech-pill">CSS</span><span class="tech-pill">JavaScript</span><span class="tech-pill">Bootstrap 5</span></div>
          <div class="about-decoration">B</div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="features" class="section-pad soft-bg">
  <div class="container">
    <div class="text-center mx-auto section-heading">
      <div class="section-kicker">02 / WHY BOOTSTRAP</div>
      <h2 class="section-title mt-3">為什麼選擇 Bootstrap？</h2>
      <p class="text-secondary mt-3">簡單、快速又好上手，讓網站製作更有效率。</p>
    </div>
    <div class="row g-4 mt-3">
      <div class="col-md-4"><article class="feature-card h-100"><div class="feature-icon icon-purple"><i class="bi bi-grid-3x3-gap-fill"></i></div><h3 class="h5 fw-bold mt-4">格線系統</h3><p class="text-secondary mb-0">透過 Container、Row、Column 建立彈性版面，輕鬆排列網頁內容。</p></article></div>
      <div class="col-md-4"><article class="feature-card h-100"><div class="feature-icon icon-orange"><i class="bi bi-phone-fill"></i></div><h3 class="h5 fw-bold mt-4">響應式設計</h3><p class="text-secondary mb-0">提供多種斷點設定，讓網站在手機、平板與桌面上都有良好呈現。</p></article></div>
      <div class="col-md-4"><article class="feature-card h-100"><div class="feature-icon icon-blue"><i class="bi bi-puzzle-fill"></i></div><h3 class="h5 fw-bold mt-4">豐富元件</h3><p class="text-secondary mb-0">內建按鈕、卡片、導覽列、輪播與 Modal 等常用元件。</p></article></div>
    </div>
  </div>
</section>

<section id="components" class="section-pad bg-white">
  <div class="container">
    <div class="row align-items-end mb-4">
      <div class="col-lg-8"><div class="section-kicker">03 / COMPONENT SHOWCASE</div><h2 class="section-title mt-3">常用元件展示</h2><p class="text-secondary mt-2 mb-0">以下是 Bootstrap 常見元件的簡單示範。</p></div>
      <div class="col-lg-4 text-lg-end mt-3 mt-lg-0"><span class="demo-label"><i class="bi bi-lightning-charge-fill me-1"></i>LIVE DEMO</span></div>
    </div>
    <div class="row g-4">
      <div class="col-lg-6">
        <div class="demo-card h-100">
          <h3 class="h6 fw-bold mb-3">Buttons / 按鈕</h3>
          <div class="d-flex flex-wrap gap-2"><button class="btn btn-primary">Primary</button><button class="btn btn-success">Success</button><button class="btn btn-outline-secondary">Outline</button><button class="btn btn-warning rounded-pill">Rounded</button></div>
          <hr class="my-4">
          <h3 class="h6 fw-bold mb-3">Alerts / 提示訊息</h3>
          <div class="alert alert-success mb-0" role="alert"><i class="bi bi-check-circle-fill me-2"></i>太好了！你的 Bootstrap 元件已經準備就緒。</div>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="demo-card h-100">
          <h3 class="h6 fw-bold mb-3">Progress / 進度條</h3>
          <div class="d-flex justify-content-between small mb-2"><span>網頁製作進度</span><strong>75%</strong></div>
          <div class="progress" role="progressbar" aria-label="網頁製作進度" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar progress-bar-striped progress-bar-animated" style="width:75%"></div></div>
          <hr class="my-4">
          <h3 class="h6 fw-bold mb-3">Accordion / 摺疊面板</h3>
          <div class="accordion accordion-flush" id="demoAccordion">
            <div class="accordion-item"><h4 class="accordion-header"><button class="accordion-button collapsed py-2" type="button" data-bs-toggle="collapse" data-bs-target="#answerOne">Bootstrap 是免費的嗎？</button></h4><div id="answerOne" class="accordion-collapse collapse" data-bs-parent="#demoAccordion"><div class="accordion-body small text-secondary">是的，Bootstrap 是免費且開源的前端框架。</div></div></div>
            <div class="accordion-item"><h4 class="accordion-header"><button class="accordion-button collapsed py-2" type="button" data-bs-toggle="collapse" data-bs-target="#answerTwo">可以用在手機版網站嗎？</button></h4><div id="answerTwo" class="accordion-collapse collapse" data-bs-parent="#demoAccordion"><div class="accordion-body small text-secondary">可以，Bootstrap 支援響應式網頁設計。</div></div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="start" class="cta-section">
  <div class="container text-center position-relative">
    <div class="section-kicker text-warning">04 / GET STARTED</div>
    <h2 class="display-5 fw-bold text-white mt-3">現在就開始打造你的網站吧！</h2>
    <p class="text-white-50 mt-3 mb-4">從一個簡單的版面開始，讓想法一步步變成作品。</p>
    <a class="btn btn-warning btn-lg rounded-pill px-4 fw-semibold" href="https://getbootstrap.com/docs/5.3/getting-started/introduction/" target="_blank" rel="noreferrer">閱讀官方教學 <i class="bi bi-arrow-up-right ms-2"></i></a>
  </div>
</section>

<footer class="site-footer">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
    <div class="fw-bold text-white"><span class="brand-mark">B</span> Bootstrap<span class="text-warning">.</span></div>
    <div class="small text-white-50">UD1A｜1114211029｜胡至詠</div>
    <div class="small text-white-50">© 2026 Bootstrap Theme Demo</div>
  </div>
</footer>
`;
