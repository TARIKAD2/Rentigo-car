import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './SearchBar.css';

const CitySelect = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);
    const popupRef = useRef(null);
    const [popupStyle, setPopupStyle] = useState({});
    const cities = [
        "Toutes les villes", "Casablanca", "Rabat", "Marrakech", "Fès", "Tanger",
        "Agadir", "Meknès", "Oujda", "Kenitra", "Tétouan"
    ];

    const updatePosition = () => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            setPopupStyle({
                top: rect.bottom + 12,
                left: rect.left,
            });
        }
    };

    useEffect(() => {
        if (isOpen) {
            updatePosition();
            window.addEventListener('resize', updatePosition);
            window.addEventListener('scroll', updatePosition, true);
        }
        return () => {
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition, true);
        };
    }, [isOpen]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                containerRef.current && !containerRef.current.contains(event.target) &&
                (!popupRef.current || !popupRef.current.contains(event.target))
            ) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (city) => {
        onChange(city === "Toutes les villes" ? "" : city);
        setIsOpen(false);
    };

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => {
                if (popupRef.current) {
                    const selectedItem = popupRef.current.querySelector('.city-option.selected');
                    if (selectedItem && typeof selectedItem.scrollIntoView === 'function') {
                        selectedItem.scrollIntoView({ block: 'nearest', behavior: 'auto' });
                    }
                }
            }, 10);
        }
    }, [isOpen]);

    return (
        <div className="search-input-box city-box" ref={containerRef} onClick={() => setIsOpen(!isOpen)}>
            <label>Ville</label>
            <div className="input-content">
                <div className="input-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                </div>
                <div className={`value-text ${!value ? 'placeholder' : ''}`}>
                    {value || "Ville, aéroport ou gare"}
                </div>
            </div>
            {isOpen && createPortal(
                <div className="city-dropdown-list" ref={popupRef} style={{ ...popupStyle, position: 'fixed', zIndex: 99999 }}>
                    {cities.map(city => (
                        <div
                            key={city}
                            className={`city-option ${(value === city || (!value && city === "Toutes les villes")) ? 'selected' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleSelect(city);
                            }}
                        >
                            {city}
                        </div>
                    ))}
                </div>,
                document.body
            )}
        </div>
    );
};

export default CitySelect;
