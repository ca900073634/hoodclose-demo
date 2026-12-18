
import { useState } from "react";
import {
  ClipboardCheck,
  Camera,
  FileText,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Building2,
  User,
  MapPin,
  CalendarDays,
  ChevronRight,
  Flame,
} from "lucide-react";
import "./App.css";

const inspectionItems = [
  "Hood and plenum",
  "Grease filters",
  "Exhaust ductwork",
  "Exhaust fan",
  "Access panels",
];

type InspectionStatus =
  | "pending"
  | "pass"
  | "deficiency"
  | "not-applicable";

type Deficiency = {
  id: number;
  description: string;
};

type JobPhoto = {
  id: string;
  name: string;
  url: string;
};

function App() {
  const [customer, setCustomer] = useState("Sample Restaurant");
  const [address, setAddress] = useState("123 Main Street, Salt Lake City, UT");
  const [technician, setTechnician] = useState("Alex Morgan");
  const [inspectionStatus, setInspectionStatus] = useState<
    Record<string, InspectionStatus>
  >({});
  const [deficiencies, setDeficiencies] = useState<Deficiency[]>([]);
  const [newDeficiency, setNewDeficiency] = useState("");
  const [photos, setPhotos] = useState<JobPhoto[]>([]);

  const updateInspectionStatus = (
    item: string,
    status: InspectionStatus
  ) => {
    setInspectionStatus((current) => ({
      ...current,
      [item]: status,
    }));
  };

  const getInspectionStatus = (item: string): InspectionStatus => {
    return inspectionStatus[item] ?? "pending";
  };

  const getStatusLabel = (status: InspectionStatus) => {
    switch (status) {
      case "pass":
        return "Pass";
      case "deficiency":
        return "Deficiency";
      case "not-applicable":
        return "Not applicable";
      default:
        return "Pending";
    }
  };

  const addDeficiency = () => {
    if (!newDeficiency.trim()) return;

    setDeficiencies((current) => [
      ...current,
      { id: Date.now(), description: newDeficiency.trim() },
    ]);

    setNewDeficiency("");
  };

  const removeDeficiency = (id: number) => {
    setDeficiencies((current) => current.filter((item) => item.id !== id));
  };

  const handlePhotoUpload = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const files = Array.from(e.target.files ?? []);

  if (files.length === 0) return;

  const newPhotos = await Promise.all(
    files.map(
      (file, index) =>
        new Promise<JobPhoto>((resolve, reject) => {
          const reader = new FileReader();

          reader.onload = () => {
            resolve({
              id: `${file.name}-${file.lastModified}-${Date.now()}-${index}`,
              name: file.name,
              url: String(reader.result),
            });
          };

          reader.onerror = () => reject(reader.error);

          reader.readAsDataURL(file);
        })
    )
  );

  setPhotos((current) => [...current, ...newPhotos]);

  // Allow selecting the same file again later.
  e.target.value = "";
};

const removePhoto = (id: string) => {
  setPhotos((current) => current.filter((photo) => photo.id !== id));
};

  const inspectedCount = inspectionItems.filter(
    (item) => getInspectionStatus(item) !== "pending"
  ).length;

  const allInspected = inspectedCount === inspectionItems.length;

  const progress = Math.round(
    (inspectedCount / inspectionItems.length) * 100
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Flame size={22} />
          </div>
          <div>
            <h1>HoodClose</h1>
            <span>FIELD OPERATIONS</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <div className="nav-item active">
          <ClipboardCheck size={18} />
          <span>Job closeout</span>
          <ChevronRight size={16} className="nav-chevron" />
        </div>

        <div className="sidebar-bottom">
          <div className="demo-indicator">
            <span className="status-dot" />
            Prototype environment
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / Job closeout</div>
            <h2>Complete a job</h2>
          </div>
          <div className="topbar-right">
            <span className="demo-badge">DEMO</span>
            <div className="avatar">AM</div>
          </div>
        </header>

        <div className="content-grid">
          <div className="form-column">
            <section className="intro">
              <div>
                <h3>Job documentation</h3>
                <p>Record the work performed and document the results.</p>
              </div>
              <div className="job-number">JOB # DEMO-001</div>
            </section>

            <section className="panel">
              <div className="section-heading">
                <div className="section-icon">
                  <Building2 size={19} />
                </div>
                <div>
                  <h3>Job details</h3>
                  <p>Basic information about this service visit.</p>
                </div>
              </div>

              <div className="form-grid">
                <div className="field full">
                  <label>Customer / Restaurant</label>
                  <input
                    value={customer}
                    onChange={(e) => setCustomer(e.target.value)}
                  />
                </div>

                <div className="field full">
                  <label>Service address</label>
                  <div className="input-with-icon">
                    <MapPin size={17} />
                    <input
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Technician</label>
                  <div className="input-with-icon">
                    <User size={17} />
                    <input
                      value={technician}
                      onChange={(e) => setTechnician(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Service date</label>
                  <div className="input-with-icon">
                    <CalendarDays size={17} />
                    <input type="date" defaultValue="2026-12-18" />
                  </div>
                </div>
              </div>
            </section>

            <section className="panel">
              <div className="section-heading">
                <div className="section-icon">
                  <ClipboardCheck size={19} />
                </div>
                <div>
                  <h3>Inspection checklist</h3>
                  <p>Mark each area once it has been inspected.</p>
                </div>
              </div>

              <div className="progress-header">
                <span>Inspection progress</span>
                <strong>{progress}%</strong>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="checklist">
                {inspectionItems.map((item) => {
                  const status = getInspectionStatus(item);

                  return (
                    <div className="inspection-row" key={item}>
                      <span className="inspection-item-name">{item}</span>

                      <select
                        className={`inspection-status status-${status}`}
                        value={status}
                        onChange={(e) =>
                          updateInspectionStatus(
                            item,
                            e.target.value as InspectionStatus
                          )
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="pass">Pass</option>
                        <option value="deficiency">Deficiency</option>
                        <option value="not-applicable">Not applicable</option>
                      </select>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="panel">
              <div className="section-heading">
                <div className="section-icon warning-icon">
                  <AlertTriangle size={19} />
                </div>
                <div>
                  <h3>Deficiencies / follow-up</h3>
                  <p>Document issues that need attention.</p>
                </div>
              </div>

              {deficiencies.map((item) => (
                <div className="deficiency-item" key={item.id}>
                  <div className="deficiency-content">
                    <AlertTriangle size={17} />
                    <span>{item.description}</span>
                  </div>
                  <button
                    className="icon-button"
                    onClick={() => removeDeficiency(item.id)}
                    aria-label="Remove deficiency"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              <textarea
                placeholder="Describe a deficiency or issue..."
                value={newDeficiency}
                onChange={(e) => setNewDeficiency(e.target.value)}
              />

              <button className="secondary-button" onClick={addDeficiency}>
                <Plus size={17} />
                Add deficiency
              </button>
            </section>

            <section className="panel">
              <div className="section-heading">
                <div className="section-icon">
                  <Camera size={19} />
                </div>
                <div>
                  <h3>Job photos</h3>
                  <p>Attach before, after, or deficiency photos.</p>
                </div>
              </div>

              <label className="upload-area">
                <Camera size={25} />
                <strong>Add job photos</strong>
                <span>Choose images from your device</span>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                />
              </label>

              {photos.length > 0 && (
                <div className="photo-gallery">
                  {photos.map((photo) => (
                    <div className="photo-card" key={photo.id}>
                      <img src={photo.url} alt={photo.name} />

                      <div className="photo-card-footer">
                        <span title={photo.name}>{photo.name}</span>

                        <button
                          type="button"
                          onClick={() => removePhoto(photo.id)}
                          aria-label={`Remove ${photo.name}`}
                          className="icon-button"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="photo-count">
                {photos.length} photo(s) selected
              </div>
            </section>
          </div>

          <aside className="preview-column">
            <section className="panel preview-panel">
              <div className="preview-heading">
                <div>
                  <div className="preview-eyebrow">LIVE PREVIEW</div>
                  <h3>Service report</h3>
                </div>
                <FileText size={21} />
              </div>

              <div className="report-document">
                <div className="report-brand">
                  <Flame size={19} />
                  <span>HOODCLOSE</span>
                </div>

                <div className="report-title">
                  <h2>Service Summary</h2>
                  <span>DEMO-001</span>
                </div>

                <div className="report-rule" />

                <div className="report-section">
                  <span className="report-label">CUSTOMER</span>
                  <strong>{customer || "Not entered"}</strong>
                  <span>{address || "No address entered"}</span>
                </div>

                <div className="report-details">
                  <div>
                    <span className="report-label">TECHNICIAN</span>
                    <strong>{technician || "Not entered"}</strong>
                  </div>
                  <div>
                    <span className="report-label">SERVICE DATE</span>
                    <strong>December 18, 2026</strong>
                  </div>
                </div>

                <div className="report-rule" />

                <div className="report-section">
                  <h4>Inspection results</h4>

                  {inspectionItems.map((item) => {
                    const status = getInspectionStatus(item);

                    return (
                      <div className="report-check" key={item}>
                        <span>{item}</span>
                        <strong className={`report-status status-${status}`}>
                          {getStatusLabel(status)}
                        </strong>
                      </div>
                    );
                  })}
                </div>

                <div className="report-rule" />

                <div className="report-section">
                  <h4>Deficiencies</h4>
                  {deficiencies.length === 0 ? (
                    <span className="empty-report">
                      No deficiencies recorded.
                    </span>
                  ) : (
                    deficiencies.map((item) => (
                      <div className="report-deficiency" key={item.id}>
                        {item.description}
                      </div>
                    ))
                  )}
                </div>

                <div className="report-rule" />

                <div className="report-section">
                  <h4>Photo documentation</h4>

                  {photos.length === 0 ? (
                    <span className="empty-report">
                      No photos attached.
                    </span>
                  ) : (
                    <div className="report-photo-grid">
                      {photos.map((photo) => (
                        <div key={photo.id} className="report-photo">
                          <img src={photo.url} alt={photo.name} />
                          <span>{photo.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="report-disclaimer">
                  Prototype document. Not an official inspection certificate
                  or regulatory submission.
                </div>
              </div>

              <div className="preview-footer">
                <div className="preview-status">
                  <span className={allInspected ? "green-dot" : "orange-dot"} />
                  {allInspected
                    ? "Inspection complete"
                    : `${inspectionItems.length - inspectedCount} items remaining`}
                </div>

                <button
                  className="primary-button"
                  onClick={() => window.print()}
                >
                  <FileText size={17} />
                  Print / Save PDF
                </button>
              </div>
            </section>
          </aside>
        </div>

        <footer className="footer">
          HoodClose Prototype · Built for simpler field documentation
        </footer>
      </main>
    </div>
  );
}

export default App;
