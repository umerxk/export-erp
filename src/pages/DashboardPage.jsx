import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

function StatTile({ label, value, tone = "text-cyan-300" }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
      <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
      <p className={`mt-2 text-2xl font-semibold ${tone}`}>{value}</p>
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-white/10 bg-slate-950/50 px-3 py-2">
      <span className="text-base leading-6 text-cyan-300">{icon}</span>
      <div>
        <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
        <p className="text-sm text-slate-200">{value || "-"}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [companyProfile, setCompanyProfile] = useState(null);
  const [loadingCompany, setLoadingCompany] = useState(true);
  const [companyError, setCompanyError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await api("/api/company-profile");
        setCompanyProfile(data?.profile || null);
      } catch (error) {
        setCompanyError(error.message);
      } finally {
        setLoadingCompany(false);
      }
    })();
  }, []);

  const hasCompany = Boolean(companyProfile?.company_name);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Modern ERP control center for your exporter workflow.</p>
      </div>

      <div className="card bg-gradient-to-br from-brand-600/20 via-cyan-500/10 to-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-cyan-300">My Company</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">
              {loadingCompany ? "Loading..." : hasCompany ? companyProfile.company_name : "No company profile yet"}
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              {hasCompany
                ? "Your company identity and registrations used across all modules."
                : "Complete company profile first to use proforma, reports, and document headers."}
            </p>
          </div>
          <Link to="/company-profile" className="btn-primary">
            Edit Company Profile
          </Link>
        </div>

        {companyError && <p className="mt-3 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{companyError}</p>}

        {!loadingCompany && (
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <InfoItem icon="🏢" label="Company" value={companyProfile?.company_name} />
            <InfoItem icon="📍" label="Address" value={companyProfile?.company_address || companyProfile?.address} />
            <InfoItem icon="✉️" label="Email" value={companyProfile?.email} />
            <InfoItem icon="🌐" label="Website" value={companyProfile?.website} />
            <InfoItem icon="📞" label="Phone 1" value={companyProfile?.phone_1} />
            <InfoItem icon="🧾" label="NTN" value={companyProfile?.ntn_no} />
            <InfoItem icon="🚢" label="Export Reg #" value={companyProfile?.export_reg_no} />
            <InfoItem icon="🏛️" label="Chamber #" value={companyProfile?.chamber_no} />
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="card bg-gradient-to-br from-cyan-500/20 to-brand-600/20">
          <p className="text-xs uppercase tracking-wider text-cyan-300">Phase 1</p>
          <p className="mt-1 text-lg font-semibold text-white">Master Data</p>
          <p className="mt-2 text-sm text-slate-300">Company, groups, categories, products, images</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wider text-violet-300">Phase 2</p>
          <p className="mt-1 text-lg font-semibold text-white">Inventory</p>
          <p className="mt-2 text-sm text-slate-300">Stock movements, warehouse, adjustments</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wider text-emerald-300">Phase 3</p>
          <p className="mt-1 text-lg font-semibold text-white">Proforma & Sales</p>
          <p className="mt-2 text-sm text-slate-300">Proforma, customer flow, PDF generation</p>
        </div>
        <div className="card">
          <p className="text-xs uppercase tracking-wider text-amber-300">Future</p>
          <p className="mt-1 text-lg font-semibold text-white">Finance & HR</p>
          <p className="mt-2 text-sm text-slate-300">AR/AP, reports, payroll, document workflows</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-white">Progress Snapshot</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <StatTile label="Setup Status" value={hasCompany ? "45%" : "35%"} tone="text-cyan-300" />
          <StatTile label="APIs Ready" value="Phase 1" tone="text-emerald-300" />
          <StatTile label="Next Focus" value="Inventory" tone="text-violet-300" />
        </div>
      </div>
    </div>
  );
}
