import { useMemo, useState } from "react";
import { useProperties } from "../hooks/useProperties";
import type { KycStatus, Property } from "../types/property";
import PropertyCard from "../components/PropertyCard";
import KYCStatusBanner from "../components/KYCStatusBanner";
import PropertyFilters from "../components/PropertyFilters";
import PropertyDetailsModal from "../components/PropertyDetailsModal";

interface PropertyListingPageProps {
  kycStatus: KycStatus;
  onKycStatusChange: (status: KycStatus) => void;
}

export default function PropertyListingPage({
  kycStatus,
  onKycStatusChange,
}: PropertyListingPageProps) {
  const { data: properties = [], isPending, isError, error, refetch } = useProperties();
  const [minYield, setMinYield] = useState<number>(0);
  const [location, setLocation] = useState<string>("");
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const locations = useMemo(
    () => [...new Set(properties.map((property) => property.location))].sort(),
    [properties],
  );

  const filteredProperties = useMemo(
    () => properties.filter((property) =>
      property.yieldPercent >= minYield &&
      (location === "" || property.location === location),
    ),
    [properties, minYield, location],
  );

  return (
    <>
      <header className="page-header py-4 py-lg-5 mb-4">
        <div className="container">
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3">
            <div>
              <p className="eyebrow mb-2"> INVESTMENT PLATFORM</p>
              <h1 className="display-6 fw-semibold mb-2">Explore properties</h1>
              <p className="lead mb-0">Discover tokenized real-estate opportunities across Dubai.</p>
            </div>
            <div className="kyc-demo-control">
              <label htmlFor="kyc-status" className="form-label small mb-1">Demo investor KYC status</label>
              <select
                id="kyc-status"
                className="form-select"
                value={kycStatus}
                onChange={(event) => onKycStatusChange(event.currentTarget.value as KycStatus)}
              >
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
                <option value="approved">Approved</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="container pb-5">
        <KYCStatusBanner status={kycStatus} />

        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
          <div>
            <h2 className="h4 mb-1">Available properties</h2>
            <p className="text-secondary mb-0">Browse the current mock investment opportunities.</p>
          </div>
          {!isPending && !isError && (
            <span className="badge rounded-pill text-bg-light border">
              {filteredProperties.length} {filteredProperties.length === 1 ? "property" : "properties"}
            </span>
          )}
        </div>

        <PropertyFilters
          minYield={minYield}
          location={location}
          locations={locations}
          onMinYieldChange={setMinYield}
          onLocationChange={setLocation}
          onReset={() => { setMinYield(0); setLocation(""); }}
        />

        {isPending && (
          <div className="alert alert-info" role="status">
            <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
            Loading property listings. Please wait…
          </div>
        )}

        {isError && (
          <div className="alert alert-danger" role="alert">
            <h3 className="h6 alert-heading">We couldn’t load the properties.</h3>
            <p className="mb-3">{error instanceof Error ? error.message : "An unexpected error occurred."}</p>
            <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => void refetch()}>
              Try again
            </button>
          </div>
        )}

        {!isPending && !isError && filteredProperties.length === 0 && (
          <div className="empty-state text-center py-5 px-3">
            <h3 className="h5">No properties match these filters</h3>
            <p className="text-secondary mb-3">Try lowering the minimum yield or selecting another location.</p>
            <button type="button" className="btn btn-outline-primary" onClick={() => { setMinYield(0); setLocation(""); }}>
              Clear filters
            </button>
          </div>
        )}

        {!isPending && !isError && filteredProperties.length > 0 && (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {filteredProperties.map((property) => (
              <div className="col" key={property.id}>
                <PropertyCard property={property} onViewProperty={setSelectedProperty} />
              </div>
            ))}
          </div>
        )}
      </main>

      <PropertyDetailsModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </>
  );
}