import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCars } from '../../hooks/useCars';
import CarCard from '../../components/ui/CarCard/CarCard';
import './Cars.css';

const TRANSMISSION_OPTIONS = ['Tous', 'Auto', 'Manuelle'];
const FUEL_OPTIONS = ['Tous', 'Diesel', 'Essence'];
const SEATS_OPTIONS = ['Tous', '2', '5', '7+'];



/* ── Dual-Handle Price Range Slider ── */
function PriceRangeSlider({ min, max, step, minVal, maxVal, onChange }) {
  const trackRef = useRef(null);
  const dragging = useRef(null);

  const pct = useCallback((v) => ((v - min) / (max - min)) * 100, [min, max]);

  const valFromX = useCallback((clientX) => {
    const rect = trackRef.current.getBoundingClientRect();
    let ratio = (clientX - rect.left) / rect.width;
    ratio = Math.max(0, Math.min(1, ratio));
    let val = min + ratio * (max - min);
    val = Math.round(val / step) * step;
    return Math.max(min, Math.min(max, val));
  }, [min, max, step]);

  const onPointerDown = (which) => (e) => {
    e.preventDefault();
    dragging.current = which;
    const onMove = (ev) => {
      const cx = ev.touches ? ev.touches[0].clientX : ev.clientX;
      const v = valFromX(cx);
      if (dragging.current === 'min') onChange(Math.min(v, maxVal - step), maxVal);
      else onChange(minVal, Math.max(v, minVal + step));
    };
    const onUp = () => {
      dragging.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('touchend', onUp);
  };

  return (
    <div className="range-slider-v2">
      <div className="range-labels">
        <span className="range-val">{minVal || min} MAD</span>
        <span className="range-val">{maxVal || max} MAD</span>
      </div>
      <div className="range-track-wrap" ref={trackRef}>
        <div className="range-track" />
        <div
          className="range-fill"
          style={{ left: `${pct(minVal || min)}%`, width: `${pct(maxVal || max) - pct(minVal || min)}%` }}
        />
        <div
          className="range-thumb"
          style={{ left: `${pct(minVal || min)}%` }}
          onMouseDown={onPointerDown('min')}
          onTouchStart={onPointerDown('min')}
        />
        <div
          className="range-thumb"
          style={{ left: `${pct(maxVal || max)}%` }}
          onMouseDown={onPointerDown('max')}
          onTouchStart={onPointerDown('max')}
        />
      </div>
    </div>
  );
}

function Cars() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    location: searchParams.get('location') || '',
    transmission: '',
    fuel: '',
    seats: '',
    minPrice: '',
    maxPrice: '',
    search: '',
    category: '',
  });
  const [activeCategory, setActiveCategory] = useState('');
  const [viewMode] = useState('grid');
  const { cars, loading, error } = useCars(filters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const loc = searchParams.get('location');
    if (loc) setFilters((prev) => ({ ...prev, location: loc }));
  }, [searchParams]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handlePill = (key, val) => {
    setFilters((prev) => ({ ...prev, [key]: val === 'All' || val === 'Tous' || val === 'Any' ? '' : val }));
  };

  const handleCategoryClick = (value) => {
    const newVal = activeCategory === value ? '' : value;
    setActiveCategory(newVal);
    setFilters((prev) => ({ ...prev, category: newVal }));
  };

  const clearFilters = () => {
    setFilters({ location: '', transmission: '', fuel: '', seats: '', minPrice: '', maxPrice: '', search: '', category: '' });
    setActiveCategory('');
  };

  const activeTags = Object.entries(filters)
    .filter(([, v]) => v)
    .map(([k, v]) => ({ key: k, value: v }));

  const removeTag = (key) => setFilters((prev) => ({ ...prev, [key]: '' }));

  return (
    <div className="cars-page">
      {/* Header */}
      <header className="cars-header">
        <div className="cars-header-inner">
          <div className="cars-header-left">
            <h1 className="cars-title">Explorez Notre Flotte</h1>
            <p className="cars-subtitle">Trouvez la voiture idéale pour votre prochaine aventure au Maroc</p>
          </div>
          <div className="cars-header-right">
            <button className="cars-filter-toggle" onClick={() => setMobileFiltersOpen(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
              Filtres
              {activeTags.length > 0 && <span className="cars-filter-badge">{activeTags.length}</span>}
            </button>
          </div>
        </div>

      </header>

      <div className="cars-main">
        {/* Premium Sidebar */}
        <aside className={`cars-sidebar ${mobileFiltersOpen ? 'is-open' : ''}`}>
          <div className="sidebar-card">
            {/* Big Title */}
            <h2 className="sidebar-heading">Trouvez Votre Voiture Idéale</h2>

            {/* Transmission Toggle */}
            <div className="toggle-group">
              {TRANSMISSION_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  className={`toggle-btn ${(opt === 'Tous' && !filters.transmission) || filters.transmission === opt ? 'active' : ''}`}
                  onClick={() => handlePill('transmission', opt)}
                >
                  {opt}
                </button>
              ))}
            </div>

            {/* Fuel Type Toggle */}
            <div className="filter-block">

              <div className="toggle-group">
                {FUEL_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    className={`toggle-btn ${(opt === 'Tous' && !filters.fuel) || filters.fuel === opt ? 'active' : ''}`}
                    onClick={() => handlePill('fuel', opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Location Input - Floating Label */}
            <div className="float-input-group">
              <label className="float-label">Choisir une Ville</label>
              <input
                className="float-input"
                type="text"
                name="location"
                placeholder=" "
                value={filters.location}
                onChange={handleFilterChange}
              />
            </div>

            {/* Search Input - Floating Label */}
            <div className="float-input-group">
              <label className="float-label">Rechercher un Modèle</label>
              <input
                className="float-input"
                type="text"
                name="search"
                placeholder=" "
                value={filters.search}
                onChange={handleFilterChange}
              />
            </div>

            {/* Price Range */}
            <div className="price-section">
              <h3 className="price-section-title">Sélectionner le Prix</h3>
              <PriceRangeSlider
                min={0}
                max={3000}
                step={50}
                minVal={filters.minPrice ? Number(filters.minPrice) : 0}
                maxVal={filters.maxPrice ? Number(filters.maxPrice) : 3000}
                onChange={(minP, maxP) => {
                  setFilters(prev => ({
                    ...prev,
                    minPrice: minP === 0 ? '' : String(minP),
                    maxPrice: maxP === 3000 ? '' : String(maxP),
                  }));
                }}
              />
            </div>

            {/* Seats Toggle */}
            <div className="filter-block">
              <h3 className="filter-block-title">Nombre de Sièges</h3>
              <div className="toggle-group">
                {SEATS_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    className={`toggle-btn sm ${(opt === 'Tous' && !filters.seats) || filters.seats === opt ? 'active' : ''}`}
                    onClick={() => handlePill('seats', opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Button */}
            <button className="sidebar-search-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Rechercher
            </button>

            {activeTags.length > 0 && (
              <button className="sidebar-clear" onClick={clearFilters}>Effacer les filtres</button>
            )}
          </div>
        </aside>

        {/* Content */}
        <main className="cars-content">
          {/* Active filter tags */}
          {activeTags.length > 0 && (
            <div className="active-filters">
              {activeTags.map(({ key, value }) => (
                <div key={key} className="filter-tag-modern">
                  {value}
                  <span className="filter-tag-remove" onClick={() => removeTag(key)}>×</span>
                </div>
              ))}
            </div>
          )}

          {/* Results */}
          {loading ? (
            <div className={`cars-grid ${viewMode === 'list' ? 'is-list' : ''}`}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div className="car-skeleton" key={i}>
                  <div className="skel-img" />
                  <div className="skel-body">
                    <div className="skel-line w40" />
                    <div className="skel-line w70" />
                    <div className="skel-line w50" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="cars-empty">
              <div className="empty-icon error">!</div>
              <h3>Impossible de charger les véhicules</h3>
              <p>Nous avons rencontré un problème. Veuillez rafraîchir la page.</p>
              <button className="empty-btn" onClick={() => window.location.reload()}>Réessayer</button>
            </div>
          ) : cars.length === 0 ? (
            <div className="cars-empty">
              <div className="empty-icon">🔍</div>
              <h3>Aucun résultat trouvé</h3>
              <p>Ajustez vos filtres ou essayez une autre ville.</p>
              <button className="empty-btn" onClick={clearFilters}>Effacer les filtres</button>
            </div>
          ) : (
            <div className={`cars-grid ${viewMode === 'list' ? 'is-list' : ''}`}>
              {cars.map((car) => (
                <CarCard key={car.id || car._id} car={car} />
              ))}
            </div>
          )}
        </main>
      </div>

      {mobileFiltersOpen && (
        <div className="sidebar-backdrop" onClick={() => setMobileFiltersOpen(false)} />
      )}
    </div>
  );
}

export default Cars;