import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CitySelect from './CitySelect';
import RangeDatePicker from './RangeDatePicker';
import TimeSelect from './TimeSelect';
import './SearchBar.css';

const SearchBar = ({ 
    initialLocation = '', 
    initialDateRange = { startDate: null, endDate: null },
    initialStartTime = '11:00',
    initialEndTime = '09:00',
    onSubmit,
    className = ''
}) => {
    const navigate = useNavigate();
    const [location, setLocation] = useState(initialLocation);
    const [dateRange, setDateRange] = useState(initialDateRange);
    const [startTime, setStartTime] = useState(initialStartTime);
    const [endTime, setEndTime] = useState(initialEndTime);

    const [otherCity, setOtherCity] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        
        const searchData = { location, dateRange, startTime, endTime, otherCity };
        
        if (onSubmit) {
            onSubmit(searchData);
            return;
        }

        const params = new URLSearchParams();
        if (location) params.set('location', location);
        if (dateRange.startDate) params.set('startDate', dateRange.startDate.toISOString().split('T')[0]);
        if (dateRange.endDate) params.set('endDate', dateRange.endDate.toISOString().split('T')[0]);
        params.set('startTime', startTime);
        params.set('endTime', endTime);
        params.set('otherCity', otherCity);
        navigate(`/cars?${params.toString()}`);
    };

    return (
        <form className={`hero-search-bar ${className}`} onSubmit={handleSearch}>
            <div className="search-main-row">
                <CitySelect value={location} onChange={setLocation} />
                <RangeDatePicker dateRange={dateRange} onChange={setDateRange} />
                <TimeSelect label="Prise en charge" value={startTime} onChange={setStartTime} />
                <TimeSelect label="Restitution" value={endTime} onChange={setEndTime} />
                <button type="submit" className="search-submit-btn">
                    <span>Rechercher</span>
                </button>
            </div>

            <div className="search-bottom-row">
                <div className={`control-item ${otherCity ? 'active' : ''}`} onClick={() => setOtherCity(!otherCity)}>
                    <div className="toggle-switch"></div>
                    <span className="control-label">Retour dans une autre ville?</span>
                </div>

                <div className="control-item">
                    <div className="info-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="16" x2="12" y2="12"></line>
                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                    </div>
                    <span className="control-label">Âge du conducteur</span>
                    <span className="age-display">26-65</span>
                </div>
            </div>
        </form>
    );
};

export default SearchBar;
