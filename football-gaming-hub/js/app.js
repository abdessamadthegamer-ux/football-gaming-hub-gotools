// js/app.js
// Main application initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('FootballX initialized');
    
    // Initialize components
    initNavigation();
    loadInitialData();
    
    // Check if user is logged in
    if (typeof userManager !== 'undefined') {
        userManager.init();
    }
    
    // Initialize games if on games page
    if (window.location.hash === '#games') {
        initGames();
    }
    
    // Initialize blog if on blog page
    if (window.location.hash === '#blog') {
        loadBlogPosts();
    }
    
    // Initialize leaderboard if on leaderboard page
    if (window.location.hash === '#leaderboards') {
        loadLeaderboardData();
    }
});

// Initialize navigation
function initNavigation() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
}

// Load initial application data
function loadInitialData() {
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    
    if (currentUser) {
        updateUserUI(currentUser);
    }
    
    // Update daily login bonus if applicable
    updateDailyLoginBonus();
}

// Update UI based on user login status
function updateUserUI(user) {
    const accountLink = document.querySelector('.account-link');
    if (accountLink && user) {
        accountLink.textContent = user.username;
    }
}

// Update daily login bonus
function updateDailyLoginBonus() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!currentUser) return;
    
    const lastLogin = localStorage.getItem('lastLogin');
    const today = new Date().toDateString();
    
    if (lastLogin !== today) {
        // New day, give bonus
        currentUser.coins += 50;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        localStorage.setItem('lastLogin', today);
        
        // Update users array
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('users', JSON.stringify(users));
        }
        
        console.log('Daily login bonus: 50 coins');
    }
}