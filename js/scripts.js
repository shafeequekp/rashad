// Initialize AOS animations
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

document.addEventListener('DOMContentLoaded', () => {
    renderProfile();
    renderSkills();
    renderExperience();
    renderEducation();
    renderLanguages();
    setupThemeToggle();
    setupContactForm();
    setupResumeDownload();
    setCurrentYear();
    setupScrollAnimations();
});

function renderProfile() {
    const p = portfolioData.profile;
    
    // Update page title
    document.title = `${p.name} - ${p.title}`;
    
    // Update navbar brand
    document.getElementById('nav-brand-name').textContent = p.name;
    
    // Update hero section
    document.getElementById('hero-name').textContent = p.name;
    document.getElementById('hero-title').textContent = p.title;
    document.getElementById('hero-bio').textContent = p.bio;
    document.getElementById('hero-location').innerHTML = `<i class="fas fa-map-marker-alt me-2"></i>${p.location}`;
    document.getElementById('hero-phone').innerHTML = `<i class="fas fa-phone me-2"></i>${p.phone}`;
    document.getElementById('hero-email').innerHTML = `<i class="fas fa-envelope me-2"></i>${p.email}`;
    
    // Update about section
    document.getElementById('about-bio').textContent = p.bio;
    
    // Update footer
    document.getElementById('footer-name').textContent = p.name;
    
    // Render profile image
    const imgContainer = document.getElementById('hero-image-container');
    imgContainer.innerHTML = `<img src="${p.profileImage}" alt="${p.name}" class="hero-img mb-4">`;
    
    // Render social links in footer
    const socialLinks = document.getElementById('footer-social-links');
    socialLinks.innerHTML = `
        <a href="${p.linkedin}" target="_blank" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
        <a href="mailto:${p.email}" aria-label="Email"><i class="fas fa-envelope"></i></a>
        <a href="tel:${p.phone.replace(/\s+/g, '')}" aria-label="Phone"><i class="fas fa-phone"></i></a>
    `;
}

function renderSkills() {
    const container = document.getElementById('skills-container');
    const categories = [...new Set(portfolioData.skills.map(s => s.category))];
    
    container.innerHTML = categories.map((cat, catIndex) => `
        <div class="col-md-6 col-lg-4 mb-4" data-aos="fade-up" data-aos-delay="${catIndex * 100}">
            <div class="card h-100 p-4">
                <h4 class="mb-4 text-center" style="color: var(--primary-color); font-weight: 700;">
                    <i class="fas fa-layer-group me-2"></i>${cat}
                </h4>
                ${portfolioData.skills.filter(s => s.category === cat).map((skill, index) => `
                    <div class="mb-4">
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <span class="skill-info">
                                <i class="${skill.icon} me-2" style="color: var(--primary-color);"></i>
                                ${skill.name}
                            </span>
                            <span class="proficiency-text">${skill.proficiency}%</span>
                        </div>
                        <div class="progress">
                            <div class="progress-bar" role="progressbar" 
                                 style="width: ${skill.proficiency}%" 
                                 aria-valuenow="${skill.proficiency}" 
                                 aria-valuemin="0" 
                                 aria-valuemax="100">
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function renderExperience() {
    const container = document.getElementById('experience-container');
    
    container.innerHTML = portfolioData.experience.map((exp, index) => `
        <div class="card experience-card mb-4 shadow-lg" data-aos="fade-right" data-aos-delay="${index * 150}">
            <div class="card-body p-4">
                <div class="d-flex justify-content-between align-items-start flex-wrap mb-3">
                    <div>
                        <h5 class="card-title fw-bold m-0 mb-2">${exp.role}</h5>
                        <h6 style="color: var(--primary-color); font-weight: 600; font-size: 1.1rem;">
                            <i class="fas fa-building me-2"></i>${exp.company}
                        </h6>
                    </div>
                    <div class="text-end">
                        <small class="text-muted d-block mb-1">
                            <i class="fas fa-calendar me-1"></i>${exp.period}
                        </small>
                        <small class="text-muted">
                            <i class="fas fa-map-marker-alt me-1"></i>${exp.location}
                        </small>
                    </div>
                </div>
                <p class="card-text opacity-75" style="line-height: 1.8;">${exp.description}</p>
            </div>
        </div>
    `).join('');
}

function renderEducation() {
    const container = document.getElementById('education-container');
    
    container.innerHTML = portfolioData.education.map((edu, index) => `
        <div class="card education-card mb-4 shadow-lg" data-aos="fade-left" data-aos-delay="${index * 150}">
            <div class="card-body p-4">
                <div class="d-flex justify-content-between align-items-start flex-wrap mb-3">
                    <div>
                        <h5 class="card-title fw-bold m-0 mb-2">
                            <i class="fas fa-graduation-cap me-2" style="color: var(--secondary-color);"></i>
                            ${edu.degree}
                        </h5>
                        <h6 style="color: var(--primary-color); font-weight: 600; font-size: 1.1rem;">
                            <i class="fas fa-university me-2"></i>${edu.institution}
                        </h6>
                    </div>
                    <div class="text-end">
                        <small class="text-muted">
                            <i class="fas fa-calendar me-1"></i>${edu.year}
                        </small>
                        ${edu.location ? `
                            <small class="text-muted d-block mt-1">
                                <i class="fas fa-map-marker-alt me-1"></i>${edu.location}
                            </small>
                        ` : ''}
                    </div>
                </div>
                ${edu.description ? `<p class="card-text opacity-75" style="line-height: 1.8;">${edu.description}</p>` : ''}
            </div>
        </div>
    `).join('');
}

function renderLanguages() {
    const container = document.getElementById('languages-container');
    
    container.innerHTML = `
        <div class="row g-4">
            ${portfolioData.languages.map((lang, index) => `
                <div class="col-md-6 col-lg-3" data-aos="zoom-in" data-aos-delay="${index * 100}">
                    <div class="card language-item h-100">
                        <i class="${lang.icon}" style="color: var(--accent-color);"></i>
                        <h5 class="mb-2" style="color: var(--primary-color); font-weight: 700;">${lang.name}</h5>
                        <p class="mb-0 text-muted small">${lang.level}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function setupResumeDownload() {
    const resumeUrl = portfolioData.profile.resumeUrl;
    const resumeDownload = document.getElementById('resume-download');
    const navResume = document.getElementById('nav-resume-download');
    
    // Create download handler function
    const downloadResume = (e) => {
        e.preventDefault();
        
        // Create a temporary anchor element
        const link = document.createElement('a');
        link.href = resumeUrl;
        link.download = 'MUHAMMED_RASHAD_PRO.pdf';
        link.style.display = 'none';
        
        // Add to body, click, and remove
        document.body.appendChild(link);
        link.click();
        
        // Clean up
        setTimeout(() => {
            document.body.removeChild(link);
        }, 100);
        
        // Fallback: if direct download doesn't work, try fetch
        fetch(resumeUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.blob();
            })
            .then(blob => {
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.style.display = 'none';
                a.href = url;
                a.download = 'MUHAMMED_RASHAD_PRO.pdf';
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                setTimeout(() => {
                    if (document.body.contains(a)) {
                        document.body.removeChild(a);
                    }
                }, 100);
            })
            .catch(error => {
                console.error('Error downloading resume:', error);
                // Fallback: open in new tab
                window.open(resumeUrl, '_blank');
            });
    };
    
    // Attach click handlers
    if (resumeDownload) {
        resumeDownload.addEventListener('click', downloadResume);
    }
    if (navResume) {
        navResume.addEventListener('click', downloadResume);
    }
}

function setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
    
    const themeIcon = themeToggle.querySelector('i');
    const body = document.body;
    
    function updateIcon(isLight) {
        if (isLight) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    }
    
    themeToggle.addEventListener('click', () => {
        const isLight = body.classList.toggle('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        updateIcon(isLight);
    });
    
    // Load saved theme
    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        updateIcon(true);
    }
}

function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        const portfolioEmail = portfolioData.profile.email;
        
        const mailtoLink = `mailto:${portfolioEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        window.location.href = mailtoLink;
    });
}

function setCurrentYear() {
    const el = document.getElementById('current-year');
    if (el) el.textContent = new Date().getFullYear();
}

function setupScrollAnimations() {
    // Add scroll-based navbar background change
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(30, 30, 30, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(30, 30, 30, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Active section highlighting in navbar
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}
