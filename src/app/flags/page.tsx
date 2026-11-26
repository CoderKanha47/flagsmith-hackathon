'use client';

import { useEffect, useState } from 'react';
import { Flagsmith } from '@flagsmith/nodejs';

interface FlagState {
  environment: string;
  environmentKey: string;
  enabled: boolean;
  value: string | null;
  variant: string | null;
  multivariate: Array<{ key: string; allocation: number }>;
  lastUpdated: string;
}

interface FlagComparison {
  featureId: number;
  featureName: string;
  featureKey: string;
  type: string;
  environments: FlagState[];
  hasDrift: boolean;
  driftDetails: string[];
}

export default function FlagsPage() {
  const [flags, setFlags] = useState<FlagComparison[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadFlags() {
      try {
        setLoading(true);
        
        // We'll use the Management API to get flag states across environments
        // Since we can't call the Management API directly from the browser,
        // we'll fetch from a server-side API route
        const response = await fetch('/api/flags');
        if (!response.ok) {
          throw new Error('Failed to fetch flags');
        }
        const data = await response.json();
        setFlags(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    loadFlags();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <h1>Flag State Comparison</h1>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <h1>Flag State Comparison</h1>
        <p className="error">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <header>
        <h1>🏁 Flag State Across Environments</h1>
        <p>Compare flag configurations across Development and Production environments</p>
      </header>

      {flags.map((flag) => (
        <section key={flag.featureId} className={`flag-card ${flag.hasDrift ? 'has-drift' : ''}`}>
          <div className="flag-header">
            <h2>{flag.featureName}</h2>
            <div className="flag-meta">
              <span className="badge">{flag.type}</span>
              <span className="badge">Key: {flag.featureKey}</span>
              <span className="badge">ID: {flag.featureId}</span>
            </div>
          </div>

          {flag.hasDrift && (
            <div className="drift-warning">
              ⚠️ <strong>Drift detected:</strong> {flag.driftDetails.join('; ')}
            </div>
          )}

          <table className="comparison-table">
            <thead>
              <tr>
                <th>Environment</th>
                <th>Enabled</th>
                <th>Value</th>
                <th>Variant</th>
                <th>Multivariate Options</th>
                <th>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {flag.environments.map((env) => (
                <tr key={env.environment}>
                  <td className="env-name">{env.environment}</td>
                  <td className={env.enabled ? 'enabled' : 'disabled'}>
                    {env.enabled ? '✅ Yes' : '❌ No'}
                  </td>
                  <td className="value">{env.value || '—'}</td>
                  <td className="variant">{env.variant || '—'}</td>
                  <td className="multivariate">
                    {env.multivariate.length > 0 ? (
                      <ul>
                        {env.multivariate.map((mv) => (
                          <li key={mv.key}>{mv.key}: {mv.allocation}%</li>
                        ))}
                      </ul>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="timestamp">{new Date(env.lastUpdated).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}