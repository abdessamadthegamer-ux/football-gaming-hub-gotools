// js/blog.js
// Blog data
const blogPosts = [
    {
        id: 1,
        title: "eFootball 2024 Update Released",
        date: "June 15, 2023",
        category: "Update",
        content: "The latest eFootball 2024 update brings new players, improved gameplay mechanics, and updated team rosters. Download now to experience the changes!",
        image: "efootball-update"
    },
    {
        id: 2,
        title: "World Cup 2026 Qualifiers Begin",
        date: "May 28, 2023",
        category: "News",
        content: "The qualification matches for World Cup 2026 have officially begun. Follow our coverage for the latest scores and standings.",
        image: "world-cup"
    },
    {
        id: 3,
        title: "New Penalty Shootout Mode Added",
        date: "May 15, 2023",
        category: "Update",
        content: "We've just added a new penalty shootout game mode! Test your skills against the goalkeeper and earn coins for each goal scored.",
        image: "penalty-mode"
    },
    {
        id: 4,
        title: "Summer Tournament Announcement",
        date: "April 30, 2023",
        category: "Tournament",
        content: "Join our summer tournament starting next month! Compete against players worldwide for a chance to win exclusive rewards.",
        image: "tournament"
    },
    {
        id: 5,
        title: "Mobile Version Coming Soon",
        date: "April 18, 2023",
        category: "News",
        content: "We're excited to announce that a mobile version of Football Arena will be released later this year. Stay tuned for more details!",
        image: "mobile-version"
    },
    {
        id: 6,
        title: "Community Challenges Launched",
        date: "April 5, 2023",
        category: "Update",
        content: "New weekly community challenges are now available. Complete special objectives to earn bonus coins and exclusive items.",
        image: "challenges"
    }
];

// Load blog posts into the page
function loadBlogPosts() {
    const blogContainer = document.getElementById('blog-container');
    if (!blogContainer) return;
    
    // Clear existing content
    blogContainer.innerHTML = '';
    
    // Create blog post cards
    blogPosts.forEach(post => {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';
        
        blogCard.innerHTML = `
            <div class="blog-image">
                <i class="fas fa-newspaper"></i>
            </div>
            <div class="blog-content">
                <div class="blog-date">${post.date} | ${post.category}</div>
                <h3>${post.title}</h3>
                <p>${post.content}</p>
                <a href="#" class="blog-read-more">Read More</a>
            </div>
        `;
        
        blogContainer.appendChild(blogCard);
    });
}

// Load leaderboard data
function loadLeaderboardData() {
    const leaderboardBody = document.getElementById('leaderboard-body');
    if (!leaderboardBody) return;
    
    // Clear existing content
    leaderboardBody.innerHTML = '';
    
    // Generate sample leaderboard data
    const leaderboardData = [];
    for (let i = 1; i <= 20; i++) {
        leaderboardData.push({
            rank: i,
            username: `Player${i}`,
            score: Math.floor(Math.random() * 1000),
            coins: Math.floor(Math.random() * 5000)
        });
    }
    
    // Sort by score (descending)
    leaderboardData.sort((a, b) => b.score - a.score);
    
    // Update ranks after sorting
    leaderboardData.forEach((player, index) => {
        player.rank = index + 1;
    });
    
    // Create table rows
    leaderboardData.forEach(player => {
        const row = document.createElement('tr');
        
        // Add special class for top 3 players
        if (player.rank <= 3) {
            row.className = `top-${player.rank}`;
        }
        
        row.innerHTML = `
            <td>${player.rank}</td>
            <td>${player.username}</td>
            <td>${player.score}</td>
            <td>${player.coins}</td>
        `;
        
        leaderboardBody.appendChild(row);
    });
    
    // Add tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // In a real app, you would load different data based on the tab
            // For this demo, we'll just use the same data
        });
    });
}

// Initialize blog when page loads
if (document.getElementById('blog-container')) {
    loadBlogPosts();
}

// Initialize leaderboard when page loads
if (document.getElementById('leaderboard-body')) {
    loadLeaderboardData();
}