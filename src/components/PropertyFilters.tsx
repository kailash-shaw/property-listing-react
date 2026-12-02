interface PropertyFiltersProps {
  minYield: number;
  location: string;
  locations: string[];
  onMinYieldChange: (value: number) => void;
  onLocationChange: (value: string) => void;
  onReset: () => void;
}

export default function PropertyFilters({
  minYield,
  location,
  locations,
  onMinYieldChange,
  onLocationChange,
  onReset,
}: PropertyFiltersProps) {
  return (
    <section className="card filter-panel mb-4" aria-labelledby="filter-heading">
      <div className="card-body">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
          <h2 id="filter-heading" className="h6 mb-0">Filter properties</h2>
          <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onReset}>
            Clear filters
          </button>
        </div>
        <div className="row g-3">
          <div className="col-12 col-md-6">
            <label htmlFor="minimum-yield" className="form-label">
              Minimum yield (%)
            </label>
            <input
              id="minimum-yield"
              className="form-control"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={minYield}
              onChange={(event) => onMinYieldChange(Number(event.currentTarget.value))}
            />
          </div>
          <div className="col-12 col-md-6">
            <label htmlFor="property-location" className="form-label">
              Location
            </label>
            <select
              id="property-location"
              className="form-select"
              value={location}
              onChange={(event) => onLocationChange(event.currentTarget.value)}
            >
              <option value="">All locations</option>
              {locations.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}