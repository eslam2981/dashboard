// Global Variables
let currentTheme = 'light';
let charts = {};
let currentSection = 'dashboard';

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const themeToggle = document.getElementById('theme-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const contentSections = document.querySelectorAll('.content-section');
const toast = document.getElementById('toast');
const modal = document.getElementById('modal');
const hamburgerMenu = document.getElementById('hamburger-menu');
const navMenu = document.querySelector('.nav-menu');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        animateElements();
    }, 2000);

    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize theme
    initializeTheme();
    
    // Initialize charts
    setTimeout(initializeCharts, 2500);
    
    // Add real-time indicator
    addRealTimeIndicator();
    
    // Initialize projects
    initializeProjects();
    
    // Initialize metrics table
    initializeMetricsTable();
    
    // Animate counter numbers
    animateCounters();
}

function initializeEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Project filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleProjectFilter);
    });
    
    // Modal close
    const modalClose = document.querySelector('.modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // Toast close
    const toastClose = document.querySelector('.toast-close');
    if (toastClose) {
        toastClose.addEventListener('click', closeToast);
    }
    
    // Settings form
    const settingsForm = document.querySelector('.settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', handleSettingsSubmit);
    }
    
    // Notification bell
    const notificationBell = document.querySelector('.notification-bell');
    if (notificationBell) {
        notificationBell.addEventListener('click', showNotifications);
    }
    
    // Hamburger menu toggle
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburgerMenu.contains(e.target) && !navMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    showToast('Theme changed successfully!', 'success');
}

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

function handleNavigation(e) {
    e.preventDefault();
    const targetSection = e.currentTarget.dataset.section;
    
    // Update active nav link
    navLinks.forEach(link => link.classList.remove('active'));
    e.currentTarget.classList.add('active');
    
    // Show target section
    contentSections.forEach(section => section.classList.remove('active'));
    document.getElementById(targetSection).classList.add('active');
    
    currentSection = targetSection;
    
    // Animate elements in new section
    setTimeout(animateElements, 100);
}

function animateElements() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach((element, index) => {
        const delay = element.dataset.delay || index * 100;
        setTimeout(() => {
            element.classList.add('animate');
        }, delay);
    });
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.dataset.target);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (current > target) current = target;
                
                if (target % 1 === 0) {
                    counter.textContent = Math.floor(current);
                } else {
                    counter.textContent = current.toFixed(1);
                }
                
                requestAnimationFrame(updateCounter);
            }
        };
        
        setTimeout(updateCounter, 2500);
    });
}

function initializeCharts() {
    // Initialize Chart.js charts
    initializeProgressChart();
    initializePerformanceChart();
    initializeRevenueChart();
    initializeEngagementChart();
    initializeDeviceChart();
    initializeGeoChart();
    
    // Initialize chart controls
    initializeChartControls();
    
    // Initialize progress bars for analytics
    setTimeout(() => {
        const progressFills = document.querySelectorAll('.progress-fill');
        progressFills.forEach(fill => {
            const targetWidth = fill.dataset.width;
            if (targetWidth) {
                fill.style.width = targetWidth;
            }
        });
    }, 1000);
    
    // Start real-time data updates
    startRealTimeUpdates();
}

function initializeProjects() {
    const projects = [
        {
            id: 1,
            title: 'E-Commerce Platform',
            description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.',
            category: 'web',
            tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            icon: 'fas fa-shopping-cart',
            demoUrl: '#',
            codeUrl: '#'
        },
        {
            id: 2,
            title: 'Task Management App',
            description: 'Mobile-first task management application with real-time collaboration features. Built with React Native and Firebase.',
            category: 'mobile',
            tags: ['React Native', 'Firebase', 'Redux'],
            icon: 'fas fa-tasks',
            demoUrl: '#',
            codeUrl: '#'
        },
        {
            id: 3,
            title: 'Portfolio Website',
            description: 'Responsive portfolio website with modern design and smooth animations. Built with vanilla HTML, CSS, and JavaScript.',
            category: 'web',
            tags: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
            icon: 'fas fa-globe',
            demoUrl: '#',
            codeUrl: '#'
        },
        {
            id: 4,
            title: 'Weather Dashboard',
            description: 'Interactive weather dashboard with data visualization and location-based forecasts. Uses OpenWeather API.',
            category: 'web',
            tags: ['Vue.js', 'Chart.js', 'API Integration'],
            icon: 'fas fa-cloud-sun',
            demoUrl: '#',
            codeUrl: '#'
        },
        {
            id: 5,
            title: 'UI Component Library',
            description: 'Comprehensive UI component library with Storybook documentation. Includes 50+ reusable components.',
            category: 'design',
            tags: ['React', 'Storybook', 'Styled Components'],
            icon: 'fas fa-palette',
            demoUrl: '#',
            codeUrl: '#'
        },
        {
            id: 6,
            title: 'Chat Application',
            description: 'Real-time chat application with rooms, file sharing, and emoji support. Built with Socket.io and Express.',
            category: 'web',
            tags: ['Socket.io', 'Express', 'MongoDB'],
            icon: 'fas fa-comments',
            demoUrl: '#',
            codeUrl: '#'
        }
    ];
    
    renderProjects(projects);
}

function renderProjects(projects) {
    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;
    
    projectsGrid.innerHTML = projects.map(project => `
        <div class="project-card" data-category="${project.category}">
            <div class="project-image">
                <i class="${project.icon}"></i>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
                <div class="project-actions">
                    <a href="${project.demoUrl}" class="btn-primary" onclick="showProjectDemo('${project.title}')">
                        <i class="fas fa-external-link-alt"></i> Live Demo
                    </a>
                    <a href="${project.codeUrl}" class="btn-secondary" onclick="showProjectCode('${project.title}')">
                        <i class="fab fa-github"></i> Code
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

function handleProjectFilter(e) {
    const filter = e.target.dataset.filter;
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Update active filter button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter projects
    projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.6s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

function initializeMetricsTable() {
    // Metrics table is now populated directly in HTML, no need for JavaScript
    console.log('Metrics table initialized from HTML');
}

function showProjectDemo(title) {
    showToast(`Opening demo for ${title}...`, 'success');
}

function showProjectCode(title) {
    showToast(`Opening code repository for ${title}...`, 'success');
}

function showNotifications() {
    const notifications = [
        { id: 1, title: 'New Project Completed', message: 'E-Commerce Platform has been successfully deployed.', time: '2 hours ago', type: 'success' },
        { id: 2, title: 'Code Review Required', message: 'Your pull request needs review from the team.', time: '4 hours ago', type: 'warning' },
        { id: 3, title: 'Server Maintenance', message: 'Scheduled maintenance will occur tonight at 2 AM.', time: '1 day ago', type: 'info' }
    ];
    
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = 'Notifications';
    modalBody.innerHTML = `
        <div class="notifications-list">
            ${notifications.map(notification => `
                <div class="notification-item">
                    <div class="notification-icon ${notification.type}">
                        <i class="fas ${getNotificationIcon(notification.type)}"></i>
                    </div>
                    <div class="notification-content">
                        <h4>${notification.title}</h4>
                        <p>${notification.message}</p>
                        <span class="notification-time">${notification.time}</span>
                    </div>
                </div>
            `).join('')}
        </div>
        <style>
            .notifications-list { display: flex; flex-direction: column; gap: 1rem; }
            .notification-item { display: flex; gap: 1rem; padding: 1rem; background: var(--bg-secondary); border-radius: 8px; }
            .notification-icon { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; }
            .notification-icon.success { background: var(--success-color); }
            .notification-icon.warning { background: var(--warning-color); }
            .notification-icon.info { background: var(--accent-color); }
            .notification-content h4 { margin-bottom: 0.5rem; font-weight: 600; }
            .notification-content p { color: var(--text-secondary); margin-bottom: 0.5rem; }
            .notification-time { font-size: 0.875rem; color: var(--text-muted); }
        </style>
    `;
    
    showModal();
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check';
        case 'warning': return 'fa-exclamation-triangle';
        case 'info': return 'fa-info';
        default: return 'fa-bell';
    }
}

function handleSettingsSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Simulate saving settings
    setTimeout(() => {
        showToast('Settings saved successfully!', 'success');
    }, 1000);
}

function showModal() {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function showToast(message, type = 'info') {
    const toastIcon = toast.querySelector('.toast-icon');
    const toastMessage = toast.querySelector('.toast-message');
    
    // Set icon based on type
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    toastIcon.className = `toast-icon ${icons[type]}`;
    toastMessage.textContent = message;
    toast.className = `toast ${type} show`;
    
    // Auto hide after 4 seconds
    setTimeout(closeToast, 4000);
}

function closeToast() {
    toast.classList.remove('show');
}

// Mobile Menu Functions
function toggleMobileMenu() {
    hamburgerMenu.classList.toggle('active');
    navMenu.classList.toggle('mobile-active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('mobile-active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

function closeMobileMenu() {
    hamburgerMenu.classList.remove('active');
    navMenu.classList.remove('mobile-active');
    document.body.style.overflow = 'auto';
}

// Chart Initialization Functions
function initializeProgressChart() {
    const ctx = document.getElementById('progressChart');
    if (!ctx) return;
    
    charts.progressChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Completed', 'In Progress', 'Pending', 'On Hold'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: [
                    '#10b981',
                    '#6366f1',
                    '#f59e0b',
                    '#ef4444'
                ],
                borderWidth: 0,
                cutout: '70%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                }
            }
        }
    });
}

function initializePerformanceChart() {
    const ctx = document.getElementById('performanceChart');
    if (!ctx) return;
    
    const performanceData = {
        performance: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Performance Score',
                data: [78, 82, 85, 88, 92, 95],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        traffic: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Page Views',
                data: [8500, 9200, 10800, 12400, 11900, 13200],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        conversion: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Conversion Rate (%)',
                data: [2.1, 2.4, 2.8, 3.2, 3.5, 3.8],
                borderColor: '#06b6d4',
                backgroundColor: 'rgba(6, 182, 212, 0.1)',
                fill: true,
                tension: 0.4
            }]
        }
    };
    
    charts.performanceChart = new Chart(ctx, {
        type: 'line',
        data: performanceData.performance,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
    
    // Store data for switching
    charts.performanceChart.allData = performanceData;
}

function initializeRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;
    
    const revenueData = {
        daily: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Revenue ($)',
                data: [1200, 1900, 3000, 5000, 2000, 3000, 2500],
                backgroundColor: 'rgba(99, 102, 241, 0.8)',
                borderColor: '#6366f1',
                borderWidth: 2
            }, {
                label: 'Profit ($)',
                data: [800, 1200, 1800, 3200, 1200, 1800, 1500],
                backgroundColor: 'rgba(16, 185, 129, 0.8)',
                borderColor: '#10b981',
                borderWidth: 2
            }]
        },
        weekly: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Revenue ($)',
                data: [15000, 22000, 18000, 25000],
                backgroundColor: 'rgba(99, 102, 241, 0.8)',
                borderColor: '#6366f1',
                borderWidth: 2
            }, {
                label: 'Profit ($)',
                data: [9000, 13000, 11000, 15000],
                backgroundColor: 'rgba(16, 185, 129, 0.8)',
                borderColor: '#10b981',
                borderWidth: 2
            }]
        },
        monthly: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Revenue ($)',
                data: [65000, 78000, 85000, 92000, 88000, 95000],
                backgroundColor: 'rgba(99, 102, 241, 0.8)',
                borderColor: '#6366f1',
                borderWidth: 2
            }, {
                label: 'Profit ($)',
                data: [38000, 45000, 51000, 55000, 52000, 57000],
                backgroundColor: 'rgba(16, 185, 129, 0.8)',
                borderColor: '#10b981',
                borderWidth: 2
            }]
        }
    };
    
    charts.revenueChart = new Chart(ctx, {
        type: 'bar',
        data: revenueData.daily,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
    
    charts.revenueChart.allData = revenueData;
}

function initializeEngagementChart() {
    const ctx = document.getElementById('engagementChart');
    if (!ctx) return;
    
    charts.engagementChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Page Views', 'Session Duration', 'Bounce Rate', 'Click Rate', 'Conversion', 'Retention'],
            datasets: [{
                label: 'Current Month',
                data: [85, 78, 65, 82, 75, 88],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                pointBackgroundColor: '#6366f1',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#6366f1'
            }, {
                label: 'Previous Month',
                data: [75, 70, 70, 75, 68, 80],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                pointBackgroundColor: '#8b5cf6',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#8b5cf6'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}

function initializeDeviceChart() {
    const ctx = document.getElementById('deviceChart');
    if (!ctx) return;
    
    charts.deviceChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Desktop', 'Mobile', 'Tablet'],
            datasets: [{
                data: [45, 40, 15],
                backgroundColor: [
                    '#6366f1',
                    '#8b5cf6',
                    '#06b6d4'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function initializeGeoChart() {
    const ctx = document.getElementById('geoChart');
    if (!ctx) return;
    
    charts.geoChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['USA', 'UK', 'Germany', 'France', 'Canada', 'Australia'],
            datasets: [{
                label: 'Visitors',
                data: [2500, 1800, 1200, 900, 700, 500],
                backgroundColor: [
                    '#6366f1',
                    '#8b5cf6',
                    '#06b6d4',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true
                }
            }
        }
    });
}

function initializeChartControls() {
    // Performance chart metric buttons
    const metricBtns = document.querySelectorAll('[data-metric]');
    metricBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const metric = e.target.dataset.metric;
            updatePerformanceChart(metric);
            
            // Update active button
            metricBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
    
    // Revenue chart period buttons
    const periodBtns = document.querySelectorAll('[data-period]');
    periodBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const period = e.target.dataset.period;
            updateRevenueChart(period);
            
            // Update active button
            periodBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
    
    // Progress chart timeframe select
    const timeframeSelect = document.getElementById('progressTimeframe');
    if (timeframeSelect) {
        timeframeSelect.addEventListener('change', (e) => {
            updateProgressChart(e.target.value);
        });
    }
}

function updatePerformanceChart(metric) {
    if (!charts.performanceChart || !charts.performanceChart.allData) return;
    
    const newData = charts.performanceChart.allData[metric];
    charts.performanceChart.data = newData;
    charts.performanceChart.update('active');
}

function updateRevenueChart(period) {
    if (!charts.revenueChart || !charts.revenueChart.allData) return;
    
    const newData = charts.revenueChart.allData[period];
    charts.revenueChart.data = newData;
    charts.revenueChart.update('active');
}

function updateProgressChart(timeframe) {
    if (!charts.progressChart) return;
    
    const timeframeData = {
        week: [65, 20, 10, 5],
        month: [45, 25, 20, 10],
        quarter: [55, 30, 12, 3]
    };
    
    charts.progressChart.data.datasets[0].data = timeframeData[timeframe];
    charts.progressChart.update('active');
}

function startRealTimeUpdates() {
    // Simulate real-time data updates every 30 seconds
    setInterval(() => {
        updateRealTimeData();
    }, 30000);
}

function updateRealTimeData() {
    // Update random data points to simulate real-time changes
    if (charts.performanceChart) {
        const currentData = charts.performanceChart.data.datasets[0].data;
        const lastIndex = currentData.length - 1;
        const variation = (Math.random() - 0.5) * 10;
        currentData[lastIndex] = Math.max(0, Math.min(100, currentData[lastIndex] + variation));
        charts.performanceChart.update('none');
    }
    
    // Update counter animations with slight variations
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        const currentValue = parseFloat(counter.textContent);
        const variation = (Math.random() - 0.5) * 2;
        const newValue = Math.max(0, currentValue + variation);
        
        if (counter.dataset.target % 1 === 0) {
            counter.textContent = Math.floor(newValue);
        } else {
            counter.textContent = newValue.toFixed(1);
        }
    });
}

// Data Export Functions
function exportChartData(chartType, format = 'csv') {
    const chart = charts[chartType];
    if (!chart) return;
    
    let data = [];
    const labels = chart.data.labels;
    const datasets = chart.data.datasets;
    
    // Create CSV format
    if (format === 'csv') {
        let csvContent = 'Label';
        datasets.forEach(dataset => {
            csvContent += ',' + dataset.label;
        });
        csvContent += '\n';
        
        labels.forEach((label, index) => {
            csvContent += label;
            datasets.forEach(dataset => {
                csvContent += ',' + dataset.data[index];
            });
            csvContent += '\n';
        });
        
        // Download CSV
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${chartType}_data.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
        
        showToast('Chart data exported successfully!', 'success');
    }
}

// Add real-time indicator function
function addRealTimeIndicator() {
    const dashboardSection = document.getElementById('dashboard');
    if (dashboardSection) {
        const indicator = document.createElement('div');
        indicator.className = 'real-time-indicator';
        indicator.innerHTML = '<div class="real-time-dot"></div><span>Live Data Updates</span>';
        
        const sectionHeader = dashboardSection.querySelector('.section-header');
        if (sectionHeader) {
            sectionHeader.appendChild(indicator);
        }
    }
}

// Utility Functions
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case '1':
                e.preventDefault();
                document.querySelector('[data-section="dashboard"]').click();
                break;
            case '2':
                e.preventDefault();
                document.querySelector('[data-section="analytics"]').click();
                break;
            case '3':
                e.preventDefault();
                document.querySelector('[data-section="projects"]').click();
                break;
            case '4':
                e.preventDefault();
                document.querySelector('[data-section="profile"]').click();
                break;
        }
    }
    
    if (e.key === 'Escape') {
        closeModal();
        closeToast();
        closeMobileMenu();
    }
});

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
    
    // Update performance metrics
    setTimeout(() => {
        showToast('Dashboard loaded successfully!', 'success');
    }, 3000);
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
    showToast('An error occurred. Please refresh the page.', 'error');
});

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
