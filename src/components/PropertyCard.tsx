import type { Property } from "../types/property";

interface PropertyCardProps {
  property: Property;
  onViewProperty: (property: Property) => void;
}

export default function PropertyCard({
  property,
  onViewProperty,
}: PropertyCardProps) {
  const availablePercentage =
    property.totalSupply > 0
      ? (property.availableTokens / property.totalSupply) * 100
      : 0;
  const isLowAvailability = availablePercentage < 20;

  return (
    <article className="card property-card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
          <div>
            <p className="text-secondary small mb-1">TOKENIZED PROPERTY</p>
            <h2 className="h5 card-title mb-1">{property.name}</h2>
            <p className="text-secondary mb-0">
              <i className="bi bi-geo-alt me-1" aria-hidden="true" />
              {property.location}
            </p>
          </div>
          {isLowAvailability && (
            <span className="badge text-bg-warning flex-shrink-0">
              Limited
            </span>
          )}
        </div>

        <div className="row g-3 mb-3">
          <div className="col-6">
            <p className="text-secondary small mb-1">Price per token</p>
            <p className="fw-semibold mb-0">
              ${property.pricePerToken.toLocaleString("en-US")}
            </p>
          </div>
          <div className="col-6">
            <p className="text-secondary small mb-1">Annual yield</p>
            <p className="fw-semibold text-success mb-0">
              {property.yieldPercent.toFixed(1)}%
            </p>
          </div>
          <div className="col-6">
            <p className="text-secondary small mb-1">Total token supply</p>
            <p className="fw-semibold mb-0">
              {property.totalSupply.toLocaleString("en-US")}
            </p>
          </div>
          <div className="col-6">
            <p className="text-secondary small mb-1">Available tokens</p>
            <p className="fw-semibold mb-0">
              {property.availableTokens.toLocaleString("en-US")}
            </p>
          </div>
        </div>

        <div className="mt-auto">
          <div className="d-flex justify-content-between small mb-1">
            <span className="text-secondary">Availability</span>
            <span className={isLowAvailability ? "text-warning-emphasis fw-semibold" : "text-secondary"}>
              {availablePercentage.toFixed(1)}% remaining
            </span>
          </div>
          <div
            className="progress mb-3"
            role="progressbar"
            aria-label={`${property.name} token availability`}
            aria-valuenow={availablePercentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={`progress-bar ${isLowAvailability ? "bg-warning" : "bg-primary"}`}
              style={{ width: `${Math.min(100, Math.max(0, availablePercentage))}%` }}
            />
          </div>
          <button
            type="button"
            className="btn btn-primary w-100"
            onClick={() => onViewProperty(property)}
          >
            View Property
          </button>
        </div>
      </div>
    </article>
  );
}