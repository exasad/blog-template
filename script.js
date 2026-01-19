/* =============================================
   BlogSphere - Modern Blog Template
   JavaScript Functionality
   ============================================= */

document.addEventListener('DOMContentLoaded', function() {

    // =============================================
    // Back to Top Button
    // =============================================
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // =============================================
    // Reading Progress Bar
    // =============================================
    const readingProgress = document.getElementById('readingProgress');

    if (readingProgress) {
        window.addEventListener('scroll', function() {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrolled = window.scrollY;
            const progress = (scrolled / documentHeight) * 100;
            readingProgress.style.width = progress + '%';
        });
    }

    // =============================================
    // Bookmark Button Toggle
    // =============================================
    const bookmarkBtns = document.querySelectorAll('.bookmark-btn');

    bookmarkBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const icon = this.querySelector('i');

            if (icon.classList.contains('bi-bookmark')) {
                icon.classList.remove('bi-bookmark');
                icon.classList.add('bi-bookmark-fill', 'text-primary');
                showToast('Post saved to bookmarks!');
            } else {
                icon.classList.remove('bi-bookmark-fill', 'text-primary');
                icon.classList.add('bi-bookmark');
                showToast('Post removed from bookmarks');
            }
        });
    });

    // =============================================
    // Like Button Toggle
    // =============================================
    const likeBtns = document.querySelectorAll('.like-btn');

    likeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const countSpan = this.querySelector('.badge');
            let count = parseInt(countSpan.textContent.replace(/,/g, ''));

            if (icon.classList.contains('bi-heart')) {
                icon.classList.remove('bi-heart');
                icon.classList.add('bi-heart-fill');
                this.classList.add('btn-danger');
                this.classList.remove('btn-outline-danger');
                count++;
                showToast('Post liked!');
            } else {
                icon.classList.remove('bi-heart-fill');
                icon.classList.add('bi-heart');
                this.classList.remove('btn-danger');
                this.classList.add('btn-outline-danger');
                count--;
            }

            countSpan.textContent = count.toLocaleString();
        });
    });

    // =============================================
    // Smooth Scroll for Anchor Links
    // =============================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =============================================
    // Navbar Scroll Effect
    // =============================================
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow');
            } else {
                navbar.classList.remove('shadow');
            }
        });
    }

    // =============================================
    // Image Lazy Loading
    // =============================================
    const lazyImages = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('fade-in-up');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(function(img) {
            imageObserver.observe(img);
        });
    }

    // =============================================
    // Search Form Handler
    // =============================================
    const searchForms = document.querySelectorAll('.search-form');

    searchForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = this.querySelector('input[type="search"]');
            const searchTerm = searchInput.value.trim();

            if (searchTerm) {
                showToast(`Searching for: "${searchTerm}"`);
                // In a real application, redirect to search results page
                // window.location.href = `search.html?q=${encodeURIComponent(searchTerm)}`;
            }
        });
    });

    // =============================================
    // Newsletter Form Handler
    // =============================================
    const newsletterForms = document.querySelectorAll('.newsletter-section form, .sidebar-widget form');

    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();

            if (email && isValidEmail(email)) {
                showToast('Thank you for subscribing!');
                emailInput.value = '';
            } else {
                showToast('Please enter a valid email address', 'error');
            }
        });
    });

    // =============================================
    // Comment Form Handler
    // =============================================
    const commentForm = document.querySelector('.comment-form');

    if (commentForm) {
        const submitBtn = commentForm.querySelector('button[type="submit"], .btn-primary');
        const textarea = commentForm.querySelector('textarea');

        if (submitBtn) {
            submitBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const comment = textarea.value.trim();

                if (comment) {
                    showToast('Comment posted successfully!');
                    textarea.value = '';
                } else {
                    showToast('Please write a comment first', 'error');
                }
            });
        }
    }

    // =============================================
    // Share Buttons Handler
    // =============================================
    const shareButtons = document.querySelectorAll('.dropdown-item[href="#"]');

    shareButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.textContent.trim();
            const pageUrl = window.location.href;
            const pageTitle = document.title;

            let shareUrl = '';

            switch(platform.toLowerCase()) {
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(pageTitle)}`;
                    break;
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
                    break;
                case 'linkedin':
                    shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(pageUrl)}&title=${encodeURIComponent(pageTitle)}`;
                    break;
                case 'copy link':
                    navigator.clipboard.writeText(pageUrl).then(function() {
                        showToast('Link copied to clipboard!');
                    });
                    return;
            }

            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });

    // =============================================
    // Follow Button Handler
    // =============================================
    const followBtns = document.querySelectorAll('.btn-primary:contains("Follow"), [class*="follow"]');

    document.querySelectorAll('.btn').forEach(btn => {
        if (btn.textContent.includes('Follow') && !btn.textContent.includes('Following')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();

                if (this.textContent.includes('Following')) {
                    this.textContent = 'Follow';
                    this.classList.remove('btn-primary');
                    this.classList.add('btn-outline-primary');
                    showToast('Unfollowed successfully');
                } else {
                    this.innerHTML = '<i class="bi bi-check-lg me-1"></i>Following';
                    this.classList.remove('btn-outline-primary');
                    this.classList.add('btn-primary');
                    showToast('Following successfully!');
                }
            });
        }
    });

    // =============================================
    // Load More Button Handler
    // =============================================
    const loadMoreBtns = document.querySelectorAll('button:contains("Load More")');

    document.querySelectorAll('.btn').forEach(btn => {
        if (btn.textContent.includes('Load More')) {
            btn.addEventListener('click', function() {
                const originalText = this.innerHTML;
                this.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
                this.disabled = true;

                // Simulate loading delay
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                    showToast('More content loaded!');
                }, 1500);
            });
        }
    });

    // =============================================
    // View Toggle (Grid/List)
    // =============================================
    const viewToggleBtns = document.querySelectorAll('.btn-group [title="Grid View"], .btn-group [title="List View"]');

    viewToggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewToggleBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const viewType = this.getAttribute('title').includes('Grid') ? 'grid' : 'list';
            showToast(`Switched to ${viewType} view`);
        });
    });

    // =============================================
    // Card Hover Animation
    // =============================================
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // =============================================
    // Utility Functions
    // =============================================

    // Email Validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Toast Notification
    function showToast(message, type = 'success') {
        // Remove existing toast
        const existingToast = document.querySelector('.custom-toast');
        if (existingToast) {
            existingToast.remove();
        }

        // Create toast element
        const toast = document.createElement('div');
        toast.className = `custom-toast alert alert-${type === 'success' ? 'success' : 'danger'} position-fixed`;
        toast.style.cssText = `
            bottom: 20px;
            right: 20px;
            z-index: 9999;
            min-width: 250px;
            animation: slideIn 0.3s ease;
            box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
        `;
        toast.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>
                <span>${message}</span>
                <button type="button" class="btn-close ms-auto" aria-label="Close"></button>
            </div>
        `;

        // Add animation style
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(toast);

        // Close button handler
        toast.querySelector('.btn-close').addEventListener('click', function() {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        });

        // Auto remove after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => toast.remove(), 300);
            }
        }, 3000);
    }

    // =============================================
    // Initialize Tooltips and Popovers
    // =============================================
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el));

    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
    popoverTriggerList.forEach(el => new bootstrap.Popover(el));

    // =============================================
    // Print Article
    // =============================================
    const printBtn = document.querySelector('[data-action="print"]');
    if (printBtn) {
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }

    // =============================================
    // Estimated Reading Time Calculator
    // =============================================
    function calculateReadingTime() {
        const article = document.querySelector('.article-body');
        if (article) {
            const text = article.textContent;
            const wordCount = text.split(/\s+/).length;
            const readingTime = Math.ceil(wordCount / 200); // Average reading speed
            return readingTime;
        }
        return 0;
    }

    // =============================================
    // Table of Contents Highlight
    // =============================================
    const tocLinks = document.querySelectorAll('.toc-list a');
    const sections = document.querySelectorAll('.article-body h2[id]');

    if (tocLinks.length > 0 && sections.length > 0) {
        window.addEventListener('scroll', function() {
            let current = '';
            const navHeight = document.querySelector('.navbar').offsetHeight;

            sections.forEach(section => {
                const sectionTop = section.offsetTop - navHeight - 100;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            tocLinks.forEach(link => {
                link.classList.remove('active', 'fw-bold', 'text-primary');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active', 'fw-bold', 'text-primary');
                }
            });
        });
    }

    console.log('BlogSphere initialized successfully!');
});
