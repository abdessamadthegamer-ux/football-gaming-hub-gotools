// js/user.js
class UserManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Check if user is logged in on page load
        this.checkLoginStatus();
        
        // Setup event listeners for auth forms
        this.setupAuthForms();
    }

    setupAuthForms() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Register form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister();
            });
        }

        // Show/hide forms
        const showRegisterLink = document.getElementById('show-register');
        const showLoginLink = document.getElementById('show-login');
        
        if (showRegisterLink) {
            showRegisterLink.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('login-form').style.display = 'none';
                document.getElementById('register-form').style.display = 'block';
            });
        }
        
        if (showLoginLink) {
            showLoginLink.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('register-form').style.display = 'none';
                document.getElementById('login-form').style.display = 'block';
            });
        }

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }
    }

    handleLogin() {
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        
        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Find user
        const user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            // Login successful
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.updateUI();
            
            // Show success message
            this.showMessage('Login successful!', 'success');
            
            // Clear form
            document.getElementById('loginForm').reset();
        } else {
            // Login failed
            this.showMessage('Invalid username or password', 'error');
        }
    }

    handleRegister() {
        const username = document.getElementById('register-username').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm').value;
        
        // Basic validation
        if (password !== confirmPassword) {
            this.showMessage('Passwords do not match', 'error');
            return;
        }
        
        if (password.length < 6) {
            this.showMessage('Password must be at least 6 characters long', 'error');
            return;
        }
        
        // Get existing users
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if username already exists
        if (users.some(u => u.username === username)) {
            this.showMessage('Username already exists', 'error');
            return;
        }
        
        // Create new user
        const newUser = {
            id: Date.now().toString(),
            username,
            email,
            password, // Note: In a real app, you would hash the password
            coins: 100, // Starting coins
            gamesPlayed: 0,
            highScore: 0,
            joinDate: new Date().toLocaleDateString()
        };
        
        // Save user
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Auto login
        this.currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        this.updateUI();
        
        // Show success message
        this.showMessage('Registration successful! You received 100 bonus coins.', 'success');
        
        // Clear form
        document.getElementById('registerForm').reset();
        
        // Switch to login form (though they're automatically logged in)
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('login-form').style.display = 'none';
    }

    handleLogout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUI();
        
        // Show login form
        document.getElementById('login-form').style.display = 'block';
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('profile-container').style.display = 'none';
        
        // Show message
        this.showMessage('You have been logged out', 'info');
    }

    checkLoginStatus() {
        const userJson = localStorage.getItem('currentUser');
        if (userJson) {
            this.currentUser = JSON.parse(userJson);
            this.updateUI();
        }
    }

    updateUI() {
        const accountLink = document.querySelector('.account-link');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const profileContainer = document.getElementById('profile-container');
        
        if (this.currentUser) {
            // User is logged in
            if (accountLink) {
                accountLink.textContent = this.currentUser.username;
            }
            
            if (loginForm) loginForm.style.display = 'none';
            if (registerForm) registerForm.style.display = 'none';
            if (profileContainer) {
                profileContainer.style.display = 'block';
                this.displayUserProfile(this.currentUser);
            }
        } else {
            // User is not logged in
            if (accountLink) {
                accountLink.textContent = 'Account';
            }
            
            if (loginForm) loginForm.style.display = 'block';
            if (registerForm) registerForm.style.display = 'none';
            if (profileContainer) profileContainer.style.display = 'none';
        }
    }

    displayUserProfile(user) {
        if (!user) return;
        
        if (document.getElementById('profile-username')) {
            document.getElementById('profile-username').textContent = user.username;
        }
        if (document.getElementById('profile-join-date')) {
            document.getElementById('profile-join-date').textContent = user.joinDate;
        }
        if (document.getElementById('profile-coins')) {
            document.getElementById('profile-coins').textContent = user.coins;
        }
        if (document.getElementById('profile-games')) {
            document.getElementById('profile-games').textContent = user.gamesPlayed || 0;
        }
        if (document.getElementById('profile-highscore')) {
            document.getElementById('profile-highscore').textContent = user.highScore || 0;
        }
    }

    updateUserCoins(amount) {
        if (!this.currentUser) return;
        
        this.currentUser.coins += amount;
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        
        // Update users array
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex !== -1) {
            users[userIndex] = this.currentUser;
            localStorage.setItem('users', JSON.stringify(users));
        }
        
        // Update UI
        this.displayUserProfile(this.currentUser);
        
        return this.currentUser.coins;
    }

    updateUserStats(gamesPlayed = 0, highScore = 0) {
        if (!this.currentUser) return;
        
        if (gamesPlayed) this.currentUser.gamesPlayed += gamesPlayed;
        if (highScore && highScore > this.currentUser.highScore) {
            this.currentUser.highScore = highScore;
        }
        
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        
        // Update users array
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex !== -1) {
            users[userIndex] = this.currentUser;
            localStorage.setItem('users', JSON.stringify(users));
        }
        
        // Update UI
        this.displayUserProfile(this.currentUser);
    }

    showMessage(message, type = 'info') {
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}`;
        messageEl.textContent = message;
        
        // Style the message
        messageEl.style.position = 'fixed';
        messageEl.style.top = '20px';
        messageEl.style.right = '20px';
        messageEl.style.padding = '10px 20px';
        messageEl.style.borderRadius = '5px';
        messageEl.style.color = 'white';
        messageEl.style.zIndex = '1000';
        messageEl.style.fontWeight = '500';
        
        // Set background color based on type
        switch(type) {
            case 'success':
                messageEl.style.backgroundColor = '#28a745';
                break;
            case 'error':
                messageEl.style.backgroundColor = '#dc3545';
                break;
            case 'warning':
                messageEl.style.backgroundColor = '#ffc107';
                messageEl.style.color = '#212529';
                break;
            default:
                messageEl.style.backgroundColor = '#17a2b8';
        }
        
        // Add to document
        document.body.appendChild(messageEl);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 3000);
    }
}

// Create user manager instance
const userManager = new UserManager();