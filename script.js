// Build mini chart bars
const chartVals = [14, 18, 22, 20, 28, 34, 30, 40, 46, 42, 52, 58, 54, 64, 68];
const chartEl = document.getElementById('miniChart');
chartVals.forEach((v, i) => {
  const bar = document.createElement('div');
  bar.className = 'bar';
  bar.dataset.h = v;
  if (i === chartVals.length - 1) bar.classList.add('active');
  chartEl.appendChild(bar);
});

const chartEl2 = document.getElementById('miniChart2');
chartVals.forEach((v, i) => {
  const bar = document.createElement('div');
  bar.className = 'bar';
  bar.dataset.h = Math.round(v * 0.7);
  if (i === chartVals.length - 1) bar.classList.add('active');
  chartEl2.appendChild(bar);
});

const chart2Observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('#miniChart2 .bar').forEach((bar, i) => {
        setTimeout(() => { bar.style.height = bar.dataset.h + 'px'; }, i * 35);
      });
      chart2Observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
chart2Observer.observe(chartEl2);

const widget = document.getElementById('widgetCard');
const widgetObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      animateCount('masteryVal', 0, 68, 900, '', '%');
      document.querySelectorAll('#miniChart .bar').forEach((bar, i) => {
        setTimeout(() => { bar.style.height = bar.dataset.h + 'px'; }, i * 35);
      });
      widgetObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
widgetObserver.observe(widget);

function animateCount(id, from, to, duration, prefix = '', suffix = '') {
  const el = document.getElementById(id);
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = Math.round(from + (to - from) * eased);
    el.textContent = prefix + val + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// Toggle interaction — panel switching
const practiceData = {
  field1label: 'Topic', field1val: 'Graphs', field1chip: '🔷 Medium',
  field2label: 'Current mastery', field2val: '68%', field2chip: 'Trending up',
  cta: 'Practice this topic'
};
const reviewData = {
  field1label: 'Due for review', field1val: 'Sliding Window', field1chip: '⏰ 3 days overdue',
  field2label: 'Last practiced', field2val: '12d ago', field2chip: 'Fading',
  cta: 'Review this topic'
};

function renderPanel(data) {
  const panel = document.getElementById('practicePanel');
  panel.classList.add('fade-out');
  setTimeout(() => {
    panel.innerHTML = `
      <div class="field">
        <div class="field-label">${data.field1label}</div>
        <div class="field-row">
          <span class="field-val">${data.field1val}</span>
          <span class="chip">${data.field1chip}</span>
        </div>
      </div>
      <div class="swap-icon">↓</div>
      <div class="field">
        <div class="field-label">${data.field2label}</div>
        <div class="field-row">
          <span class="field-val">${data.field2val}</span>
          <span class="chip">${data.field2chip}</span>
        </div>
        <div class="mini-chart" id="miniChartDyn"></div>
      </div>
      <div class="widget-cta start-track-btn">${data.cta}</div>
    `;
    const dynChart = document.getElementById('miniChartDyn');
    if (dynChart) {
      chartVals.forEach((v) => {
        const bar = document.createElement('div');
        bar.className = 'bar active';
        bar.style.height = Math.round(v * 0.8) + 'px';
        dynChart.appendChild(bar);
      });
    }
    panel.classList.remove('fade-out');
    bindStartButtons();
  }, 200);
}

document.querySelectorAll('.toggle-btn').forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPanel(idx === 0 ? practiceData : reviewData);
  });
});

// Modal handling
const overlay = document.getElementById('modalOverlay');
const modalForm = document.getElementById('modalForm');
const modalSuccess = document.getElementById('modalSuccess');

function openModal() {
  overlay.classList.add('open');
  modalForm.style.display = 'block';
  modalSuccess.classList.remove('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function bindStartButtons() {
  document.querySelectorAll('.start-track-btn').forEach(btn => {
    btn.onclick = (e) => { e.preventDefault(); openModal(); };
  });
}
bindStartButtons();

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalCancel').addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

document.getElementById('modalSubmit').addEventListener('click', () => {
  const uname = document.getElementById('lcUsername').value.trim();
  if (!uname) {
    document.getElementById('lcUsername').style.outline = '1.5px solid var(--accent)';
    return;
  }
  modalForm.style.display = 'none';
  modalSuccess.classList.add('show');
});
document.getElementById('modalDone').addEventListener('click', closeModal);

// Nav active-state on scroll + smooth scroll
const navLinks = document.querySelectorAll('.nav-link');
const sections = ['product', 'topics'].map(id => document.getElementById(id)).filter(Boolean);

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(link.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      document.querySelectorAll(`.nav-link[data-target="${entry.target.id}"]`).forEach(l => l.classList.add('active'));
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => navObserver.observe(s));

// Shell easter egg
const shellEgg = document.getElementById('shellEgg');
const eggNote = document.getElementById('eggNote');
const eggClose = document.getElementById('eggClose');

function openEgg() { eggNote.classList.add('show'); }
function closeEgg() { eggNote.classList.remove('show'); }

shellEgg.addEventListener('click', openEgg);
shellEgg.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEgg(); }
});
eggClose.addEventListener('click', closeEgg);

// Pizza progress dynamic rendering
function animatePizza(mask) {
  const pct = parseFloat(mask.dataset.pct || '0');
  const missingDeg = 360 - (360 * pct / 100);
  const start = performance.now();
  const duration = 1000;
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const currentMissing = missingDeg * eased;
    mask.style.background = `conic-gradient(rgba(38,32,26,0.8) 0deg, rgba(38,32,26,0.8) ${currentMissing}deg, transparent ${currentMissing}deg, transparent 360deg)`;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      entry.target.querySelectorAll('.pizza-mask').forEach(animatePizza);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));