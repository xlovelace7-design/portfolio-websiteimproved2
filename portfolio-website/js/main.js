// Main application functionality
class PortfolioApp {
    constructor() {
        this.skillsData = [
            {
                icon: 'fab fa-html5',
                title: 'Front-End',
                description: 'HTML, CSS, JavaScript, Responsive Design'
            },
            {
                icon: 'fas fa-code',
                title: 'Development',
                description: 'Web Development, UI/UX Principles'
            },
            {
                icon: 'fas fa-robot',
                title: 'AI & Technology',
                description: 'Artificial Intelligence, Machine Learning Concepts'
            },
            {
                icon: 'fas fa-graduation-cap',
                title: 'Education',
                description: 'Information Technology Degree from Kean University'
            }
        ];

        this.init();
    }

    init() {
        this.renderSkills();
        this.setupResumeDownload();
        this.setupAnimations();
    }

    renderSkills() {
        const skillsContainer = document.getElementById('skills-container');
        skillsContainer.innerHTML = this.skillsData.map(skill => `
            <div class="skill-card">
                <div class="skill-icon">
                    <i class="${skill.icon}"></i>
                </div>
                <h3>${skill.title}</h3>
                <p>${skill.description}</p>
            </div>
        `).join('');
    }

    setupResumeDownload() {
        const downloadBtn = document.querySelector('.download-btn');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', (e) => {
                // Optional: Add download tracking here
                console.log('Resume download initiated');
                
                // Optional: Add a success message
                setTimeout(() => {
                    alert('Resume download started! Thank you for your interest.');
                }, 500);
            });
        }
    }

    setupAnimations() {
        // Add scroll animations
        this.setupScrollAnimations();
        
        // Add loading animation
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
        });
    }

    setupScrollAnimations() {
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

        // Observe elements for animation
        document.querySelectorAll('.skill-card, .resume-card').forEach(el => {
            observer.observe(el);
        });
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});