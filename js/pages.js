// Page rendering functions

function renderHomePage() {
    return `
        <!-- Hero Section -->
        <section class="gradient-bg text-white py-8">
            <div class="mobile-container text-center">
                <h1 class="text-3xl font-bold mb-3">OSS!</h1>
                <p class="text-base mb-4">Connect with verified martial arts instructors worldwide</p>
                <p class="text-sm mb-6 max-w-lg mx-auto">Find expert instructors, book personalized lessons, and join events in Brazilian Jiu-Jitsu, MMA, and other martial arts disciplines.</p>
                
                <div class="flex flex-col space-y-3 max-w-sm mx-auto">
                    <button onclick="showPage('instructors')" class="mobile-btn w-full bg-white text-gray-900 hover:bg-gray-100 font-semibold">
                        Search Instructors
                    </button>
                    <button onclick="showPage('events')" class="mobile-btn w-full border border-white text-white hover:bg-white hover:text-gray-900 font-semibold">
                        Browse Events
                    </button>
                </div>
            </div>
        </section>

        <!-- Featured Instructors -->
        <section class="py-16">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <h2 class="text-3xl font-bold text-gray-900 mb-4">Featured Instructors</h2>
                    <p class="text-xl text-gray-600">Learn from verified martial arts experts</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${mockData.instructors.slice(0, 3).map(instructor => renderInstructorCard(instructor)).join('')}
                </div>
                <div class="text-center mt-8 space-y-3">
                    <button onclick="showPage('instructors')" class="mobile-btn bg-red-600 text-white hover:bg-red-700 max-w-xs mx-auto">
                        Search Instructors
                    </button>
                    <button onclick="showPage('instructors')" class="mobile-btn bg-gray-100 text-gray-700 hover:bg-gray-200 max-w-xs mx-auto">
                        Book a Lesson
                    </button>
                </div>
            </div>
        </section>

        <!-- Features Section -->
        <section class="py-16 bg-gray-100">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <h2 class="text-3xl font-bold text-gray-900 mb-4">Why Choose OSS!</h2>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="text-center">
                        <div class="bg-bjj-red text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold mb-2">Verified Instructors</h3>
                        <p class="text-gray-600">All instructors are verified through IBJJF certification and background checks</p>
                    </div>
                    <div class="text-center">
                        <div class="bg-bjj-red text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold mb-2">Easy Booking</h3>
                        <p class="text-gray-600">Book lessons instantly with our simple scheduling system</p>
                    </div>
                    <div class="text-center">
                        <div class="bg-bjj-red text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold mb-2">Global Community</h3>
                        <p class="text-gray-600">Connect with martial artists from around the world</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Recent Events -->
        <section class="py-16">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <h2 class="text-3xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
                    <p class="text-xl text-gray-600">Join competitions, seminars, and workshops</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${mockData.events.slice(0, 3).map(event => renderEventCard(event)).join('')}
                </div>
                <div class="text-center mt-8">
                    <button onclick="showPage('events')" class="mobile-btn bg-red-600 text-white hover:bg-red-700 max-w-xs mx-auto">
                        View All Events
                    </button>
                </div>
            </div>
        </section>
    `;
}

function renderInstructorsPage() {
    const filteredInstructors = filterInstructors(mockData.instructors);
    
    // Always render mobile-optimized version
    return `
        <div class="mobile-container">
            <!-- Mobile Header -->
            <div class="text-center mb-6">
                <h1 class="text-2xl font-bold text-gray-900 mb-2">Find Your Instructor</h1>
                <p class="text-gray-600">Browse our network of experienced martial arts instructors</p>
            </div>

            <!-- Mobile Search Panel -->
            <div class="mobile-card mb-6">
                ${renderMobileSearchFilters()}
            </div>

            <!-- Results Count -->
            <div class="mb-4">
                <h2 class="text-lg font-semibold text-gray-900">
                    ${filteredInstructors.length} instructor${filteredInstructors.length !== 1 ? 's' : ''} found
                </h2>
            </div>
            
            <!-- Mobile Instructor Cards -->
            <div class="space-y-4">
                ${filteredInstructors.length > 0 
                    ? filteredInstructors.map(instructor => renderMobileInstructorCard(instructor)).join('')
                    : '<div class="text-center py-12"><p class="text-gray-500">No instructors found matching your criteria</p></div>'
                }
            </div>
        </div>
    `;
}

function renderMobileSearchFilters() {
    const country = getCurrentCountry();
    return `
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Martial Art</label>
                <select id="martial-art-filter" class="w-full p-3 border border-gray-300 rounded-xl bg-white" onchange="updateSearchFilters({martialArt: this.value})">
                    ${martialArtsOptions.map(option => 
                        `<option value="${option}" ${searchFilters.martialArt === option ? 'selected' : ''}>${option}</option>`
                    ).join('')}
                </select>
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input type="text" placeholder="City or ZIP Code" class="w-full p-3 border border-gray-300 rounded-xl"
                       value="${searchFilters.location || ''}"
                       onchange="updateSearchFilters({location: this.value})">
            </div>
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <div class="grid grid-cols-2 gap-2">
                    <input type="number" placeholder="Min $0" class="w-full p-3 border border-gray-300 rounded-xl"
                           value="${searchFilters.minPrice || ''}"
                           onchange="updateSearchFilters({minPrice: this.value ? parseInt(this.value) : null})">
                    <input type="number" placeholder="Max $0" class="w-full p-3 border border-gray-300 rounded-xl"
                           value="${searchFilters.maxPrice || ''}"
                           onchange="updateSearchFilters({maxPrice: this.value ? parseInt(this.value) : null})">
                </div>
            </div>
            
            <div class="space-y-2">
                <button onclick="searchInstructors()" class="mobile-btn w-full bg-red-600 text-white hover:bg-red-700">
                    🔍 Search Instructors
                </button>
                <button onclick="clearSearchFilters()" class="mobile-btn w-full bg-gray-100 text-gray-700 hover:bg-gray-200">
                    Clear Filters
                </button>
            </div>
        </div>
    `;
}

function renderMobileInstructorCard(instructor) {
    return `
        <div class="mobile-card cursor-pointer hover:shadow-lg transition-shadow" onclick="showInstructorProfile('${instructor.id}')">
            <img src="${instructor.image}" alt="${instructor.name}" class="w-full h-48 object-cover rounded-xl mb-4">
            
            <div class="space-y-3">
                <div class="flex items-start justify-between">
                    <div class="flex-1">
                        <h3 class="text-lg font-bold text-gray-900 mb-1">${instructor.name}</h3>
                        <p class="text-sm text-gray-600">${instructor.martialArts.join(', ')} • ${instructor.experience} years</p>
                    </div>
                    ${instructor.isVerified ? `
                        <span class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                            ✓ Verified
                        </span>
                    ` : ''}
                </div>
                
                <div class="flex items-center space-x-1">
                    ${generateStars(instructor.rating)}
                    <span class="text-sm text-gray-600 ml-1">(${instructor.reviewCount})</span>
                </div>
                
                <div class="flex items-center justify-between pt-2">
                    <span class="text-xl font-bold text-red-600">${formatPrice(instructor.pricePerHour)}/hr</span>
                    <button class="mobile-btn bg-red-600 text-white hover:bg-red-700 px-4 py-2" 
                            onclick="event.stopPropagation(); showInstructorProfile('${instructor.id}')">
                        📅 Book Lesson
                    </button>
                </div>
            </div>
        </div>
    `;
}
    
    // Desktop version
    return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <!-- Header -->
            <div class="text-center mb-12">
                <h1 class="text-4xl font-bold text-gray-900 mb-4">Find Your Instructor</h1>
                <p class="text-xl text-gray-600">Browse our network of experienced martial arts instructors</p>
            </div>

            <!-- Search & Filter Bar -->
            ${renderSearchFilters()}

            <!-- Results -->
            <div class="mb-6">
                <h2 class="text-2xl font-semibold text-gray-900">
                    ${filteredInstructors.length} instructor${filteredInstructors.length !== 1 ? 's' : ''} found
                </h2>
            </div>

            <!-- Instructors Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${filteredInstructors.length > 0 
                    ? filteredInstructors.map(instructor => renderInstructorCard(instructor)).join('')
                    : '<div class="col-span-full text-center py-12"><p class="text-gray-500 text-lg">No instructors found matching your criteria</p></div>'
                }
            </div>
        </div>
    `;
}

function renderInstructorProfilePage(instructor) {
    return `
        <div class="min-h-screen bg-gray-50 p-4">
            <div class="max-w-4xl mx-auto">
                <!-- Back Button -->
                <button onclick="showPage('instructors')" class="mb-4 text-bjj-red hover:text-red-700 flex items-center">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                    </svg>
                    Back to Instructors
                </button>

                <!-- Profile Header -->
                <div class="bg-white rounded-lg shadow-lg mb-6 p-8">
                    <div class="text-center">
                        <div class="flex flex-col items-center space-y-4">
                            <img src="${instructor.image}" alt="${instructor.name}" class="w-32 h-32 rounded-full object-cover">
                            
                            <div>
                                <div class="flex items-center justify-center gap-3 mb-2">
                                    <h1 class="text-3xl font-bold">${instructor.name}</h1>
                                    ${instructor.isVerified ? `
                                        <span class="bg-green-100 text-green-800 border-green-200 text-sm px-3 py-1 rounded-full flex items-center">
                                            <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                            </svg>
                                            Verified
                                        </span>
                                    ` : ''}
                                </div>
                                <span class="inline-block px-3 py-1 text-sm rounded ${beltRankColors[instructor.beltRank] || 'bg-gray-100 text-gray-800'} mb-2">
                                    ${instructor.beltRank} - ${instructor.martialArts.join(", ")}
                                </span>
                                <p class="text-lg font-semibold text-bjj-red">${formatPrice(instructor.pricePerHour)}/hour</p>
                                ${instructor.isVerified ? `
                                    <p class="text-sm text-green-600 mt-1">✓ IBJJF Verified Instructor</p>
                                ` : ''}
                            </div>

                            <!-- Rating -->
                            <div class="flex items-center space-x-2">
                                <div class="flex">
                                    ${generateStars(instructor.rating)}
                                </div>
                                <span class="text-sm text-gray-600">
                                    ${instructor.rating.toFixed(1)} (${instructor.reviewCount} review${instructor.reviewCount !== 1 ? 's' : ''})
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Stats and Info -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <!-- Stats -->
                    <div class="bg-white rounded-lg shadow-lg p-6">
                        <h2 class="text-xl font-semibold mb-4">Stats</h2>
                        <div class="grid grid-cols-2 gap-4 text-center">
                            <div>
                                <div class="text-bjj-red mb-1">
                                    <svg class="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </div>
                                <div class="text-2xl font-bold">${instructor.experience}</div>
                                <div class="text-sm text-gray-600">Years Experience</div>
                            </div>
                            <div>
                                <div class="text-bjj-red mb-1">
                                    <svg class="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"></path>
                                    </svg>
                                </div>
                                <div class="text-2xl font-bold">${instructor.studentsCount}</div>
                                <div class="text-sm text-gray-600">Students Taught</div>
                            </div>
                            <div>
                                <div class="text-bjj-red mb-1">
                                    <svg class="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                                    </svg>
                                </div>
                                <div class="text-2xl font-bold">${instructor.competitionsWon}</div>
                                <div class="text-sm text-gray-600">Competitions Won</div>
                            </div>
                            <div>
                                <div class="text-bjj-red mb-1">
                                    <svg class="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                                    </svg>
                                </div>
                                <div class="text-sm font-mono font-medium">${instructor.ibjjfNumber}</div>
                                <div class="text-sm text-gray-600">IBJJF Number</div>
                            </div>
                        </div>
                    </div>

                    <!-- Lesson Types -->
                    <div class="bg-white rounded-lg shadow-lg p-6">
                        <h2 class="text-xl font-semibold mb-4">Lesson Types</h2>
                        <div class="space-y-3">
                            ${instructor.lessonTypes.map(lesson => `
                                <div class="flex justify-between items-center p-3 bg-gray-50 rounded">
                                    <div>
                                        <div class="font-medium">${lesson.name}</div>
                                        <div class="text-sm text-gray-600">${lesson.description}</div>
                                    </div>
                                    <div class="text-bjj-red font-bold">${formatPrice(lesson.price)}</div>
                                </div>
                            `).join('')}
                        </div>
                        <button onclick="openBookingModal('${instructor.id}')" class="w-full mt-4 bg-bjj-red text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors">
                            Book a Lesson
                        </button>
                    </div>
                </div>

                <!-- Bio -->
                <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <h2 class="text-xl font-semibold mb-4">About ${instructor.name}</h2>
                    <p class="text-gray-700 leading-relaxed">${instructor.bio}</p>
                </div>
            </div>
        </div>
        
        <!-- Booking Modal -->
        ${renderBookingModal(instructor)}
    `;
}

function openBookingModal(instructorId) {
    const instructor = mockData.instructors.find(i => i.id === instructorId);
    if (instructor && document.getElementById('booking-modal')) {
        openModal('booking-modal');
    }
}

function renderEventsPage() {
    return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <!-- Header -->
            <div class="text-center mb-12">
                <h1 class="text-4xl font-bold text-gray-900 mb-4">Martial Arts Events</h1>
                <p class="text-xl text-gray-600">Competitions, seminars, and workshops worldwide</p>
            </div>

            <!-- Events Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${mockData.events.map(event => renderEventCard(event)).join('')}
            </div>
        </div>
    `;
}

function renderGearPage() {
    return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <!-- Header -->
            <div class="text-center mb-12">
                <h1 class="text-4xl font-bold text-gray-900 mb-4">Martial Arts Gear</h1>
                <p class="text-xl text-gray-600">Quality equipment for training and competition</p>
            </div>

            <!-- Gear Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${mockData.gear.map(item => renderGearCard(item)).join('')}
            </div>
        </div>
    `;
}

function renderDashboardPage() {
    const userBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
    
    return `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <!-- Header -->
            <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8">
                <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
                <div class="text-sm text-gray-600 mt-1 sm:mt-0">Student View</div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <!-- My Bookings -->
                <div class="lg:col-span-2">
                    <div class="bg-white rounded-lg shadow-lg p-6">
                        <h2 class="text-xl font-semibold mb-4 flex items-center">
                            <svg class="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"></path>
                            </svg>
                            My Bookings
                        </h2>
                        
                        ${userBookings.length > 0 ? `
                            <div class="space-y-4">
                                ${userBookings.map(booking => `
                                    <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div class="flex items-center space-x-4">
                                            <div>
                                                <h4 class="font-semibold">${booking.lessonType} with ${booking.instructorName}</h4>
                                                <p class="text-sm text-gray-600">${formatDate(booking.date)} at ${booking.time}</p>
                                            </div>
                                        </div>
                                        <div class="flex items-center space-x-4">
                                            <span class="text-bjj-red font-bold">${formatPrice(booking.price)}</span>
                                            <span class="px-2 py-1 text-xs rounded-full ${
                                                booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                                                booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-gray-100 text-gray-800'
                                            }">${booking.status}</span>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        ` : `
                            <p class="text-gray-500 text-center py-8">No bookings yet. <a href="#" onclick="showPage('instructors')" class="text-bjj-red hover:underline">Find an instructor</a> to get started!</p>
                        `}
                    </div>
                </div>

                <!-- Quick Stats -->
                <div>
                    <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
                        <h3 class="text-lg font-semibold mb-4 flex items-center">
                            <svg class="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z"></path>
                                <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z"></path>
                            </svg>
                            Quick Stats
                        </h3>
                        <div class="space-y-4">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Total Bookings</span>
                                <span class="font-bold">${userBookings.length}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Total Spent</span>
                                <span class="font-bold text-bjj-red">
                                    ${formatPrice(userBookings.reduce((sum, booking) => sum + booking.price, 0))}
                                </span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Confirmed Lessons</span>
                                <span class="font-bold">${userBookings.filter(b => b.status === 'Confirmed').length}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Quick Actions -->
                    <div class="bg-white rounded-lg shadow-lg p-6">
                        <h3 class="text-lg font-semibold mb-4">Quick Actions</h3>
                        <div class="space-y-3">
                            <button onclick="showPage('instructors')" class="w-full bg-bjj-red text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                                Find Instructors
                            </button>
                            <button onclick="showPage('events')" class="w-full bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                                Browse Events
                            </button>
                            <button onclick="showPage('gear')" class="w-full bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                                Shop Gear
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}