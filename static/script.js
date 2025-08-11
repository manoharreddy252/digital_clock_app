// Digital Clock JavaScript
class DigitalClock {
    constructor() {
        this.timeElement = document.getElementById('time');
        this.dateElement = document.getElementById('date');
        this.secondsElement = document.getElementById('seconds');
        this.isRunning = true;
        
        this.init();
    }
    
    init() {
        // Start the clock
        this.updateClock();
        this.startClock();
        
        // Add click event to pause/resume
        this.addEventListeners();
    }
    
    updateClock() {
        const now = new Date();
        
        // Format time
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        // Format date
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const dateString = now.toLocaleDateString('en-US', options);
        
        // Update DOM elements
        this.timeElement.textContent = `${hours}:${minutes}`;
        this.dateElement.textContent = dateString;
        this.secondsElement.textContent = seconds;
        
        // Add visual effect for seconds
        this.secondsElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            this.secondsElement.style.transform = 'scale(1)';
        }, 100);
    }
    
    startClock() {
        // Update every second
        this.clockInterval = setInterval(() => {
            if (this.isRunning) {
                this.updateClock();
            }
        }, 1000);
        
        // Also fetch from backend every 10 seconds for accuracy
        this.apiInterval = setInterval(() => {
            if (this.isRunning) {
                this.fetchTimeFromBackend();
            }
        }, 10000);
    }
    
    async fetchTimeFromBackend() {
        try {
            const response = await fetch('/api/time');
            const data = await response.json();
            
            // Update with backend time if there's a significant difference
            const backendTime = new Date();
            const localTime = new Date();
            
            // Parse backend time (assuming HH:MM:SS format)
            const [hours, minutes, seconds] = data.time.split(':');
            backendTime.setHours(parseInt(hours), parseInt(minutes), parseInt(seconds));
            
            const timeDiff = Math.abs(backendTime - localTime);
            
            // If difference is more than 2 seconds, sync with backend
            if (timeDiff > 2000) {
                console.log('Syncing time with backend...');
                this.updateClock();
            }
        } catch (error) {
            console.log('Could not fetch time from backend:', error);
        }
    }
    
    addEventListeners() {
        // Click to pause/resume
        document.addEventListener('click', () => {
            this.toggleClock();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case ' ':
                    e.preventDefault();
                    this.toggleClock();
                    break;
                case 'r':
                case 'R':
                    this.resetClock();
                    break;
            }
        });
        
        // Touch events for mobile
        let touchStartTime = 0;
        document.addEventListener('touchstart', (e) => {
            touchStartTime = Date.now();
        });
        
        document.addEventListener('touchend', (e) => {
            const touchDuration = Date.now() - touchStartTime;
            if (touchDuration > 500) { // Long press
                this.resetClock();
            }
        });
    }
    
    toggleClock() {
        this.isRunning = !this.isRunning;
        
        const statusText = document.querySelector('.status-text');
        const statusDot = document.querySelector('.status-dot');
        
        if (this.isRunning) {
            statusText.textContent = 'Live';
            statusDot.style.background = '#00ff88';
            statusDot.style.animation = 'pulse 2s infinite';
        } else {
            statusText.textContent = 'Paused';
            statusDot.style.background = '#ff6b6b';
            statusDot.style.animation = 'none';
        }
    }
    
    resetClock() {
        this.updateClock();
        this.isRunning = true;
        
        const statusText = document.querySelector('.status-text');
        const statusDot = document.querySelector('.status-dot');
        statusText.textContent = 'Live';
        statusDot.style.background = '#00ff88';
        statusDot.style.animation = 'pulse 2s infinite';
    }
    
    destroy() {
        if (this.clockInterval) {
            clearInterval(this.clockInterval);
        }
        if (this.apiInterval) {
            clearInterval(this.apiInterval);
        }
    }
}

// Initialize the clock when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const clock = new DigitalClock();
    
    // Add some fun effects
    const container = document.querySelector('.container');
    
    // Mouse move effect
    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        const x = (clientX / innerWidth - 0.5) * 20;
        const y = (clientY / innerHeight - 0.5) * 20;
        
        container.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) translateZ(0)`;
    });
    
    // Reset transform on mouse leave
    document.addEventListener('mouseleave', () => {
        container.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    });
    
    // Add welcome message
    setTimeout(() => {
        const welcomeDiv = document.createElement('div');
        welcomeDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 255, 136, 0.9);
            color: white;
            padding: 10px 20px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
            transform: translateX(100%);
            transition: transform 0.5s ease;
            z-index: 1000;
        `;
        welcomeDiv.textContent = '✨ Digital Clock Ready!';
        document.body.appendChild(welcomeDiv);
        
        setTimeout(() => {
            welcomeDiv.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            welcomeDiv.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(welcomeDiv);
            }, 500);
        }, 3000);
    }, 1000);
});

// Service Worker for offline support (optional)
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
