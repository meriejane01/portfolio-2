// Projects. Screenshots go in assets/projects/<slug>/<page-slug>-desktop.jpg and -mobile.jpg
// build: choose 'Figma to WordPress', 'HTML to WordPress' or 'Wix to WordPress'. Leave '' to show nothing.
// ORDER: the order of this list is the order on the page, 4 cards per row.
// Keep projects with a similar number of pages (similar card height) in the same row.
// To hide a project, wrap its whole { ... } block in /* ... */ (TILTED finds projects by name, so nothing else needs changing).
const PROJECTS = [
  // ---- Row 1: tall cards ----
  {
    slug: 'ashford-homes-ohio',
    title: 'Ashford Homes Ohio',
    category: 'Real estate',
    build: 'Figma to WordPress (Elementor)',
    url: 'https://www.ashfordhomesohio.com/',
    pages: [
      ['Homepage', 'homepage'],
      ['About Us', 'about-us'],
      ['Process', 'process'],
      ['VIP Partner Incentive', 'vip-partner-incentive']
    ]
  },
  {
    slug: 'jk-custom-homes',
    title: 'J&K Custom Homes',
    category: 'Home builder',
    build: 'Wix to WordPress (Elementor)',
    url: 'https://www.jkcustomhomes.net/',
    pages: [
      ['Homepage', 'homepage'],
      ['Custom Home Builder', 'custom-home-builder'],
      ['Areas We Build', 'areas-we-build'],
      ['Homes For Sale', 'homes-for-sale']
    ]
  },
  
  {
    slug: 'longview-commercial',
    title: 'Longview Commercial',
    category: 'Commercial real estate',
    build: '',
    url: 'https://longviewcommercial.com',
    pages: [
      ['Market Intelligence', 'market-intelligence'],
      ['Legal Disclaimer', 'legal-disclaimer'],
      ['Privacy Policy', 'privacy-policy'],
      ['Terms of Use', 'terms-of-use'],
      ['Cookie Policy', 'cookie-policy'],
      ['Market Intelligence Short Report (Template)', 'market-intelligence-short-report-template'],
      ['Request Investor Access', 'request-investor-access'],
      ['Full Report Template', 'full-report-template'],
      ['International Policy', 'international-policy']
    ]
  },
  {
    slug: 'buzz-a-geek',
    title: 'Buzz A Geek',
    category: 'IT services',
    build: 'Figma to WordPress (Elementor)',
    url: 'https://www.buzzageek.com.au/',
    pages: [
      ['Cybersecurity', 'cybersecurity'],
      ['Managed IT Services', 'managed-it-services'],
      ['Office 365 Support', 'office-365-support'],
      ['Data Recovery', 'data-recovery'],
      ['IT Asset Recovery and Disposal', 'it-asset-recovery-and-disposal'],
      ['Small Business VoIP', 'small-business-voip'],
      ['Blog Page', 'blog-page'],
      ['Download Page', 'download-page'],
      ['FAQ Page', 'faq-page']
    ]
  },
  // ---- Row 2: tall cards ----
  {
    slug: 'baker-it',
    title: 'Baker IT',
    category: 'Business website',
    build: 'Figma to WordPress (Elementor)',
    url: 'https://bakeritsolutions.com/',
    pages: [
      ['Homepage', 'homepage'],
      ['Privacy Policy', 'privacy-policy'],
      ['Accessibility', 'accessibility'],
      ['Sitemap', 'sitemap']
    ]
  },
  {
    slug: 'wdw-radio',
    title: 'WDW Radio',
    category: 'Podcast website',
    build: 'Direct Dev WordPress (Elementor)',
    url: 'https://www.wdwradio.com/shop/',
    pages: [
      ['Shop', 'shop'],
      ['WDW Radio Nation', 'wdw-radio-nation'],
      ['Start Here', 'start-here'],
      ['Press Media', 'press-media'],
      ['Haunts and Heroes Hotel Request Form', 'haunts-and-heroes-hotel-request-form']
    ]
  },
  {
    slug: 'dd-law-stage',
    title: 'DD Law Stage',
    category: 'Law firm',
    build: 'Figma to WordPress (DIVI)',
    url: 'https://ddlawstage.wpenginepowered.com/langley-lawyers-help/',
    pages: [
      ['Lawyer Help', 'lawyer-help'],
      ['Criminal Lawyer Surrey', 'criminal-lawyer-surrey'],
      ['Immigration Lawyers in Surrey', 'immigration-lawyers-in-surrey']
    ]
  },
  ,{
    slug: 'golden-boy-branding',
    title: 'Golden Boy Branding',
    category: 'Business website',
    build: 'Figma to WordPress (Elementor)',
    url: 'https://goldenboybranding.com/services/promotional-products/',
    pages: [
      ['Promotional Products', 'promotional-products'],
      ['Embroidery', 'embroidery'],
      ['Our Process', 'our-process'],
      ['Trade Show Materials', 'trade-show-materials'],
      ['Location Landing Page', 'location-landing-page'],
      ['Locations Single Pages Sample', 'location-single-pages-sample']
    ]
  },
  // ---- Row 3: short cards (one page each) ----
  {
    slug: 'staying-dangerous',
    title: 'Staying Dangerous',
    category: 'Business website',
    build: 'Figma to WordPress (Elementor)',
    tools: [],
    url: 'https://stayingdangerous.co/skillsoft/',
    pages: [
      ['Skill Soft', 'skill-soft']
    ]
  },
  {
    slug: 'avenir',
    title: 'Avenir',
    category: 'Business website',
    build: 'Figma to WordPress (Elementor)',
    url: 'https://avenirmozambique.com/our-project/',
    pages: [
      ['Our Project', 'our-project']
    ]
  },
    {
    slug: 'futurethink',
    title: 'Futurethink',
    category: 'Business website',
    build: '',
    url: 'https://futurethink.com/navigate-change/',
    pages: [
      ['Navigate Change', 'navigate-change']
    ]
  },
  {
    slug: 'josh-and-harrison',
    title: 'Josh and Harrison',
    category: 'Business website',
    build: '',
    url: '',
    pages: [
      ['Industries We Serve', 'industries-we-serve'],
      ['Contact', 'contact']
    ]
  },
    {
    slug: 'page-speed-optimized',
    title: 'Page Speed Optimized',
    category: 'Business website',
    build: 'Figma to WordPress (Elementor)',
    url: 'https://pagespeedoptimized.io/about/',
    pages: [
      ['About Page', 'about']
    ]
  },
  {
    slug: 'open-bright-nyc',
    title: 'Open Bright NYC',
    category: 'Dental practice',
    build: 'AI-generated HTML to WordPress (Elementor)',
    url: 'https://openbrightnyc.com/pediatric-dentist-bronx-ny/',
    pages: [
      ['Pediatric Dentist Bronx NY', 'pediatric-dentist-bronx-ny']
    ]
  },
  {
    slug: 'qfilmz',
    title: 'QFilmz',
    category: 'Video production',
    build: 'Figma to WordPress (Elementor)',
    url: 'https://qfilmz.com/blog/',
    pages: [
      ['Blog Page', 'blog-page'],
      ['Single Blog Page (Template)', 'single-blog-page-template']
    ]
  },
];

// Pages shown in the slanted grid: [project name, page name], taken from the slugs above.
// Because it uses names, reordering or hiding projects never breaks it.
const TILTED = [
  ['ashford-homes-ohio', 'homepage'],
  ['jk-custom-homes', 'homepage'],
  ['qfilmz', 'blog-page'],
  ['golden-boy-branding', 'promotional-products'],
  ['staying-dangerous', 'skill-soft'],
  ['avenir', 'our-project']
  // Not shown for now:
  // ['longview-commercial', 'market-intelligence'],
  // ['buzz-a-geek', 'cybersecurity'],
  // ['wdw-radio', 'shop'],
  // ['dd-law-stage', 'lawyer-help'],
  // ['open-bright-nyc', 'pediatric-dentist-bronx-ny'],
];

const PAGE_SIZE = 4, SCROLL_AFTER = 12, EXTS = ['jpg', 'jpeg', 'png', 'webp'];

const $ = (s, r = document) => r.querySelector(s);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function placeholder(p, pg, dev) {
  const d = document.createElement('div');
  d.className = 'ph';
  d.dataset.dev = dev;
  d.innerHTML = `<i></i><i></i><i></i><i></i><i></i><i></i><span>Add screenshot: assets/projects/${p.slug}/${pg[1]}-${dev}.jpg</span>`;
  return d;
}

function shot(p, pg, dev) {
  let i = 0;
  const img = new Image();
  img.alt = `${p.title}, ${pg[0]} page, ${dev} view`;
  img.decoding = 'async';

  img.onerror = () => {
    if (i < EXTS.length) {
      img.src = `assets/projects/${p.slug}/${pg[1]}-${dev}.${EXTS[i++]}`;
    } else {
      img.replaceWith(placeholder(p, pg, dev));
    }
  };

  img.onerror();
  return img;
}

// Slanted page grid
const tilt = $('#tiltGrid');

TILTED.forEach(([slug, page]) => {
  const pi = PROJECTS.findIndex(x => x.slug === slug);
  const p = PROJECTS[pi];
  const gi = p ? p.pages.findIndex(g => g[1] === page) : -1;
  if (!p || gi < 0) return;   // a wrong or hidden name skips that card instead of breaking the site
  const pg = p.pages[gi];
  const b = document.createElement('button');

  b.className = 'tilt-card';
  b.setAttribute('aria-label', `Open ${pg[0]} page of ${p.title}`);
  b.innerHTML = `<span class="tilt-thumb"></span><span class="tilt-cap">${esc(pg[0])}<small>${esc(p.title)}</small></span>`;

  $('.tilt-thumb', b).append(shot(p, pg, 'desktop'));
  b.onclick = () => openViewer(pi, gi);
  tilt.append(b);
});

// Project folders
const grid = $('#workGrid');

PROJECTS.forEach((p, pi) => {
  const col = document.createElement('div');
  col.className = 'col-12 col-sm-6 col-lg-3 item';

  col.innerHTML = `<article class="folder">
    <button class="f-cover" aria-label="Open ${esc(p.title)} pages"><span class="f-shot"><span class="f-scroll"></span></span></button>
    <div class="f-body"><h3>${esc(p.title)}</h3><p class="cat">${esc(p.category)}</p>
    <ul class="pgs">${p.pages.map((g, gi) => `<li><button data-g="${gi}">${esc(g[0])}</button></li>`).join('')}</ul>
    <a class="live" href="${p.url}" target="_blank" rel="noopener">Visit live site</a></div></article>`;

  const sc = $('.f-scroll', col);
  const box = $('.f-shot', col);
  const cover = $('.f-cover', col);

  sc.append(shot(p, p.pages[0], 'desktop'));

  const go = () => {
    const d = sc.offsetHeight - box.clientHeight;
    if (d > 0) {
      sc.style.transitionDuration = Math.min(d / 110, 9) + 's';
      sc.style.transform = `translateY(-${d}px)`;
    }
  };

  const back = () => {
    sc.style.transitionDuration = '.6s';
    sc.style.transform = 'none';
  };

  ['mouseenter', 'focus'].forEach(e => cover.addEventListener(e, go));
  ['mouseleave', 'blur'].forEach(e => cover.addEventListener(e, back));

  cover.onclick = () => openViewer(pi, 0);

  col.querySelectorAll('.pgs button').forEach(b => {
    b.onclick = () => openViewer(pi, +b.dataset.g);
  });

  grid.append(col);
});

// Placeholder cards (0 = none; set to 12 to fill empty slots with faint "coming soon" cards)
const PLACEHOLDER_SLOTS = 0;

for (let i = PROJECTS.length; i < PLACEHOLDER_SLOTS; i++) {
  const col = document.createElement('div');
  col.className = 'col-12 col-sm-6 col-lg-3 item';

  col.innerHTML = `<article class="folder soon" aria-hidden="true"><div class="f-cover"><span class="f-shot"><span class="soon-img">Project screenshot</span></span></div>
    <div class="f-body"><h3>Project name</h3><p class="cat">Category</p>
    <ul class="pgs"><li><button tabindex="-1">Page</button></li><li><button tabindex="-1">Page</button></li></ul><span class="live">Visit live site</span></div></article>`;

  grid.append(col);
}

const nextCard = document.createElement('div');
nextCard.className = 'col-12 col-sm-6 col-lg-3 item';
nextCard.innerHTML = '<a class="folder next" href="#contact"><span><b>Your project next</b>Tell me what you need built.</span></a>';
grid.append(nextCard);

// Show only 2 rows of page pills per card; the rest are in the viewer
function fitPills(ul, pi) {
  ul.querySelectorAll('.more-pill').forEach(x => x.remove());
  const lis = [...ul.children];
  lis.forEach(l => l.hidden = false);
  if (!ul.offsetParent || lis.length < 3) return;

  const tops = lis.map(l => l.offsetTop);
  const lim = [...new Set(tops)][1];
  if (lim === undefined) return;

  const k = tops.findIndex(t => t > lim);
  if (k < 0) return;
  lis.forEach((l, i) => l.hidden = i >= k);

  const li = document.createElement('li'), b = document.createElement('button');
  li.className = 'more-pill';
  li.append(b);
  ul.append(li);

  const count = () => lis.filter(l => l.hidden).length;
  b.textContent = '+' + count();
  b.onclick = () => openViewer(pi, lis.findIndex(l => l.hidden));

  while (li.offsetTop > lim) {
    const last = [...lis].reverse().find(l => !l.hidden);
    if (!last) break;
    last.hidden = true;
    b.textContent = '+' + count();
  }
}

function fitAll() {
  grid.querySelectorAll('.item').forEach((it, i) => {
    const ul = $('.pgs', it);
    if (ul && i < PROJECTS.length) fitPills(ul, i);
  });
}

let fitTimer;
addEventListener('resize', () => {
  clearTimeout(fitTimer);
  fitTimer = setTimeout(fitAll, 150);
});
document.fonts?.ready.then(fitAll);

// View more
const items = [...grid.children];
const more = $('#moreBtn');
const wrap = $('#workScroll');
let shown = PAGE_SIZE;

function paint() {
  items.forEach((el, i) => el.classList.toggle('d-none', i >= shown));
  more.classList.toggle('d-none', shown >= items.length);
  wrap.classList.toggle('scroll', shown > SCROLL_AFTER);
  fitAll();
}

more.onclick = () => {
  const first = shown;
  const wasScroll = wrap.classList.contains('scroll');

  shown += PAGE_SIZE;
  paint();

  if (wrap.classList.contains('scroll')) {
    // when the section switches to its own scroll box, bring it back into view
    if (!wasScroll) wrap.scrollIntoView({ block: 'start' });

    if (items[first]) {
      wrap.scrollTo({
        top: items[first].offsetTop - 8,
        behavior: 'smooth'
      });
    }
  }
};

paint();

// Page viewer
const modal = new bootstrap.Modal($('#viewer'));
const st = { p: 0, g: 0, dev: 'desktop' };

function openViewer(p, g) {
  st.p = p;
  st.g = g;
  render();
  modal.show();
}

function render() {
  const p = PROJECTS[st.p], pg = p.pages[st.g];

  $('#vTitle').textContent = p.title;
  $('#vLink').href = p.url;
  $('#vBuild').textContent = p.build || '';

  const tabs = $('#vTabs');
  tabs.innerHTML = '';

  p.pages.forEach((g, gi) => {
    const b = document.createElement('button');
    b.textContent = g[0];
    b.className = gi === st.g ? 'on' : '';
    b.onclick = () => {
      st.g = gi;
      render();
    };
    tabs.append(b);
  });

  document.querySelectorAll('.v-dev button').forEach(b => {
    b.classList.toggle('on', b.dataset.dev === st.dev);
  });

  const s = $('#vScreen');
  s.classList.toggle('mob', st.dev === 'mobile');
  s.replaceChildren(shot(p, pg, st.dev));
  s.scrollTop = 0;
}

document.querySelectorAll('.v-dev button').forEach(b => {
  b.onclick = () => {
    st.dev = b.dataset.dev;
    render();
  };
});

// Navigation, year, and copy email
const nav = $('.site-nav');

addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 30);
}, { passive: true });

document.querySelectorAll('#mainNav .nav-link').forEach(a => {
  a.addEventListener('click', () => {
    bootstrap.Collapse.getInstance($('#mainNav'))?.hide();
  });
});

$('#yr').textContent = new Date().getFullYear();

const cp = $('#copyMail');

cp.onclick = async () => {
  try {
    await navigator.clipboard.writeText(cp.dataset.email);
    $('em', cp).textContent = 'Copied';
  } catch {
    $('em', cp).textContent = 'Press Ctrl+C';
  }

  setTimeout(() => $('em', cp).textContent = 'Copy', 2000);
};

// Contact form
const form = $('#cform'), btn = $('#sendBtn'), msg = $('#formMsg');

form.addEventListener('submit', async e => {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  if (form.website.value) return;

  const data = new FormData(form);
  data.set('need', data.getAll('need').join(', '));
  data.set('_subject', 'New project inquiry from ' + data.get('name'));
  const ep = form.dataset.endpoint;

  if (ep.includes('YOUR_FORM_ID')) {
    const needs = data.getAll('need').join(', ');

    location.href = `mailto:meriejane111@gmail.com?subject=${encodeURIComponent('Project inquiry from ' + data.get('name'))}&body=${encodeURIComponent((needs ? 'Needs: ' + needs + '\n\n' : '') + data.get('message') + '\n\n' + data.get('email'))}`;

    msg.textContent = 'Opening your email app with the message ready.';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending';
  msg.textContent = '';

  try {
    const r = await fetch(ep, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' }
    });

    if (!r.ok) throw 0;

    form.reset();
    btn.textContent = 'Message sent';
    msg.textContent = 'Thanks. I will reply by email.';
  } catch {
    btn.textContent = 'Send message';
    msg.textContent = 'Could not send. Please email me directly.';
  }

  btn.disabled = false;
});

// Dark / light toggle
const tt = $('#themeToggle'), root = document.documentElement;

function setTheme(t, save) {
  root.dataset.theme = t;
  $('.site-nav').dataset.bsTheme = t;
  tt.setAttribute('aria-pressed', t === 'light');

  if (save) {
    try {
      localStorage.setItem('theme', t);
    } catch {}
  }
}

setTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);

tt.onclick = () => {
  setTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true);
};


// Hero monitor: shows assets/hero-website.jpg (or .jpeg, .png, .webp)
const heroRoll = $('#heroRoll'), heroView = $('#heroView');
(function () {
  let i = 0;
  const img = new Image();
  img.alt = 'A website I built, shown on a desktop screen';
  img.decoding = 'async';
  img.onerror = () => {
    if (i < EXTS.length) {
      img.src = `assets/hero-website.${EXTS[i++]}`;
    } else {
      img.remove();
      heroRoll.innerHTML = '<div class="ph"><i></i><i></i><i></i><i></i><i></i><i></i><span>Add screenshot: assets/hero-website.jpg</span></div>';
    }
  };
  img.onload = () => {
    const d = heroRoll.offsetHeight - heroView.clientHeight;
    if (d > 0) {
      heroRoll.style.setProperty('--d', d + 'px');
      heroRoll.style.setProperty('--t', Math.min(Math.max(d / 40, 8), 30) + 's');
      heroRoll.classList.add('roll');
    }
  };
  heroRoll.append(img);
  img.onerror();
})();


// Entrance animation: things rise and fade in as they appear
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll([
    '.hero .col-lg-5 > *', '.hero .stage',
    '#pages h2', '#pages .col-lg-5 > p', '#pages .feat li', '.tilt-card',
    '#services h2', '#services > .container > .sub', '.svc', '.also > div', '.how > div', '.svc-note',
    '#work h2', '#work .sub:not(.work-note)', '.work-note', '.work-stats', '.folder',
    '#contact h2', '#contact .sub', '#contact .status', '#contact .copy', '#contact .cform',
    '.closing .row', '.foot-line'
  ].join(','));

  const io = new IntersectionObserver(entries => {
    let n = 0;
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.animationDelay = Math.min(n++ * 90, 450) + 'ms';
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });

  targets.forEach(t => { t.classList.add('reveal'); io.observe(t); });
})();

// Falling sakura petals: soft and they never block clicks
(function () {
  const layer = document.createElement('div');
  layer.className = 'petals';
  layer.setAttribute('aria-hidden', 'true');
  const N = innerWidth < 600 ? 10 : 18;
  for (let i = 0; i < N; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    const s = 13 + Math.random() * 12;
    p.style.cssText = `--l:${Math.random() * 100}%;--s:${s}px;--d:${14 + Math.random() * 14}s;--w:${4 + Math.random() * 4}s;--del:${-Math.random() * 26}s;--o:${0.4 + Math.random() * 0.25}`;
    layer.append(p);
  }
  document.body.append(layer);
})();
