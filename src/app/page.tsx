'use client';

import { CTAButton } from '@/components/CTAButton';

export default function Home() {
  return (
    <main className="main">
      <div className="container">
        <header className="header">
          <h1>Welcome to Toggle Wars</h1>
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
              <li>Flags serve <code>cta_button</code> flag with two variants: <strong>control</strong> ("Sign Up") and <strong>treatment</strong> ("Get Started Free")</li>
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
          <a href="http://localhost:8000/project/1/environment/4Aop4JA5PR8YYT2yuH64pR/experiments/1" target="_blank" rel="noopener noreferrer">
            View Experiment Results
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
        .cta-container {
          text-align: center;
          padding: 2rem;
          background: #f8f9fa;
          border-radius: 12px;
          margin-bottom: 2rem;
        }
        .cta-button {
          font-size: 1.25rem;
          padding: 1rem 2.5rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.2s ease;
          min-width: 200px;
        }
        .cta-button.control {
          background: #3b82f6;
          color: white;
        }
        .cta-button.control:hover {
          background: #2563eb;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(59, 130, 246, 0.3);
        }
        .cta-button.treatment {
          background: #10b981;
          color: white;
        }
        .cta-button.treatment:hover {
          background: #059669;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
        }
        .cta-button.loading {
          background: #9ca3af;
          cursor: not-allowed;
        }
        .variant-indicator {
          margin-top: 1rem;
          color: #666;
          font-size: 0.9rem;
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