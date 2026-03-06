function loadPosts() {
    const grid = document.getElementById('postGrid');
    grid.innerHTML = '';

    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.innerHTML = `
            ${isAdmin ? `<button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>` : ''}
            
            <div class="img-container">
                <img src="${post.image}" alt="${post.title}">
            </div>
            
            <div class="post-info">
                <div class="post-title">${post.title}</div>
                <div class="post-desc">${post.description}</div>
                
                <a href="https://wa.me/918807484121?text=Hi, I am interested in the ${post.title}" class="buy-btn">
                   🛒 BUY NOW
                </a>
            </div>
        `;
        grid.appendChild(card);
    });
}
function loadPosts() {
    const grid = document.getElementById('postGrid');
    grid.innerHTML = '';

    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.innerHTML = `
            ${isAdmin ? `<button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>` : ''}
            
            <div class="img-container">
                <button class="zoom-btn-icon" onclick="toggleZoom(this)">🔍</button>
                
                <img src="${post.image}" class="bike-image" alt="${post.title}">
            </div>
            
            <div class="post-info">
                <div class="post-title">${post.title}</div>
                <div class="post-desc">${post.description}</div>
                <a href="https://wa.me/918807484121?text=Interested in ${post.title}" class="buy-btn">
                   🛒 BUY NOW
                </a>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Function to handle the click
function toggleZoom(btn) {
    const img = btn.nextElementSibling; // Finds the <img> right after the button
    img.classList.toggle('is-zoomed');
    
    // Change icon based on state
    if(img.classList.contains('is-zoomed')) {
        btn.innerHTML = "❌"; // Close zoom
    } else {
        btn.innerHTML = "🔍"; // Open zoom
    }
}
