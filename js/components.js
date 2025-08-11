// Reusable UI components

function renderInstructorCard(instructor) {
    // Use mobile-specific card on small screens
    if (window.innerWidth <= 600) {
        return renderMobileInstructorCard(instructor);
    }
    
    const country = getCurrentCountry();
    return `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover cursor-pointer instructor-card" 
             onclick="showInstructorProfile('${instructor.id}')">
            <img src="${instructor.image}" alt="${instructor.name}" class="w-full h-48 object-cover">
            <div class="p-4">
                <div class="flex flex-col mb-3">
                    <div class="flex items-center mb-2">
                        <h4 class="text-lg font-bold flex-1">${instructor.name}</h4>
                        ${instructor.isVerified ? `
                            <span class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full flex items-center">
                                <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                </svg>
                                Verified
                            </span>
                        ` : ''}
                    </div>
                    <span class="text-sm px-2 py-1 rounded inline-block ${beltRankColors[instructor.beltRank] || 'bg-gray-100 text-gray-800'}">
                        ${instructor.beltRank}
                    </span>
                </div>
                <p class="text-gray-600 mb-3 text-sm">
                    ${instructor.martialArts.join(', ')} • ${instructor.experience} years experience
                </p>
                <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center">
                        ${generateStars(instructor.rating)}
                        <span class="ml-2 text-gray-600 text-sm">(${instructor.reviewCount})</span>
                    </div>
                </div>
                ${instructor.isVerified ? `
                    <div class="text-xs text-green-600 mb-3 flex items-center">
                        <svg class="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                        </svg>
                        IBJJF #${instructor.ibjjfNumber}
                    </div>
                ` : ''}
                <div class="flex flex-col gap-3">
                    <div class="text-center">
                        <span class="text-xl font-bold text-bjj-red">${formatPrice(instructor.pricePerHour)}/hr</span>
                    </div>
                    <button class="bg-bjj-red text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors w-full font-medium">
                        View Profile & Book Lesson
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderEventCard(event) {
    return `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
            <img src="${event.image}" alt="${event.title}" class="w-full h-48 object-cover">
            <div class="p-6">
                <div class="flex items-center justify-between mb-2">
                    <span class="bg-bjj-red text-white text-xs font-semibold px-2.5 py-0.5 rounded">
                        ${event.category}
                    </span>
                    <span class="text-gray-500 text-sm">${formatDate(event.date)}</span>
                </div>
                <h3 class="text-xl font-bold mb-2">${event.title}</h3>
                <p class="text-gray-600 mb-4">${truncateText(event.description, 100)}</p>
                <div class="flex items-center justify-between">
                    <div class="flex items-center text-gray-500 text-sm">
                        <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path>
                        </svg>
                        ${event.location}
                    </div>
                    <div class="text-right">
                        <div class="text-2xl font-bold text-bjj-red">${formatPrice(event.price)}</div>
                        <button class="mt-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                            Register
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderGearCard(item) {
    return `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
            <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover">
            <div class="p-6">
                <div class="flex items-center justify-between mb-2">
                    <span class="bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        ${item.category}
                    </span>
                </div>
                <h3 class="text-xl font-bold mb-2">${item.name}</h3>
                <p class="text-gray-600 mb-4">${item.description}</p>
                <div class="flex items-center justify-between">
                    <div class="text-2xl font-bold text-bjj-red">${formatPrice(item.price)}</div>
                    <button class="bg-bjj-red text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderMobileSearchOnly() {
    const country = getCurrentCountry();
    return `
        <div class="mobile-search-form">
            <div class="form-field">
                <label>Martial Art</label>
                <select id="martial-art-filter" class="mobile-select" onchange="updateSearchFilters({martialArt: this.value})">
                    ${martialArtsOptions.map(option => 
                        `<option value="${option}" ${searchFilters.martialArt === option ? 'selected' : ''}>${option}</option>`
                    ).join('')}
                </select>
            </div>
            
            <div class="form-field">
                <label>ZIP Code</label>
                <input type="text" placeholder="City or ZIP Code" class="mobile-input"
                       value="${searchFilters.location || ''}"
                       onchange="updateSearchFilters({location: this.value})">
            </div>
            
            <div class="form-field">
                <label>Price Range</label>
                <div class="price-range">
                    <input type="number" placeholder="Min $0" class="mobile-input price-input"
                           value="${searchFilters.minPrice || ''}"
                           onchange="updateSearchFilters({minPrice: this.value ? parseInt(this.value) : null})">
                    <input type="number" placeholder="Max $0" class="mobile-input price-input"
                           value="${searchFilters.maxPrice || ''}"
                           onchange="updateSearchFilters({maxPrice: this.value ? parseInt(this.value) : null})">
                </div>
            </div>
            
            <button onclick="searchInstructors()" class="mobile-search-btn">Search</button>
            <button onclick="clearSearchFilters()" class="mobile-clear-btn">Clear Filters</button>
        </div>
    `;
}

function renderPureMobileCard(instructor) {
    return `
        <div class="pure-mobile-card" onclick="showInstructorProfile('${instructor.id}')">
            <img src="${instructor.image}" alt="${instructor.name}" class="card-image">
            <div class="card-content">
                <div class="card-header">
                    <h4 class="instructor-name">${instructor.name}</h4>
                    ${instructor.isVerified ? '<span class="verified-badge">✓ Verified</span>' : ''}
                </div>
                <p class="instructor-info">${instructor.martialArts.join(', ')} • ${instructor.experience} years</p>
                <div class="rating-info">
                    ${generateStars(instructor.rating)}
                    <span class="review-count">(${instructor.reviewCount})</span>
                </div>
                <div class="card-footer">
                    <span class="price">${formatPrice(instructor.pricePerHour)}/hr</span>
                    <button class="book-btn" onclick="event.stopPropagation(); showInstructorProfile('${instructor.id}')">Book Lesson</button>
                </div>
            </div>
        </div>
    `;
}

function renderMobileInstructorCard(instructor) {
    const country = getCurrentCountry();
    return `
        <div class="instructor-card-mobile cursor-pointer" onclick="showInstructorProfile('${instructor.id}')">
            <img src="${instructor.image}" alt="${instructor.name}" class="w-full h-48 object-cover rounded-lg mb-4">
            <div class="space-y-3">
                <div class="flex items-center justify-between">
                    <h4 class="text-lg font-bold">${instructor.name}</h4>
                    ${instructor.isVerified ? `
                        <span class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                            ✓ Verified
                        </span>
                    ` : ''}
                </div>
                
                <p class="text-gray-600 text-sm">
                    ${instructor.martialArts.join(', ')} • ${instructor.experience} years
                </p>
                
                <div class="flex items-center">
                    ${generateStars(instructor.rating)}
                    <span class="ml-2 text-gray-600 text-sm">(${instructor.reviewCount})</span>
                </div>
                
                <div class="flex items-center justify-between">
                    <span class="text-xl font-bold text-bjj-red">${formatPrice(instructor.pricePerHour)}/hr</span>
                    <button class="bg-bjj-red text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                        Book Lesson
                    </button>
                </div>
            </div>
        </div>
    `;
}

function clearSearchFilters() {
    searchFilters = {
        martialArt: 'All Martial Arts',
        location: '',
        minPrice: null,
        maxPrice: null
    };
    showPage('instructors');
}

function renderBookingModal(instructor) {
    return `
        <div id="booking-modal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full hidden z-50 p-4">
            <div class="relative top-4 mx-auto max-w-md border shadow-lg rounded-lg bg-white">
                <div class="p-4 text-center">
                    <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-bjj-red mb-4">
                        <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-2">Book a Lesson</h3>
                    <p class="text-sm text-gray-500 mb-4">
                        Book a lesson with ${instructor.name}
                    </p>
                    
                    <div class="space-y-4">
                        <div class="text-left">
                            <label class="block text-sm font-medium text-gray-700 mb-2">Lesson Type</label>
                            <select id="lesson-type" class="w-full border rounded-md px-3 py-3 form-input">
                                ${instructor.lessonTypes.map(lesson => 
                                    `<option value="${lesson.name}" data-price="${lesson.price}">${lesson.name} - ${formatPrice(lesson.price)}</option>`
                                ).join('')}
                            </select>
                        </div>
                        
                        <div class="text-left">
                            <label class="block text-sm font-medium text-gray-700 mb-2">Date</label>
                            <input type="date" id="lesson-date" class="w-full border rounded-md px-3 py-3 form-input">
                        </div>
                        
                        <div class="text-left">
                            <label class="block text-sm font-medium text-gray-700 mb-2">Time</label>
                            <select id="lesson-time" class="w-full border rounded-md px-3 py-3 form-input">
                                <option value="09:00">9:00 AM</option>
                                <option value="10:00">10:00 AM</option>
                                <option value="11:00">11:00 AM</option>
                                <option value="14:00">2:00 PM</option>
                                <option value="15:00">3:00 PM</option>
                                <option value="16:00">4:00 PM</option>
                                <option value="17:00">5:00 PM</option>
                                <option value="18:00">6:00 PM</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="mt-6 space-y-3">
                        <button onclick="confirmBooking('${instructor.id}')" 
                                class="w-full px-4 py-3 bg-bjj-red text-white text-base font-medium rounded-md shadow-sm hover:bg-red-700 transition-colors">
                            Confirm Booking
                        </button>
                        <button onclick="closeModal('booking-modal')" 
                                class="w-full px-4 py-3 bg-gray-300 text-gray-800 text-base font-medium rounded-md shadow-sm hover:bg-gray-400 transition-colors">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function confirmBooking(instructorId) {
    const lessonTypeElement = document.getElementById('lesson-type');
    const dateElement = document.getElementById('lesson-date');
    const timeElement = document.getElementById('lesson-time');
    
    const lessonType = lessonTypeElement.value;
    const date = dateElement.value;
    const time = timeElement.value;
    const price = parseInt(lessonTypeElement.selectedOptions[0].dataset.price);
    
    if (!date) {
        showNotification('Please select a date', 'error');
        return;
    }
    
    bookLesson(instructorId, lessonType, date, time, price);
}