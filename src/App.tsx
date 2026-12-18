
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  ShieldCheck,
} from "lucide-react";
import JobCloseout from "./JobCloseout";
import "./LandingPage.css";

function App() {
  const [showDemo, setShowDemo] = useState(
    () => window.location.hash === "#demo"
  );

  useEffect(() => {
    const handleHashChange = () => {
      setShowDemo(window.location.hash === "#demo");
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const openDemo = () => {
    window.location.hash = "demo";
    setShowDemo(true);
    window.scrollTo(0, 0);
  };

  const returnHome = () => {
    window.history.pushState(
      null,
      "",
      window.location.pathname + window.location.search
    );
    setShowDemo(false);
    window.scrollTo(0, 0);
  };

  if (showDemo) {
    return (
      <div className="demo-page">
        <div className="demo-return-bar">
          <button className="demo-return-button" onClick={returnHome}>
            <ArrowRight size={16} className="back-arrow" />
            Back to HoodClose
          </button>
          <span className="demo-mode-label">INTERACTIVE PROTOTYPE</span>
        </div>
        <JobCloseout />
      </div>
    );
  }

  return (
    <div className="landing-page">
      <header className="landing-nav">
        <a className="landing-brand" href="#" aria-label="HoodClose home">
          <div className="landing-brand-icon">
            <ShieldCheck size={23} />
          </div>
          <span>Hood<span>Close</span></span>
        </a>

        <nav className="landing-nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
          <button className="nav-demo-button" onClick={openDemo}>
            Try the Demo <ArrowRight size={16} />
          </button>
        </nav>
      </header>

      <main>
        <section className="landing-hero">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              BUILT FOR KITCHEN EXHAUST CLEANING TEAMS
            </div>

            <h1>
              Finish the job.
              <br />
              <span>Without the paperwork.</span>
            </h1>

            <p className="hero-description">
              A simpler way to document service visits, capture deficiencies,
              organize photos, and create professional customer-ready reports.
            </p>

            <div className="hero-actions">
              <button className="primary-cta" onClick={openDemo}>
                Try the Demo <ArrowRight size={18} />
              </button>
              <a className="secondary-cta" href="#how-it-works">
                See how it works
              </a>
            </div>

            <div className="hero-trust">
              <CheckCircle2 size={17} />
              <span>Explore the interactive prototype — no account required.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="report-window">
              <div className="report-window-top">
                <div className="window-dots">
                  <i /><i /><i />
                </div>
                <span>HOODCLOSE / JOB CLOSEOUT</span>
                <span className="window-status">PROTOTYPE</span>
              </div>

              <div className="report-window-body">
                <div className="mock-report-heading">
                  <div>
                    <span className="mock-overline">SERVICE DOCUMENTATION</span>
                    <h3>Service Report</h3>
                    <p>Sample Restaurant · Salt Lake City, UT</p>
                  </div>
                  <div className="mock-report-icon">
                    <FileText size={25} />
                  </div>
                </div>

                <div className="mock-stats">
                  <div className="mock-stat">
                    <strong>5</strong>
                    <span>Areas checked</span>
                  </div>
                  <div className="mock-stat mock-stat-green">
                    <strong>3</strong>
                    <span>Passed</span>
                  </div>
                  <div className="mock-stat mock-stat-amber">
                    <strong>2</strong>
                    <span>Deficiencies</span>
                  </div>
                </div>

                <div className="mock-section-label">INSPECTION RESULTS</div>
                <div className="mock-check-row">
                  <span>Hood and plenum</span>
                  <span className="mock-pill passed">Passed</span>
                </div>
                <div className="mock-check-row">
                  <span>Grease filters</span>
                  <span className="mock-pill passed">Passed</span>
                </div>
                <div className="mock-check-row">
                  <span>Exhaust ductwork</span>
                  <span className="mock-pill deficiency">Deficiency</span>
                </div>
                <div className="mock-check-row">
                  <span>Exhaust fan</span>
                  <span className="mock-pill deficiency">Deficiency</span>
                </div>

                <div className="mock-photo-row">
                  <div className="mock-photo-icon"><Camera size={19} /></div>
                  <div>
                    <strong>Photo documentation</strong>
                    <span>Photos attached to job findings</span>
                  </div>
                  <CheckCircle2 size={18} className="mock-photo-check" />
                </div>
              </div>
            </div>
            <div className="visual-caption">
              <span className="caption-indicator" />
              A clearer closeout, from the field to the office.
            </div>
          </div>
        </section>

        <section className="landing-proof-strip">
          <div><ClipboardCheck size={20} /><span>Structured job closeouts</span></div>
          <div><Camera size={20} /><span>Organized photo documentation</span></div>
          <div><FileText size={20} /><span>Professional service reports</span></div>
        </section>

        <section className="landing-section how-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-eyebrow">A BETTER WAY TO CLOSE OUT</span>
            <h2>From finished service to finished report.</h2>
            <p>Keep the important details together in one straightforward workflow.</p>
          </div>

          <div className="workflow-grid">
            <article className="workflow-card">
              <div className="workflow-number">01</div>
              <div className="workflow-icon"><ClipboardCheck size={23} /></div>
              <h3>Document the job</h3>
              <p>Record customer, location, technician, service date, and inspection results.</p>
            </article>
            <article className="workflow-card">
              <div className="workflow-number">02</div>
              <div className="workflow-icon"><Camera size={23} /></div>
              <h3>Capture the details</h3>
              <p>Record deficiencies and attach supporting photos to the relevant findings.</p>
            </article>
            <article className="workflow-card">
              <div className="workflow-number">03</div>
              <div className="workflow-icon"><FileText size={23} /></div>
              <h3>Create the report</h3>
              <p>Review a clean service report that can be printed or saved as a PDF.</p>
            </article>
          </div>
        </section>

        <section className="landing-section features-section" id="features">
          <div className="features-copy">
            <span className="section-eyebrow">LESS FRICTION. BETTER RECORDS.</span>
            <h2>The details of every job, organized.</h2>
            <p>
              HoodClose is designed around the work that happens after a
              kitchen exhaust cleaning visit: documenting what was done,
              recording what needs attention, and preparing clear information
              for the customer.
            </p>
            <button className="primary-cta" onClick={openDemo}>
              Explore the Demo <ArrowRight size={18} />
            </button>
          </div>

          <div className="feature-list">
            <div className="feature-item">
              <CheckCircle2 size={20} />
              <div>
                <h3>Inspection checklist</h3>
                <p>Track each area with clear pass, deficiency, and not-applicable statuses.</p>
              </div>
            </div>
            <div className="feature-item">
              <CheckCircle2 size={20} />
              <div>
                <h3>Deficiency tracking</h3>
                <p>Describe findings and associate relevant photos with each one.</p>
              </div>
            </div>
            <div className="feature-item">
              <CheckCircle2 size={20} />
              <div>
                <h3>Customer-ready reports</h3>
                <p>Preview the report and print or save it as a PDF.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-final-cta">
          <span className="section-eyebrow">TAKE A LOOK AROUND</span>
          <h2>See how a simpler closeout could work.</h2>
          <p>Try the interactive HoodClose prototype. No sign-up needed.</p>
          <button className="primary-cta" onClick={openDemo}>
            Try the Demo <ArrowRight size={18} />
          </button>
        </section>
      </main>

      <footer className="landing-footer">
        <a className="landing-brand footer-brand" href="#">
          <div className="landing-brand-icon"><ShieldCheck size={20} /></div>
          <span>Hood<span>Close</span></span>
        </a>
        <p>© {new Date().getFullYear()} HoodClose · An interactive product prototype</p>
      </footer>
    </div>
  );
}

export default App;
