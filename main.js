// ePrijava.hr - Main JavaScript File
// Interactive components and animations

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize all components
    initMobileMenu();
    initTypedText();
    initSplittingText();
    initROICalculator();
    initTokenCalculator();
    initDemoFlow();
    initScrollAnimations();
    initSmoothScrolling();
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Typed Text Animation for Hero Section
function initTypedText() {
    const typedElement = document.getElementById('typed-text');
    if (typedElement) {
        new Typed('#typed-text', {
            strings: [
                'Croatian Properties',
                'Hotels & Hostels',
                'Apartments & Villas',
                'Tourism Businesses'
            ],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Text Splitting Animation
function initSplittingText() {
    if (typeof Splitting !== 'undefined') {
        Splitting({
            target: '[data-splitting]',
            by: 'chars'
        });
        
        // Animate characters
        anime({
            targets: '[data-splitting] .char',
            translateY: [100, 0],
            opacity: [0, 1],
            easing: 'easeOutExpo',
            duration: 1400,
            delay: (el, i) => 30 * i
        });
    }
}

// ROI Calculator
function initROICalculator() {
    const propertySlider = document.getElementById('property-slider');
    const guestSlider = document.getElementById('guest-slider');
    const timeSlider = document.getElementById('time-slider');
    
    if (propertySlider && guestSlider && timeSlider) {
        // Update display values
        propertySlider.addEventListener('input', updateROICalculator);
        guestSlider.addEventListener('input', updateROICalculator);
        timeSlider.addEventListener('input', updateROICalculator);
        
        // Initial calculation
        updateROICalculator();
        
        // Initialize ROI chart
        initROIChart();
    }
}

function updateROICalculator() {
    const properties = parseInt(document.getElementById('property-slider').value);
    const guests = parseInt(document.getElementById('guest-slider').value);
    const timePerGuest = parseInt(document.getElementById('time-slider').value);
    
    // Update display values
    document.getElementById('property-count').textContent = properties;
    document.getElementById('guest-count').textContent = guests;
    document.getElementById('time-count').textContent = timePerGuest + ' min';
    
    // Calculate savings
    const totalMinutesPerMonth = guests * timePerGuest;
    const hoursSavedPerMonth = Math.round(totalMinutesPerMonth / 60);
    const costSavedPerMonth = hoursSavedPerMonth * 20; // €20/hour estimate
    const annualSavings = costSavedPerMonth * 12;
    
    // Update display
    document.getElementById('time-saved').textContent = hoursSavedPerMonth + ' hours';
    document.getElementById('cost-saved').textContent = '€' + costSavedPerMonth + '/month';
    document.getElementById('annual-saved').textContent = '€' + annualSavings.toLocaleString();
    
    // Update chart
    updateROIChart(costSavedPerMonth);
}

function initROIChart() {
    const chartElement = document.getElementById('roi-chart');
    if (chartElement && typeof echarts !== 'undefined') {
        const chart = echarts.init(chartElement);
        
        const option = {
            tooltip: {
                trigger: 'axis',
                formatter: '{b}: €{c}'
            },
            xAxis: {
                type: 'category',
                data: ['Month 1', 'Month 3', 'Month 6', 'Month 12', 'Month 24'],
                axisLabel: {
                    fontSize: 10
                }
            },
            yAxis: {
                type: 'value',
                axisLabel: {
                    formatter: '€{value}',
                    fontSize: 10
                }
            },
            series: [{
                data: [400, 1200, 2400, 4800, 9600],
                type: 'line',
                smooth: true,
                lineStyle: {
                    color: '#0055a4',
                    width: 3
                },
                itemStyle: {
                    color: '#0055a4'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(0, 85, 164, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(0, 85, 164, 0.05)'
                        }]
                    }
                }
            }],
            grid: {
                left: '10%',
                right: '10%',
                bottom: '15%',
                top: '10%'
            }
        };
        
        chart.setOption(option);
        
        // Store chart instance for updates
        window.roiChart = chart;
        
        // Resize chart on window resize
        window.addEventListener('resize', function() {
            chart.resize();
        });
    }
}

function updateROIChart(monthlySavings) {
    if (window.roiChart) {
        const data = [
            monthlySavings,
            monthlySavings * 3,
            monthlySavings * 6,
            monthlySavings * 12,
            monthlySavings * 24
        ];
        
        window.roiChart.setOption({
            series: [{
                data: data
            }]
        });
    }
}

// Token Calculator for Pricing Page
function initTokenCalculator() {
    const propertySlider = document.getElementById('calc-property-slider');
    const guestSlider = document.getElementById('calc-guest-slider');
    const seasonalFactor = document.getElementById('seasonal-factor');
    
    if (propertySlider && guestSlider && seasonalFactor) {
        propertySlider.addEventListener('input', updateTokenCalculator);
        guestSlider.addEventListener('input', updateTokenCalculator);
        seasonalFactor.addEventListener('change', updateTokenCalculator);
        
        // Initial calculation
        updateTokenCalculator();
    }
}

function updateTokenCalculator() {
    const properties = parseInt(document.getElementById('calc-property-slider').value);
    const guestsPerProperty = parseInt(document.getElementById('calc-guest-slider').value);
    const seasonalMultiplier = parseFloat(document.getElementById('seasonal-factor').value);
    
    // Update display values
    document.getElementById('calc-property-count').textContent = properties;
    document.getElementById('calc-guest-count').textContent = guestsPerProperty;
    
    // Calculate monthly tokens
    const baseMonthlyTokens = properties * guestsPerProperty;
    const adjustedMonthlyTokens = Math.round(baseMonthlyTokens * seasonalMultiplier);
    
    // Determine recommended package
    let recommendedPackage, packageTokens, packagePrice, duration;
    
    if (adjustedMonthlyTokens <= 400) {
        recommendedPackage = 'Starter';
        packageTokens = 500;
        packagePrice = 50;
    } else if (adjustedMonthlyTokens <= 900) {
        recommendedPackage = 'Professional';
        packageTokens = 1100;
        packagePrice = 100;
    } else {
        recommendedPackage = 'Enterprise';
        packageTokens = 2500;
        packagePrice = 200;
    }
    
    duration = Math.floor(packageTokens / adjustedMonthlyTokens);
    const monthlyCost = packagePrice / duration;
    
    // Update display
    document.getElementById('monthly-tokens').textContent = adjustedMonthlyTokens + ' tokens';
    document.getElementById('recommended-package').textContent = recommendedPackage + ' (' + packageTokens + ' tokens)';
    document.getElementById('package-duration').textContent = 'Sufficient for ' + duration + ' months';
    document.getElementById('monthly-cost').textContent = '€' + monthlyCost.toFixed(2);
    document.getElementById('select-recommended').textContent = 'Select ' + recommendedPackage + ' Package';
}

// Demo Flow Management
function initDemoFlow() {
    // Initialize demo state
    window.demoStep = 1;
}

function nextStep(step) {
    // Hide current step
    document.getElementById('step-' + window.demoStep).classList.remove('active');
    
    // Show next step
    window.demoStep = step;
    document.getElementById('step-' + step).classList.add('active');
    
    // Update progress bar
    const progress = (step / 4) * 100;
    document.getElementById('progress-bar').style.width = progress + '%';
    document.getElementById('progress-text').textContent = 'Step ' + step + ' of 4';
    
    // Animate step transition
    anime({
        targets: '#step-' + step,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 500,
        easing: 'easeOutQuart'
    });
}

function simulateUpload() {
    // Show loading state
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Processing...';
    button.disabled = true;
    
    // Simulate processing delay
    setTimeout(() => {
        nextStep(3);
        button.textContent = originalText;
        button.disabled = false;
    }, 2000);
}

function restartDemo() {
    // Hide current step
    document.getElementById('step-' + window.demoStep).classList.remove('active');
    
    // Reset to step 1
    window.demoStep = 1;
    document.getElementById('step-1').classList.add('active');
    
    // Reset progress
    document.getElementById('progress-bar').style.width = '25%';
    document.getElementById('progress-text').textContent = 'Step 1 of 4';
}

// Scroll Animations
function initScrollAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Fade in animation
                anime({
                    targets: element,
                    opacity: [0, 1],
                    translateY: [30, 0],
                    duration: 800,
                    easing: 'easeOutQuart',
                    delay: anime.stagger(100)
                });
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.card-hover, .calculator-card, .dashboard-mockup');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Smooth Scrolling for Navigation
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed nav
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Coming Soon Modal
function showComingSoon() {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white p-8 rounded-2xl shadow-2xl max-w-md mx-4 text-center">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Coming Soon!</h3>
            <p class="text-gray-600 mb-6">
                This feature is currently in development. We're working hard to bring you the best guest registration experience.
            </p>
            <button onclick="closeComingSoon()" class="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Got it!
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate modal in
    anime({
        targets: modal,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    anime({
        targets: modal.querySelector('div'),
        scale: [0.8, 1],
        duration: 400,
        easing: 'easeOutBack',
        delay: 100
    });
    
    // Store modal reference
    window.currentModal = modal;
}

function closeComingSoon() {
    if (window.currentModal) {
        anime({
            targets: window.currentModal,
            opacity: [1, 0],
            duration: 300,
            easing: 'easeInQuart',
            complete: () => {
                document.body.removeChild(window.currentModal);
                window.currentModal = null;
            }
        });
    }
}

// Utility Functions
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

// Handle window resize
window.addEventListener('resize', debounce(() => {
    // Recalculate layouts if needed
    if (window.roiChart) {
        window.roiChart.resize();
    }
}, 250));

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        anime.running.forEach(animation => animation.pause());
    } else {
        // Resume animations when page becomes visible
        anime.running.forEach(animation => animation.play());
    }
});

// Export functions for global access
window.nextStep = nextStep;
window.simulateUpload = simulateUpload;
window.restartDemo = restartDemo;
window.showComingSoon = showComingSoon;
window.closeComingSoon = closeComingSoon;