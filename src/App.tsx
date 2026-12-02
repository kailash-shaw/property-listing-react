import { useState } from "react";
import PropertyListingPage from "./pages/PropertyListingPage";
import type { KycStatus } from "./types/property";

export default function App() {
  const [kycStatus, setKycStatus] = useState<KycStatus>("pending");

  return (
    <>
      <PropertyListingPage
        kycStatus={kycStatus}
        onKycStatusChange={setKycStatus}
      />
      <footer className="border-top py-3">
        <div className="container d-flex flex-column flex-sm-row justify-content-between gap-1">
          <span className="small text-secondary">© 2026  — Assessment demo</span>
          <span className="small text-secondary">Mock data only · No investment functionality</span>
        </div>
      </footer>
    </>
  );
}