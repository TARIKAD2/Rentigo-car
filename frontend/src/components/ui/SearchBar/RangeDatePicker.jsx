import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './SearchBar.css';

const RangeDatePicker = ({ dateRange, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [hoverDate, setHoverDate] = useState(null);
    const containerRef = useRef(null);
    const popupRef = useRef(null);
    const [popupStyle, setPopupStyle] = useState({});

    const updatePosition = () => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            let left = rect.left + window.scrollX;

            if (popupRef.current) {
                const popupWidth = popupRef.current.offsetWidth;
                left = rect.left + (rect.width / 2) - (popupWidth / 2);
            } else {
                left = rect.left - 200;
            }

            setPopupStyle({
                top: rect.bottom + 20, // Increased offset and fixed rect.bottom
                left: Math.max(20, left),
            });
        }
    };

    useEffect(() => {
        if (isOpen) {
            updatePosition();
            const timer = setTimeout(updatePosition, 0);
            window.addEventListener('resize', updatePosition);
            window.addEventListener('scroll', updatePosition, true);
            return () => {
                clearTimeout(timer);
                window.removeEventListener('resize', updatePosition);
                window.removeEventListener('scroll', updatePosition, true);
            };
        }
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

    const formatDateShort = (date) => {
        if (!date) return "";
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const handleDateClick = (date) => {
        if (!dateRange.startDate || (dateRange.startDate && dateRange.endDate)) {
            onChange({ startDate: date, endDate: null });
        } else if (dateRange.startDate && !dateRange.endDate) {
            if (date < dateRange.startDate) {
                onChange({ startDate: date, endDate: null });
            } else {
                onChange({ ...dateRange, endDate: date });
                setIsOpen(false);
            }
        }
    };

    const renderMonth = (monthDate) => {
        const year = monthDate.getFullYear();
        const month = monthDate.getMonth();
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const days = [];

        const startOffset = (firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1);

        for (let i = 0; i < startOffset; i++) {
            days.push(<div key={`empty-${i}`} className="day empty" />);
        }

        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(year, month, i);
            const isSelected = (dateRange.startDate && date.toDateString() === dateRange.startDate.toDateString()) ||
                (dateRange.endDate && date.toDateString() === dateRange.endDate.toDateString());
            const isInRange = dateRange.startDate && dateRange.endDate && date > dateRange.startDate && date < dateRange.endDate;
            const isHovered = dateRange.startDate && !dateRange.endDate && hoverDate && date > dateRange.startDate && date <= hoverDate;

            const isStart = dateRange.startDate && date.toDateString() === dateRange.startDate.toDateString();
            const isEnd = dateRange.endDate && date.toDateString() === dateRange.endDate.toDateString();

            days.push(
                <div
                    key={i}
                    className={`day ${isSelected ? 'selected' : ''} ${isInRange || isHovered ? 'in-range' : ''} ${isStart ? 'range-start' : ''} ${isEnd ? 'range-end' : ''}`}
                    onClick={(e) => { e.stopPropagation(); handleDateClick(date); }}
                    onMouseEnter={() => setHoverDate(date)}
                >
                    <span className="day-number">{i}</span>
                </div>
            );
        }
        return days;
    };

    const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);

    return (
        <div className={`range-datepicker-container ${isOpen ? 'is-active' : ''}`}>
            <div className="search-input-box date-box" ref={containerRef} onClick={() => setIsOpen(!isOpen)}>
                <label>Période de location</label>
                <div className="input-content">
                    <div className="input-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                    </div>
                    <div className="value-text">
                        <span className={!dateRange.startDate ? 'placeholder' : ''}>
                            {dateRange.startDate ? formatDateShort(dateRange.startDate) : "Début"}
                        </span>
                        <span className="date-separator"> - </span>
                        <span className={!dateRange.endDate ? 'placeholder' : ''}>
                            {dateRange.endDate ? formatDateShort(dateRange.endDate) : "Fin"}
                        </span>
                    </div>
                </div>
            </div>


            {isOpen && createPortal(
                <div className="range-picker-popup" ref={popupRef} style={{ ...popupStyle, position: 'fixed', zIndex: 99999 }}>
                    <div className="calendar-container">
                        <div className="month-section">
                            <div className="month-header">
                                <button type="button" className="nav-btn" onClick={(e) => { e.stopPropagation(); setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)); }}>&lt;</button>
                                <h3>{currentMonth.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</h3>
                            </div>
                            <div className="weekday-grid">
                                {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <div key={i} className="weekday">{d}</div>)}
                            </div>
                            <div className="days-grid">{renderMonth(currentMonth)}</div>
                        </div>

                        <div className="month-section">
                            <div className="month-header">
                                <h3>{nextMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
                                <button type="button" className="nav-btn" onClick={(e) => { e.stopPropagation(); setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)); }}>&gt;</button>
                            </div>
                            <div className="weekday-grid">
                                {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <div key={i} className="weekday">{d}</div>)}
                            </div>
                            <div className="days-grid">{renderMonth(nextMonth)}</div>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export default RangeDatePicker;
