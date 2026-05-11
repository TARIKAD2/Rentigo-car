import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './SearchBar.css';

const TimeSelect = ({ label, value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);
    const popupRef = useRef(null);
    const [popupStyle, setPopupStyle] = useState({});

    const times = [];
    for (let h = 0; h < 24; h++) {
        for (let m = 0; m < 60; m += 30) {
            const time = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
            times.push(time);
        }
    }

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
            if (containerRef.current && !containerRef.current.contains(event.target) &&
                (!popupRef.current || !popupRef.current.contains(event.target))) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="search-input-box time-box" ref={containerRef} onClick={() => setIsOpen(!isOpen)}>
            <label>{label}</label>
            <div className="input-content">
                <div className="value-text">
                    {value}
                </div>
                <div className="input-icon" style={{ marginLeft: 'auto' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </div>
            </div>
            {isOpen && createPortal(
                <div className="city-dropdown-list" ref={popupRef} style={{ ...popupStyle, position: 'fixed', zIndex: 99999, width: '120px' }}>
                    {times.map(time => (
                        <div
                            key={time}
                            className={`city-option ${value === time ? 'selected' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                onChange(time);
                                setIsOpen(false);
                            }}
                            style={{ padding: '8px 16px', fontSize: '14px' }}
                        >
                            {time}
                        </div>
                    ))}
                </div>,
                document.body
            )}
        </div>
    );
};

export default TimeSelect;
