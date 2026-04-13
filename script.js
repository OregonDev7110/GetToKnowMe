// Portfolio data
const portfolioData = {
    skills: [
        // {
        //     name: 'JavaScript',
        //     level: 'Beginner',
        //     description: ''
        // },

        // {
        //     name: 'React',
        //     level: 'Unknown',
        //     description: ''
        // },

        // {
        //     name: 'Python',
        //     level: 'Beginner',
        //     description: ''
        // },

        {
            name: 'HTML/CSS',
            level: 'Beginner',
            description: 'Responsive design, animations, preprocessors, accessibility'
        },

        // {
        //     name: 'Node.js',
        //     level: 'Beginner',
        //     description: ''
        // },

        {
            name: 'SQL',
            level: 'Beginner',
            description: 'MySQL, database design'
        },

        // {
        //     name: 'Git',
        //     level: 'Beginner',
        //     description: ''
        // },

        // {
        //     name: 'REST APIs',
        //     level: 'Unknown',
        //     description: ''
        // }
    ],
    experience: [
        {
            position: 'Logistics Technician',
            company: 'Milestone Technoligies @Meta',
            date: '2025 - Present',
            description: 'Responsible for managing inventory and logistics operations. Collaborated with cross-functional teams to optimize supply chain processes and ensure timely delivery of products.'
        },
        {
            position: 'Retail Warehouser',
            company: 'Wilco Farm Stores',
            date: '2023 - 2024',
            description: 'Handled inventory management, order fulfillment, and customer service. Worked in a fast-paced environment to ensure efficient warehouse operations and maintain high levels of customer satisfaction.'
        }
    ],
    education: [
        {
            degree: 'Associates of Applied Science in Computer Science',
            school: 'Central Oregon Community College',
            date: '2023 - 2026',
            description: 'GPA: 3.7 | Relevant Coursework: Data Structures, Cyber-Security, Web Development, Database Systems'
        },
        {
            degree: 'High School Diploma',
            school: 'Redmond Prociency Academy',
            date: '2018 - 2022',
            description: 'No relevant coursework, but I did learn a lot about myself and how to work with others. I also developed a strong work ethic and a passion for learning new things.'
        }
    ]
};

// DOM elements
const skillsGrid = document.getElementById('skillsGrid');
const experienceTimeline = document.getElementById('experienceTimeline');
const educationTimeline = document.getElementById('educationTimeline');

// Initialize the portfolio
function initPortfolio() {
    loadSkills();
    loadExperience();
    loadEducation();
    setupSmoothScrolling();
    setupScrollAnimations();
}

// Load skills section
function loadSkills() {
    if (!skillsGrid) return;

    const skillsHTML = portfolioData.skills.map(skill => `
        <div class="skill-card">
            <h3>${skill.name}</h3>
            <p class="skill-level">${skill.level}</p>
            <p>${skill.description}</p>
        </div>
    `).join('');

    skillsGrid.innerHTML = skillsHTML;
}

// Load experience timeline
function loadExperience() {
    if (!experienceTimeline) return;

    const experienceHTML = portfolioData.experience.map(exp => `
        <div class="timeline-item">
            <h3>${exp.position}</h3>
            <p class="company">${exp.company}</p>
            <p class="date">${exp.date}</p>
            <p>${exp.description}</p>
        </div>
    `).join('');

    experienceTimeline.innerHTML = experienceHTML;
}

// Load education timeline
function loadEducation() {
    if (!educationTimeline) return;

    const educationHTML = portfolioData.education.map(edu => `
        <div class="timeline-item">
            <h3>${edu.degree}</h3>
            <p class="school">${edu.school}</p>
            <p class="date">${edu.date}</p>
            <p>${edu.description}</p>
        </div>
    `).join('');

    educationTimeline.innerHTML = educationHTML;
}

// Smooth scrolling for navigation
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const sections = document.querySelectorAll('section');
    const cards = document.querySelectorAll('.skill-card, .timeline-item, .contact-item');

    sections.forEach(section => observer.observe(section));
    cards.forEach(card => observer.observe(card));
}

// Header background change on scroll
function setupHeaderScroll() {
    const header = document.querySelector('header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScrollY = currentScrollY;
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initPortfolio();
    setupHeaderScroll();
});

// Performance optimization - throttle scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(() => {
            // Any scroll-based updates can go here
            scrollTimeout = null;
        }, 16); // ~60fps
    }
});