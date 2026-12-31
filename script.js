:root{--ink:#101a33;--muted:#515c75;--blue:#1d4ed8;--dark:#132a63;--line:#e3e8f1;--soft:#f6f8fb}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:76px}
body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:var(--ink);line-height:1.65;overflow-x:hidden}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid #60a5fa;outline-offset:2px}
.container{width:min(1080px,90%);margin:0 auto}
h1,h2,h3,h4{line-height:1.25;letter-spacing:-.02em}
.btn{display:inline-flex;justify-content:center;align-items:center;padding:12px 24px;border-radius:10px;border:1px solid var(--blue);background:var(--blue);color:#fff;font:700 .95rem inherit;font-family:inherit;cursor:pointer}
.btn:hover{background:var(--dark)}
.btn-sm{padding:8px 16px}
.btn-ghost,.btn-outline-white{background:#fff;color:var(--ink);border-color:var(--line)}
.btn-ghost:hover,.btn-outline-white:hover{background:var(--soft)}
.btn-white{background:#fff;color:var(--dark);border-color:#fff}
.btn-white:hover{background:var(--soft)}
.nav{position:fixed;inset:0 0 auto;z-index:100;background:#fff;border-bottom:1px solid var(--line);padding:12px 0}
.nav.scrolled{box-shadow:0 4px 16px rgba(16,26,51,.06)}
.nav-inner,.footer-inner{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px}
.nav-inner{flex-wrap:nowrap}
.brand{display:flex;align-items:center;gap:8px;font-weight:800;font-size:1.2rem}
.brand img{width:36px;height:36px;object-fit:contain}
.brand b{color:var(--blue)}
.nav-links{display:flex;align-items:center;gap:28px;font-weight:600;font-size:.95rem}
.nav-links .btn{color:#fff}
.burger{display:none;background:none;border:0;flex-direction:column;gap:5px;padding:8px;cursor:pointer}
.burger span{width:24px;height:2px;background:var(--ink)}
.hero{padding:140px 0 88px;background:var(--soft)}
.hero-inner{display:grid;grid-template-columns:1.3fr 1fr;gap:64px;align-items:center}
.pill{display:inline-block;color:var(--blue);font-weight:700;margin-bottom:16px}
.hero h1{font-size:clamp(2.2rem,4.6vw,3.4rem);margin-bottom:20px}
.hero-text>p{color:var(--muted);font-size:1.1rem;max-width:54ch;margin-bottom:28px}
.hero-cta{display:flex;gap:12px;flex-wrap:wrap}
.hero-cta.center{justify-content:center;margin-top:24px}
.hero-stats{display:flex;gap:36px;margin-top:40px;padding-top:24px;border-top:1px solid var(--line)}
.hero-stats strong{display:block;font-size:1.35rem}
.hero-stats span,.preview p{color:var(--muted);font-size:.9rem}
.preview{background:#fff;border:1px solid var(--line);border-radius:18px;padding:28px;box-shadow:0 20px 40px rgba(16,26,51,.07)}
.preview .preview-note{font-size:.8rem;margin-bottom:12px}
.preview .btn{width:100%}
.slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:18px 0}
.slots span{border:1px solid var(--line);border-radius:8px;padding:8px;text-align:center;font-weight:600}
.slots .on{background:var(--blue);border-color:var(--blue);color:#fff}
.section{padding:88px 0}
.section-soft{background:var(--soft)}
.section-head{max-width:640px;margin-bottom:40px}
.section-head h2{font-size:clamp(1.7rem,3vw,2.2rem)}
.sub{color:var(--muted);margin-top:10px}
.about-grid,.ps-grid,.dual,.about-cards,.mission-grid,.price-grid,.feature-grid,.org-row,.bmc{display:grid;gap:20px}
.about-grid{grid-template-columns:1.2fr 1fr;gap:56px}
.about-text p{color:var(--muted);margin-bottom:14px}
.about-cards{align-content:start}
.mini-card,.feature{border-top:1px solid var(--line);padding-top:16px}
.mini-card p,.feature p,.mission p,.dual-card p,.member p{color:var(--muted);font-size:.93rem;margin-top:6px}
.ps-grid,.dual{grid-template-columns:1fr 1fr;margin-bottom:20px}
.ps-card,.dual-card,.mission,.price,.member,.bmc-box{background:#fff;border:1px solid var(--line);border-radius:14px;padding:26px}
.ps-card ul,.price ul{list-style:none;display:grid;gap:8px;margin-top:14px}
.problem{color:var(--muted)}
.problem li::before{content:"✕  ";color:#b42318}
.solution{border:2px solid var(--blue)}
.solution li::before,.price li::before{content:"✓  ";color:var(--blue);font-weight:800}
.feature-grid{grid-template-columns:repeat(4,1fr)}
.price-grid,.org-row{grid-template-columns:repeat(3,1fr)}
.price.featured{border:2px solid var(--blue)}
.badge{display:inline-block;background:#e8efff;color:var(--blue);border-radius:6px;padding:2px 10px;font-size:.8rem;font-weight:700;margin-bottom:8px}
.amount{font-size:1.9rem;font-weight:800;margin:8px 0}
.price p{color:var(--muted);font-size:.93rem}
.vision{margin-bottom:28px;max-width:760px}
.vision-label{font-weight:800;color:var(--blue)}
.vision p{font-size:1.2rem}
.mission-grid{grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
.org-top{display:flex;justify-content:center;margin-bottom:20px}
.org-top .member{max-width:360px}
.member{text-align:center}
.member img{width:96px;height:96px;border-radius:50%;object-fit:cover;margin:0 auto 14px}
.member .role,.member small{display:block;color:var(--blue);font-size:.85rem;font-weight:600}
summary{cursor:pointer;font-weight:700;color:var(--blue);margin-bottom:20px}
.bmc{grid-template-columns:repeat(3,1fr)}
.bmc-box ul{padding-left:18px;margin-top:8px;color:var(--muted);font-size:.9rem}
.bmc-image{margin-top:24px}
.cta{background:var(--dark);color:#fff;border-radius:20px;padding:56px 24px;text-align:center}
.cta-icon{width:64px;margin:0 auto 16px;background:#fff;border-radius:14px;padding:8px}
.cta>p{color:#dbe4ff;max-width:520px;margin:10px auto 28px}
.wa-quick-form{display:grid;gap:12px;max-width:440px;margin:0 auto}
.wa-quick-form input{width:100%;padding:12px 14px;border-radius:10px;border:0;font:inherit;color:var(--ink);background:#fff}
.wa-quick-form .btn{background:#fff;color:var(--dark);border-color:#fff}
.footer{padding:28px 0;border-top:1px solid var(--line)}
.footer p{color:var(--muted);font-size:.88rem}
.lightbox{position:fixed;inset:0;z-index:200;background:rgba(10,18,40,.9);display:none;place-items:center;padding:24px}
.lightbox.open{display:grid}
.lightbox img{max-height:90vh}
.lb-close{position:absolute;top:16px;right:20px;width:42px;height:42px;border-radius:50%;border:0;background:#fff;cursor:pointer}
@media(max-width:900px){.hero-inner,.about-grid{grid-template-columns:1fr}.feature-grid,.bmc{grid-template-columns:1fr 1fr}.price-grid,.org-row{grid-template-columns:1fr}}
@media(max-width:700px){.burger{display:flex}.nav-links{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;background:#fff;padding:20px;border-bottom:1px solid var(--line)}.nav-links.open{display:flex}.ps-grid,.dual,.feature-grid,.bmc{grid-template-columns:1fr}.section{padding:64px 0}.hero-stats{gap:18px}}

/* Tampilan baru */
:root{--ink:#0c1733;--blue:#2457e6;--dark:#0c1f54;--soft:#f4f6fb}
.section{padding:104px 0}
.section-head{margin:0 auto 48px;text-align:center}
.hero{background:var(--dark);color:#fff;padding:152px 0 104px}
.hero-inner{grid-template-columns:1.1fr 1fr}
.hero h1{font-size:clamp(2.3rem,5vw,3.6rem);line-height:1.12}
.hero p{color:#c9d4f2;font-size:1.12rem;max-width:46ch;margin-bottom:32px}
.hero .btn-ghost{background:transparent;color:#fff;border-color:#ffffff55}
.hero .btn-ghost:hover{background:#ffffff14}
.dash{background:#fff;color:var(--ink);border-radius:20px;padding:24px;box-shadow:0 32px 64px #0006}
.dash figcaption{font-weight:700;margin-bottom:8px}
.dash ul{list-style:none}
.dash li{display:grid;grid-template-columns:56px 1fr auto;gap:12px;align-items:center;padding:16px 0;border-top:1px solid var(--line);font-size:.93rem}
.dash em{font-style:normal;font-size:.78rem;font-weight:700;padding:3px 10px;border-radius:99px}
.ok{background:#e3f5e9;color:#146c37}.wait{background:#fff1d6;color:#8a5300}.free{background:var(--soft);color:var(--muted)}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;list-style:none;counter-reset:s}
.steps li{counter-increment:s;text-align:center}
.steps li::before{content:counter(s);display:grid;place-items:center;width:44px;height:44px;margin:0 auto 16px;border-radius:50%;background:var(--blue);color:#fff;font-weight:800}
.steps p{color:var(--muted);margin-top:8px}
.ps-card,.dual-card,.price,.member{border-radius:18px;padding:32px}
.faq .container{max-width:720px}
.faq details{border-bottom:1px solid var(--line);padding:18px 0}
.faq summary{margin:0;color:var(--ink)}
.faq p{color:var(--muted);margin-top:8px}
@media(max-width:900px){.hero-inner,.steps{grid-template-columns:1fr}}
@media(max-width:700px){.section{padding:72px 0}}
