import "./FilterBar.css";

const CATEGORIES = ["All", "SUV", "Sedan", "Luxury", "Electric", "Sports", "Hatchback"];
const FUEL_TYPES = ["All", "Petrol", "Diesel", "Electric", "Hybrid"];
const TRANSMISSIONS = ["All", "Automatic", "Manual"];
const SEAT_OPTIONS = ["All", "2", "4", "5", "6", "7"];

const SORT_OPTIONS = [
  { value: "default", label: "Sort By" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
  { value: "rating", label: "Highest Rating" },
];

// Full filter sidebar/toolbar used on the Cars listing page.
const FilterBar = ({ filters, setFilters, onReset }) => {
  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="de-filter-bar driveease-card p-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="mb-0 fw-bold">Filters</h6>
        <button className="de-reset-btn" onClick={onReset}>
          Reset
        </button>
      </div>

      <div className="de-filter-group">
        <label>Category</label>
        <select value={filters.category} onChange={(e) => update("category", e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="de-filter-group">
        <label>Max Price / Day: ${filters.maxPrice}</label>
        <input
          type="range"
          min="20"
          max="700"
          step="10"
          value={filters.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
        />
      </div>

      <div className="de-filter-group">
        <label>Fuel Type</label>
        <select value={filters.fuel} onChange={(e) => update("fuel", e.target.value)}>
          {FUEL_TYPES.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      <div className="de-filter-group">
        <label>Transmission</label>
        <select value={filters.transmission} onChange={(e) => update("transmission", e.target.value)}>
          {TRANSMISSIONS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="de-filter-group">
        <label>Seats</label>
        <select value={filters.seats} onChange={(e) => update("seats", e.target.value)}>
          {SEAT_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="de-filter-group">
        <label>Minimum Rating: {filters.minRating}★</label>
        <input
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={filters.minRating}
          onChange={(e) => update("minRating", Number(e.target.value))}
        />
      </div>

      <div className="de-filter-group de-checkbox-group">
        <label className="d-flex align-items-center gap-2">
          <input
            type="checkbox"
            checked={filters.onlyAvailable}
            onChange={(e) => update("onlyAvailable", e.target.checked)}
          />
          Available Only
        </label>
      </div>

      <div className="de-filter-group">
        <label>Sort</label>
        <select value={filters.sort} onChange={(e) => update("sort", e.target.value)}>
          {SORT_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
