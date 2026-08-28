// src/js/blog-detail.js

// ============ HELPERS ============

function formatMetaBar(post) {
    return `
      <span class="blog-card__meta">Author <strong>${post.author}</strong></span>
      <span class="blog-card__meta">Date <strong>${post.date}</strong></span>
      <span class="blog-card__meta">Read <strong>${post.duration}</strong></span>
    `;
  }
  
  // ============ RELATED POSTS (YOU MIGHT ALSO LIKE) ============
  
  function getRelatedPosts(allPosts, currentPost, limit = 3) {
    // Ưu tiên bài cùng topic, loại trừ chính bài đang xem
    const sameTopic = allPosts.filter(
      (p) => p.id !== currentPost.id && p.topic === currentPost.topic
    );
  
    if (sameTopic.length >= limit) {
      return sameTopic.slice(0, limit);
    }
  
    // Không đủ bài cùng topic → lấy thêm bài khác topic cho đủ số lượng
    const others = allPosts.filter(
      (p) => p.id !== currentPost.id && p.topic !== currentPost.topic
    );
  
    return [...sameTopic, ...others].slice(0, limit);
  }
  
  function renderRelatedCard(post) {
    return `
      <article class="related-card">
        <div class="related-card__image">
          <img src="${post.image}" alt="${post.title}">
        </div>
        <div class="related-card__body">
          <h3 class="related-card__title">
            <a href="./blog-detail.html?id=${post.id}">${post.title}</a>
          </h3>
          <p class="related-card__excerpt">${post.excerpt}</p>
          <a href="./blog-detail.html?id=${post.id}" class="related-card__readmore">Read More <span aria-hidden="true">&raquo;</span></a>
          <div class="related-card__info">
            <span class="blog-card__label">${post.label}</span>
            ${formatMetaBar(post)}
          </div>
        </div>
      </article>
    `;
  }
  
  function renderRelatedPosts(allPosts, currentPost) {
    const relatedListEl = document.querySelector('.related-list');
    const relatedTitleEl = document.querySelector('.blog-module-title');
    if (!relatedListEl) return;
  
    const related = getRelatedPosts(allPosts, currentPost);
  
    if (related.length === 0) {
      relatedListEl.hidden = true;
      if (relatedTitleEl) relatedTitleEl.hidden = true;
      return;
    }
  
    relatedListEl.innerHTML = related.map(renderRelatedCard).join('');
  }
  
  // ============ RENDER BÀI VIẾT CHÍNH ============
  
  function renderPostDetail(post) {
    const detailEl = document.querySelector('.blog-detail');
    const titleEl = document.querySelector('.blog-detail__title');
    const imageEl = document.querySelector('.blog-detail__image img');
    const contentEl = document.querySelector('.blog-detail__content');
    const labelEl = document.querySelector('.blog-detail__label');
    const remarkTextEls = document.querySelectorAll('.blog-detail__remark-text');
  
    if (detailEl) detailEl.dataset.postId = post.id;
    if (titleEl) titleEl.textContent = post.title;
  
    if (imageEl) {
      imageEl.src = post.image;
      imageEl.alt = post.title;
    }
  
    if (contentEl) contentEl.innerHTML = post.content;
  
    // posts.json chỉ có 1 field "label" (không phải mảng tag) → render 1 pill duy nhất
    if (labelEl) {
      labelEl.innerHTML = `<span class="blog-card__label">${post.label}</span>`;
    }
  
    // Có 2 khối .blog-detail__remark-text (bar trên + bar dưới) → đổ giống nhau cho cả 2
    remarkTextEls.forEach((el) => {
      el.innerHTML = formatMetaBar(post);
    });
  
    document.title = `${post.title} - Blog`;
  }
  
  // ============ NOT FOUND ============
  
  function showNotFound() {
    const bodyEl = document.querySelector('.blog-detail__body');
    const notFoundEl = document.querySelector('.blog-detail__not-found');
    const relatedListEl = document.querySelector('.related-list');
    const relatedTitleEl = document.querySelector('.blog-module-title');
  
    if (bodyEl) bodyEl.hidden = true;
    if (notFoundEl) notFoundEl.hidden = false;
  
    // Không có bài viết hợp lệ → cũng ẩn luôn khối "You Might Also Like" bên dưới
    if (relatedListEl) relatedListEl.hidden = true;
    if (relatedTitleEl) relatedTitleEl.hidden = true;
  }
  
  // ============ INIT ============
  
  async function initBlogDetail() {
    const detailEl = document.querySelector('.blog-detail');
    if (!detailEl) return; // an toàn — chỉ chạy đúng trang blog-detail.html
  
    const params = new URLSearchParams(window.location.search);
    const postId = params.get('id');
  
    if (!postId) {
      showNotFound();
      return;
    }
  
    try {
      const res = await fetch('../src/data/posts.json');
      const posts = await res.json();
      const post = posts.find((p) => p.id === postId);
  
      if (!post) {
        showNotFound();
        return;
      }
  
      renderPostDetail(post);
      renderRelatedPosts(posts, post);
    } catch (err) {
      console.error('Lỗi tải bài viết:', err);
      showNotFound();
    }
  }
  
  initBlogDetail();