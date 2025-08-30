document.addEventListener('DOMContentLoaded', () => {
    // --- ALWAYS ON FEATURES ---
    const particleContainer = document.getElementById('particle-container');
    if (particleContainer) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            const size = Math.random() * 3 + 1;
            particle.style.cssText = `width:${size}px; height:${size}px; left:${Math.random()*100}%; top:${Math.random()*100}%; animation-duration:${Math.random()*15+10}s; animation-delay:-${Math.random()*25}s;`;
            particleContainer.appendChild(particle);
        }
    }

    const faders = document.querySelectorAll('.fade-in-section');
    if (faders.length > 0) {
        const appearOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
        faders.forEach(fader => appearOnScroll.observe(fader));
    }

    // --- PAGE-SPECIFIC FEATURES ---
    const teamTabsContainer = document.getElementById('team-tabs');
    if (teamTabsContainer) {
        const teamTabs = teamTabsContainer.querySelectorAll('.team-tab');
        const contentPanels = document.querySelectorAll('#team-content-container .team-content');
        const activateTab = (tab) => {
            teamTabs.forEach(t => t.classList.remove('active'));
            contentPanels.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            const targetPanel = document.getElementById(tab.dataset.target);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        };
        teamTabsContainer.addEventListener('click', (e) => {
            if (e.target.matches('.team-tab')) {
                activateTab(e.target);
            }
        });
        if (teamTabs.length > 0) {
            activateTab(teamTabs[0]);
        }
    }

    const countersSection = document.getElementById('counters');
    if (countersSection) {
        const counters = countersSection.querySelectorAll('.counter');
        const countUp = () => {
            counters.forEach(counter => {
                const target = +counter.dataset.target;
                const updateCount = () => {
                    const count = +counter.innerText;
                    const increment = target / 200;
                    if (count < target) {
                        counter.innerText = `${Math.ceil(count + increment)}`;
                        setTimeout(updateCount, 1);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            });
        };
        new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    countUp();
                    observer.unobserve(countersSection);
                }
            });
        }, { threshold: 0.5 }).observe(countersSection);
    }

    const projectGrid = document.getElementById('project-grid');
    if (projectGrid) {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        const modal = document.getElementById('project-modal');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active', 'bg-yellow-400', 'text-black'));
                btn.classList.add('active', 'bg-yellow-400', 'text-black');
                const filter = btn.dataset.filter;
                projectCards.forEach(card => card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'block' : 'none');
            });
        });
        if (filterBtns.length > 0) {
            filterBtns[0].click();
        }

        const closeModal = () => modal.classList.add('hidden');
        projectCards.forEach(card => {
            card.querySelector('.view-project-btn').addEventListener('click', () => {
                modal.querySelector('#modal-img').src = card.dataset.image;
                modal.querySelector('#modal-title').textContent = card.dataset.title;
                modal.querySelector('#modal-desc').textContent = card.dataset.desc;
                modal.classList.remove('hidden');
            });
        });
        modal.querySelector('#close-modal-btn').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => (e.target === modal) && closeModal());
    }
    
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            item.querySelector('.faq-question').addEventListener('click', () => {
                const wasActive = item.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                if (!wasActive) {
                    item.classList.add('active');
                }
            });
        });
    }
});
