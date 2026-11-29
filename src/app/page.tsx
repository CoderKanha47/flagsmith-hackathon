'use client';

import { CTAButton } from '@/components/CTAButton';

export default function Home() {
  return (
    <main className="main">
      <div className="container">
        <header className="header">
          <h1>Flagsmith Experiment Starter</h1>
          <p className="subtitle">
            A Flagsmith Experimentation Starter Kit
          </p>
        </header>

        <section className="experiment-section">
          <h2>CTA Button Experiment</h2>
          <p className="experiment-description">
            This page demonstrates an A/B test using Flagsmith Experimentation.
            The button text below is controlled by a multivariate feature flag.
          </p>
          
          <CTAButton flagKey="cta_button" />
          
          <div className="experiment-info">
            <h3>How it works</h3>
            <ul>
              <li>Flags serve <code>cta_button</code> flag with two variants: <strong>variant_control</strong> ("Sign Up") and <strong>variant_treatment</strong> ("Get Started Free")</li>
              <li>50/50 traffic split via experiment rollout</li>
              <li>Exposure recorded automatically when flag is evaluated</li>
              <li>Conversion tracked on button click via <code>cta_click</code> event</li>
              <li>Events sent to self-hosted Flagsmith at <code>http://localhost:8000/api/</code></li>
            </ul>
          </div>
        </section>

        <section className="links">
          <a href="http://localhost:8000" target="_blank" rel="noopener noreferrer">
            Flagsmith Dashboard
          </a>
          <a href="http://localhost:8000/project/1/environment/YOUR_DEV_ENV_KEY/experiments/1" target="_blank" rel="noopener noreferrer">
            View Experiment Results
          </a>
          <a href="/results">
            View Win Probability & Lift
          </a>
        </section>
      </div>

      <style jsx>{`
        .main {
          min-height: 100vh;
          padding: 2rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .container {
          max-width: 800px;
          margin: 0 auto;
          background: white;
          border-radius: 16px;
          padding: 3rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .header h1 {
          font-size: 2.5rem;
          color: #1a1a2e;
          margin-bottom: 0.5rem;
        }
        .subtitle {
          font-size: 1.2rem;
          color: #666;
        }
        .experiment-section {
          margin-bottom: 2rem;
        }
        .experiment-section h2 {
          font-size: 1.5rem;
          color: #1a1a2e;
          margin-bottom: 0.5rem;
        }
        .experiment-description {
          color: #666;
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        .experiment-info {
          background: #f0f4ff;
          border-radius: 12px;
          padding: 1.5rem;
        }
        .experiment-info h3 {
          margin-top: 0;
          margin-bottom: 1rem;
          color: #1a1a2e;
        }
        .experiment-info ul {
          margin: 0;
          padding-left: 1.5rem;
          color: #444;
          line-height: 1.8;
        }
        .experiment-info code {
          background: #e0e7ff;
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-family: monospace;
        }
        .links {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .links a {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          background: #667eea;
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 500;
          transition: background 0.2s;
        }
        .links a:hover {
          background: #5a6fd6;
        }
      `}</style>
    </main>
  );
}