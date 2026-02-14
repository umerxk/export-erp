import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FileUploadField from "../components/FileUploadField";
import { api, getApiBaseUrl } from "../lib/api";

const initialProfile = {
  company_name: "",
  company_address: "",
  address: "",
  phone_1: "",
  phone_2: "",
  phone_3: "",
  fax_1: "",
  fax_2: "",
  email: "",
  website: "",
  ntn_no: "",
  ntn_reg_date: "",
  ntn_expiry_date: "",
  sales_tax_no: "",
  sales_tax_reg_date: "",
  sales_tax_expiry_date: "",
  chamber_no: "",
  chamber_reg_date: "",
  chamber_expiry_date: "",
  export_reg_no: "",
  export_reg_date: "",
  export_reg_expiry_date: "",
  import_reg_no: "",
  import_reg_date: "",
  import_reg_expiry_date: "",
  surgical_association_reg_no: "",
  surgical_association_reg_date: "",
  surgical_association_expiry_date: "",
  dhl_no: "",
  fda_registration_no: "",
  insurance_agent: "",
};

const initialCertification = {
  certification_name: "",
  certification_date: "",
  expiry_date: "",
  scanned_image_path: "",
};

export default function CompanyProfilePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("general");
  const [profile, setProfile] = useState(initialProfile);
  const [certifications, setCertifications] = useState([]);
  const [certificationForm, setCertificationForm] = useState(initialCertification);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const tabs = [
    { id: "general", label: "General Info." },
    { id: "other", label: "Other Info." },
    { id: "certs", label: "Certifications" },
  ];
  const activeTabIndex = tabs.findIndex((tab) => tab.id === activeTab);

  useEffect(() => {
    (async () => {
      try {
        const data = await api("/api/company-profile");
        if (data?.profile) {
          setProfile((prev) => ({
            ...prev,
            ...data.profile,
            company_address: data.profile.company_address || data.profile.address || "",
          }));
        }
        if (Array.isArray(data?.certifications)) {
          setCertifications(data.certifications);
        }
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      await api("/api/company-profile", {
        method: "PUT",
        body: JSON.stringify({
          profile: { ...profile, address: profile.company_address || profile.address || "" },
          certifications,
        }),
      });
      setSuccess("Company profile saved successfully.");
      setTimeout(() => navigate("/"), 500);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function addCertificationRow() {
    if (!certificationForm.certification_name) {
      setError("Certification name is required.");
      return;
    }
    if (!certificationForm.scanned_image_path) {
      setError("Certificate image is required.");
      return;
    }
    setError("");
    setCertifications((prev) => [certificationForm, ...prev]);
    setCertificationForm(initialCertification);
  }

  function removeCertification(indexToRemove) {
    setCertifications((prev) => prev.filter((_, index) => index !== indexToRemove));
  }

  function goToNextTab() {
    if (activeTabIndex < tabs.length - 1) {
      setActiveTab(tabs[activeTabIndex + 1].id);
    }
  }

  function goToPreviousTab() {
    if (activeTabIndex > 0) {
      setActiveTab(tabs[activeTabIndex - 1].id);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="page-title">Company Profile</h1>
        <p className="page-subtitle">Based on your legacy software: General Info, Other Info, Certifications.</p>
      </div>
      <div className="card">
        {error && <p className="mb-3 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p>}
        {success && <p className="mb-3 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">{success}</p>}

        <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-700 pb-3">
          {tabs.map((tab, index) => (
            <div
              key={tab.id}
              className={`rounded-lg px-3 py-1.5 text-sm ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-brand-600/40 to-cyan-500/40 text-cyan-200"
                  : index < activeTabIndex
                  ? "bg-slate-800 text-slate-200"
                  : "bg-slate-800/60 text-slate-400"
              }`}
            >
              {index + 1}. {tab.label}
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {activeTab === "general" && (
            <div className="space-y-4">
              <div>
                <label className="label">Company Name</label>
                <input
                  className="input"
                  value={profile.company_name || ""}
                  onChange={(e) => setProfile({ ...profile, company_name: e.target.value })}
                />
              </div>
              <div>
                <label className="label">Company Address</label>
                <textarea
                  className="input min-h-[120px]"
                  value={profile.company_address || ""}
                  onChange={(e) => setProfile({ ...profile, company_address: e.target.value })}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="label">Phone 1</label>
                  <input className="input" value={profile.phone_1 || ""} onChange={(e) => setProfile({ ...profile, phone_1: e.target.value })} />
                </div>
                <div>
                  <label className="label">Phone 2</label>
                  <input className="input" value={profile.phone_2 || ""} onChange={(e) => setProfile({ ...profile, phone_2: e.target.value })} />
                </div>
                <div>
                  <label className="label">Phone 3</label>
                  <input className="input" value={profile.phone_3 || ""} onChange={(e) => setProfile({ ...profile, phone_3: e.target.value })} />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="label">Fax 1</label>
                  <input className="input" value={profile.fax_1 || ""} onChange={(e) => setProfile({ ...profile, fax_1: e.target.value })} />
                </div>
                <div>
                  <label className="label">Fax 2</label>
                  <input className="input" value={profile.fax_2 || ""} onChange={(e) => setProfile({ ...profile, fax_2: e.target.value })} />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="label">E-Mail Address</label>
                  <input className="input" value={profile.email || ""} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
                </div>
                <div>
                  <label className="label">Web Address</label>
                  <input className="input" value={profile.website || ""} onChange={(e) => setProfile({ ...profile, website: e.target.value })} />
                </div>
              </div>
            </div>
          )}

          {activeTab === "other" && (
            <div className="space-y-4">
              {[
                ["N.T.N #", "ntn_no", "ntn_reg_date", "ntn_expiry_date"],
                ["Sales Tax #", "sales_tax_no", "sales_tax_reg_date", "sales_tax_expiry_date"],
                ["Chamber #", "chamber_no", "chamber_reg_date", "chamber_expiry_date"],
                ["Export Reg #", "export_reg_no", "export_reg_date", "export_reg_expiry_date"],
                ["Import Reg #", "import_reg_no", "import_reg_date", "import_reg_expiry_date"],
                [
                  "Surgical Association Registration #",
                  "surgical_association_reg_no",
                  "surgical_association_reg_date",
                  "surgical_association_expiry_date",
                ],
              ].map(([label, numberKey, regDateKey, expiryDateKey]) => (
                <div key={numberKey} className="grid gap-4 md:grid-cols-[1.4fr_1fr_1fr]">
                  <div>
                    <label className="label">{label}</label>
                    <input
                      className="input"
                      value={profile[numberKey] || ""}
                      onChange={(e) => setProfile({ ...profile, [numberKey]: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Reg Date</label>
                    <input
                      className="input"
                      type="date"
                      value={profile[regDateKey] || ""}
                      onChange={(e) => setProfile({ ...profile, [regDateKey]: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label">Expiry Date</label>
                    <input
                      className="input"
                      type="date"
                      value={profile[expiryDateKey] || ""}
                      onChange={(e) => setProfile({ ...profile, [expiryDateKey]: e.target.value })}
                    />
                  </div>
                </div>
              ))}

              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="label">DHL #</label>
                  <input className="input" value={profile.dhl_no || ""} onChange={(e) => setProfile({ ...profile, dhl_no: e.target.value })} />
                </div>
                <div>
                  <label className="label">FDA Registration #</label>
                  <input
                    className="input"
                    value={profile.fda_registration_no || ""}
                    onChange={(e) => setProfile({ ...profile, fda_registration_no: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label">Insurance Agent</label>
                  <input
                    className="input"
                    value={profile.insurance_agent || ""}
                    onChange={(e) => setProfile({ ...profile, insurance_agent: e.target.value })}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "certs" && (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-[1.4fr_1fr_1fr_1.4fr_auto]">
                <div>
                  <label className="label">Certification</label>
                  <input
                    className="input"
                    value={certificationForm.certification_name}
                    onChange={(e) => setCertificationForm({ ...certificationForm, certification_name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label">Date</label>
                  <input
                    className="input"
                    type="date"
                    value={certificationForm.certification_date}
                    onChange={(e) => setCertificationForm({ ...certificationForm, certification_date: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label">Expiry Date</label>
                  <input
                    className="input"
                    type="date"
                    value={certificationForm.expiry_date}
                    onChange={(e) => setCertificationForm({ ...certificationForm, expiry_date: e.target.value })}
                  />
                </div>
                <div>
                  <FileUploadField
                    label="Certificate Image"
                    accept="image/*"
                    endpoint="/api/company-certifications/upload"
                    fieldName="file"
                    buttonText="Upload Certificate"
                    value={certificationForm.scanned_image_path}
                    onUploaded={(path) => {
                      setCertificationForm((prev) => ({ ...prev, scanned_image_path: path }));
                      setSuccess("Certificate image uploaded.");
                      setError("");
                    }}
                    onError={(message) => setError(message)}
                  />
                </div>
                <div className="flex items-end">
                  <button className="btn-muted" type="button" onClick={addCertificationRow}>
                    Add
                  </button>
                </div>
              </div>

              <div className="overflow-auto rounded-lg border border-slate-700">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700 bg-slate-900 text-left text-slate-300">
                      <th className="px-3 py-2">Certification</th>
                      <th className="px-3 py-2">Date</th>
                      <th className="px-3 py-2">Expiry Date</th>
                      <th className="px-3 py-2">Certificate Image</th>
                      <th className="px-3 py-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {certifications.map((cert, index) => (
                      <tr key={`${cert.id || "new"}-${index}`} className="border-b border-slate-800 text-slate-200">
                        <td className="px-3 py-2">{cert.certification_name}</td>
                        <td className="px-3 py-2">{cert.certification_date || "-"}</td>
                        <td className="px-3 py-2">{cert.expiry_date || "-"}</td>
                        <td className="px-3 py-2">
                          {cert.scanned_image_path ? (
                            <a
                              href={`${getApiBaseUrl()}${cert.scanned_image_path}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2"
                            >
                              <img
                                src={`${getApiBaseUrl()}${cert.scanned_image_path}`}
                                alt="certificate"
                                className="h-10 w-10 rounded-md border border-slate-700 object-cover"
                              />
                              <span className="text-xs text-cyan-300 underline">View</span>
                            </a>
                          ) : (
                            "-"
                          )}
                        </td>
                        <td className="px-3 py-2 text-right">
                          <button className="btn-muted" type="button" onClick={() => removeCertification(index)}>
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                    {!certifications.length && (
                      <tr>
                        <td colSpan={5} className="px-3 py-4 text-center text-slate-400">
                          No certifications added yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-2">
            {activeTabIndex > 0 && (
              <button className="btn-muted" type="button" onClick={goToPreviousTab}>
                Previous
              </button>
            )}

            {activeTab !== "certs" && (
              <button className="btn-primary" type="button" onClick={goToNextTab}>
                Next
              </button>
            )}

            {activeTab === "certs" && (
              <button className="btn-primary" disabled={saving}>
                {saving ? "Saving..." : "Save & Close"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
