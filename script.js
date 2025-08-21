document.addEventListener('DOMContentLoaded', function() {
  // Initialize animations
  initAnimations();
  
  // Load featured books
  loadFeaturedBooks();
  
  // Load all books on books page
  if (document.getElementById('booksGrid')) {
    loadBooks();
  }
  
  // Initialize contact form
  if (document.getElementById('contactForm')) {
    initContactForm();
  }
  
  // Initialize sell form
  if (document.getElementById('sellBookForm')) {
    initSellForm();
  }
  
  // Update footer year
  updateFooterYear();
  
  // Animate stats
  animateStats();
});

function initAnimations() {
  // Add animation classes to elements
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  animateElements.forEach(el => observer.observe(el));
}

function loadFeaturedBooks() {
  const featuredContainer = document.getElementById('featuredBooks');
  if (!featuredContainer) return;
  
  const featuredBooks = [
    {
      id: '1',
      title: 'Data Structures in C',
      author: 'Reema Thareja',
      category: 'Programming',
      condition: 'Good',
      price: 250,
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1200&auto=format&fit=crop',
      rating: 4.5
    },
    {
      id: '2',
      title: 'Operating Systems',
      author: 'Galvin',
      category: 'OS',
      condition: 'Good',
      price: 280,
      image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=1200&auto=format&fit=crop',
      rating: 4
    },
    {
      id: '3',
      title: 'Computer Networks',
      author: 'Tanenbaum',
      category: 'Networks',
      condition: 'Fair',
      price: 220,
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop',
      rating: 3.5
    },
    {
      id: '4',
      title: 'Database Systems',
      author: 'Korth',
      category: 'DBMS',
      condition: 'Very Good',
      price: 300,
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1200&auto=format&fit=crop',
      rating: 4
    }
  ];
  
  const html = featuredBooks.map(book => `
    <div class="col-md-6 col-lg-3 mb-4">
      <div class="card book-card h-100">
        <img src="${book.image}" class="card-img-top" alt="${book.title}">
        <div class="card-body">
          <h5 class="card-title">${book.title}</h5>
          <p class="card-text small text-muted">By ${book.author} · ${book.condition} · ₹${book.price}</p>
          <div class="rating mb-2">
            ${getRatingStars(book.rating)}
          </div>
          <a href="book-details.html?id=${book.id}" class="btn btn-sm btn-primary w-100">View Details</a>
        </div>
      </div>
    </div>
  `).join('');
  
  featuredContainer.innerHTML = html;
}

function loadBooks() {
  const booksGrid = document.getElementById('booksGrid');
  if (!booksGrid) return;
  
  const books = [
    {
      id: '1',
      title: 'Data Structures in C',
      author: 'Reema Thareja',
      category: 'Programming',
      condition: 'Good',
      price: 250,
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1200&auto=format&fit=crop',
      rating: 4.5,
      postedDate: '2023-06-15'
    },
    {
      id: '2',
      title: 'Operating Systems',
      author: 'Galvin',
      category: 'OS',
      condition: 'Good',
      price: 280,
      image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=1200&auto=format&fit=crop',
      rating: 4,
      postedDate: '2023-06-10'
    },
    {
      id: '3',
      title: 'Computer Networks',
      author: 'Tanenbaum',
      category: 'Networks',
      condition: 'Fair',
      price: 220,
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop',
      rating: 3.5,
      postedDate: '2023-06-05'
    },
    {
      id: '4',
      title: 'Database Systems',
      author: 'Korth',
      category: 'DBMS',
      condition: 'Very Good',
      price: 300,
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1200&auto=format&fit=crop',
      rating: 4,
      postedDate: '2023-05-28'
    },
    {
      id: '5',
      title: 'Discrete Mathematics',
      author: 'Rosen',
      category: 'Math',
      condition: 'Like New',
      price: 350,
      image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=1200&auto=format&fit=crop',
      rating: 4.5,
      postedDate: '2023-05-20'
    },
    {
      id: '6',
      title: 'Artificial Intelligence',
      author: 'Russell',
      category: 'Programming',
      condition: 'Good',
      price: 320,
      image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200&auto=format&fit=crop',
      rating: 4,
      postedDate: '2023-05-15'
    },
    {
      id: '7',
      title: 'Computer Organization',
      author: 'Stallings',
      category: 'Architecture',
      condition: 'Fair',
      price: 240,
      image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1200&auto=format&fit=crop',
      rating: 3,
      postedDate: '2023-05-10'
    },
    {
      id: '8',
      title: 'Software Engineering',
      author: 'Pressman',
      category: 'Programming',
      condition: 'Very Good',
      price: 280,
      image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=1200&auto=format&fit=crop',
      rating: 4,
      postedDate: '2023-05-05'
    }
  ];
  
  const html = books.map(book => `
    <div class="col-md-6 col-lg-4 col-xl-3 mb-4">
      <div class="card book-card h-100">
        <img src="${book.image}" class="card-img-top" alt="${book.title}">
        <div class="card-body">
          <h5 class="card-title">${book.title}</h5>
          <p class="card-text small text-muted">By ${book.author} · ${book.condition} · ₹${book.price}</p>
          <div class="rating mb-2">
            ${getRatingStars(book.rating)}
          </div>
          <div class="d-flex justify-content-between">
            <a href="book-details.html?id=${book.id}" class="btn btn-sm btn-outline-primary">Details</a>
            <button class="btn btn-sm btn-primary">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
  
  booksGrid.innerHTML = html;
}

function getRatingStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  let stars = '';
  
  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }
  
  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }
  
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }
  
  return stars;
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(function() {
      // Show success message
      submitBtn.innerHTML = '<i class="fas fa-check me-2"></i> Message Sent!';
      
      // Reset form after delay
      setTimeout(function() {
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success alert
        const alert = document.createElement('div');
        alert.className = 'alert alert-success mt-3';
        alert.innerHTML = '<i class="fas fa-check-circle me-2"></i> Thank you for your message! We will get back to you soon.';
        form.appendChild(alert);
        
        // Remove alert after 5 seconds
        setTimeout(function() {
          alert.remove();
        }, 5000);
      }, 1500);
    }, 2000);
  });
}

function initSellForm() {
  const form = document.getElementById('sellBookForm');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Listing Book...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(function() {
      // Show success message
      submitBtn.innerHTML = '<i class="fas fa-check me-2"></i> Book Listed!';
      
      // Reset form after delay
      setTimeout(function() {
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success alert
        const alert = document.createElement('div');
        alert.className = 'alert alert-success mt-3';
        alert.innerHTML = '<i class="fas fa-check-circle me-2"></i> Your book has been listed successfully! View your <a href="my-listings.html" class="alert-link">listings</a>.';
        form.appendChild(alert);
        
        // Remove alert after 5 seconds
        setTimeout(function() {
          alert.remove();
        }, 5000);
      }, 1500);
    }, 2000);
  });
}

function updateFooterYear() {
  const yearElements = document.querySelectorAll('#year');
  const currentYear = new Date().getFullYear();
  
  yearElements.forEach(el => {
    el.textContent = currentYear;
  });
}

function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-count'));
    const suffix = stat.textContent.includes('₹') ? '₹' : '';
    const duration = 1500;
    const start = 0;
    const startTime = performance.now();
    
    function updateNumber(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(progress * (target - start) + start);
      
      stat.textContent = suffix + value.toLocaleString() + (progress < 1 ? '+' : '');
      
      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      }
    }
    
    requestAnimationFrame(updateNumber);
  });
}
