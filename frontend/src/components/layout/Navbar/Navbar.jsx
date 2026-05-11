import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../../assets/images/aa.png';
import { useAuth } from '../../../hooks/useAuth';
import SearchBar from '../../ui/SearchBar/SearchBar';
import './Navbar.css';

function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isSearchExpanded, setIsSearchExpanded] = useState(false);

    const dropdownRef = useRef(null);
    const searchContainerRef = useRef(null);

    const location = useLocation();
    const navigate = useNavigate();
    const { user, isLoggedIn, logout, openSignInModal, openSignUpModal } = useAuth();

    const isHomePage = location.pathname === '/';

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
                setIsSearchExpanded(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle scroll for sticky navbar search
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setScrolled(true);
            } else {
                setScrolled(false);
                setIsSearchExpanded(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        // Trigger once to set initial state
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
        setDropdownOpen(false);
    };

    const handleProfileClick = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handleLogout = () => {
        logout();
        setDropdownOpen(false);
        navigate('/');
    };

    const isActive = (path) => {
        return location.pathname === path ? 'nav-link active' : 'nav-link';
    };

    const showCompactSearch = isHomePage && scrolled;

    return (
        <>
            {/* Backdrop for expanded search */}
            <div className={`search-backdrop ${isSearchExpanded ? 'active' : ''}`} onClick={() => setIsSearchExpanded(false)}></div>

            <nav className={`navbar ${isSearchExpanded ? 'search-expanded' : ''}`}>
                <div className="navbar-container">
                    {/* Left: Logo */}
                    <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
                        <img src={logo} alt="Rentigo Logo" className="navbar-logo-img" />
                    </Link>

                    {/* Center: Navigation Links or Search Pill */}
                    <div className="navbar-center" ref={searchContainerRef}>
                        {!showCompactSearch && !isSearchExpanded ? (
                            <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
                                <li className="nav-item">
                                    <Link to="/" className={isActive('/')} onClick={closeMobileMenu}>
                                        Accueil
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/cars" className={isActive('/cars')} onClick={closeMobileMenu}>
                                        Voitures
                                    </Link>
                                </li>

                                {isLoggedIn && (
                                    <>
                                        <li className="nav-item mobile-only">
                                            <Link to="/profile" className="nav-btn sign-up-btn" onClick={closeMobileMenu} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                                👤 Mon Profil
                                            </Link>
                                        </li>
                                        {user?.role === 'admin' && (
                                            <li className="nav-item mobile-only">
                                                <Link to="/admin/dashboard" className="nav-btn admin-btn" onClick={closeMobileMenu} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#ef4444', color: 'white' }}>
                                                    🛡️ Admin Panel
                                                </Link>
                                            </li>
                                        )}
                                        {user?.role === 'owner' && (
                                            <li className="nav-item mobile-only">
                                                <Link to="/owner/dashboard" className="nav-btn owner-btn" onClick={closeMobileMenu} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#38bdf8', color: 'white' }}>
                                                    🏠 Espace Propriétaire
                                                </Link>
                                            </li>
                                        )}
                                        <li className="nav-item mobile-only">
                                            <Link to="/my-bookings" className="nav-btn sign-up-btn" onClick={closeMobileMenu} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                                📋 Mes Réservations
                                            </Link>
                                        </li>
                                        <li className="nav-item mobile-only">
                                            <button className="nav-btn sign-in-btn" onClick={() => { handleLogout(); closeMobileMenu(); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                                🚪 Déconnexion
                                            </button>
                                        </li>
                                    </>
                                )}
                                {!isLoggedIn && (
                                    <>
                                        <li className="nav-item mobile-only">
                                            <Link to="/landlord" className={isActive('/landlord')} onClick={closeMobileMenu}>
                                                Devenir Partenaire
                                            </Link>
                                        </li>
                                        <li className="nav-item mobile-only" style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
                                            <button className="nav-btn sign-in-btn" onClick={() => { openSignInModal(); closeMobileMenu(); }}>Se connecter</button>
                                            <button className="nav-btn sign-up-btn" onClick={() => { openSignUpModal(); closeMobileMenu(); }}>S'inscrire</button>
                                        </li>
                                    </>
                                )}
                            </ul>
                        ) : (
                            <div className="navbar-search-container">
                                <SearchBar className="navbar-integrated-search" />
                            </div>
                        )}
                    </div>

                    {/* Right: Actions */}
                    <div className="nav-right">
                        <Link to="/landlord" className="nav-landlord-link">
                            Devenir Partenaire                        </Link>

                        <div className="profile-container" ref={dropdownRef}>
                            <button
                                className="profile-icon-btn"
                                onClick={handleProfileClick}
                            >
                                {isLoggedIn ? (
                                    <>
                                        {user?.avatar_url ? (
                                            <img src={user.avatar_url} alt="Profile" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
                                        ) : (
                                            <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#8C9C7C', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 'bold' }}>
                                                {user?.name?.charAt(0).toUpperCase() || 'U'}
                                            </div>
                                        )}
                                        <span style={{ marginLeft: '6px', fontSize: '15px', fontWeight: '600' }}>
                                            {user?.name?.split(' ')[0] || 'User'}
                                        </span>
                                    </>
                                ) : (
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                                        stroke="#22201E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                )}

                                {/* Arrow */}
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                    stroke="#22201E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                                    style={{ transition: 'transform 0.2s', transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', marginLeft: isLoggedIn ? '4px' : '0' }}>
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </button>

                            {dropdownOpen && (
                                <div className="profile-dropdown">
                                    {!isLoggedIn ? (
                                        <>
                                            <button
                                                className="dropdown-btn sign-in-btn"
                                                onClick={() => { openSignInModal(); setDropdownOpen(false); }}
                                            >
                                                Se connecter
                                            </button>
                                            <button
                                                className="dropdown-btn sign-up-btn"
                                                onClick={() => { openSignUpModal(); setDropdownOpen(false); }}
                                            >
                                                S'inscrire
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <Link to="/profile" className="dropdown-btn sign-up-btn" style={{ textDecoration: 'none', textAlign: 'left', display: 'flex', gap: '12px', alignItems: 'center' }} onClick={() => setDropdownOpen(false)}>
                                                <span style={{ fontSize: '1.2em' }}>👤</span> My Profile
                                            </Link>
                                            {user?.role === 'admin' && (
                                                <Link to="/admin/dashboard" className="dropdown-btn admin-btn" style={{ textDecoration: 'none', textAlign: 'left', display: 'flex', gap: '12px', alignItems: 'center', color: '#ef4444' }} onClick={() => setDropdownOpen(false)}>
                                                    <span style={{ fontSize: '1.2em' }}>🛡️</span> Admin Panel
                                                </Link>
                                            )}
                                            {user?.role === 'owner' && (
                                                <Link to="/owner/dashboard" className="dropdown-btn owner-btn" style={{ textDecoration: 'none', textAlign: 'left', display: 'flex', gap: '12px', alignItems: 'center', color: '#38bdf8' }} onClick={() => setDropdownOpen(false)}>
                                                    <span style={{ fontSize: '1.2em' }}>🏠</span> Espace Propriétaire
                                                </Link>
                                            )}
                                            <Link to="/my-bookings" className="dropdown-btn sign-up-btn" style={{ textDecoration: 'none', textAlign: 'left', display: 'flex', gap: '12px', alignItems: 'center' }} onClick={() => setDropdownOpen(false)}>
                                                <span style={{ fontSize: '1.2em' }}>📋</span> My Bookings
                                            </Link>
                                            <div style={{ height: '1px', backgroundColor: '#e0e0e0', margin: '4px 0' }}></div>
                                            <button
                                                className="dropdown-btn sign-in-btn"
                                                style={{ textAlign: 'left', display: 'flex', gap: '12px', alignItems: 'center' }}
                                                onClick={handleLogout}
                                            >
                                                <span style={{ fontSize: '1.2em' }}>🚪</span> Log Out
                                            </button>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Hamburger Menu Icon */}
                        <button
                            className="hamburger"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
                            <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
                            <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
                        </button>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
