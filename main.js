// =====================================================
//  The Richest Babylonian — main.js
//  SPA routing + rendering logic + theme toggle
// =====================================================

import {
  POSTS,
  loadReactions, loadComments, submitComment
} from './app.js';

// ─── DOM refs ─────────────────────────────────────────
const homePage       = document.getElementById('home-page');
const postPage       = document.getElementById('post-page');
const featuredSec    = document.getElementById('featured-section');
const articleHeader  = document.getElementById('article-header');
const articleCover   = document.getElementById('article-cover');
const articleBody    = document.getElementById('article-body');
const backBtn        = document.getElementById('back-btn');
const commentForm    = document.getElementById('comment-form');
const themeToggle    = document.getElementById('theme-toggle');
const toggleIcon     = document.getElementById('toggle-icon');
const toggleLabel    = document.getElementById('toggle-label');

// ─── Theme ───────────────────────────────────────────
let isDark = localStorage.getItem('golpo-theme') === 'dark';

function applyTheme(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  toggleIcon.textContent  = dark ? '🌙' : '☀️';
  toggleLabel.textContent = dark ? 'dark mode' : 'light mode';
  localStorage.setItem('golpo-theme', dark ? 'dark' : 'light');
}

applyTheme(isDark);

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  applyTheme(isDark);
});

// ─── State ────────────────────────────────────────────
let currentPostId = null;

// ─── Render home ─────────────────────────────────────
function renderHome() {
  homePage.classList.remove('hidden');
  postPage.classList.remove('visible');

  const featured  = POSTS[0];

  // ── Featured card
  if (featured) {
    featuredSec.innerHTML = `
      <div class="section-label">Featured</div>
      <div class="featured-card" id="feat-${featured.id}" role="button" tabindex="0"
           aria-label="Read featured post: ${featured.title}">
        <div class="featured-image">
          <img src="${featured.cover}" alt="Cover for ${featured.title}"
               onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#243d44,#b98d45)'" />
        </div>
        <div class="featured-content">
          <div class="post-tag ${featured.tagClass}">${featured.tagEmoji} ${featured.tag}</div>
          <h2 class="post-title">${featured.title}</h2>
          <p class="post-excerpt">${featured.excerpt}</p>
          <div class="post-meta">
            <div class="meta-avatar">${featured.authorInitials}</div>
            <span>${featured.author}</span>
            <span class="meta-dot"></span>
            <span>${featured.date}</span>
            <span class="meta-dot"></span>
            <span>${featured.readTime}</span>
          </div>
          <span class="read-more">Read article →</span>
        </div>
      </div>
    `;
    const fc = document.getElementById(`feat-${featured.id}`);
    fc.addEventListener('click', () => openPost(featured.id));
    fc.addEventListener('keydown', e => { if (e.key === 'Enter') openPost(featured.id); });
  }

}

// ─── Open post ────────────────────────────────────────
function openPost(postId) {
  const post = POSTS.find(p => p.id === postId);
  if (!post) return;

  currentPostId = postId;
  window.__currentPostId = postId;

  homePage.classList.add('hidden');
  postPage.classList.add('visible');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.title = `${post.title} — The Richest Babylonian`;

  // ── Header
  articleHeader.innerHTML = `
    <div class="post-tag ${post.tagClass}" style="margin:0 auto 16px">${post.tagEmoji} ${post.tag}</div>
    <h1 class="article-title">${post.title}</h1>
    <div class="article-meta">
      <div class="meta-avatar">${post.authorInitials}</div>
      <span>${post.author}</span>
      <span class="meta-dot" style="width:3px;height:3px;border-radius:50%;background:var(--text-muted)"></span>
      <span>${post.date}</span>
      <span class="meta-dot" style="width:3px;height:3px;border-radius:50%;background:var(--text-muted)"></span>
      <span>⏱ ${post.readTime}</span>
    </div>
  `;

  // ── Cover
  articleCover.innerHTML = `
    <img src="${post.cover}" alt="Cover for ${post.title}"
         onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#243d44,#b98d45)'" />
    ${post.coverCaption ? `<div class="cover-caption">${post.coverCaption}</div>` : ''}
  `;

  // ── Body
  articleBody.innerHTML = post.content + `<div class="article-end">• • •</div>`;

  loadReactions(postId);
  loadComments(postId);
  commentForm.reset();
}

// ─── Back ─────────────────────────────────────────────
function goHome() {
  postPage.classList.remove('visible');
  homePage.classList.remove('hidden');
  document.title = 'The Richest Babylonian — Ancient Wealth, Modern Finance';
  currentPostId = null;
  window.__currentPostId = null;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Comment form ────────────────────────────────────
commentForm.addEventListener('submit', async e => {
  e.preventDefault();
  const name  = document.getElementById('comment-name').value;
  const text  = document.getElementById('comment-text').value;
  const btn   = document.getElementById('comment-submit');

  btn.disabled = true;
  btn.textContent = 'Posting…';

  try {
    if (await submitComment(currentPostId, name, text)) {
      commentForm.reset();
    }
  } finally {
    btn.disabled = false;
    btn.textContent = 'Post Comment';
  }
});

// ─── Nav logo ────────────────────────────────────────
document.getElementById('logo-link').addEventListener('click', e => {
  e.preventDefault();
  goHome();
  renderHome();
});

// ─── Back button ─────────────────────────────────────
backBtn.addEventListener('click', goHome);

// ─── Init ─────────────────────────────────────────────
renderHome();
