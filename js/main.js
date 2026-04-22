// 哈尼族文化公益网站 - 交互脚本

document.addEventListener('DOMContentLoaded', function() {
  // ===== 轮播图 =====
  const bannerSlides = document.getElementById('bannerSlides');
  const bannerDots = document.querySelectorAll('.banner-dot');
  const bannerPrev = document.getElementById('bannerPrev');
  const bannerNext = document.getElementById('bannerNext');
  
  let currentSlide = 0;
  const totalSlides = bannerDots.length;
  let autoPlayInterval;

  function goToSlide(index) {
    currentSlide = index;
    if (currentSlide >= totalSlides) currentSlide = 0;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    
    if (bannerSlides) {
      bannerSlides.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    bannerDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  // 自动播放
  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  // 事件绑定
  if (bannerNext) bannerNext.addEventListener('click', () => { nextSlide(); stopAutoPlay(); startAutoPlay(); });
  if (bannerPrev) bannerPrev.addEventListener('click', () => { prevSlide(); stopAutoPlay(); startAutoPlay(); });
  
  bannerDots.forEach((dot, index) => {
    dot.addEventListener('click', () => { goToSlide(index); stopAutoPlay(); startAutoPlay(); });
  });

  // 鼠标悬停暂停
  const banner = document.querySelector('.banner');
  if (banner) {
    banner.addEventListener('mouseenter', stopAutoPlay);
    banner.addEventListener('mouseleave', startAutoPlay);
  }

  startAutoPlay();


  // ===== 移动端导航 =====
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function() {
      mainNav.classList.toggle('active');
      this.classList.toggle('active');
    });

    // 点击导航链接后关闭菜单
    const navLinks = mainNav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        menuToggle.classList.remove('active');
      });
    });
  }


  // ===== 返回顶部 =====
  const backToTop = document.getElementById('backToTop');
  
  function toggleBackToTop() {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  if (backToTop) {
    window.addEventListener('scroll', toggleBackToTop);
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // ===== 资料库上传弹窗 =====
  const uploadBtn = document.getElementById('uploadBtn');
  const uploadModal = document.getElementById('uploadModal');
  const closeModal = document.getElementById('closeModal');
  const uploadForm = document.getElementById('uploadForm');
  const successModal = document.getElementById('successModal');
  const closeSuccess = document.getElementById('closeSuccess');

  if (uploadBtn && uploadModal) {
    uploadBtn.addEventListener('click', () => {
      uploadModal.classList.add('active');
    });
  }

  if (closeModal && uploadModal) {
    closeModal.addEventListener('click', () => {
      uploadModal.classList.remove('active');
    });

    // 点击遮罩关闭
    uploadModal.addEventListener('click', (e) => {
      if (e.target === uploadModal) {
        uploadModal.classList.remove('active');
      }
    });
  }

  if (uploadForm) {
    uploadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // 关闭上传弹窗
      if (uploadModal) {
        uploadModal.classList.remove('active');
      }
      
      // 显示成功提示
      if (successModal) {
        successModal.classList.add('active');
      }
      
      // 重置表单
      uploadForm.reset();
    });
  }

  if (closeSuccess && successModal) {
    closeSuccess.addEventListener('click', () => {
      successModal.classList.remove('active');
    });

    // 点击遮罩关闭
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('active');
      }
    });
  }


  // ===== 滚动动画 =====
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.entry-card, .featured-card, .article-card, .charity-card');
    
    elements.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      if (rect.top < windowHeight - 100) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  };

  // 初始化动画元素
  const animatedElements = document.querySelectorAll('.entry-card, .featured-card, .article-card, .charity-card');
  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.6s ease, transform 0.6s ease`;
    el.style.transitionDelay = `${index * 0.1}s`;
  });

  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // 初始检查


  // ===== 平滑滚动 =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });


  // ===== 窗口大小变化时重置移动端菜单 =====
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mainNav) {
      mainNav.classList.remove('active');
      if (menuToggle) menuToggle.classList.remove('active');
    }
  });
});