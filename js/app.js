// Global application state
let currentUser = null;
let currentCountry = 'US';
let searchFilters = {
    martialArt: 'All Martial Arts',
    location: '',
    minPrice: null,
    maxPrice: null
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen after a short delay
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        showPage('home');
    }, 1000);

    // Setup mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Load saved country preference
    const savedCountry = localStorage.getItem('selectedCountry');
    if (savedCountry && countries[savedCountry]) {
        currentCountry = savedCountry;
        document.getElementById('country-selector').value = savedCountry;
    }
});

// Navigation functions
function showPage(pageName) {
    const mainContent = document.getElementById('main-content');
    
    // Update navigation active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('text-bjj-red', 'font-bold');
        link.classList.add('text-gray-900');
    });
    
    // Hide mobile menu
    document.getElementById('mobile-menu').classList.add('hidden');
    
    // Load the appropriate page
    switch(pageName) {
        case 'home':
            mainContent.innerHTML = renderHomePage();
            break;
        case 'instructors':
            mainContent.innerHTML = renderInstructorsPage();
            break;
        case 'events':
            mainContent.innerHTML = renderEventsPage();
            break;
        case 'gear':
            mainContent.innerHTML = renderGearPage();
            break;
        case 'dashboard':
            mainContent.innerHTML = renderDashboardPage();
            break;
        case 'instructor-profile':
            // This will be called with an instructor ID
            break;
        default:
            mainContent.innerHTML = renderHomePage();
    }
    
    // Update URL without page reload
    history.pushState({page: pageName}, '', `#${pageName}`);
}

function showInstructorProfile(instructorId) {
    const instructor = mockData.instructors.find(i => i.id === instructorId);
    if (instructor) {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = renderInstructorProfilePage(instructor);
        history.pushState({page: 'instructor-profile', id: instructorId}, '', `#instructor/${instructorId}`);
    }
}

// Country and localization functions
function changeCountry() {
    const selector = document.getElementById('country-selector');
    currentCountry = selector.value;
    localStorage.setItem('selectedCountry', currentCountry);
    
    // Refresh current page to update currency/localization
    const currentPage = getCurrentPageFromUrl();
    showPage(currentPage);
}

function getCurrentPageFromUrl() {
    const hash = window.location.hash.slice(1);
    if (hash.startsWith('instructor/')) {
        return 'instructor-profile';
    }
    return hash || 'home';
}

function getCurrentCountry() {
    return countries[currentCountry];
}

function formatPrice(amount) {
    const country = getCurrentCountry();
    return `${country.currencySymbol}${amount}`;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString(currentCountry === 'US' ? 'en-US' : 'en-GB');
}

// Search and filter functions
function updateSearchFilters(newFilters) {
    searchFilters = { ...searchFilters, ...newFilters };
    if (getCurrentPageFromUrl() === 'instructors') {
        showPage('instructors');
    }
}

function searchInstructors() {
    // Just trigger a refresh of the instructors page to apply current filters
    showPage('instructors');
}

function filterInstructors(instructors) {
    return instructors.filter(instructor => {
        // Martial art filter
        if (searchFilters.martialArt && searchFilters.martialArt !== 'All Martial Arts') {
            const hasMatchingArt = instructor.martialArts.some(art => 
                art.toLowerCase().includes(searchFilters.martialArt.toLowerCase())
            );
            if (!hasMatchingArt) return false;
        }

        // Price range filter
        if (searchFilters.minPrice && instructor.pricePerHour < searchFilters.minPrice) return false;
        if (searchFilters.maxPrice && instructor.pricePerHour > searchFilters.maxPrice) return false;

        return true;
    });
}

// Booking functions
function bookLesson(instructorId, lessonType, date, time, price) {
    const instructor = mockData.instructors.find(i => i.id === instructorId);
    if (!instructor) {
        showNotification('Instructor not found', 'error');
        return;
    }

    // Create booking object
    const booking = {
        id: Date.now().toString(),
        instructorId: instructorId,
        instructorName: instructor.name,
        studentId: 'current-user',
        studentName: 'Current User',
        lessonType: lessonType,
        date: date,
        time: time,
        price: price,
        status: 'Pending',
        createdAt: new Date().toISOString()
    };

    // Add to local storage bookings
    const existingBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    existingBookings.push(booking);
    localStorage.setItem('userBookings', JSON.stringify(existingBookings));
    
    showNotification('Lesson booked successfully!', 'success');
    closeModal('booking-modal');
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

// Notification functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Handle browser back/forward buttons
window.addEventListener('popstate', function(event) {
    const page = event.state?.page || 'home';
    if (page === 'instructor-profile' && event.state?.id) {
        showInstructorProfile(event.state.id);
    } else {
        showPage(page);
    }
});

// Utility functions
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
        } else {
            stars += '<svg class="w-4 h-4 text-gray-300 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
        }
    }
    return stars;
}