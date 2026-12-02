import type { Property } from "../types/property";

interface PropertyDetailsModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function PropertyDetailsModal({
  property,
  onClose,
}: PropertyDetailsModalProps) {
  if (!property) return null;

  return (
    <div className="modal-backdrop-custom" role="presentation" onClick={onClose}>
      <section
        className="card property-details-modal shadow-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-details-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
            <div>
              <p className="small text-secondary mb-1">PROPERTY DETAILS</p>
              <h2 id="property-details-title" className="h4 mb-1">{property.name}</h2>
              <p className="text-secondary mb-0">{property.location}</p>
            </div>
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
          </div>
          <dl className="row mb-4">
            <dt className="col-7">Price per token</dt>
            <dd className="col-5 text-end">${property.pricePerToken.toLocaleString("en-US")}</dd>
            <dt className="col-7">Total token supply</dt>
            <dd className="col-5 text-end">{property.totalSupply.toLocaleString("en-US")}</dd>
            <dt className="col-7">Available tokens</dt>
            <dd className="col-5 text-end">{property.availableTokens.toLocaleString("en-US")}</dd>
            <dt className="col-7">Annual yield</dt>
            <dd className="col-5 text-end">{property.yieldPercent.toFixed(1)}%</dd>
          </dl>
          <div className="alert alert-info mb-0">
            Assessment demo only. No investment or transaction is performed.
          </div>
        </div>
      </section>
    </div>
  );
}