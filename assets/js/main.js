// GSAP Animation Setup
gsap.registerPlugin(ScrollTrigger);

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const headerNav = document.querySelector('.header-nav');
    const navLinks = document.querySelectorAll('.header-nav a');

    if (mobileMenuToggle && headerNav) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
            headerNav.classList.toggle('is-open');
            document.body.style.overflow = !isExpanded ? 'hidden' : '';
        });

        // 메뉴 링크 클릭 시 메뉴 닫기
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                headerNav.classList.remove('is-open');
                document.body.style.overflow = '';
            });
        });

        // ESC 키로 메뉴 닫기
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && headerNav.classList.contains('is-open')) {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                headerNav.classList.remove('is-open');
                document.body.style.overflow = '';
            }
        });
    }
});

// Hero Section Animations
document.addEventListener('DOMContentLoaded', function() {
    // Animate hero content on load
    const heroTimeline = gsap.timeline();
    
    heroTimeline
        .from('.hero-badge', {
            opacity: 0,
            y: -30,
            duration: 1,
            ease: 'power3.out'
        })
        .from('.hero-title', {
            opacity: 0,
            y: 50,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        }, '-=0.5')
        .from('.hero-subtitle', {
            opacity: 0,
            y: 30,
            duration: 1,
            ease: 'power3.out'
        }, '-=0.5')
        .from('.hero-cta .btn', {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        }, '-=0.3')
        .from('.hero-scroll', {
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        }, '-=0.5');

    // Floating cards animation
    gsap.to('.card-1', {
        x: 50,
        y: -50,
        rotation: 10,
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.card-2', {
        x: -40,
        y: 40,
        rotation: -10,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.card-3', {
        x: 30,
        y: -30,
        rotation: 8,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    // Particle background animation
    gsap.to('.particles', {
        backgroundPosition: '100% 100%',
        duration: 30,
        repeat: -1,
        ease: 'none'
    });

    // Button hover effects with GSAP
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            gsap.to(button, {
                scale: 1.05,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        button.addEventListener('mouseleave', () => {
            gsap.to(button, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });

    // Parallax effect on scroll
    gsap.to('.hero-background', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 100,
        scale: 1.1
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });

    // Features Section Animation
    const featureCards = document.querySelectorAll('.feature-card');
    if (featureCards.length > 0) {
        // 카드 전체 애니메이션
        gsap.fromTo(featureCards, 
            {
                opacity: 0,
                y: 60,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                delay: 0.3, // 시작 지연 추가
                scrollTrigger: {
                    trigger: '.features',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none none'
                }
            }
        );

        // 각 카드 내부 요소 순차 애니메이션 (하나의 timeline으로 통합)
        featureCards.forEach((card, index) => {
            const icon = card.querySelector('.feature-icon');
            const title = card.querySelector('.feature-title');
            const description = card.querySelector('.feature-description');

            // 각 카드의 요소들을 하나의 timeline으로 묶기
            const cardTimeline = gsap.timeline({
                delay: index * 0.2 + 0.3, // 카드 전체 애니메이션과 함께 시작하도록 지연
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });

            if (icon) {
                cardTimeline.fromTo(icon,
                    {
                        opacity: 0,
                        scale: 0,
                        rotation: -180
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        rotation: 0,
                        duration: 0.8,
                        ease: 'back.out(1.7)'
                    }
                );
            }

            if (title) {
                cardTimeline.fromTo(title,
                    {
                        opacity: 0,
                        x: -30
                    },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.6,
                        ease: 'power3.out'
                    },
                    '-=0.4' // 이전 애니메이션과 0.4초 겹치게
                );
            }

            if (description) {
                cardTimeline.fromTo(description,
                    {
                        opacity: 0,
                        y: 20
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: 'power3.out'
                    },
                    '-=0.3' // 이전 애니메이션과 0.3초 겹치게
                );
            }
        });
    }

    // Features Header Animation
    const featuresHeader = document.querySelector('.features-header');
    if (featuresHeader) {
        const titleLight = featuresHeader.querySelector('.features-title-light');
        const titleBold = featuresHeader.querySelector('.features-title-bold');
        const subtitle = featuresHeader.querySelector('.features-subtitle');

        gsap.fromTo(featuresHeader,
            {
                opacity: 0,
                y: 40
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.features',
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );

        if (titleLight) {
            gsap.fromTo(titleLight,
                {
                    opacity: 0,
                    x: -50
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    delay: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.features',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        if (titleBold) {
            gsap.fromTo(titleBold,
                {
                    opacity: 0,
                    x: 50
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    delay: 0.4,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.features',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        if (subtitle) {
            gsap.fromTo(subtitle,
                {
                    opacity: 0,
                    y: 20
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: 0.6,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.features',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }
    }

    // Features Background Animation
    const featuresParticles = document.querySelector('.features-particles');
    if (featuresParticles) {
        gsap.to(featuresParticles, {
            backgroundPosition: '100% 100%',
            duration: 40,
            repeat: -1,
            ease: 'none'
        });
    }

    // Concerns Section Animation
    const concernsTitle = document.querySelector('.concerns-title');
    if (concernsTitle) {
        gsap.fromTo(concernsTitle,
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.concerns',
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    }

    const concernItems = document.querySelectorAll('.concern-item');
    if (concernItems.length > 0) {
        // 전체 체크리스트를 하나의 timeline으로 묶기
        const checklistTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '.concerns-checklist',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

        concernItems.forEach((item, index) => {
            const check = item.querySelector('.concern-check');
            const text = item.querySelector('.concern-text');

            // 초기 상태 설정
            gsap.set(item, {
                opacity: 0,
                x: 60,
                force3D: true
            });

            // 각 아이템을 우측에서 왼쪽으로 순차적으로 등장
            checklistTimeline.to(item, {
                opacity: 1,
                x: 0,
                duration: 0.9,
                ease: 'power2.out',
                force3D: true
            }, index * 0.15);

            if (check) {
                gsap.set(check, {
                    opacity: 0,
                    scale: 0.6,
                    rotation: -45,
                    force3D: true
                });

                checklistTimeline.to(check, {
                    opacity: 1,
                    scale: 1,
                    rotation: 0,
                    duration: 0.7,
                    ease: 'back.out(1.2)',
                    force3D: true
                }, index * 0.15 + 0.1);
            }

            if (text) {
                gsap.set(text, {
                    opacity: 0,
                    x: 15,
                    force3D: true
                });

                checklistTimeline.to(text, {
                    opacity: 1,
                    x: 0,
                    duration: 0.7,
                    ease: 'power2.out',
                    force3D: true
                }, index * 0.15 + 0.15);
            }
        });
    }

    const concernsCta = document.querySelector('.concerns-cta');
    if (concernsCta) {
        gsap.fromTo(concernsCta,
            {
                opacity: 0,
                y: 20
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.concerns-footer',
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    }

    // Concerns Background Animation
    const concernsParticles = document.querySelector('.concerns-particles');
    if (concernsParticles) {
        gsap.to(concernsParticles, {
            backgroundPosition: '100% 100%',
            duration: 50,
            repeat: -1,
            ease: 'none'
        });
    }

    // Testimonials Section Animation
    const testimonialsTitle = document.querySelector('.testimonials-title');
    if (testimonialsTitle) {
        const titleLight = document.querySelector('.testimonials-title-light');
        const titleBold = document.querySelector('.testimonials-title-bold');
        const subtitle = document.querySelector('.testimonials-subtitle');

        gsap.fromTo(testimonialsTitle,
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.testimonials',
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );

        if (titleLight) {
            gsap.fromTo(titleLight,
                {
                    opacity: 0,
                    x: -50
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    delay: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.testimonials',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        if (titleBold) {
            gsap.fromTo(titleBold,
                {
                    opacity: 0,
                    x: 50
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    delay: 0.4,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.testimonials',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        if (subtitle) {
            gsap.fromTo(subtitle,
                {
                    opacity: 0,
                    y: 20
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: 0.6,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.testimonials',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }
    }

    // Testimonials Swiper Initialization
    const testimonialsSwiper = document.querySelector('.testimonials-swiper');
    if (testimonialsSwiper) {
        const swiper = new Swiper('.testimonials-swiper', {
            slidesPerView: 'auto',
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 1000,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
            },
            speed: 800,
            allowTouchMove: true,
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
            },
        });

        // 후기 섹션이 화면에 등장했을 때 autoplay 시작
        if (window.gsap && window.ScrollTrigger && swiper.autoplay) {
            // 초기에는 정지 상태로 두기
            swiper.autoplay.stop();

            window.ScrollTrigger.create({
                trigger: '.testimonials',
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    // 섹션 진입 시 바로 한 슬라이드 이동 후 autoplay 시작
                    swiper.slideNext(0);
                    swiper.autoplay.start();
                }
            });
        }
    }

    // Testimonials Background Animation
    const testimonialsParticles = document.querySelector('.testimonials-particles');
    if (testimonialsParticles) {
        gsap.to(testimonialsParticles, {
            backgroundPosition: '100% 100%',
            duration: 50,
            repeat: -1,
            ease: 'none'
        });
    }

    // Contact / Inquiry Section
    const contactSection = document.querySelector('.contact-section');
    const contactForm = document.querySelector('#contact-form');
    const privacyCheckbox = document.querySelector('#privacy-consent');
    const consentError = document.querySelector('.contact-consent-error');
    const privacyModal = document.querySelector('#privacy-modal');
    const privacyDetailButtons = document.querySelectorAll('.contact-privacy-detail');
    const privacyModalCloseEls = document.querySelectorAll('.privacy-modal-close, .privacy-modal-close-btn');

    if (contactSection) {
        const contactHeader = contactSection.querySelector('.contact-header');
        const contactFormWrapper = contactSection.querySelector('.contact-form');

        if (contactHeader) {
            gsap.fromTo(contactHeader,
                {
                    opacity: 0,
                    y: 30
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.contact-section',
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }

        if (contactFormWrapper) {
            gsap.fromTo(contactFormWrapper,
                {
                    opacity: 0,
                    y: 40
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    delay: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.contact-section',
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            );
        }
    }

    // 개인정보 동의 모달 열기
    if (privacyModal && privacyDetailButtons.length > 0) {
        const openModal = () => {
            privacyModal.classList.add('is-open');
            privacyModal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');
        };

        const closeModal = () => {
            privacyModal.classList.remove('is-open');
            privacyModal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
        };

        privacyDetailButtons.forEach((btn) => {
            btn.addEventListener('click', openModal);
        });

        privacyModalCloseEls.forEach((el) => {
            el.addEventListener('click', closeModal);
        });

        privacyModal.addEventListener('click', (event) => {
            if (event.target === privacyModal) {
                closeModal();
            }
        });
    }

    // 문의 폼 유효성 검사 및 개인정보 동의 체크 확인
    if (contactForm) {
        const nameInput = document.querySelector('#contact-name');
        const emailInput = document.querySelector('#contact-email');
        const phoneInput = document.querySelector('#contact-phone');
        const topicSelect = document.querySelector('#contact-topic');
        const messageTextarea = document.querySelector('#contact-message');

        const clearFieldErrors = () => {
            const fields = contactForm.querySelectorAll('.form-field');
            fields.forEach((field) => {
                field.classList.remove('has-error');
                const errorEl = field.querySelector('.form-field-error');
                if (errorEl) {
                    errorEl.textContent = '';
                    errorEl.classList.remove('is-visible');
                }
            });
            if (consentError) {
                consentError.classList.remove('is-visible');
            }
        };

        const showFieldError = (inputEl, message) => {
            if (!inputEl) return;
            const field = inputEl.closest('.form-field');
            if (!field) return;
            field.classList.add('has-error');
            const errorEl = field.querySelector('.form-field-error');
            if (errorEl) {
                errorEl.textContent = message;
                errorEl.classList.add('is-visible');
            }
        };

        if (privacyCheckbox && consentError) {
            privacyCheckbox.addEventListener('change', () => {
                if (privacyCheckbox.checked) {
                    consentError.classList.remove('is-visible');
                }
            });
        }

        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            clearFieldErrors();

            let isValid = true;

            if (!nameInput || !nameInput.value.trim()) {
                isValid = false;
                showFieldError(nameInput, '이름을 입력해주세요.');
            }

            if (!emailInput || !emailInput.value.trim()) {
                isValid = false;
                showFieldError(emailInput, '이메일을 입력해주세요.');
            } else if (!emailInput.validity.valid) {
                isValid = false;
                showFieldError(emailInput, '올바른 이메일 주소를 입력해주세요.');
            }

            if (!phoneInput || !phoneInput.value.trim()) {
                isValid = false;
                showFieldError(phoneInput, '연락처를 입력해주세요.');
            }

            if (!topicSelect || !topicSelect.value) {
                isValid = false;
                showFieldError(topicSelect, '관심 자격증 / 과정을 선택해주세요.');
            }

            if (!messageTextarea || !messageTextarea.value.trim()) {
                isValid = false;
                showFieldError(messageTextarea, '문의 내용을 입력해주세요.');
            }

            if (!privacyCheckbox || !privacyCheckbox.checked) {
                isValid = false;
                if (consentError) {
                    consentError.classList.add('is-visible');
                }
            }

            if (!isValid) {
                const firstErrorInput = contactForm.querySelector('.form-field.has-error input, .form-field.has-error select, .form-field.has-error textarea');
                if (firstErrorInput) {
                    firstErrorInput.focus();
                } else if (privacyCheckbox) {
                    privacyCheckbox.focus();
                }
                return;
            }

            // 실제 전송 대신 안내 메시지
            alert('문의가 정상적으로 접수되었습니다. 빠른 시일 내에 연락드리겠습니다.');
            contactForm.reset();
        });
    }

    // CTA Section Animation
    const ctaTitle = document.querySelector('.cta-title');
    const ctaSubtitle = document.querySelector('.cta-subtitle');
    const ctaButton = document.querySelector('.cta-button-wrapper .btn');

    if (ctaTitle) {
        gsap.fromTo(ctaTitle,
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.cta-section',
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            }
        );
    }

    if (ctaSubtitle) {
        gsap.fromTo(ctaSubtitle,
            {
                opacity: 0,
                y: 20
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.cta-section',
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            }
        );
    }

    if (ctaButton) {
        gsap.fromTo(ctaButton,
            {
                opacity: 0,
                scale: 0.9,
                y: 20
            },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.8,
                delay: 0.4,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                    trigger: '.cta-section',
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                }
            }
        );
    }

    // CTA Background Animation
    const ctaParticles = document.querySelector('.cta-particles');
    if (ctaParticles) {
        gsap.to(ctaParticles, {
            backgroundPosition: '100% 100%',
            duration: 50,
            repeat: -1,
            ease: 'none'
        });
    }
});

