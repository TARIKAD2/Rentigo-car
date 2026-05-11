import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import img1 from '../../assets/images/img1.png';
import { useAuth } from '../../hooks/useAuth';
import SearchBar from '../../components/ui/SearchBar/SearchBar';
import './Home.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';


// Import new car images
import car6 from '../../assets/CARS/j1.jpg';
import car7 from '../../assets/CARS/j6.jpg';
import car8 from '../../assets/CARS/j10.jpg';
import car9 from '../../assets/CARS/j4.jpg';
import car10 from '../../assets/CARS/j9.jpg';
import appMockup from '../../assets/images/h.png';
import aboutImg from '../../assets/images/a3.jpg';

// Import new car images
import car1 from '../../assets/CARS/1.png';
import car2 from '../../assets/CARS/2.png';
import car3 from '../../assets/CARS/3.png';
import car4 from '../../assets/CARS/4.png';
import car5 from '../../assets/CARS/5.png';

// Import new car images
import a1 from '../../assets/CARS/a1.jpg';
import a2 from '../../assets/CARS/a2.jpg';
import a3 from '../../assets/CARS/a3.jpg';
import a9 from '../../assets/CARS/a9.jpg';
import a10 from '../../assets/CARS/a10.jpg';
import a12 from '../../assets/CARS/a12.jpg';






// Import car type iconss
import standarIcon from '../../assets/png/standar.svg';
import suvIcon from '../../assets/png/4x4.svg';
import ecoIcon from '../../assets/png/eco.svg';
import sportIcon from '../../assets/png/sport.svg';
import vanIcon from '../../assets/png/van.svg';

// Import brand icons
import brandBmw from '../../assets/brands/bmw-m.svg';
import brandMercedes from '../../assets/brands/mercedes.svg';
import brandPeugeot from '../../assets/brands/peugeot.svg';
import brandPorsche from '../../assets/brands/porsche.svg';
import brandRenault from '../../assets/brands/renault.svg';
import brandVolkswagen from '../../assets/brands/volkswagen.svg';

// Fix Leaflet marker icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png')
});

const agenciesData = [
    { city: "Casablanca", coordinates: [33.5731, -7.5898] },
    { city: "Rabat", coordinates: [34.020882, -6.841650] },
    { city: "Marrakech", coordinates: [31.6295, -7.9811] },
    { city: "Fès", coordinates: [34.0331, -5.0003] },
    { city: "Tanger", coordinates: [35.7595, -5.8340] },
    { city: "Agadir", coordinates: [30.4278, -9.5981] }
];


const premiumBrands = [
    { name: 'BMW', icon: brandBmw },
    { name: 'Mercedes Benz', icon: brandMercedes },
    { name: 'Peugeot', icon: brandPeugeot },
    { name: 'Porsche', icon: brandPorsche },
    { name: 'Renault', icon: brandRenault },
    { name: 'Volkswagen', icon: brandVolkswagen }
];



function Home() {
    const navigate = useNavigate();
    const { isLoggedIn, openSignInModal } = useAuth();
    const [wishlist, setWishlist] = useState([]);
    const heroRef = useRef(null);
    const scrollTrackRef = useRef(null);
    const scrollTrackRefRow2 = useRef(null);
    const scrollTrackRefCasa = useRef(null);
    const scrollTrackRefKech = useRef(null);
    const aboutRef = useRef(null);
    const [isAboutVisible, setIsAboutVisible] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    const [topCars, setTopCars] = useState([]);
    const [casaCars, setCasaCars] = useState([]);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/cars?limit=10');
                const result = await response.json();
                if (result.success) {
                    setTopCars(result.data);
                    setCasaCars(result.data.filter(c => c.location === 'Casablanca'));
                }
            } catch (err) {
                console.error(err);
            }
        };
        fetchCars();
    }, []);

    useEffect(() => {
        const currentRef = aboutRef.current;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsAboutVisible(true);
                    if (currentRef) observer.unobserve(currentRef);
                }
            },
            { threshold: 0.2 }
        );

        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
            if (heroRef.current) {
                // heroRect check logic removed as heroCollapsed is not used
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleScrollRight = () => {
        if (scrollTrackRef.current) {
            scrollTrackRef.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
    };

    const handleScrollRightRow2 = () => {
        if (scrollTrackRefRow2.current) {
            scrollTrackRefRow2.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
    };

    const handleScrollRightCasa = () => {
        if (scrollTrackRefCasa.current) {
            scrollTrackRefCasa.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
    };

    const handleScrollRightKech = () => {
        if (scrollTrackRefKech.current) {
            scrollTrackRefKech.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
    };

    const handleWishlistClick = (carId) => {
        if (isLoggedIn) {
            setWishlist(prev =>
                prev.includes(carId) ? prev.filter(id => id !== carId) : [...prev, carId]
            );
        } else {
            openSignInModal();
        }
    };



    return (
        <div className="home">

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-left">
                    <div className="search-card">
                        <div className="free-cancellation-badge">
                            <span>Annulation gratuite</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="12" y1="16" x2="12" y2="12"></line>
                                <line x1="12" y1="8" x2="12.01" y2="8"></line>
                            </svg>
                        </div>
                        <h2 className="search-card-title">
                            Location de voiture au Maroc, comparez et réservez au meilleur prix !
                        </h2>
                        <SearchBar />
                    </div>
                </div>

                <div className="hero-right">
                    <div className="hero-collage" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
                        {/* Column 1 */}
                        <div className="collage-column col-1">
                            <div className="collage-item item-top">
                                <img src={a10} alt="Vue aérienne de route" className="collage-img" />
                            </div>
                            <div className="collage-item item-middle">
                                <img src={a9} alt="Voyageurs avec bagages" className="collage-img" />
                            </div>
                            <div className="collage-item item-bottom">
                                <img src={a3} alt="Paysage montagneux" className="collage-img" />
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="collage-column col-2">
                            <div className="collage-item item-top-offset">
                                <img src={a12} alt="Architecture méditerranéenne" className="collage-img" />
                            </div>
                            <div className="collage-item item-main">
                                <img src={a1} alt="Voiture classique en ville" className="collage-img" />
                            </div>
                            <div className="collage-item item-bottom-offset">
                                <img src={a2} alt="Route forestière automnale" className="collage-img" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Premium Brands Section */}
            <section className="brands-section">
                <div className="brands-header">
                    <h2 className="brands-title">Explorez nos marques premium</h2>
                    <a href="/cars" className="section-view-all" onClick={(e) => { e.preventDefault(); navigate('/cars'); }}>
                        Voir plus
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                    </a>
                </div>
                <div className="brands-grid">
                    {premiumBrands.map((brand, index) => (
                        <div key={index} className="brand-card" onClick={() => navigate(`/cars?brand=${brand.name}`)}>
                            <img src={brand.icon} alt={brand.name} className="brand-icon" />
                            <span className="brand-name">{brand.name}</span>
                        </div>
                    ))}
                </div>
            </section>


            {/* Just Listed Section */}
            <section className="top-picks-section">
                <div className="top-picks-header">
                    <div className="top-picks-title-wrapper">
                        <h2 className="top-picks-title">Récemment ajoutés</h2>
                        <span className="top-picks-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            Fès, MA
                        </span>
                    </div>
                    <a href="/cars" className="section-view-all" onClick={(e) => { e.preventDefault(); navigate('/cars'); }}>
                        Voir plus
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                    </a>
                </div>

                <div className="top-picks-scroll-container">
                    <div className="top-picks-track" ref={scrollTrackRef}>
                        {topCars.slice(0, 5).map((car, index) => (
                            <div className="top-picks-card" key={car._id} onClick={() => navigate(`/cars/${car._id}`)}>
                                <div className="card-image-wrapper">
                                    <img src={car.image} alt={car.name} className="card-image" />
                                    <button className={`card-heart-btn ${wishlist.includes(car.id || car._id) ? 'wishlisted' : ''}`} onClick={(e) => { e.stopPropagation(); handleWishlistClick(car.id || car._id); }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div className="card-content">
                                    <div className="card-info-top">
                                        <div className="card-info-left">
                                            <h3 className="card-title">{car.name}</h3>
                                        </div>
                                        <div className="card-info-right">
                                            <div className="card-price-day">
                                                <span className="price-amount">{car.pricePerDay} DH</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card-divider"></div>

                                    <div className="card-info-bottom">
                                        <div className="card-info-row">
                                            <span className="card-detail">
                                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                                {car.transmission}
                                            </span>
                                            <span className="card-insurance">
                                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "3px" }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                                                Tous risques
                                            </span>
                                        </div>
                                        <div className="card-info-row">
                                            <span className="card-detail">
                                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                                {car.location}, MA
                                            </span>
                                            <div className="card-rating">
                                                <div className="stars">
                                                    {[1, 2, 3, 4, 5].map(i => (
                                                        <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill={i <= 4 ? "#8C9C7C" : "#E8EACC"} style={{ marginRight: '1px' }}>
                                                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                                        </svg>
                                                    ))}
                                                </div>
                                                <span className="rating-text">{car.rating || "4.8"}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="scroll-arrow-btn right" onClick={handleScrollRight}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                </div>

                <div className="top-picks-scroll-container" style={{ marginTop: '20px' }}>
                    <div className="top-picks-track" ref={scrollTrackRefRow2}>
                        {topCars.slice(5, 10).map((car, index) => (
                            <div className="top-picks-card" key={car._id} onClick={() => navigate(`/cars/${car._id}`)}>
                                <div className="card-image-wrapper">
                                    <img src={car.image} alt={car.name} className="card-image" />
                                    <button className={`card-heart-btn ${wishlist.includes(car.id || car._id) ? 'wishlisted' : ''}`} onClick={(e) => { e.stopPropagation(); handleWishlistClick(car.id || car._id); }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div className="card-content">
                                    <div className="card-info-top">
                                        <div className="card-info-left">
                                            <h3 className="card-title">{car.name}</h3>
                                        </div>
                                        <div className="card-info-right">
                                            <div className="card-price-day">
                                                <span className="price-amount">{car.pricePerDay} DH</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card-divider"></div>

                                    <div className="card-info-bottom">
                                        <div className="card-info-row">
                                            <span className="card-detail">
                                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                                {car.transmission}
                                            </span>
                                            <span className="card-insurance">
                                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "3px" }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                                                Tous risques
                                            </span>
                                        </div>
                                        <div className="card-info-row">
                                            <span className="card-detail">
                                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                                {car.location}, MA
                                            </span>
                                            <div className="card-rating">
                                                <div className="stars">
                                                    {[1, 2, 3, 4, 5].map(i => (
                                                        <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill={i <= 4 ? "#8C9C7C" : "#E8EACC"} style={{ marginRight: '1px' }}>
                                                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                                        </svg>
                                                    ))}
                                                </div>
                                                <span className="rating-text">{car.rating || "4.8"}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="scroll-arrow-btn right" onClick={handleScrollRightRow2}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                </div>


            </section>

            {/* Popular Cars Section */}
            <section className="top-picks-section" style={{ marginTop: '20px' }}>
                <div className="top-picks-header">
                    <div className="top-picks-title-wrapper">
                        <h2 className="top-picks-title">Meilleures offres</h2>
                        <span className="top-picks-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            Casablanca, MA
                        </span>
                    </div>
                    <a href="/cars" className="section-view-all" onClick={(e) => { e.preventDefault(); navigate('/cars'); }}>
                        Voir plus
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                        </svg>
                    </a>
                </div>

                <div className="top-picks-scroll-container">
                    <div className="top-picks-track" ref={scrollTrackRefCasa}>
                        {(casaCars.length > 0 ? casaCars : topCars).slice(0, 5).map((car, index) => (
                            <div className="top-picks-card" key={car._id} onClick={() => navigate(`/cars/${car._id}`)}>
                                <div className="card-image-wrapper">
                                    <img src={car.image} alt={car.name} className="card-image" />
                                    <button className={`card-heart-btn ${wishlist.includes(car.id || car._id) ? 'wishlisted' : ''}`} onClick={(e) => { e.stopPropagation(); handleWishlistClick(car.id || car._id); }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div className="card-content">
                                    <div className="card-info-top">
                                        <div className="card-info-left">
                                            <h3 className="card-title">{car.name}</h3>
                                        </div>
                                        <div className="card-info-right">
                                            <div className="card-price-day">
                                                <span className="price-amount">{car.pricePerDay} DH</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card-divider"></div>

                                    <div className="card-info-bottom">
                                        <div className="card-info-row">
                                            <span className="card-detail">
                                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                                                {car.transmission}
                                            </span>
                                            <span className="card-insurance">
                                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "3px" }}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                                                Tous risques
                                            </span>
                                        </div>
                                        <div className="card-info-row">
                                            <span className="card-detail">
                                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px" }}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                                {car.location}, MA
                                            </span>
                                            <div className="card-rating">
                                                <div className="stars">
                                                    {[1, 2, 3, 4, 5].map(i => (
                                                        <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill={i <= 4 ? "#8C9C7C" : "#E8EACC"} style={{ marginRight: '1px' }}>
                                                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                                        </svg>
                                                    ))}
                                                </div>
                                                <span className="rating-text">{car.rating || "4.8"}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="scroll-arrow-btn right" onClick={handleScrollRightCasa}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                </div>
            </section>

            {/* Browse by Type Section */}
            <section className="browse-type-section">
                <div className="browse-type-header">
                    <h2 className="browse-type-title">Parcourir par type</h2>
                </div>

                <div className="browse-type-grid">
                    <div className="browse-type-card" onClick={() => navigate('/cars?type=Sedan')}>
                        <img src={car6} alt="Sedan" className="browse-type-img" />
                        <div className="browse-type-pill">
                            <img src={standarIcon} alt="" className="browse-type-icon" />
                            <span>ÉLECTRIQUE</span>
                        </div>
                    </div>
                    <div className="browse-type-card" onClick={() => navigate('/cars?type=SUV')}>
                        <img src={car7} alt="SUV" className="browse-type-img" />
                        <div className="browse-type-pill">
                            <img src={sportIcon} alt="" className="browse-type-icon" />
                            <span>SPORT</span>
                        </div>
                    </div>
                    <div className="browse-type-card" onClick={() => navigate('/cars?type=Hatchback')}>
                        <img src={car8} alt="Hatchback" className="browse-type-img" />
                        <div className="browse-type-pill">
                            <img src={suvIcon} alt="" className="browse-type-icon" />
                            <span>SUV / 4x4</span>
                        </div>
                    </div>
                    <div className="browse-type-card" onClick={() => navigate('/cars?type=Hybrid')}>
                        <img src={car9} alt="Hybrid" className="browse-type-img" />
                        <div className="browse-type-pill">
                            <img src={vanIcon} alt="" className="browse-type-icon" />
                            <span>VAN / MONOSPACE</span>
                        </div>
                    </div>
                    <div className="browse-type-card" onClick={() => navigate('/cars?type=Coupe')}>
                        <img src={car10} alt="Coupe" className="browse-type-img" />
                        <div className="browse-type-pill">
                            <img src={ecoIcon} alt="" className="browse-type-icon" />
                            <span>LUXE</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mobile App Section */}
            <section className="app-promo-section">
                <div className="app-promo-container">
                    <div className="app-promo-content">
                        <span className="app-promo-tag">L'application Rentigo</span>
                        <h2 className="app-promo-title">
                            Vous planifiez votre prochaine destination ou vous recherchez un voyage confortable et assuré ?
                        </h2>
                        <p className="app-promo-description">
                            Réservez rapidement une voiture avec l'application Rentigo votre propre compagnon de voyage mobile et accéder à des fonctionnalités qui faciliteront votre expérience de location de voiture avec une large gamme de véhicules disponibles à la location et à des prix imbattables en un seul clic!
                        </p>
                    </div>
                    <div className="app-promo-image">
                        <img src={appMockup} alt="Rintigo Mobile App" className="app-mockup-img" />
                    </div>
                </div>
            </section>

            {/* Modern About Us Section */}
            <section className="about-modern-section" ref={aboutRef}>
                <div className="about-modern-container">
                    <div className={`about-modern-image-wrapper ${isAboutVisible ? 'animate-slide-right' : ''}`}>
                        <div className="about-modern-image-container">
                            <img src={aboutImg} alt="Luxury Car in Morocco" className="about-modern-img" />
                            <div className="about-modern-experience-badge">
                                <span className="exp-number">10+</span>
                                <span className="exp-text">Années d'expérience</span>
                            </div>
                        </div>
                        <div className="about-modern-shape"></div>
                    </div>

                    <div className={`about-modern-content ${isAboutVisible ? 'animate-slide-left' : ''}`}>
                        <span className="about-modern-tag">NOTRE HISTOIRE</span>
                        <h2 className="about-modern-title">
                            À PROPOS DE <span className="title-highlight">NOUS.</span>
                        </h2>
                        <div className="about-modern-divider"></div>
                        <div className="about-modern-text">
                            <p>Rintigo est une agence de location de voitures de premier plan au Maroc, dédiée à offrir une expérience de conduite exceptionnelle.</p>
                            <p>Notre flotte moderne et variée est conçue pour répondre à tous vos besoins, que ce soit pour des voyages d'affaires, des escapades en famille ou des aventures à travers le pays.</p>
                            <p>Nous proposons des solutions flexibles et sur mesure, garantissant votre confort et votre sécurité sur la route.</p>
                        </div>

                        <div className="about-modern-stats">
                            <div className="stat-item">
                                <span className="stat-value">500+</span>
                                <span className="stat-label">Véhicules</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">15+</span>
                                <span className="stat-label">Agences</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">24/7</span>
                                <span className="stat-label">Support</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>



            {/* Agencies Map Section */}
            <section className="agencies-section">
                <div className="agencies-header">
                    <h2 className="agencies-title">Nos Agences au Maroc</h2>
                </div>
                <div className="agencies-map-container">
                    <MapContainer center={[33.7017, -5.1926]} zoom={8} scrollWheelZoom={false} style={{ height: "280px", width: "100%", borderRadius: "0px", zIndex: 1 }}>
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        {agenciesData.map((agency, idx) => (
                            <Marker key={idx} position={agency.coordinates}>
                                <Popup>
                                    <div style={{ textAlign: 'center' }}>
                                        <strong>{agency.city}</strong><br />
                                        Agence Rintigo - {agency.city}
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>
            </section>
        </div >
    );
}

const topPicksFes = [
    { id: 1, name: "Clio 5", price: 300, type: "Économique", fuel: "Diesel", transmission: "Manuelle", seats: 5, location: "Fès", image: car1 },
    { id: 2, name: "Dacia Duster", price: 350, type: "SUV", fuel: "Diesel", transmission: "Manuelle", seats: 5, location: "Fès", image: car2 },
    { id: 3, name: "Range Rover", price: 1200, type: "Luxe", fuel: "Diesel", transmission: "Automatique", seats: 5, location: "Fès", image: car3 },
    { id: 5, name: "Peugeot 208", price: 320, type: "Citadine", fuel: "Essence", transmission: "Manuelle", seats: 5, location: "Fès", image: car4 },
    { id: 4, name: "Hyundai Tucson", price: 600, type: "SUV", fuel: "Diesel", transmission: "Automatique", seats: 5, location: "Fès", image: car5 },
    { id: 16, name: "Renault Megane", price: 400, type: "Berline", fuel: "Diesel", transmission: "Manuelle", seats: 5, location: "Fès", image: car1 },
    { id: 17, name: "Toyota Yaris", price: 310, type: "Économique", fuel: "Hybride", transmission: "Automatique", seats: 5, location: "Fès", image: car2 },
    { id: 18, name: "Volkswagen Golf 8", price: 500, type: "Compacte", fuel: "Diesel", transmission: "Automatique", seats: 5, location: "Fès", image: car3 },
    { id: 19, name: "Citroën C3", price: 290, type: "Citadine", fuel: "Essence", transmission: "Manuelle", seats: 5, location: "Fès", image: car4 },
    { id: 20, name: "Kia Sportage", price: 550, type: "SUV", fuel: "Diesel", transmission: "Automatique", seats: 5, location: "Fès", image: car5 },
];

const popularCarsCasa = [
    { id: 6, name: "Volkswagen", price: 400, type: "Compacte", fuel: "Diesel", transmission: "Automatique", seats: 5, location: "Casablanca", image: car1 },
    { id: 7, name: "Mercedes", price: 700, type: "Luxe", fuel: "Diesel", transmission: "Automatique", seats: 5, location: "Casablanca", image: car2 },
    { id: 8, name: "Jeep Wrangler", price: 1100, type: "SUV", fuel: "Diesel", transmission: "Automatique", seats: 5, location: "Casablanca", image: car3 },
    { id: 9, name: "Fiat 500", price: 250, type: "Citadine", fuel: "Essence", transmission: "Manuelle", seats: 4, location: "Casablanca", image: car4 },
    { id: 10, name: "Audi A3", price: 650, type: "Compacte", fuel: "Diesel", transmission: "Automatique", seats: 5, location: "Casablanca", image: car5 },
];

const bestDealsKech = [
    { id: 11, name: "Toyota Land", price: 1500, type: "SUV", fuel: "Diesel", transmission: "Automatique", seats: 7, location: "Marrakech", image: car1 },
    { id: 12, name: "BMW Série 3", price: 800, type: "Luxe", fuel: "Diesel", transmission: "Automatique", seats: 5, location: "Marrakech", image: car2 },
    { id: 13, name: "Ford Fiesta", price: 280, type: "Économique", fuel: "Essence", transmission: "Manuelle", seats: 5, location: "Marrakech", image: car3 },
    { id: 14, name: "Land Rover", price: 1800, type: "Luxe", fuel: "Diesel", transmission: "Automatique", seats: 7, location: "Marrakech", image: car4 },
    { id: 15, name: "Mini Cooper", price: 450, type: "Citadine", fuel: "Essence", transmission: "Automatique", seats: 4, location: "Marrakech", image: car5 },
];

export default Home;