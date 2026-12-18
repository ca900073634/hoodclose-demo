
import { useState, type ChangeEvent } from "react";
import {
  ClipboardCheck,
  Camera,
  FileText,
  Plus,
  Trash2,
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
  inspectionArea: string;
  description: string;
  photoIds: string[];
};

type JobPhoto = {
  id: string;
  name: string;
  url: string;
};

function JobCloseout() {
  const [customer, setCustomer] = useState("Sample Restaurant");
  const [address, setAddress] = useState(
    "123 Main Street, Salt Lake City, UT"
  );
  const [technician, setTechnician] = useState("Alex Morgan");
  const [serviceDate, setServiceDate] = useState("2026-12-18");

  const [inspectionStatus, setInspectionStatus] = useState<
    Record<string, InspectionStatus>
  >({});

  const [deficiencies, setDeficiencies] = useState<Deficiency[]>([]);
  const [newDeficiency, setNewDeficiency] = useState("");
  const [newDeficiencyArea, setNewDeficiencyArea] = useState(
    inspectionItems[0]
  );
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<string[]>([]);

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

  const toggleSelectedPhoto = (photoId: string) => {
    setSelectedPhotoIds((current) =>
      current.includes(photoId)
        ? current.filter((id) => id !== photoId)
        : [...current, photoId]
    );
  };

  const addDeficiency = () => {
    if (!newDeficiency.trim()) return;

    const newItem: Deficiency = {
      id: Date.now(),
      inspectionArea: newDeficiencyArea,
      description: newDeficiency.trim(),
      photoIds: [...selectedPhotoIds],
    };

    setDeficiencies((current) => [...current, newItem]);

    setNewDeficiency("");
    setSelectedPhotoIds([]);
    setNewDeficiencyArea(inspectionItems[0]);
  };

  const removeDeficiency = (id: number) => {
    setDeficiencies((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const handlePhotoUpload = async (
    e: ChangeEvent<HTMLInputElement>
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

    e.target.value = "";
  };

  const removePhoto = (id: string) => {
    setPhotos((current) =>
      current.filter((photo) => photo.id !== id)
    );

    setSelectedPhotoIds((current) =>
      current.filter((photoId) => photoId !== id)
    );

    setDeficiencies((current) =>
      current.map((item) => ({
        ...item,
        photoIds: item.photoIds.filter(
          (photoId) => photoId !== id
        ),
      }))
    );
  };

  const getPhotosForDeficiency = (item: Deficiency) => {
    return photos.filter((photo) =>
      item.photoIds.includes(photo.id)
    );
  };

  const inspectedCount = inspectionItems.filter(
    (item) => getInspectionStatus(item) !== "pending"
  ).length;

  const allInspected =
    inspectedCount === inspectionItems.length;

  const progress = Math.round(
    (inspectedCount / inspectionItems.length) * 100
  );

  const formattedServiceDate = serviceDate
    ? new Date(`${serviceDate}T12:00:00`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Not selected";

  const generalPhotos = photos.filter(
    (photo) =>
      !deficiencies.some((item) => item.photoIds.includes(photo.id))
  );

  const passCount = inspectionItems.filter(
    (item) => getInspectionStatus(item) === "pass"
  ).length;
  const deficiencyCount = inspectionItems.filter(
    (item) => getInspectionStatus(item) === "deficiency"
  ).length;
  const pendingCount = inspectionItems.filter(
    (item) => getInspectionStatus(item) === "pending"
  ).length;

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
            <div className="breadcrumb">
              Workspace / Job closeout
            </div>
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
                <p>
                  Record the work performed and document the results.
                </p>
              </div>

              <div className="job-number">
                JOB # DEMO-001
              </div>
            </section>

            {/* JOB DETAILS */}

            <section className="panel">
              <div className="section-heading">
                <div className="section-icon">
                  <Building2 size={19} />
                </div>

                <div>
                  <h3>Job details</h3>
                  <p>
                    Basic information about this service visit.
                  </p>
                </div>
              </div>

              <div className="form-grid">
                <div className="field full">
                  <label>Customer / Restaurant</label>
                  <input
                    value={customer}
                    onChange={(e) =>
                      setCustomer(e.target.value)
                    }
                  />
                </div>

                <div className="field full">
                  <label>Service address</label>

                  <div className="input-with-icon">
                    <MapPin size={17} />
                    <input
                      value={address}
                      onChange={(e) =>
                        setAddress(e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Technician</label>

                  <div className="input-with-icon">
                    <User size={17} />
                    <input
                      value={technician}
                      onChange={(e) =>
                        setTechnician(e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Service date</label>

                  <div className="input-with-icon">
                    <CalendarDays size={17} />
                    <input
                      type="date"
                      value={serviceDate}
                      onChange={(e) => setServiceDate(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* INSPECTION CHECKLIST */}

            <section className="panel">
              <div className="section-heading">
                <div className="section-icon">
                  <ClipboardCheck size={19} />
                </div>

                <div>
                  <h3>Inspection checklist</h3>
                  <p>
                    Mark each area once it has been inspected.
                  </p>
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
                    <div
                      className="inspection-row"
                      key={item}
                    >
                      <span className="inspection-item-name">
                        {item}
                      </span>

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
                        <option value="pending">
                          Pending
                        </option>
                        <option value="pass">
                          Pass
                        </option>
                        <option value="deficiency">
                          Deficiency
                        </option>
                        <option value="not-applicable">
                          Not applicable
                        </option>
                      </select>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* DEFICIENCIES */}

            <section className="panel">
              <div className="section-heading">
                <div className="section-icon warning-icon">
                  <AlertTriangle size={19} />
                </div>

                <div>
                  <h3>Deficiencies / follow-up</h3>
                  <p>
                    Record an issue, identify its location, and
                    attach supporting photos.
                  </p>
                </div>
              </div>

              {deficiencies.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    marginBottom: "20px",
                  }}
                >
                  {deficiencies.map((item) => {
                    const attachedPhotos =
                      getPhotosForDeficiency(item);

                    return (
                      <div
                        className="deficiency-item"
                        key={item.id}
                        style={{
                          alignItems: "flex-start",
                        }}
                      >
                        <div
                          className="deficiency-content"
                          style={{
                            flex: 1,
                            minWidth: 0,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: "8px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                            }}
                          >
                            <AlertTriangle size={17} />
                            <strong>
                              {item.inspectionArea}
                            </strong>
                          </div>

                          <span>{item.description}</span>

                          {attachedPhotos.length > 0 ? (
                            <div
                              style={{
                                display: "grid",
                                gridTemplateColumns:
                                  "repeat(auto-fill, minmax(90px, 1fr))",
                                gap: "8px",
                                width: "100%",
                                marginTop: "4px",
                              }}
                            >
                              {attachedPhotos.map((photo) => (
                                <div
                                  key={photo.id}
                                  style={{
                                    minWidth: 0,
                                  }}
                                >
                                  <img
                                    src={photo.url}
                                    alt={photo.name}
                                    style={{
                                      display: "block",
                                      width: "100%",
                                      height: "85px",
                                      objectFit: "cover",
                                      borderRadius: "7px",
                                    }}
                                  />
                                  <span
                                    style={{
                                      display: "block",
                                      fontSize: "11px",
                                      marginTop: "4px",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                    }}
                                    title={photo.name}
                                  >
                                    {photo.name}
                                  </span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <span
                              style={{
                                fontSize: "12px",
                                opacity: 0.65,
                              }}
                            >
                              No photos attached
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          className="icon-button"
                          onClick={() =>
                            removeDeficiency(item.id)
                          }
                          aria-label="Remove deficiency"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div className="field">
                  <label htmlFor="deficiency-area">
                    Inspection area
                  </label>

                  <select
                    id="deficiency-area"
                    value={newDeficiencyArea}
                    onChange={(e) =>
                      setNewDeficiencyArea(e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "11px 12px",
                      border: "1px solid var(--border, #ddd)",
                      borderRadius: "8px",
                      background: "var(--input-bg, white)",
                      fontSize: "14px",
                    }}
                  >
                    {inspectionItems.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="new-deficiency">
                    Description
                  </label>

                  <textarea
                    id="new-deficiency"
                    placeholder="Describe the deficiency or issue..."
                    value={newDeficiency}
                    onChange={(e) =>
                      setNewDeficiency(e.target.value)
                    }
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "13px",
                      fontWeight: 600,
                      marginBottom: "9px",
                    }}
                  >
                    Attach photos to this deficiency
                  </label>

                  {photos.length === 0 ? (
                    <p
                      style={{
                        fontSize: "13px",
                        opacity: 0.7,
                        margin: "0 0 10px",
                      }}
                    >
                      Upload job photos below first. You can
                      then select them here.
                    </p>
                  ) : (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fill, minmax(115px, 1fr))",
                        gap: "9px",
                      }}
                    >
                      {photos.map((photo) => {
                        const isSelected =
                          selectedPhotoIds.includes(photo.id);

                        return (
                          <label
                            key={photo.id}
                            style={{
                              minWidth: 0,
                              cursor: "pointer",
                              border: isSelected
                                ? "2px solid #39866a"
                                : "1px solid #ddd",
                              borderRadius: "8px",
                              padding: "6px",
                              background: isSelected
                                ? "rgba(57, 134, 106, 0.08)"
                                : "transparent",
                            }}
                          >
                            <img
                              src={photo.url}
                              alt={photo.name}
                              style={{
                                display: "block",
                                width: "100%",
                                height: "75px",
                                objectFit: "cover",
                                borderRadius: "5px",
                              }}
                            />

                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "5px",
                                marginTop: "6px",
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() =>
                                  toggleSelectedPhoto(photo.id)
                                }
                              />

                              <span
                                style={{
                                  fontSize: "11px",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                                title={photo.name}
                              >
                                {photo.name}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={addDeficiency}
                  disabled={!newDeficiency.trim()}
                >
                  <Plus size={17} />
                  Save deficiency
                </button>
              </div>
            </section>

            {/* JOB PHOTOS */}

            <section className="panel">
              <div className="section-heading">
                <div className="section-icon">
                  <Camera size={19} />
                </div>

                <div>
                  <h3>Job photos</h3>
                  <p>
                    Upload before, after, or deficiency photos.
                    You can associate them with individual
                    deficiencies above.
                  </p>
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
                    <div
                      className="photo-card"
                      key={photo.id}
                    >
                      <img
                        src={photo.url}
                        alt={photo.name}
                      />

                      <div className="photo-card-footer">
                        <span title={photo.name}>
                          {photo.name}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            removePhoto(photo.id)
                          }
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

          {/* LIVE REPORT PREVIEW */}

          <aside className="preview-column">
            <section className="panel preview-panel">
              <div className="preview-heading">
                <div>
                  <div className="preview-eyebrow">
                    LIVE PREVIEW
                  </div>
                  <h3>Service report</h3>
                </div>

                <FileText size={21} />
              </div>

              <div className="report-document">
                <div className="report-brand">
                  <div className="report-brand-mark">
                    <Flame size={19} />
                  </div>
                  <div>
                    <span className="report-brand-name">HOODCLOSE</span>
                    <span className="report-brand-subtitle">FIELD SERVICE DOCUMENTATION</span>
                  </div>
                  <span className="report-type-label">SERVICE REPORT</span>
                </div>

                <div className="report-title">
                  <div>
                    <span className="report-kicker">JOB CLOSEOUT</span>
                    <h2>Service Report</h2>
                    <p>Kitchen exhaust cleaning documentation</p>
                  </div>
                  <div className="report-number-block">
                    <span>REPORT NUMBER</span>
                    <strong>DEMO-001</strong>
                  </div>
                </div>

                <div className="report-summary-strip">
                  <div>
                    <strong>{passCount}</strong>
                    <span>Passed</span>
                  </div>
                  <div>
                    <strong>{deficiencyCount}</strong>
                    <span>Deficiencies</span>
                  </div>
                  <div>
                    <strong>{pendingCount}</strong>
                    <span>Pending</span>
                  </div>
                  <div>
                    <strong>{photos.length}</strong>
                    <span>Photos</span>
                  </div>
                </div>

                <div className="report-rule" />

                <div className="report-section">
                  <span className="report-label">
                    CUSTOMER
                  </span>

                  <strong>
                    {customer || "Not entered"}
                  </strong>

                  <span>
                    {address || "No address entered"}
                  </span>
                </div>

                <div className="report-details">
                  <div>
                    <span className="report-label">
                      TECHNICIAN
                    </span>
                    <strong>
                      {technician || "Not entered"}
                    </strong>
                  </div>

                  <div>
                    <span className="report-label">
                      SERVICE DATE
                    </span>
                    <strong>{formattedServiceDate}</strong>
                  </div>
                </div>

                <div className="report-rule" />

                <div className="report-section">
                  <h4>Inspection results</h4>

                  {inspectionItems.map((item) => {
                    const status =
                      getInspectionStatus(item);

                    return (
                      <div
                        className="report-check"
                        key={item}
                      >
                        <span>{item}</span>

                        <strong
                          className={`report-status status-${status}`}
                        >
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
                    deficiencies.map((item) => {
                      const attachedPhotos =
                        getPhotosForDeficiency(item);

                      return (
                        <div
                          className="report-deficiency"
                          key={item.id}
                          style={{
                            marginBottom: "14px",
                          }}
                        >
                          <strong
                            style={{
                              display: "block",
                              marginBottom: "5px",
                            }}
                          >
                            {item.inspectionArea}
                          </strong>

                          <div>{item.description}</div>

                          {attachedPhotos.length > 0 && (
                            <div
                              style={{
                                display: "grid",
                                gridTemplateColumns:
                                  "repeat(2, minmax(0, 1fr))",
                                gap: "8px",
                                marginTop: "9px",
                              }}
                            >
                              {attachedPhotos.map((photo) => (
                                <div
                                  key={photo.id}
                                  style={{
                                    minWidth: 0,
                                  }}
                                >
                                  <img
                                    src={photo.url}
                                    alt={photo.name}
                                    style={{
                                      display: "block",
                                      width: "100%",
                                      height: "100px",
                                      objectFit: "contain",
                                      borderRadius: "5px",
                                      background: "#f1f1f1",
                                    }}
                                  />

                                  <span
                                    style={{
                                      display: "block",
                                      fontSize: "10px",
                                      marginTop: "3px",
                                      overflowWrap: "anywhere",
                                    }}
                                  >
                                    {photo.name}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="report-rule" />

                <div className="report-section">
                  <h4>Photo documentation</h4>

                  {generalPhotos.length === 0 ? (
                    <span className="empty-report">
                      Photos associated with deficiencies are shown in their respective sections.
                      {photos.length === 0 ? " No additional photos uploaded." : " No additional unassigned photos."}
                    </span>
                  ) : (
                    <div className="report-photo-grid">
                      {generalPhotos.map((photo) => (
                        <div
                          key={photo.id}
                          className="report-photo"
                        >
                          <img
                            src={photo.url}
                            alt={photo.name}
                          />
                          <span>{photo.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="report-signoff">
                  <div>
                    <span>DOCUMENTED BY</span>
                    <strong>{technician || "Not entered"}</strong>
                  </div>
                  <div>
                    <span>REPORT DATE</span>
                    <strong>{formattedServiceDate}</strong>
                  </div>
                </div>

                <div className="report-disclaimer">
                  <strong>Important notice</strong>
                  <span>
                    This document is a service documentation summary generated by a prototype.
                    It is not an official inspection certificate, compliance determination,
                    or regulatory submission. Verify all findings and applicable reporting
                    requirements independently.
                  </span>
                </div>
              </div>

              <div className="preview-footer">
                <div className="preview-status">
                  <span
                    className={
                      allInspected
                        ? "green-dot"
                        : "orange-dot"
                    }
                  />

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
          HoodClose Prototype · Built for simpler field
          documentation
        </footer>
      </main>
    </div>
  );
}

export default JobCloseout;
