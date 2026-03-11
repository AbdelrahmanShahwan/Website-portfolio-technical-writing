/* ========================================
   JAVASCRIPT - DATA SCIENCE PORTFOLIO
   ======================================== */

// ========================================
// PARTICLE BACKGROUND ANIMATION
// ========================================
class ParticleBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.maxParticles = 100;
        
        this.resizeCanvas();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.5 + 0.1,
                color: this.getRandomColor()
            });
        }
    }
    
    getRandomColor() {
        const colors = ['#00d9ff', '#ff006e', '#ffbe0b', '#06ffa5', '#b500ff'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            this.ctx.fillStyle = particle.color;
            this.ctx.globalAlpha = particle.opacity;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Draw connections
            for (let j = index + 1; j < this.particles.length; j++) {
                const other = this.particles[j];
                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    this.ctx.strokeStyle = particle.color;
                    this.ctx.globalAlpha = (1 - distance / 100) * 0.1;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(other.x, other.y);
                    this.ctx.stroke();
                }
            }
        });
        
        this.ctx.globalAlpha = 1;
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize particles
const particleBackground = new ParticleBackground('particle-canvas');

// ========================================
// TYPING EFFECT
// ========================================
function typeEffect(elementId, text, speed = 50) {
    const element = document.getElementById(elementId);
    element.innerHTML = '';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Start typing effect on page load
window.addEventListener('load', () => {
    typeEffect('typing-effect', 'import ml_models\nmodel.train(data)', 60);
});

// ========================================
// SMOOTH SCROLL NAVIGATION
// ========================================
function scrollTo(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Close nav links to sections smoothly
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        scrollTo(targetId);
    });
});

// ========================================
// CHART.JS INITIALIZATION
// ========================================

// Training Curve Chart
const trainingCtx = document.getElementById('training-chart');
if (trainingCtx) {
    new Chart(trainingCtx, {
        type: 'line',
        data: {
            labels: ['Epoch 1', 'Epoch 5', 'Epoch 10', 'Epoch 15', 'Epoch 20'],
            datasets: [{
                label: 'Training Accuracy',
                data: [0.72, 0.82, 0.88, 0.91, 0.94],
                borderColor: '#00d9ff',
                backgroundColor: 'rgba(0, 217, 255, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#ff006e',
                pointBorderColor: '#00d9ff',
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#b0b8d4',
                        font: { size: 12 }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 1,
                    grid: { color: 'rgba(0, 217, 255, 0.1)' },
                    ticks: { color: '#7a8299' }
                },
                x: {
                    grid: { color: 'rgba(0, 217, 255, 0.1)' },
                    ticks: { color: '#7a8299' }
                }
            }
        }
    });
}

// Radar Chart (Skills)
const radarCtx = document.getElementById('radar-chart');
if (radarCtx) {
    new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: ['Python', 'ML', 'Deep Learning', 'Statistics', 'Data Viz', 'SQL', 'Web Dev'],
            datasets: [{
                label: 'Skill Level',
                data: [95, 90, 85, 88, 92, 87, 80],
                borderColor: '#00d9ff',
                backgroundColor: 'rgba(0, 217, 255, 0.1)',
                borderWidth: 2,
                pointBackgroundColor: '#ff006e',
                pointBorderColor: '#00d9ff',
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#b0b8d4' }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(0, 217, 255, 0.1)' },
                    ticks: { color: '#7a8299', stepSize: 20 }
                }
            }
        }
    });
}

// Project Mini Charts
const projectCharts = [
    {
        canvasId: 'project-chart-1',
        type: 'doughnut',
        label: 'Sentiment Classes',
        data: [94.2, 3.1, 2.7],
        labels: ['Positive', 'Neutral', 'Negative']
    },
    {
        canvasId: 'project-chart-2',
        type: 'line',
        label: 'Forecast Accuracy',
        data: [88, 90, 89, 92, 91],
        labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5']
    },
    {
        canvasId: 'project-chart-3',
        type: 'bar',
        label: 'Feature Importance',
        data: [88, 76, 65, 72],
        labels: ['GPA', 'Attendance', 'Engagement', 'Prior Score']
    }
];

projectCharts.forEach(chartConfig => {
    const canvas = document.getElementById(chartConfig.canvasId);
    if (canvas) {
        let chartOptions = {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#b0b8d4', font: { size: 11 } }
                }
            }
        };

        let chartData = {};
        
        if (chartConfig.type === 'doughnut') {
            chartData = {
                labels: chartConfig.labels,
                datasets: [{
                    data: chartConfig.data,
                    backgroundColor: ['#00d9ff', '#ff006e', '#ffbe0b'],
                    borderColor: '#1a1f29',
                    borderWidth: 2
                }]
            };
        } else if (chartConfig.type === 'line') {
            chartData = {
                labels: chartConfig.labels,
                datasets: [{
                    label: chartConfig.label,
                    data: chartConfig.data,
                    borderColor: '#00d9ff',
                    backgroundColor: 'rgba(0, 217, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#ff006e'
                }]
            };
            chartOptions.scales = {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(0, 217, 255, 0.1)' },
                    ticks: { color: '#7a8299' }
                },
                x: { grid: { color: 'rgba(0, 217, 255, 0.1)' }, ticks: { color: '#7a8299' } }
            };
        } else if (chartConfig.type === 'bar') {
            chartData = {
                labels: chartConfig.labels,
                datasets: [{
                    label: chartConfig.label,
                    data: chartConfig.data,
                    backgroundColor: ['#00d9ff', '#ff006e', '#ffbe0b', '#06ffa5'],
                    borderRadius: 4
                }]
            };
            chartOptions.scales = {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0, 217, 255, 0.1)' },
                    ticks: { color: '#7a8299' }
                },
                x: { grid: { color: 'rgba(0, 217, 255, 0.1)' }, ticks: { color: '#7a8299' } }
            };
        }

        new Chart(canvas, {
            type: chartConfig.type,
            data: chartData,
            options: chartOptions
        });
    }
});

// Accuracy Over Time Chart
const accuracyCtx = document.getElementById('accuracy-chart');
if (accuracyCtx) {
    new Chart(accuracyCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Sentiment Model',
                    data: [88, 89, 91, 92, 93, 94.2],
                    borderColor: '#00d9ff',
                    backgroundColor: 'rgba(0, 217, 255, 0.1)',
                    borderWidth: 2,
                    tension: 0.4
                },
                {
                    label: 'Climate Model',
                    data: [85, 87, 88, 89, 91, 94],
                    borderColor: '#ff006e',
                    backgroundColor: 'rgba(255, 0, 110, 0.1)',
                    borderWidth: 2,
                    tension: 0.4
                },
                {
                    label: 'Student Model',
                    data: [82, 84, 86, 88, 90, 92],
                    borderColor: '#06ffa5',
                    backgroundColor: 'rgba(6, 255, 165, 0.1)',
                    borderWidth: 2,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#b0b8d4', font: { size: 12 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: 'rgba(0, 217, 255, 0.1)' },
                    ticks: { color: '#7a8299' }
                },
                x: {
                    grid: { color: 'rgba(0, 217, 255, 0.1)' },
                    ticks: { color: '#7a8299' }
                }
            }
        }
    });
}

// Skill Distribution Doughnut
const skillDoughnutCtx = document.getElementById('skill-doughnut');
if (skillDoughnutCtx) {
    new Chart(skillDoughnutCtx, {
        type: 'doughnut',
        data: {
            labels: ['Machine Learning', 'Data Visualization', 'Statistics', 'Programming', 'Engineering'],
            datasets: [{
                data: [28, 24, 18, 20, 10],
                backgroundColor: ['#00d9ff', '#ff006e', '#ffbe0b', '#06ffa5', '#b500ff'],
                borderColor: '#1a1f29',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#b0b8d4', font: { size: 12 } }
                }
            }
        }
    });
}

// ========================================
// ANIMATED COUNTERS
// ========================================
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const kCounters = document.querySelectorAll('.counter-k');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 30;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });

    kCounters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 30;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Trigger counters when dashboard section comes into view
const dashboardSection = document.getElementById('dashboard');
const dashboardObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        animateCounters();
        dashboardObserver.unobserve(dashboardSection);
    }
}, { threshold: 0.3 });

if (dashboardSection) {
    dashboardObserver.observe(dashboardSection);
}

// ========================================
// ACTIVE NAVIGATION HIGHLIGHT
// ========================================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = '#00d9ff';
        } else {
            link.style.color = '';
        }
    });
});

// ========================================
// FORM HANDLING
// ========================================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const topic = document.getElementById('topic').value;
        const message = document.getElementById('message').value;
        
        if (name && email && topic && message) {
            // Show success message
            const button = contactForm.querySelector('button[type="submit"]');
            const originalText = button.textContent;
            button.textContent = '✓ Message Sent!';
            button.style.background = 'linear-gradient(135deg, #06ffa5, #00d9ff)';
            
            // Reset form
            contactForm.reset();
            
            // Restore button after 3 seconds
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '';
            }, 3000);
        } else {
            alert('Please fill in all fields');
        }
    });
}

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================
const revealElements = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealObserver.observe(element);
});

// ========================================
// KEYBOARD NAVIGATION ACCESSIBILITY
// ========================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals if needed
    }
});

// ========================================
// PREVENT UNNECESSARY CONSOLE ERRORS
// ========================================
console.log('%cData Science Portfolio by AbdelRahman & Omar', 
    'color: #00d9ff; font-size: 16px; font-weight: bold;');
console.log('Contact: horizontech@example.com');
