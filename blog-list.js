// src/js/blog-list.js

const state = {
    allPosts: [],
    activeTopic: 'all',
    currentPage: 1,
    pageSize: 5,
  };
  
  // ============ RENDER ============
  
  function renderCard(post) {
    return `
      <article class="blog-card">
        <div class="blog-card__image">
          <img src="${post.image}" alt="${post.title}">
        </div>
        <div class="blog-card__body">
          <h2 class="blog-card__title">
            <a href="./blog-detail.html?id=${post.id}">${post.title}</a>
          </h2>
          <p class="blog-card__excerpt">${post.excerpt}</p>
          <a href="./blog-detail.html?id=${post.id}" class="blog-card__readmore">Read More <span aria-hidden="true">&raquo;</span></a>
          <div class="blog-card__info">
            <span class="blog-card__label">${post.label}</span>
            <span class="blog-card__meta">Author <strong>${post.author}</strong></span>
            <span class="blog-card__meta">Date <strong>${post.date}</strong></span>
            <span class="blog-card__meta">Read <strong>${post.duration}</strong></span>
          </div>
        </div>
      </article>
    `;
  }
  
  function renderPosts(posts) {
    const listEl = document.querySelector('.blog-list');
    if (!listEl) return;
  
    if (posts.length === 0) {
      listEl.innerHTML = `<p class="blog-empty">Không tìm thấy bài viết nào.</p>`;
      return;
    }
  
    listEl.innerHTML = posts.map(renderCard).join('');
  }
  
  // ============ FILTER ============
  
  function filterByTopic(posts, topic) {
    if (topic === 'all') return posts;
    return posts.filter(post => post.topic === topic);
  }
  
  function initFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (filterButtons.length === 0) return;
  
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = btn.dataset.topic;
  
        state.activeTopic = topic;
        state.currentPage = 1; // reset về trang 1 khi đổi filter
  
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
  
        updateView();
      });
    });
  }
  
  // ============ PAGINATION (MỚI) ============
  
  function paginate(posts, page, pageSize) {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    return posts.slice(start, end);
  }
  
  function renderPagination(totalItems) {
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    const currentPageEl = document.getElementById('current-page');
    const totalPagesEl = document.getElementById('total-pages');
  
    if (!prevBtn || !nextBtn || !currentPageEl || !totalPagesEl) return;
  
    const totalPages = Math.max(1, Math.ceil(totalItems / state.pageSize));
  
    // Nếu currentPage vượt quá totalPages (VD: đang trang 3 nhưng lọc chỉ còn 1 trang) → kéo về trang cuối hợp lệ
    if (state.currentPage > totalPages) {
      state.currentPage = totalPages;
    }
  
    currentPageEl.textContent = state.currentPage;
    totalPagesEl.textContent = totalPages;
  
    prevBtn.disabled = state.currentPage === 1;
    nextBtn.disabled = state.currentPage === totalPages;
  }
  
  function initPaginationButtons() {
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
  
    if (!prevBtn || !nextBtn) return;
  
    prevBtn.addEventListener('click', () => {
      if (state.currentPage > 1) {
        state.currentPage--;
        updateView();
      }
    });
  
    nextBtn.addEventListener('click', () => {
      const filtered = filterByTopic(state.allPosts, state.activeTopic);
      const totalPages = Math.ceil(filtered.length / state.pageSize);
  
      if (state.currentPage < totalPages) {
        state.currentPage++;
        updateView();
      }
    });
  }
  
  // ============ VIEW ============
  
  function updateView() {
    const filtered = filterByTopic(state.allPosts, state.activeTopic);
    const paged = paginate(filtered, state.currentPage, state.pageSize);
  
    renderPosts(paged);
    renderPagination(filtered.length);
  }
  
  // ============ INIT ============
  
  async function initBlogList() {
    const listEl = document.querySelector('.blog-list');
    if (!listEl) return;
  
    try {
      const res = await fetch('../src/data/posts.json');
      const data = await res.json();
      state.allPosts = data;
  
      initFilterButtons();
      initPaginationButtons();
      updateView();
    } catch (err) {
      console.error('Lỗi tải dữ liệu blog:', err);
      listEl.innerHTML = `<p class="blog-empty">Không thể tải dữ liệu bài viết.</p>`;
    }
  }
  
  initBlogList();