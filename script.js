// Global variables
let currentUser = null;
let tripData = {};
let selectedTransport = null;
let cityAttractions = {};
let currentLanguage = 'en';

// Multi-language support
const translations = {
    en: {
        app_name: "Travel Companion",
        nav_home: "Home",
        nav_login: "Login",
        nav_trip: "Trip Details",
        nav_transport: "Transport",
        nav_attractions: "Attractions",
        nav_booking: "Booking",
        hero_title: "Plan Your Perfect Trip",
        hero_subtitle: "Discover amazing destinations, book transport, find attractions, and create unforgettable memories",
        hero_get_started: "Get Started",
        hero_plan_trip: "Plan Trip",
        hero_flight: "Flights",
        hero_hotels: "Hotels",
        hero_attractions: "Attractions",
        login_title: "Welcome Back",
        login_subtitle: "Sign in to continue planning your perfect trip",
        login_email: "Email Address",
        login_password: "Password",
        login_signin: "Sign In",
        login_or: "or",
        login_google: "Continue with Google",
        login_facebook: "Continue with Facebook",
        login_twitter: "Continue with Twitter",
        trip_title: "Plan Your Trip",
        trip_subtitle: "Tell us about your travel preferences and we'll help you plan the perfect journey",
        trip_country: "Country",
        trip_select_country: "Select Country",
        trip_destination: "Destination City",
        trip_start_date: "Start Date",
        trip_end_date: "End Date",
        trip_budget: "Budget (USD)",
        trip_travelers: "Number of Travelers",
        trip_description: "Trip Description",
        trip_save: "Save Trip Details",
        transport_title: "Choose Your Transport",
        transport_subtitle: "Select your preferred mode of transportation",
        transport_flight: "Flight",
        transport_flight_desc: "Fast and comfortable air travel",
        transport_train: "Train",
        transport_train_desc: "Scenic and eco-friendly rail travel",
        transport_bus: "Bus",
        transport_bus_desc: "Affordable and flexible bus travel",
        transport_ship: "Cruise",
        transport_ship_desc: "Luxury cruise and ferry services",
        transport_book: "Book Now",
        attractions_title: "Discover Amazing Places",
        attractions_subtitle: "Explore famous attractions, landmarks, and hidden gems",
        attractions_select_city: "Select a City",
        attractions_placeholder: "Select a city to view attractions",
        booking_title: "Complete Your Trip",
        booking_subtitle: "Book hotels, cabs, and other services for your perfect journey",
        booking_hotels: "Hotels",
        booking_hotels_desc: "Find and book the perfect accommodation",
        booking_cabs: "Cab Services",
        booking_cabs_desc: "Book rides and transportation",
        booking_maps: "Maps & Navigation",
        booking_maps_desc: "Navigate and explore your destination",
        booking_weather: "Weather",
        booking_weather_desc: "Check weather conditions",
        footer_company: "Company",
        footer_about: "About Us",
        footer_contact: "Contact",
        footer_careers: "Careers",
        footer_support: "Support",
        footer_help: "Help Center",
        footer_faq: "FAQ",
        footer_privacy: "Privacy Policy",
        footer_connect: "Connect"
    },
    es: {
        app_name: "Compañero de Viaje",
        nav_home: "Inicio",
        nav_login: "Iniciar Sesión",
        nav_trip: "Detalles del Viaje",
        nav_transport: "Transporte",
        nav_attractions: "Atracciones",
        nav_booking: "Reservas",
        hero_title: "Planifica Tu Viaje Perfecto",
        hero_subtitle: "Descubre destinos increíbles, reserva transporte, encuentra atracciones y crea recuerdos inolvidables",
        hero_get_started: "Comenzar",
        hero_plan_trip: "Planificar Viaje",
        hero_flight: "Vuelos",
        hero_hotels: "Hoteles",
        hero_attractions: "Atracciones",
        login_title: "Bienvenido de Vuelta",
        login_subtitle: "Inicia sesión para continuar planificando tu viaje perfecto",
        login_email: "Dirección de Email",
        login_password: "Contraseña",
        login_signin: "Iniciar Sesión",
        login_or: "o",
        login_google: "Continuar con Google",
        login_facebook: "Continuar con Facebook",
        login_twitter: "Continuar con Twitter",
        trip_title: "Planifica Tu Viaje",
        trip_subtitle: "Cuéntanos sobre tus preferencias de viaje y te ayudaremos a planificar el viaje perfecto",
        trip_country: "País",
        trip_select_country: "Seleccionar País",
        trip_destination: "Ciudad de Destino",
        trip_start_date: "Fecha de Inicio",
        trip_end_date: "Fecha de Fin",
        trip_budget: "Presupuesto (USD)",
        trip_travelers: "Número de Viajeros",
        trip_description: "Descripción del Viaje",
        trip_save: "Guardar Detalles del Viaje",
        transport_title: "Elige Tu Transporte",
        transport_subtitle: "Selecciona tu modo de transporte preferido",
        transport_flight: "Vuelo",
        transport_flight_desc: "Viaje aéreo rápido y cómodo",
        transport_train: "Tren",
        transport_train_desc: "Viaje en tren escénico y ecológico",
        transport_bus: "Autobús",
        transport_bus_desc: "Viaje en autobús asequible y flexible",
        transport_ship: "Crucero",
        transport_ship_desc: "Servicios de crucero y ferry de lujo",
        transport_book: "Reservar Ahora",
        attractions_title: "Descubre Lugares Increíbles",
        attractions_subtitle: "Explora atracciones famosas, monumentos y joyas ocultas",
        attractions_select_city: "Seleccionar una Ciudad",
        attractions_placeholder: "Selecciona una ciudad para ver atracciones",
        booking_title: "Completa Tu Viaje",
        booking_subtitle: "Reserva hoteles, taxis y otros servicios para tu viaje perfecto",
        booking_hotels: "Hoteles",
        booking_hotels_desc: "Encuentra y reserva el alojamiento perfecto",
        booking_cabs: "Servicios de Taxi",
        booking_cabs_desc: "Reserva viajes y transporte",
        booking_maps: "Mapas y Navegación",
        booking_maps_desc: "Navega y explora tu destino",
        booking_weather: "Clima",
        booking_weather_desc: "Consulta las condiciones climáticas",
        footer_company: "Empresa",
        footer_about: "Acerca de Nosotros",
        footer_contact: "Contacto",
        footer_careers: "Carreras",
        footer_support: "Soporte",
        footer_help: "Centro de Ayuda",
        footer_faq: "Preguntas Frecuentes",
        footer_privacy: "Política de Privacidad",
        footer_connect: "Conectar"
    },
    fr: {
        app_name: "Compagnon de Voyage",
        nav_home: "Accueil",
        nav_login: "Connexion",
        nav_trip: "Détails du Voyage",
        nav_transport: "Transport",
        nav_attractions: "Attractions",
        nav_booking: "Réservation",
        hero_title: "Planifiez Votre Voyage Parfait",
        hero_subtitle: "Découvrez des destinations incroyables, réservez des transports, trouvez des attractions et créez des souvenirs inoubliables",
        hero_get_started: "Commencer",
        hero_plan_trip: "Planifier le Voyage",
        hero_flight: "Vols",
        hero_hotels: "Hôtels",
        hero_attractions: "Attractions",
        login_title: "Bon Retour",
        login_subtitle: "Connectez-vous pour continuer à planifier votre voyage parfait",
        login_email: "Adresse Email",
        login_password: "Mot de Passe",
        login_signin: "Se Connecter",
        login_or: "ou",
        login_google: "Continuer avec Google",
        login_facebook: "Continuer avec Facebook",
        login_twitter: "Continuer avec Twitter",
        trip_title: "Planifiez Votre Voyage",
        trip_subtitle: "Parlez-nous de vos préférences de voyage et nous vous aiderons à planifier le voyage parfait",
        trip_country: "Pays",
        trip_select_country: "Sélectionner un Pays",
        trip_destination: "Ville de Destination",
        trip_start_date: "Date de Début",
        trip_end_date: "Date de Fin",
        trip_budget: "Budget (USD)",
        trip_travelers: "Nombre de Voyageurs",
        trip_description: "Description du Voyage",
        trip_save: "Enregistrer les Détails du Voyage",
        transport_title: "Choisissez Votre Transport",
        transport_subtitle: "Sélectionnez votre mode de transport préféré",
        transport_flight: "Vol",
        transport_flight_desc: "Voyage aérien rapide et confortable",
        transport_train: "Train",
        transport_train_desc: "Voyage ferroviaire pittoresque et écologique",
        transport_bus: "Bus",
        transport_bus_desc: "Voyage en bus abordable et flexible",
        transport_ship: "Croisière",
        transport_ship_desc: "Services de croisière et ferry de luxe",
        transport_book: "Réserver Maintenant",
        attractions_title: "Découvrez des Lieux Incroyables",
        attractions_subtitle: "Explorez des attractions célèbres, des monuments et des joyaux cachés",
        attractions_select_city: "Sélectionner une Ville",
        attractions_placeholder: "Sélectionnez une ville pour voir les attractions",
        booking_title: "Complétez Votre Voyage",
        booking_subtitle: "Réservez des hôtels, des taxis et d'autres services pour votre voyage parfait",
        booking_hotels: "Hôtels",
        booking_hotels_desc: "Trouvez et réservez l'hébergement parfait",
        booking_cabs: "Services de Taxi",
        booking_cabs_desc: "Réservez des trajets et des transports",
        booking_maps: "Cartes et Navigation",
        booking_maps_desc: "Naviguez et explorez votre destination",
        booking_weather: "Météo",
        booking_weather_desc: "Vérifiez les conditions météorologiques",
        footer_company: "Entreprise",
        footer_about: "À Propos",
        footer_contact: "Contact",
        footer_careers: "Carrières",
        footer_support: "Support",
        footer_help: "Centre d'Aide",
        footer_faq: "FAQ",
        footer_privacy: "Politique de Confidentialité",
        footer_connect: "Se Connecter"
    }
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadCityData();
    loadLanguage();
    updateLanguage();
});

// Initialize app
function initializeApp() {
    // Add smooth scrolling to navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add fade-in animation to sections
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Form validation
    const forms = document.querySelectorAll('form, .trip-form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            validateForm(this);
        });
    });

    // Date validation
    const startDate = document.getElementById('start-date');
    const endDate = document.getElementById('end-date');
    
    if (startDate && endDate) {
        startDate.addEventListener('change', function() {
            endDate.min = this.value;
        });
    }
}

// Load city attractions data
function loadCityData() {
    cityAttractions = {
        paris: [
            { name: "Eiffel Tower", type: "monument", icon: "fas fa-tower-broadcast", description: "Iconic iron lattice tower and symbol of Paris" },
            { name: "Louvre Museum", type: "museum", icon: "fas fa-university", description: "World's largest art museum and historic monument" },
            { name: "Notre-Dame Cathedral", type: "temple", icon: "fas fa-church", description: "Medieval Catholic cathedral with Gothic architecture" },
            { name: "Champs-Élysées", type: "shopping", icon: "fas fa-shopping-bag", description: "Famous avenue for shopping and dining" },
            { name: "Montmartre", type: "cafe", icon: "fas fa-coffee", description: "Historic hilltop district with cafes and art" },
            { name: "Luxembourg Gardens", type: "park", icon: "fas fa-tree", description: "Beautiful public park perfect for relaxation" }
        ],
        tokyo: [
            { name: "Tokyo Skytree", type: "monument", icon: "fas fa-tower-broadcast", description: "Tallest structure in Japan with observation decks" },
            { name: "Senso-ji Temple", type: "temple", icon: "fas fa-torii-gate", description: "Ancient Buddhist temple in Asakusa" },
            { name: "Shibuya Crossing", type: "shopping", icon: "fas fa-shopping-bag", description: "World's busiest pedestrian crossing" },
            { name: "Tsukiji Fish Market", type: "cafe", icon: "fas fa-fish", description: "Famous fish market with fresh sushi" },
            { name: "Ueno Park", type: "park", icon: "fas fa-tree", description: "Large public park with museums and cherry blossoms" },
            { name: "Tokyo National Museum", type: "museum", icon: "fas fa-university", description: "Japan's oldest and largest museum" }
        ],
        newyork: [
            { name: "Statue of Liberty", type: "monument", icon: "fas fa-monument", description: "Iconic symbol of freedom and democracy" },
            { name: "Central Park", type: "park", icon: "fas fa-tree", description: "Large public park in Manhattan" },
            { name: "Times Square", type: "shopping", icon: "fas fa-shopping-bag", description: "Famous commercial intersection" },
            { name: "Metropolitan Museum", type: "museum", icon: "fas fa-university", description: "Largest art museum in the United States" },
            { name: "Brooklyn Bridge", type: "monument", icon: "fas fa-bridge", description: "Historic suspension bridge connecting Manhattan and Brooklyn" },
            { name: "High Line", type: "park", icon: "fas fa-walking", description: "Elevated linear park built on former railway" }
        ],
        london: [
            { name: "Big Ben", type: "monument", icon: "fas fa-clock", description: "Iconic clock tower and symbol of London" },
            { name: "Tower Bridge", type: "monument", icon: "fas fa-bridge", description: "Victorian bascule and suspension bridge" },
            { name: "British Museum", type: "museum", icon: "fas fa-university", description: "World's first national public museum" },
            { name: "Hyde Park", type: "park", icon: "fas fa-tree", description: "Large park in central London" },
            { name: "Covent Garden", type: "shopping", icon: "fas fa-shopping-bag", description: "Famous shopping and entertainment district" },
            { name: "Westminster Abbey", type: "temple", icon: "fas fa-church", description: "Gothic abbey church and royal burial site" }
        ],
        dubai: [
            { name: "Burj Khalifa", type: "monument", icon: "fas fa-tower-broadcast", description: "Tallest building in the world" },
            { name: "Dubai Mall", type: "shopping", icon: "fas fa-shopping-bag", description: "One of the world's largest shopping malls" },
            { name: "Palm Jumeirah", type: "park", icon: "fas fa-tree", description: "Artificial archipelago in the shape of a palm tree" },
            { name: "Dubai Fountain", type: "monument", icon: "fas fa-water", description: "Musical fountain show" },
            { name: "Dubai Museum", type: "museum", icon: "fas fa-university", description: "Museum showcasing Dubai's history" },
            { name: "Jumeirah Beach", type: "park", icon: "fas fa-umbrella-beach", description: "Beautiful beach with luxury resorts" }
        ],
        singapore: [
            { name: "Marina Bay Sands", type: "monument", icon: "fas fa-building", description: "Iconic integrated resort with rooftop infinity pool" },
            { name: "Gardens by the Bay", type: "park", icon: "fas fa-tree", description: "Nature park with futuristic Supertrees" },
            { name: "Sentosa Island", type: "park", icon: "fas fa-umbrella-beach", description: "Resort island with beaches and attractions" },
            { name: "Chinatown", type: "shopping", icon: "fas fa-shopping-bag", description: "Historic district with traditional shops" },
            { name: "Singapore Flyer", type: "monument", icon: "fas fa-ferris-wheel", description: "Giant observation wheel" },
            { name: "National Museum", type: "museum", icon: "fas fa-university", description: "Oldest museum in Singapore" }
        ],
        bangkok: [
            { name: "Grand Palace", type: "temple", icon: "fas fa-torii-gate", description: "Royal palace complex with stunning architecture" },
            { name: "Wat Pho", type: "temple", icon: "fas fa-buddhism", description: "Temple of the Reclining Buddha" },
            { name: "Chatuchak Market", type: "shopping", icon: "fas fa-shopping-bag", description: "World's largest weekend market" },
            { name: "Lumpini Park", type: "park", icon: "fas fa-tree", description: "Central park in the heart of Bangkok" },
            { name: "Jim Thompson House", type: "museum", icon: "fas fa-university", description: "Museum of traditional Thai architecture" },
            { name: "Khao San Road", type: "cafe", icon: "fas fa-coffee", description: "Famous backpacker street with bars and cafes" }
        ],
        mumbai: [
            { name: "Gateway of India", type: "monument", icon: "fas fa-monument", description: "Iconic arch monument overlooking the Arabian Sea" },
            { name: "Marine Drive", type: "park", icon: "fas fa-road", description: "Famous 3.6km long boulevard along the coast" },
            { name: "Chhatrapati Shivaji Terminus", type: "monument", icon: "fas fa-train", description: "UNESCO World Heritage railway station" },
            { name: "Elephanta Caves", type: "temple", icon: "fas fa-mountain", description: "Ancient rock-cut cave temples" },
            { name: "Juhu Beach", type: "park", icon: "fas fa-umbrella-beach", description: "Popular beach with street food and entertainment" },
            { name: "Prince of Wales Museum", type: "museum", icon: "fas fa-university", description: "Museum of art, archaeology, and natural history" }
        ]
    };
}

// Login functions
function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate login process
    showLoading('Signing in...');
    
    setTimeout(() => {
        currentUser = {
            email: email,
            name: email.split('@')[0],
            loginTime: new Date()
        };
        
        hideLoading();
        showNotification('Login successful! Welcome to Travel Companion', 'success');
        
        // Scroll to trip details section
        document.getElementById('trip-details').scrollIntoView({
            behavior: 'smooth'
        });
    }, 1500);
}

function loginWithGoogle() {
    showLoading('Connecting with Google...');
    
    setTimeout(() => {
        currentUser = {
            email: 'user@gmail.com',
            name: 'Google User',
            provider: 'Google',
            loginTime: new Date()
        };
        
        hideLoading();
        showNotification('Google login successful!', 'success');
        
        document.getElementById('trip-details').scrollIntoView({
            behavior: 'smooth'
        });
    }, 1000);
}

function loginWithFacebook() {
    showLoading('Connecting with Facebook...');
    
    setTimeout(() => {
        currentUser = {
            email: 'user@facebook.com',
            name: 'Facebook User',
            provider: 'Facebook',
            loginTime: new Date()
        };
        
        hideLoading();
        showNotification('Facebook login successful!', 'success');
        
        document.getElementById('trip-details').scrollIntoView({
            behavior: 'smooth'
        });
    }, 1000);
}

function loginWithTwitter() {
    showLoading('Connecting with Twitter...');
    
    setTimeout(() => {
        currentUser = {
            email: 'user@twitter.com',
            name: 'Twitter User',
            provider: 'Twitter',
            loginTime: new Date()
        };
        
        hideLoading();
        showNotification('Twitter login successful!', 'success');
        
        document.getElementById('trip-details').scrollIntoView({
            behavior: 'smooth'
        });
    }, 1000);
}

// Trip details functions
function saveTripDetails() {
    const destination = document.getElementById('destination').value;
    const country = document.getElementById('country').value;
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;
    const budget = document.getElementById('budget').value;
    const travelers = document.getElementById('travelers').value;
    const description = document.getElementById('trip-description').value;
    
    if (!destination || !country || !startDate || !endDate || !budget || !travelers) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (new Date(startDate) >= new Date(endDate)) {
        showNotification('End date must be after start date', 'error');
        return;
    }
    
    tripData = {
        destination,
        country,
        startDate,
        endDate,
        budget: parseFloat(budget),
        travelers: parseInt(travelers),
        description,
        days: Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24))
    };
    
    showNotification('Trip details saved successfully!', 'success');
    
    // Scroll to transport section
    document.getElementById('transport').scrollIntoView({
        behavior: 'smooth'
    });
}

// Transport functions
function selectTransport(mode) {
    selectedTransport = mode;
    
    // Update visual selection
    document.querySelectorAll('.transport-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    event.currentTarget.classList.add('selected');
    
    showNotification(`${mode.charAt(0).toUpperCase() + mode.slice(1)} selected!`, 'success');
    
    // Scroll to attractions section
    setTimeout(() => {
        document.getElementById('attractions').scrollIntoView({
            behavior: 'smooth'
        });
    }, 500);
}

// Attractions functions
function loadCityAttractions() {
    const citySelect = document.getElementById('city-select');
    const city = citySelect.value;
    const container = document.getElementById('attractions-container');
    
    if (!city || !cityAttractions[city]) {
        container.innerHTML = '<p style="text-align: center; color: white; font-size: 1.2rem;">Please select a city to view attractions</p>';
        return;
    }
    
    const attractions = cityAttractions[city];
    container.innerHTML = '';
    
    attractions.forEach(attraction => {
        const card = document.createElement('div');
        card.className = 'attraction-card fade-in';
        card.innerHTML = `
            <div class="attraction-icon">
                <i class="${attraction.icon}"></i>
            </div>
            <h3>${attraction.name}</h3>
            <p>${attraction.description}</p>
        `;
        container.appendChild(card);
    });
    
    showNotification(`Loaded ${attractions.length} attractions for ${citySelect.options[citySelect.selectedIndex].text}`, 'success');
    
    // Scroll to booking section
    setTimeout(() => {
        document.getElementById('booking').scrollIntoView({
            behavior: 'smooth'
        });
    }, 1000);
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

function showLoading(message) {
    const loading = document.createElement('div');
    loading.id = 'loading-overlay';
    loading.innerHTML = `
        <div class="loading-content">
            <div class="loading"></div>
            <p>${message}</p>
        </div>
    `;
    
    loading.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const loadingContent = loading.querySelector('.loading-content');
    loadingContent.style.cssText = `
        text-align: center;
        color: white;
    `;
    
    const loadingSpinner = loading.querySelector('.loading');
    loadingSpinner.style.cssText = `
        margin: 0 auto 20px;
    `;
    
    document.body.appendChild(loading);
}

function hideLoading() {
    const loading = document.getElementById('loading-overlay');
    if (loading) {
        loading.remove();
    }
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#f44336';
            isValid = false;
        } else {
            input.style.borderColor = '#e1e5e9';
        }
    });
    
    return isValid;
}

// Add CSS for animations
function addCustomStyles() {
    const style = document.createElement('style');
    style.textContent = `
    .transport-card.selected {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
        border: 2px solid #667eea;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    .nav-menu.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        padding: 20px;
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
        }
    }
`;
    document.head.appendChild(style);
}

// Call the function to add custom styles
addCustomStyles();

// Language Functions
function loadLanguage() {
    const savedLanguage = localStorage.getItem('travelAppLanguage');
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
        document.getElementById('language-select').value = savedLanguage;
    }
}

function changeLanguage() {
    const languageSelect = document.getElementById('language-select');
    currentLanguage = languageSelect.value;
    localStorage.setItem('travelAppLanguage', currentLanguage);
    updateLanguage();
    showNotification(`Language changed to ${languageSelect.options[languageSelect.selectedIndex].text}`, 'success');
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
}

// Enhanced scroll function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Enhanced city attractions with more cities
function loadCityData() {
    cityAttractions = {
        paris: [
            { name: "Eiffel Tower", type: "monument", icon: "fas fa-tower-broadcast", description: "Iconic iron lattice tower and symbol of Paris" },
            { name: "Louvre Museum", type: "museum", icon: "fas fa-university", description: "World's largest art museum and historic monument" },
            { name: "Notre-Dame Cathedral", type: "temple", icon: "fas fa-church", description: "Medieval Catholic cathedral with Gothic architecture" },
            { name: "Champs-Élysées", type: "shopping", icon: "fas fa-shopping-bag", description: "Famous avenue for shopping and dining" },
            { name: "Montmartre", type: "cafe", icon: "fas fa-coffee", description: "Historic hilltop district with cafes and art" },
            { name: "Luxembourg Gardens", type: "park", icon: "fas fa-tree", description: "Beautiful public park perfect for relaxation" },
            { name: "Arc de Triomphe", type: "monument", icon: "fas fa-monument", description: "Famous monument honoring those who fought for France" },
            { name: "Seine River Cruise", type: "park", icon: "fas fa-ship", description: "Scenic boat cruise along the Seine River" }
        ],
        tokyo: [
            { name: "Tokyo Skytree", type: "monument", icon: "fas fa-tower-broadcast", description: "Tallest structure in Japan with observation decks" },
            { name: "Senso-ji Temple", type: "temple", icon: "fas fa-torii-gate", description: "Ancient Buddhist temple in Asakusa" },
            { name: "Shibuya Crossing", type: "shopping", icon: "fas fa-shopping-bag", description: "World's busiest pedestrian crossing" },
            { name: "Tsukiji Fish Market", type: "cafe", icon: "fas fa-fish", description: "Famous fish market with fresh sushi" },
            { name: "Ueno Park", type: "park", icon: "fas fa-tree", description: "Large public park with museums and cherry blossoms" },
            { name: "Tokyo National Museum", type: "museum", icon: "fas fa-university", description: "Japan's oldest and largest museum" },
            { name: "Harajuku", type: "shopping", icon: "fas fa-shopping-bag", description: "Fashion district known for youth culture" },
            { name: "Meiji Shrine", type: "temple", icon: "fas fa-torii-gate", description: "Shinto shrine surrounded by forest" }
        ],
        newyork: [
            { name: "Statue of Liberty", type: "monument", icon: "fas fa-monument", description: "Iconic symbol of freedom and democracy" },
            { name: "Central Park", type: "park", icon: "fas fa-tree", description: "Large public park in Manhattan" },
            { name: "Times Square", type: "shopping", icon: "fas fa-shopping-bag", description: "Famous commercial intersection" },
            { name: "Metropolitan Museum", type: "museum", icon: "fas fa-university", description: "Largest art museum in the United States" },
            { name: "Brooklyn Bridge", type: "monument", icon: "fas fa-bridge", description: "Historic suspension bridge connecting Manhattan and Brooklyn" },
            { name: "High Line", type: "park", icon: "fas fa-walking", description: "Elevated linear park built on former railway" },
            { name: "Empire State Building", type: "monument", icon: "fas fa-building", description: "Art Deco skyscraper with observation deck" },
            { name: "Broadway", type: "cafe", icon: "fas fa-theater-masks", description: "Famous theater district" }
        ],
        london: [
            { name: "Big Ben", type: "monument", icon: "fas fa-clock", description: "Iconic clock tower and symbol of London" },
            { name: "Tower Bridge", type: "monument", icon: "fas fa-bridge", description: "Victorian bascule and suspension bridge" },
            { name: "British Museum", type: "museum", icon: "fas fa-university", description: "World's first national public museum" },
            { name: "Hyde Park", type: "park", icon: "fas fa-tree", description: "Large park in central London" },
            { name: "Covent Garden", type: "shopping", icon: "fas fa-shopping-bag", description: "Famous shopping and entertainment district" },
            { name: "Westminster Abbey", type: "temple", icon: "fas fa-church", description: "Gothic abbey church and royal burial site" },
            { name: "London Eye", type: "monument", icon: "fas fa-ferris-wheel", description: "Giant observation wheel on the Thames" },
            { name: "Camden Market", type: "shopping", icon: "fas fa-shopping-bag", description: "Famous market for alternative fashion" }
        ],
        dubai: [
            { name: "Burj Khalifa", type: "monument", icon: "fas fa-tower-broadcast", description: "Tallest building in the world" },
            { name: "Dubai Mall", type: "shopping", icon: "fas fa-shopping-bag", description: "One of the world's largest shopping malls" },
            { name: "Palm Jumeirah", type: "park", icon: "fas fa-tree", description: "Artificial archipelago in the shape of a palm tree" },
            { name: "Dubai Fountain", type: "monument", icon: "fas fa-water", description: "Musical fountain show" },
            { name: "Dubai Museum", type: "museum", icon: "fas fa-university", description: "Museum showcasing Dubai's history" },
            { name: "Jumeirah Beach", type: "park", icon: "fas fa-umbrella-beach", description: "Beautiful beach with luxury resorts" },
            { name: "Dubai Marina", type: "park", icon: "fas fa-ship", description: "Artificial canal city with luxury yachts" },
            { name: "Gold Souk", type: "shopping", icon: "fas fa-gem", description: "Traditional gold market" }
        ],
        singapore: [
            { name: "Marina Bay Sands", type: "monument", icon: "fas fa-building", description: "Iconic integrated resort with rooftop infinity pool" },
            { name: "Gardens by the Bay", type: "park", icon: "fas fa-tree", description: "Nature park with futuristic Supertrees" },
            { name: "Sentosa Island", type: "park", icon: "fas fa-umbrella-beach", description: "Resort island with beaches and attractions" },
            { name: "Chinatown", type: "shopping", icon: "fas fa-shopping-bag", description: "Historic district with traditional shops" },
            { name: "Singapore Flyer", type: "monument", icon: "fas fa-ferris-wheel", description: "Giant observation wheel" },
            { name: "National Museum", type: "museum", icon: "fas fa-university", description: "Oldest museum in Singapore" },
            { name: "Little India", type: "shopping", icon: "fas fa-shopping-bag", description: "Vibrant district with Indian culture" },
            { name: "Singapore Zoo", type: "park", icon: "fas fa-paw", description: "World-class zoo with open enclosures" }
        ],
        bangkok: [
            { name: "Grand Palace", type: "temple", icon: "fas fa-torii-gate", description: "Royal palace complex with stunning architecture" },
            { name: "Wat Pho", type: "temple", icon: "fas fa-buddhism", description: "Temple of the Reclining Buddha" },
            { name: "Chatuchak Market", type: "shopping", icon: "fas fa-shopping-bag", description: "World's largest weekend market" },
            { name: "Lumpini Park", type: "park", icon: "fas fa-tree", description: "Central park in the heart of Bangkok" },
            { name: "Jim Thompson House", type: "museum", icon: "fas fa-university", description: "Museum of traditional Thai architecture" },
            { name: "Khao San Road", type: "cafe", icon: "fas fa-coffee", description: "Famous backpacker street with bars and cafes" },
            { name: "Wat Arun", type: "temple", icon: "fas fa-torii-gate", description: "Temple of Dawn with stunning riverside views" },
            { name: "Floating Markets", type: "shopping", icon: "fas fa-ship", description: "Traditional markets on water" }
        ],
        mumbai: [
            { name: "Gateway of India", type: "monument", icon: "fas fa-monument", description: "Iconic arch monument overlooking the Arabian Sea" },
            { name: "Marine Drive", type: "park", icon: "fas fa-road", description: "Famous 3.6km long boulevard along the coast" },
            { name: "Chhatrapati Shivaji Terminus", type: "monument", icon: "fas fa-train", description: "UNESCO World Heritage railway station" },
            { name: "Elephanta Caves", type: "temple", icon: "fas fa-mountain", description: "Ancient rock-cut cave temples" },
            { name: "Juhu Beach", type: "park", icon: "fas fa-umbrella-beach", description: "Popular beach with street food and entertainment" },
            { name: "Prince of Wales Museum", type: "museum", icon: "fas fa-university", description: "Museum of art, archaeology, and natural history" },
            { name: "Bollywood Studios", type: "cafe", icon: "fas fa-video", description: "Famous film industry studios" },
            { name: "Colaba Causeway", type: "shopping", icon: "fas fa-shopping-bag", description: "Famous shopping street" }
        ]
    };
}

// Enhanced weather integration
function getWeatherInfo(city) {
    const weatherUrls = {
        paris: "https://weather.com/weather/today/l/Paris+France",
        tokyo: "https://weather.com/weather/today/l/Tokyo+Japan",
        newyork: "https://weather.com/weather/today/l/New+York+NY",
        london: "https://weather.com/weather/today/l/London+UK",
        dubai: "https://weather.com/weather/today/l/Dubai+UAE",
        singapore: "https://weather.com/weather/today/l/Singapore",
        bangkok: "https://weather.com/weather/today/l/Bangkok+Thailand",
        mumbai: "https://weather.com/weather/today/l/Mumbai+India"
    };
    
    return weatherUrls[city] || "https://weather.com";
}

// Enhanced Google Maps integration
function getMapsUrl(city) {
    const mapsUrls = {
        paris: "https://maps.google.com/maps?q=Paris,France",
        tokyo: "https://maps.google.com/maps?q=Tokyo,Japan",
        newyork: "https://maps.google.com/maps?q=New+York,NY",
        london: "https://maps.google.com/maps?q=London,UK",
        dubai: "https://maps.google.com/maps?q=Dubai,UAE",
        singapore: "https://maps.google.com/maps?q=Singapore",
        bangkok: "https://maps.google.com/maps?q=Bangkok,Thailand",
        mumbai: "https://maps.google.com/maps?q=Mumbai,India"
    };
    
    return mapsUrls[city] || "https://maps.google.com";
}

// PWA Installation
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Show install button or banner
    showInstallPrompt();
});

function showInstallPrompt() {
    // You can add a custom install button here
    console.log('App can be installed');
}

async function installApp() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);
        deferredPrompt = null;
    }
}

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

