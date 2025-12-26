// Generate realistic construction posts
function generateConstructionPosts(posts) {
    const constructionPosts = [
        { title: "New Office Building Project Completed", content: "We're proud to announce the completion of the downtown office complex. This 15-story building features modern sustainable construction techniques and will house over 500 employees." },
        { title: "Safety First: New Equipment Training", content: "Our team completed advanced safety training this week. We've invested in new protective equipment and updated our safety protocols to ensure every worker goes home safe." },
        { title: "Foundation Work Begins on Residential Complex", content: "Excavation and foundation work has started on our new 200-unit residential project. We're using reinforced concrete foundations to ensure long-term stability." },
        { title: "Bridge Construction Update: Week 12", content: "The main span installation is complete! Our engineering team successfully placed the 150-foot steel beams using our new crane system. Traffic flow will resume next month." },
        { title: "Green Building Certification Achieved", content: "Our latest commercial project received LEED Gold certification. Solar panels, energy-efficient HVAC systems, and sustainable materials made this achievement possible." },
        { title: "Road Construction: Highway 101 Expansion", content: "Phase 1 of the highway expansion is 75% complete. We're adding two additional lanes and upgrading the drainage system to handle increased traffic volume." },
        { title: "Warehouse Construction: Modern Logistics Hub", content: "Breaking ground on a 500,000 sq ft distribution center. This facility will feature automated systems, LED lighting, and 40-foot clear heights for maximum efficiency." },
        { title: "School Renovation Project Underway", content: "Modernizing Lincoln Elementary with new classrooms, updated electrical systems, and ADA-compliant accessibility features. Students will return to a safer, more functional learning environment." },
        { title: "Hospital Wing Addition: Medical Facility Expansion", content: "Construction of the new emergency wing is progressing on schedule. The 3-story addition will double the hospital's capacity and include state-of-the-art medical equipment." },
        { title: "Infrastructure Upgrade: Water Treatment Plant", content: "Upgrading the city's water treatment facility with new filtration systems and backup power generators. This $50M project will serve the community for the next 50 years." }
    ];
    
    return posts.map((post, index) => ({
        ...post,
        title: constructionPosts[index % constructionPosts.length].title,
        content: constructionPosts[index % constructionPosts.length].content
    }));
}
function generateConstructionComments(comments) {
    const constructionComments = [
        { name: "Mike Rodriguez", body: "What type of foundation did you use for this project?" },
        { name: "Sarah Chen", body: "Great work! How long did the concrete curing take?" },
        { name: "David Thompson", body: "Did you encounter any soil stability issues?" },
        { name: "Lisa Martinez", body: "Impressive! What's the load capacity of those beams?" },
        { name: "John Wilson", body: "Safety first! Were there any OSHA inspections?" },
        { name: "Emma Johnson", body: "How did you handle the weather delays?" },
        { name: "Carlos Garcia", body: "What materials did you use for the exterior walls?" },
        { name: "Rachel Brown", body: "The structural engineering looks solid. Who was the architect?" },
        { name: "Tom Anderson", body: "How many workers were on this project?" },
        { name: "Maria Lopez", body: "Did you use prefab components or build everything on-site?" },
        { name: "Steve Miller", body: "What's the timeline for the electrical and plumbing rough-in?" },
        { name: "Jennifer Davis", body: "Excellent project management! How do you coordinate all the trades?" },
        { name: "Robert Taylor", body: "What building codes did you need to comply with?" },
        { name: "Amanda White", body: "The crane work must have been challenging. Any issues?" },
        { name: "Kevin Lee", body: "How do you ensure quality control on large projects like this?" }
    ];
    
    return comments.map((comment, index) => ({
        ...comment,
        name: constructionComments[index % constructionComments.length].name,
        body: constructionComments[index % constructionComments.length].body
    }));
}

let posts = [];
let allComments = [];
let postComments = new Map();
let visibleComments = new Set();
let postIdCounter = 101;
let currentFilter = 'all';
let searchTerm = '';
let isLoading = false;

// Modern features initialization
document.addEventListener('DOMContentLoaded', () => {
    initializeBlog();
    initializeModernFeatures();
});

function initializeModernFeatures() {
    // Dark mode
    const darkModeToggle = document.getElementById('darkModeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateDarkModeIcon(savedTheme);
    
    darkModeToggle.addEventListener('click', toggleDarkMode);
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);
    
    // Filter tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => handleFilter(tab.dataset.category));
    });
    
    // Pull to refresh
    initializePullToRefresh();
    
    // Infinite scroll
    initializeInfiniteScroll();
    
    // Touch gestures for mobile
    initializeTouchGestures();
}

function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateDarkModeIcon(newTheme);
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

function updateDarkModeIcon(theme) {
    const toggle = document.getElementById('darkModeToggle');
    toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function handleSearch(e) {
    searchTerm = e.target.value.toLowerCase();
    renderPosts();
}

function handleFilter(category) {
    currentFilter = category;
    
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.category === category);
    });
    
    renderPosts();
}

function getFilteredPosts() {
    let filtered = posts;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(post => post.category === currentFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.content.toLowerCase().includes(searchTerm)
        );
    }
    
    return filtered;
}

function calculateReadingTime(content) {
    const wordsPerMinute = 200;
    const words = content.split(' ').length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
}
function ActionBar(post) {
    return `
        <div class="post-actions">
            <div class="action-buttons">
                <button class="like-btn ${post.liked ? 'liked' : ''}" onclick="likePost(${post.id})">
                    ${post.liked ? '❤️ Liked' : '🤍 Like'}
                </button>
                <span class="like-count">${post.likes} likes</span>
                <button class="comment-btn" onclick="toggleComments(${post.id})">
                    💬 Comments
                </button>
                <button class="delete-btn" onclick="deletePost(${post.id})">🗑️ Delete</button>
            </div>
            <div class="share-buttons">
                <button class="share-btn" onclick="sharePost(${post.id}, 'twitter')" title="Share on Twitter">🐦</button>
                <button class="share-btn" onclick="sharePost(${post.id}, 'facebook')" title="Share on Facebook">🔗</button>
                <button class="share-btn" onclick="sharePost(${post.id}, 'copy')" title="Copy link">📋</button>
            </div>
        </div>
    `;
}

// Component: Comments section with lazy loading
function CommentsSection(postId, isVisible) {
    if (!isVisible) return '';
    
    const comments = postComments.get(postId);
    
    if (!comments) {
        return '<div class="loading-comments">Loading comments...</div>';
    }
    
    return `
        <div class="comments-section">
            ${comments.slice(0, 3).map(comment => `
                <div class="comment">
                    <strong>${comment.name}</strong>
                    <p>${comment.body}</p>
                </div>
            `).join('')}
        </div>
    `;
}

// Component: PostCard - individual post with enhanced features
function PostCard(post) {
    const readingTime = calculateReadingTime(post.content);
    return `
        <article class="post" data-post-id="${post.id}">
            <div class="post-header">
                <h3 class="post-title">${post.title}</h3>
                <div class="post-meta">
                    <span class="post-date">${post.date}</span>
                    <span class="post-category">${post.category || 'general'}</span>
                </div>
            </div>
            <div class="reading-time">
                🕰️ ${readingTime}
            </div>
            <div class="post-content">${post.content}</div>
            ${ActionBar(post)}
            ${CommentsSection(post.id, visibleComments.has(post.id))}
        </article>
    `;
}

// Component: FeedContainer - main wrapper for the post list with filtering
function FeedContainer(posts) {
    const filteredPosts = getFilteredPosts();
    
    if (filteredPosts.length === 0) {
        const message = searchTerm ? 
            `No posts found for "${searchTerm}"` : 
            currentFilter === 'all' ? 
                'No posts yet. Add your first post above!' : 
                `No posts found in "${currentFilter}" category`;
        return `<p style="text-align: center; color: var(--text-muted); padding: 2rem;">${message}</p>`;
    }
    
    return filteredPosts.map(post => PostCard(post)).join('');
}

// Fetch posts from JSONPlaceholder API
async function initializeBlog() {
    try {
        const postsResponse = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
        const commentsResponse = await fetch('https://jsonplaceholder.typicode.com/comments');
        
        const fetchedPosts = await postsResponse.json();
        const fetchedComments = await commentsResponse.json();
        allComments = generateConstructionComments(fetchedComments);
        
        const constructionPosts = generateConstructionPosts(fetchedPosts);
        posts = constructionPosts.map(post => ({
            ...post,
            date: new Date().toLocaleDateString(),
            likes: Math.floor(Math.random() * 20),
            liked: false
        }));
        postIdCounter = Math.max(...posts.map(p => p.id)) + 1;
        renderPosts();
    } catch (error) {
        console.error('Error fetching posts:', error);
        renderPosts();
    }
}

function addPost() {
    const title = document.getElementById('postTitle').value.trim();
    const content = document.getElementById('postContent').value.trim();
    const category = document.getElementById('postCategory').value;
    
    if (!title || !content) {
        alert('Please fill in both title and content');
        return;
    }
    
    const newPost = {
        id: postIdCounter++,
        title: title,
        content: content,
        category: category,
        date: new Date().toLocaleDateString(),
        likes: 0,
        liked: false
    };
    
    posts.unshift(newPost);
    document.getElementById('postTitle').value = '';
    document.getElementById('postContent').value = '';
    document.getElementById('postCategory').value = 'general';
    
    // Save to localStorage
    localStorage.setItem('blogPosts', JSON.stringify(posts));
    
    renderPosts();
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(100);
    }
}

// Toggle comments visibility with lazy loading
function toggleComments(postId) {
    if (visibleComments.has(postId)) {
        visibleComments.delete(postId);
    } else {
        visibleComments.add(postId);
        // Lazy load comments for this post if not already loaded
        if (!postComments.has(postId)) {
            const comments = allComments.filter(c => c.postId === postId);
            postComments.set(postId, comments);
        }
    }
    renderPosts();
}

// Like Function - toggle liked state and update UI
function likePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        renderPosts();
    }
}

// Delete Function - optional API call then update local state
async function deletePost(postId) {
    if (confirm('Are you sure you want to delete this post?')) {
        try {
            await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
                method: 'DELETE'
            });
        } catch (error) {
            console.log('API call failed, but continuing with local delete');
        }
        posts = posts.filter(p => p.id !== postId);
        renderPosts();
    }
}

function renderPosts() {
    const container = document.getElementById('blogPosts');
    container.innerHTML = FeedContainer(posts);
}

// Initialize the blog when page loads
document.addEventListener('DOMContentLoaded', initializeBlog);
// Share functionality
function sharePost(postId, platform) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    const url = window.location.href;
    const text = `Check out this post: ${post.title}`;
    
    switch (platform) {
        case 'twitter':
            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
            break;
        case 'facebook':
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
            break;
        case 'copy':
            navigator.clipboard.writeText(`${text} - ${url}`).then(() => {
                showToast('Link copied to clipboard!');
            });
            break;
    }
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
}

// Toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--primary-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: 25px;
        z-index: 1000;
        animation: slideInUp 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Pull to refresh functionality
function initializePullToRefresh() {
    let startY = 0;
    let currentY = 0;
    let isPulling = false;
    const pullToRefresh = document.getElementById('pullToRefresh');
    
    document.addEventListener('touchstart', (e) => {
        if (window.scrollY === 0) {
            startY = e.touches[0].clientY;
            isPulling = true;
        }
    });
    
    document.addEventListener('touchmove', (e) => {
        if (!isPulling) return;
        
        currentY = e.touches[0].clientY;
        const pullDistance = currentY - startY;
        
        if (pullDistance > 100) {
            pullToRefresh.classList.add('visible');
        } else {
            pullToRefresh.classList.remove('visible');
        }
    });
    
    document.addEventListener('touchend', () => {
        if (isPulling && currentY - startY > 100) {
            refreshPosts();
        }
        isPulling = false;
        pullToRefresh.classList.remove('visible');
    });
}

// Refresh posts
async function refreshPosts() {
    showToast('Refreshing posts...');
    await initializeBlog();
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
}

// Infinite scroll
function initializeInfiniteScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isLoading) {
                loadMorePosts();
            }
        });
    });
    
    const loadingIndicator = document.getElementById('loadingIndicator');
    if (loadingIndicator) {
        observer.observe(loadingIndicator);
    }
}

// Load more posts (simulated)
function loadMorePosts() {
    if (isLoading) return;
    
    isLoading = true;
    const loadingIndicator = document.getElementById('loadingIndicator');
    loadingIndicator.style.display = 'block';
    
    // Simulate API delay
    setTimeout(() => {
        // In a real app, you'd fetch more posts here
        isLoading = false;
        loadingIndicator.style.display = 'none';
    }, 1000);
}

// Touch gestures for mobile
function initializeTouchGestures() {
    let startX = 0;
    let startY = 0;
    let currentPost = null;
    
    document.addEventListener('touchstart', (e) => {
        const post = e.target.closest('.post');
        if (post) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            currentPost = post;
        }
    });
    
    document.addEventListener('touchmove', (e) => {
        if (!currentPost) return;
        
        const currentX = e.touches[0].clientX;
        const currentY = e.touches[0].clientY;
        const deltaX = currentX - startX;
        const deltaY = Math.abs(currentY - startY);
        
        // Only handle horizontal swipes
        if (deltaY > 50) return;
        
        if (deltaX > 100) {
            currentPost.classList.add('swipe-right');
        } else if (deltaX < -100) {
            currentPost.classList.add('swipe-left');
        } else {
            currentPost.classList.remove('swipe-left', 'swipe-right');
        }
    });
    
    document.addEventListener('touchend', (e) => {
        if (!currentPost) return;
        
        const currentX = e.changedTouches[0].clientX;
        const deltaX = currentX - startX;
        
        if (deltaX > 150) {
            // Swipe right - like post
            const postId = parseInt(currentPost.dataset.postId);
            likePost(postId);
        } else if (deltaX < -150) {
            // Swipe left - delete post
            const postId = parseInt(currentPost.dataset.postId);
            deletePost(postId);
        }
        
        currentPost.classList.remove('swipe-left', 'swipe-right');
        currentPost = null;
    });
}

// Service Worker for PWA functionality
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

// PWA Install prompt
let deferredPrompt;
let installButton;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallButton();
});

function showInstallButton() {
    if (!installButton) {
        installButton = document.createElement('button');
        installButton.textContent = '📱 Install App';
        installButton.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 1rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
            z-index: 1000;
            font-size: 0.9rem;
            animation: slideInUp 0.3s ease;
        `;
        installButton.addEventListener('click', installApp);
        document.body.appendChild(installButton);
    }
}

function installApp() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the install prompt');
                showToast('App installed successfully!');
            }
            deferredPrompt = null;
            if (installButton) {
                installButton.remove();
                installButton = null;
            }
        });
    }
}

window.addEventListener('appinstalled', () => {
    console.log('PWA was installed');
    showToast('Welcome to BuildCorp Blog App!');
    if (installButton) {
        installButton.remove();
        installButton = null;
    }
});

// Load saved posts from localStorage
function loadSavedPosts() {
    const saved = localStorage.getItem('blogPosts');
    if (saved) {
        const savedPosts = JSON.parse(saved);
        posts = [...savedPosts, ...posts];
    }
}

// Enhanced initialization
async function initializeBlog() {
    try {
        const postsResponse = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
        const commentsResponse = await fetch('https://jsonplaceholder.typicode.com/comments');
        
        const fetchedPosts = await postsResponse.json();
        const fetchedComments = await commentsResponse.json();
        allComments = generateConstructionComments(fetchedComments);
        
        const constructionPosts = generateConstructionPosts(fetchedPosts);
        const apiPosts = constructionPosts.map((post, index) => ({
            ...post,
            category: ['general', 'safety', 'projects', 'equipment'][index % 4],
            date: new Date().toLocaleDateString(),
            likes: Math.floor(Math.random() * 20),
            liked: false
        }));
        
        posts = apiPosts;
        loadSavedPosts(); // Load any locally saved posts
        
        postIdCounter = Math.max(...posts.map(p => p.id)) + 1;
        renderPosts();
    } catch (error) {
        console.error('Error fetching posts:', error);
        loadSavedPosts(); // Fallback to saved posts
        renderPosts();
    }
}