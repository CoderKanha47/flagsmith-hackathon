'use client';

import { CTAButton } from '@/components/CTAButton';

export default function Home() {
  return (
    <main className="main">
      <div className="container">
        <header className="header">
          <span className="label">Toggle Wars - Track 3</span>
          <h1>Flagsmith Experiment Starter</h1>
          <p className="subtitle">Self-hosted A/B testing with feature flags</p>
        </header>

        <section className="experiment-section">
          <CTAButton flagKey="cta_button" />
          
          <div className="how-it-works">
            <h3>How it works</h3>
            <ol>
              <li>
                <span className="step-number">1</span>
                <span>Flag decides the button text — <code>variant_control</code> shows "Sign Up", <code>variant_treatment</code> shows "Get Started Free"</span>
              </li>
              <li>
                <span className="step-number">2</span>
                <span>50/50 traffic split via experiment rollout</span>
              </li>
              <li>
                <span className="step-number">3</span>
                <span>Exposure recorded automatically when flag is evaluated</span>
              </li>
              <li>
                <span className="step-number">4</span>
                <span>Click recorded as conversion via <code>cta_click</code> event sent to <code className="events-url">http://localhost:8000/api/</code></span>
              </li>
            </ol>
          </div>
        </section>

        <footer className="footer">
          <a href="http://localhost:8000" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Flagsmith Dashboard
          </a>
          <a href="http://localhost:8000/project/1/environment/YOUR_DEV_ENV_KEY/experiments/1" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Experiment Results
          </a>
          <a href="/results" className="btn-secondary">
            Win Probability & Lift
          </a>
        </footer>
      </div>

      <style jsx>{`
        .main {
          min-height: 100vh;
          padding: 3rem 1.5rem;
          background: #0E1526;
          font-family: var(--font-inter), system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .container {
          max-width: 900px;
          margin: 0 auto;
        }
        .header {
          text-align: center;
          margin-bottom: 2.5rem;
        }
        .label {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6837FC;
          margin-bottom: 0.75rem;
        }
        .header h1 {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 800;
          line-height: 1.1;
          color: #fff;
          margin: 0 0 0.75rem;
          letter-spacing: -0.02em;
        }
        .subtitle {
          font-size: 1.125rem;
          color: #A9B4CC;
          margin: 0;
          font-weight: 400;
        }
        .experiment-section {
          margin-bottom: 2.5rem;
        }
        .how-it-works {
          background: #161D31;
          border: 1px solid #2A3350;
          border-radius: 16px;
          padding: 2rem;
        }
        .how-it-works h3 {
          margin: 0 0 1.5rem;
          font-size: 1.125rem;
          font-weight: 700;
          color: #fff;
        }
        .how-it-works ol {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .how-it-works li {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          color: #A9B4CC;
          line-height: 1.6;
        }
        .step-number {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #6837FC;
          color: #fff;
          font-size: 0.75rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .how-it-works code {
          font-family: var(--font-inter), ui-monospace, SFMono-Regular, monospace;
          font-size: 0.875em;
          background: rgba(104, 55, 252, 0.15);
          color: #9B7BFF;
          padding: 0.125rem 0.5rem;
          border-radius: 4px;
        }
        .how-it-works .events-url {
          background: rgba(255, 255, 255, 0.06);
          color: #6B7A9E;
          font-size: 0.8125rem;
          padding: 0.125rem 0.5rem;
          border-radius: 4px;
          border: 1px solid #2A3350;
        }
        .footer {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          padding-top: 1.5rem;
          border-top: 1px solid #2A3350;
        }
        .btn-secondary {
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.75rem 1.5rem;
          border: 1px solid #2A3350;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.15s ease;
          background: transparent;
          color: #A9B4CC;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
        }
        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: #3A4568;
          color: #fff;
          text-decoration: none;
        }
        .btn-secondary:focus-visible {
          outline: none;
          box-shadow: 0 0 0 3px rgba(104, 55, 252, 0.3);
        }
      `}</style>
    </main>
  );
}