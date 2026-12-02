import type { KycStatus } from "../types/property";

interface KYCStatusBannerProps {
  status: KycStatus;
}

export default function KYCStatusBanner({ status }: KYCStatusBannerProps) {
  if (status === "approved") {
    return null;
  }

  if (status === "pending") {
    return (
      <div className="alert alert-warning d-flex align-items-start gap-2" role="status">
        <strong className="flex-shrink-0">Verification pending:</strong>
        <span>
          Your identity verification is in progress. You can browse but cannot
          invest yet.
        </span>
      </div>
    );
  }

  return (
    <div className="alert alert-danger d-flex align-items-start gap-2" role="alert">
      <strong className="flex-shrink-0">Verification unsuccessful:</strong>
      <span>
        Your identity verification was unsuccessful. Please contact support.
      </span>
    </div>
  );
}