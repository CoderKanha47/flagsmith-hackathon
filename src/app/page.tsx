'use client';

import { CTAButton } from '@/components/CTAButton';

export default function Home() {
  return (
    <main className="main">
      <div className="container">
        <header className="header">
          <span className="eyebrow">TOGGLE WARS · TRACK 3</span>
          <h1>Flagsmith Experiment Starter</h1>
          <p className="subtitle">Self-hosted A/B testing with feature flags</p>
        </header>

        <section className="experiment-section">
          <div className="experiment-card">
            <div className="card-header">
              <h2>Live Experiment Preview</h2>
              <div className="status-badge">
                <span className="status-dot" aria-hidden="true"></span>
                <span>Experiment Active</span>
              </div>
            </div>
            <div className="card-divider" />
            <CTAButton flagKey="cta_button" />
          </div>

          <div className="how-it-works">
            <h3>How it works</h3>
            <ol>
              <li>
                <span className="step-number" aria-hidden="true">1</span>
                <div className="step-content">
                  <strong>Feature Flag Assignment</strong>
                  <p>The flag determines the button text — <code>variant_control</code> shows "Sign Up", while <code>variant_treatment</code> shows "Get Started Free".</p>
                </div>
              </li>
              <li>
                <span className="step-number" aria-hidden="true">2</span>
                <div className="step-content">
                  <strong>50/50 Traffic Split</strong>
                  <p>Visitors are distributed between both variants through experiment rollout.</p>
                </div>
              </li>
              <li>
                <span className="step-number" aria-hidden="true">3</span>
                <div className="step-content">
                  <strong>Exposure Tracking</strong>
                  <p>Exposure is recorded automatically when the feature flag is evaluated.</p>
                </div>
              </li>
              <li>
                <span className="step-number" aria-hidden="true">4</span>
                <div className="step-content">
                  <strong>Conversion Tracking</strong>
                  <p>CTA clicks are recorded through the <code>cta_click</code> event sent to the existing backend API.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <footer className="footer">
          <a href="http://localhost:8000" target="_blank" rel="noopener noreferrer" className="nav-link">
            Flagsmith Dashboard
          </a>
          <a href="http://localhost:8000/project/1/environment/YOUR_DEV_ENV_KEY/experiments/1" target="_blank" rel="noopener noreferrer" className="nav-link">
            Experiment Results
          </a>
          <a href="/results" className="nav-link">
            Win Probability & Lift
          </a>
        </footer>
      </div>

      <style jsx>{`
        .main {
          min-height: 100vh;
          background: #F8FAFC;
          font-family: var(--font-inter), system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .container {
          max-width: 900px;
          margin: 0 auto;
          padding: 4rem 1.5rem 5rem;
        }
        .header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .eyebrow {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #635BFF;
          margin-bottom: 1rem;
        }
        .header h1 {
          font-size: clamp(2.25rem, 4.5vw, 3rem);
          font-weight: 800;
          line-height: 1.15;
          color: #0F172A;
          margin: 0 0 0.75rem;
          letter-spacing: -0.02em;
        }
        .subtitle {
          font-size: 1.125rem;
          color: #64748B;
          margin: 0;
          font-weight: 400;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        .experiment-section {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-bottom: 3rem;
        }
        .experiment-card {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 16px;
          box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.06);
          overflow: hidden;
        }
        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem 2rem;
          border-bottom: 1px solid #E2E8F0;
        }
        .card-header h2 {
          font-size: 1.125rem;
          font-weight: 700;
          color: #0F172A;
          margin: 0;
        }
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          font-weight: 500;
          color: #64748B;
          padding: 0.375rem 0.75rem;
          background: #F1F5F9;
          border-radius: 9999px;
        }
        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #16A34A;
          flex-shrink: 0;
        }
        .card-divider {
          height: 1px;
          background: #E2E8F0;
        }
        
        /* How it works */
        .how-it-works {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.06);
        }
        .how-it-works h3 {
          font-size: 1.125rem;
          font-weight: 700;
          color: #0F172A;
          margin: 0 0 1.5rem;
        }
        .how-it-works ol {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .how-it-works li {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }
        .step-number {
          flex-shrink: 0;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #EEF2FF;
          color: #635BFF;
          font-size: 0.8125rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .step-content {
          flex: 1;
          min-width: 0;
        }
        .step-content strong {
          display: block;
          font-size: 0.9375rem;
          font-weight: 600;
          color: #0F172A;
          margin-bottom: 0.375rem;
        }
        .step-content p {
          margin: 0;
          font-size: 0.875rem;
          line-height: 1.6;
          color: #64748B;
        }
        .how-it-works code {
          font-family: var(--font-inter), ui-monospace, SFMono-Regular, monospace;
          font-size: 0.8125em;
          background: #EEF2FF;
          color: #635BFF;
          padding: 0.125rem 0.5rem;
          border-radius: 4px;
          font-weight: 500;
        }
        
        /* Footer */
        .footer {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          padding-top: 1.5rem;
        }
        .nav-link {
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.75rem 1.5rem;
          border: 1px solid #E2E8F0;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.15s ease;
          background: #FFFFFF;
          color: #0F172A;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
        }
        .nav-link:hover {
          background: #F8FAFC;
          border-color: #CBD5E1;
          color: #635BFF;
          text-decoration: none;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
        }
        .nav-link:focus-visible {
          outline: none;
          box-shadow: 0 0 0 3px rgba(99, 91, 255, 0.3), 0 1px 2px rgba(15, 23, 42, 0.03);
        }
        
        /* Responsive */
        @media (max-width: 640px) {
          .container {
            padding: 2.5rem 1rem 3.5rem;
          }
          .header {
            margin-bottom: 2rem;
          }
          .experiment-card,
          .how-it-works {
            border-radius: 12px;
          }
          .card-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
            padding: 1.25rem 1.5rem;
          }
          .how-it-works {
            padding: 1.5rem;
          }
          .how-it-works li {
            gap: 0.875rem;
          }
          .step-number {
            width: 28px;
            height: 28px;
            font-size: 0.75rem;
          }
          .footer {
            flex-direction: column;
            align-items: stretch;
          }
          .nav-link {
            justify-content: center;
          }
        }
      `}</style>
    </main>
  );
}