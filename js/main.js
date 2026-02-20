// ============================================================
// main.js  —  页面逻辑，通常无需修改
// Page logic — normally no need to edit this file.
// ============================================================


// ============================================================
// LANGUAGE  中英文切换
// ============================================================
let currentLang = 'zh';

function setLang(lang) {
  currentLang = lang;

  // 切换静态文本（data-lang / data-lang-block 属性）
  document.querySelectorAll('[data-lang]').forEach(el => {
    el.classList.toggle('lang-active', el.dataset.lang === lang);
  });
  document.querySelectorAll('[data-lang-block]').forEach(el => {
    el.classList.toggle('lang-active', el.dataset.langBlock === lang);
  });

  // 切换按钮高亮
  document.getElementById('btn-zh').classList.toggle('active', lang === 'zh');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');

  // 重新渲染动态内容（由 data.js 数据驱动）
  renderNews();
  renderTeam();
  renderTeaching();
  updatePubCount();
}


// ============================================================
// CAROUSEL  轮播图
// ============================================================
let currentSlide = 0;
const totalSlides = document.querySelectorAll('.carousel-slide').length;

function initCarousel() {
  const dots = document.getElementById('carousel-dots');
  for (let i = 0; i < totalSlides; i++) {
    const d = document.createElement('div');
    d.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goToSlide(i);
    dots.appendChild(d);
  }
  // 每 5 秒自动前进
  setInterval(() => carouselMove(1), 5000);
}

function carouselMove(dir) {
  currentSlide = (currentSlide + dir + totalSlides) % totalSlides;
  updateCarouselUI();
}

function goToSlide(n) {
  currentSlide = n;
  updateCarouselUI();
}

function updateCarouselUI() {
  document.getElementById('carousel-track').style.transform =
    `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((d, i) =>
    d.classList.toggle('active', i === currentSlide));
}


// ============================================================
// NAVIGATION  页面切换
// ============================================================
function showSection(id, el) {
  // 隐藏所有页面
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  // 显示目标页面
  document.getElementById('section-' + id).classList.add('active');
  // 更新导航高亮
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  if (el) el.classList.add('active');
  // 首页显示轮播，其余隐藏
  document.getElementById('carousel-wrapper').style.display =
    id === 'landing' ? '' : 'none';
  window.scrollTo(0, 0);
  return false; // 阻止 <a href="#"> 跳转
}


// ============================================================
// PUBLICATIONS  论文列表（科研页面）
// ============================================================
function initPublications() {
  // 从 publications 数据中提取所有年份，填充年份下拉框
  const years = [...new Set(publications.map(p => p.year))].sort((a, b) => b - a);
  const sel = document.getElementById('pub-year-filter');
  years.forEach(y => {
    const o = document.createElement('option');
    o.value = y;
    o.textContent = y;
    sel.appendChild(o);
  });
  filterPublications();
}

function filterPublications() {
  const type = document.getElementById('pub-type-filter').value;
  const year = document.getElementById('pub-year-filter').value;

  const filtered = publications
    .filter(p =>
      (type === 'all' || p.type === type) &&
      (year === 'all' || p.year == year))
    .sort((a, b) => b.year - a.year);

  const list = document.getElementById('pub-list');
  list.innerHTML = '';

  if (!filtered.length) {
    list.innerHTML = `<div style="text-align:center;color:#888;padding:40px">
      ${currentLang === 'zh' ? '暂无符合条件的记录' : 'No matching records'}
    </div>`;
  } else {
    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'pub-card' + (p.firstAuthor ? ' first-author' : '');
      const linksHtml = p.links
        .map(l => `<a href="${l.url}" class="pub-link" target="_blank">${l.text}</a>`)
        .join('');
      card.innerHTML = `
        <div class="pub-meta">
          <span class="pub-year-badge">${p.year}</span>
          <span class="pub-venue-badge" title="${p.venue}">${p.venue}</span>
          ${p.isOral ? '<span class="pub-oral-badge">&#127908; Oral</span>' : ''}
        </div>
        <div class="pub-title">${p.title}</div>
        <div class="pub-authors">${p.authors}</div>
        ${linksHtml ? `<div class="pub-links">${linksHtml}</div>` : ''}`;
      list.appendChild(card);
    });
  }
  updatePubCount(filtered.length);
}

function updatePubCount(n) {
  const el = document.getElementById('pub-count');
  if (!el) return;
  if (n === undefined) {
    const type = document.getElementById('pub-type-filter').value;
    const year = document.getElementById('pub-year-filter').value;
    n = publications.filter(p =>
      (type === 'all' || p.type === type) &&
      (year === 'all' || p.year == year)).length;
  }
  el.textContent = currentLang === 'zh' ? `共 ${n} 项` : `${n} item${n === 1 ? '' : 's'}`;
}


// ============================================================
// TEACHING  教学课程
// ============================================================
function renderTeaching() {
  const container = document.getElementById('teaching-content');

  if (!courses.length) {
    container.innerHTML = `
      <div style="text-align:center;color:#888;padding:60px 20px;
                  background:white;border-radius:8px;box-shadow:var(--shadow)">
        ${currentLang === 'zh' ? '暂无课程信息，敬请期待。' : 'No courses listed yet. Check back soon.'}
      </div>`;
    return;
  }

  // 按学年分组
  const byYear = {};
  courses.forEach(c => { (byYear[c.year] = byYear[c.year] || []).push(c); });

  container.innerHTML = Object.keys(byYear).sort().reverse().map(year => {
    const rows = byYear[year].map(c => `
      <tr>
        <td>${currentLang === 'zh' ? c.semester.zh : c.semester.en}</td>
        <td>${c.name}</td>
        <td>${currentLang === 'zh' ? c.level.zh : c.level.en}</td>
        <td>${currentLang === 'zh' ? c.desc.zh : c.desc.en}</td>
      </tr>`).join('');

    return `
      <div class="teaching-year">
        <div class="teaching-year-title">
          📅 ${year} ${currentLang === 'zh' ? '学年' : 'Academic Year'}
        </div>
        <table class="course-table">
          <thead><tr>
            <th>${currentLang === 'zh' ? '学期'      : 'Semester'}</th>
            <th>${currentLang === 'zh' ? '课程名称'  : 'Course Name'}</th>
            <th>${currentLang === 'zh' ? '层次'      : 'Level'}</th>
            <th>${currentLang === 'zh' ? '说明'      : 'Description'}</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }).join('');
}


// ============================================================
// TEAM  团队成员
// ============================================================
const roleClassMap = {
  博后: 'role-postdoc',
  博士: 'role-phd',
  硕士: 'role-master',
  已毕业: 'role-alumni',
};
const roleLabelMap = {
  博后:  {zh:'博后',   en:'Postdoc'},
  博士:  {zh:'博士',   en:'PhD'},
  硕士:  {zh:'硕士',   en:'Master'},
  已毕业:{zh:'已毕业', en:'Alumni'},
};

function renderTeam() {
  const grid = document.getElementById('team-grid');
  grid.innerHTML = '';

  // 记住当前过滤状态
  const activeBtn = document.querySelector('.filter-btn.active');
  const activeRole = activeBtn ? activeBtn.dataset.role : 'all';

  teamMembers.forEach(m => {
    const card = document.createElement('div');
    card.className = 'member-card';
    card.dataset.role = m.role;

    // 应用当前过滤
    if (activeRole !== 'all' && m.role !== activeRole) {
      card.style.display = 'none';
    }

    const rc = roleClassMap[m.role] || 'role-alumni';
    const rl = (roleLabelMap[m.role] || {zh: m.role, en: m.role})[currentLang];
    const photoHtml = m.photo
      ? `<img src="${m.photo}" class="member-photo" alt="${m.name}"
             onerror="this.parentElement.innerHTML='<div class=\\'member-photo-placeholder\\'>👤</div>'">`
      : '<div class="member-photo-placeholder">👤</div>';

    card.innerHTML = `
      <div class="member-photo-wrap">${photoHtml}</div>
      <div class="member-info">
        <div class="member-name">${m.name}</div>
        <span class="member-role-badge ${rc}">${rl}</span>
        <div class="member-desc">${currentLang === 'zh' ? m.zh_desc : m.en_desc}</div>
      </div>`;
    grid.appendChild(card);
  });
}

function filterTeam(role, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  btn.dataset.role = role; // 供 renderTeam 读取
  document.querySelectorAll('.member-card').forEach(card => {
    card.style.display = (role === 'all' || card.dataset.role === role) ? '' : 'none';
  });
}


// ============================================================
// NEWS  消息（首页卡片 + 消息发布完整列表）
// ============================================================
const tagClassMap = {
  paper:  'tag-paper',
  award:  'tag-award',
  hiring: 'tag-hiring',
  event:  'tag-event',
};
const tagLabelMap = {
  paper:  {zh:'论文',     en:'Paper'},
  award:  {zh:'获奖',     en:'Award'},
  hiring: {zh:'招募',     en:'Hiring'},
  event:  {zh:'学术活动', en:'Event'},
};

function renderNews() {
  // ---- 首页：显示最新 6 条 ----
  const landingGrid = document.getElementById('landing-news-grid');
  landingGrid.innerHTML = '';
  newsData.slice(0, 6).forEach(n => {
    const tc = tagClassMap[n.tag] || 'tag-event';
    const tl = (tagLabelMap[n.tag] || {zh: n.tag, en: n.tag})[currentLang];
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
      <div class="news-date">${n.date}</div>
      <span class="news-tag ${tc}">${tl}</span>
      <div class="news-card-title">${n.title[currentLang]}</div>
      <div class="news-card-body">${n.body[currentLang]}</div>`;
    landingGrid.appendChild(card);
  });

  // ---- 消息发布页：全部条目 ----
  const newsList = document.getElementById('news-list');
  newsList.innerHTML = '';
  newsData.forEach(n => {
    const tc = tagClassMap[n.tag] || 'tag-event';
    const tl = (tagLabelMap[n.tag] || {zh: n.tag, en: n.tag})[currentLang];
    const item = document.createElement('div');
    item.className = 'news-item';
    item.innerHTML = `
      <div class="news-item-header">
        <div>
          <span class="news-tag ${tc}" style="margin-bottom:5px;display:inline-block">${tl}</span>
          <div class="news-item-title">${n.title[currentLang]}</div>
        </div>
        <div class="news-item-date">${n.date}</div>
      </div>
      <div class="news-item-body">${n.body[currentLang]}</div>`;
    newsList.appendChild(item);
  });
}


// ============================================================
// INIT  页面加载完成后初始化
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initCarousel();
  initPublications();
  renderTeaching();
  renderTeam();
  renderNews();
});
