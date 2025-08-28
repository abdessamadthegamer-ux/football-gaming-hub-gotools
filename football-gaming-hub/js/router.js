// js/router.js
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = '';
        this.init();
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRouting());
        window.addEventListener('load', () => this.handleRouting());
        
        // Add event listener for all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = e.target.getAttribute('href');
                this.navigateTo(route);
            });
        });
    }

    addRoute(route, callback) {
        this.routes[route] = callback;
    }

    handleRouting() {
        this.currentRoute = window.location.hash || '#home';
        
        // Update active navigation link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === this.currentRoute) {
                link.classList.add('active');
            }
        });

        // Show the appropriate section
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.querySelector(this.currentRoute);
        if (targetSection) {
            targetSection.classList.add('active');
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // Execute route callback if exists
            if (this.routes[this.currentRoute]) {
                this.routes[this.currentRoute]();
            }
        } else {
            // Default to home if route doesn't exist
            this.navigateTo('#home');
        }
    }

    navigateTo(route) {
        window.location.hash = route;
    }
}

// Create router instance
const router = new Router();

// Define route callbacks
router.addRoute('#home', () => {
    console.log('Home page loaded');
});

router.addRoute('#games', () => {
    console.log('Games page loaded');
    initGames();
});

router.addRoute('#blog', () => {
    console.log('Blog page loaded');
    loadBlogPosts();
});

router.addRoute('#leaderboards', () => {
    console.log('Leaderboards page loaded');
    loadLeaderboardData();
});

router.addRoute('#account', () => {
    console.log('Account page loaded');
    checkLoginStatus();
});

router.addRoute('#penalty', () => {
    console.log('Penalty game page loaded');
    initPenaltyGame();
});

// Check user login status for account page
function checkLoginStatus() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const profileContainer = document.getElementById('profile-container');
    
    if (currentUser) {
        // User is logged in, show profile
        if (loginForm) loginForm.style.display = 'none';
        if (registerForm) registerForm.style.display = 'none';
        if (profileContainer) {
            profileContainer.style.display = 'block';
            displayUserProfile(currentUser);
        }
    } else {
        // User is not logged in, show login form
        if (loginForm) loginForm.style.display = 'block';
        if (registerForm) registerForm.style.display = 'none';
        if (profileContainer) profileContainer.style.display = 'none';
    }
}

// Display user profile data
function displayUserProfile(user) {
    document.getElementById('profile-username').textContent = user.username;
    document.getElementById('profile-join-date').textContent = user.joinDate;
    document.getElementById('profile-coins').textContent = user.coins;
    document.getElementById('profile-games').textContent = user.gamesPlayed || 0;
    document.getElementById('profile-highscore').textContent = user.highScore || 0;
}