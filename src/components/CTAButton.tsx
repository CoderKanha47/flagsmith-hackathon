'use client';

import { useEffect, useState, useCallback } from 'react';
import { getExperimentFlag, trackEvent, flushEvents, getFlagsmithClient, identifyUser } from '@/lib/flagsmith';

interface CTAButtonProps {
  flagKey?: string;
  onConversion?: () => void;
  onNewVisitor?: () => void;
}

export function CTAButton({ flagKey = 'cta_button', onConversion, onNewVisitor }: CTAButtonProps) {
  const [variant, setVariant] = useState<'variant_control' | 'variant_treatment' | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [conversionRecorded, setConversionRecorded] = useState(false);
  const [userId, setUserId] = useState(() => `user_${Math.random().toString(36).substring(2, 15)}`);

  const loadFlag = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const client = await getFlagsmithClient();
      await client.identify(userId);
      const flag = await client.getExperimentFlag(flagKey);
      if (flag) {
        setVariant(flag.variant as 'variant_control' | 'variant_treatment');
      } else {
        setError('No variant returned from Flagsmith');
      }
    } catch {
      setError('Flagsmith is unreachable - start it with docker compose up -d');
    } finally {
      setLoading(false);
    }
  }, [flagKey, userId]);

  useEffect(() => {
    let mounted = true;

    loadFlag();

    return () => {
      mounted = false;
      flushEvents().catch(console.error);
    };
  }, [loadFlag]);

  const handleClick = async () => {
    try {
      await trackEvent('cta_click', 1);
      setConversionRecorded(true);
      onConversion?.();
    } catch (error) {
      console.error('Failed to track conversion:', error);
    }
  };

  const handleNewVisitor = () => {
    const newUserId = `user_${Math.random().toString(36).substring(2, 15)}`;
    setUserId(newUserId);
    setConversionRecorded(false);
    setVariant(null);
    onNewVisitor?.();
  };

  if (loading) {
    return (
      <div className="cta-container">
        <button className="cta-button loading" disabled>
          Loading…
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cta-container">
        <p className="error-message">{error}</p>
        <button className="btn-secondary" onClick={handleNewVisitor}>
          Try Again
        </button>
      </div>
    );
  }

  const isControl = variant === 'variant_control';
  const buttonText = isControl ? 'Sign Up' : 'Get Started Free';
  const variantLabel = variant || 'unknown';

  return (
    <div className="cta-container">
      <button 
        className="cta-button"
        onClick={handleClick}
        data-variant={variantLabel}
      >
        {buttonText}
      </button>
      <div className="variant-badge">
        <span className="variant-label">Currently assigned</span>
        <span className="variant-value">{variantLabel}</span>
      </div>
      {conversionRecorded && (
        <p className="conversion-message">
          <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Conversion recorded (cta_click sent to Flagsmith)
        </p>
      )}
      <button className="btn-secondary" onClick={handleNewVisitor}>
        New Visitor
      </button>
    </div>
  );
}

<style jsx>{`
  .cta-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 100%;
    max-width: 420px;
    margin: 0 auto;
  }
  .cta-button {
    /* Explicit reset to prevent browser defaults */
    all: unset;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    padding: 12px 24px;
    min-height: 48px;
    min-width: 240px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.15s ease;
    background: #635BFF;
    color: #fff;
    box-shadow: 0 2px 8px rgba(99, 91, 255, 0.25), 0 1px 3px rgba(99, 91, 255, 0.15);
  }
  .cta-button:hover:not(:disabled) {
    background: #5145E5;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(99, 91, 255, 0.3), 0 2px 6px rgba(99, 91, 255, 0.15);
  }
  .cta-button:active:not(:disabled) {
    transform: translateY(0);
    background: #4A3FDB;
  }
  .cta-button:focus-visible {
    box-shadow: 0 0 0 3px rgba(99, 91, 255, 0.4), 0 2px 8px rgba(99, 91, 255, 0.25);
  }
  .cta-button.loading {
    background: #E2E8F0;
    color: #94A3B8;
    cursor: not-allowed;
    box-shadow: none;
  }
  .variant-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.375rem 0.875rem;
    background: #EEF2FF;
    border-radius: 9999px;
    font-size: 0.8125rem;
    color: #635BFF;
    font-weight: 500;
  }
  .variant-label {
    color: #64748B;
    font-weight: 500;
  }
  .variant-value {
    font-family: var(--font-inter), ui-monospace, SFMono-Regular, monospace;
    font-weight: 600;
    color: #635BFF;
  }
  .conversion-message {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.625rem 1rem;
    background: #ECFDF5;
    border: 1px solid #86EFAC;
    border-radius: 10px;
    color: #16A34A;
    font-weight: 600;
    font-size: 0.8125rem;
    animation: slideIn 0.2s ease;
  }
  .check-icon {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }
  .error-message {
    padding: 0.875rem 1.25rem;
    background: #FEF2F2;
    border: 1px solid #FECACA;
    border-radius: 10px;
    color: #DC2626;
    font-weight: 500;
    font-size: 0.875rem;
    text-align: center;
    max-width: 400px;
  }
  .btn-secondary {
    /* Explicit reset to prevent browser defaults */
    all: unset;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.875rem;
    font-weight: 600;
    padding: 9px 18px;
    border: 1px solid #CBD5E1;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.15s ease;
    background: #FFFFFF;
    color: #334155;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
  }
  .btn-secondary:hover:not(:disabled) {
    background: #F8FAFC;
    border-color: #94A3B8;
    color: #635BFF;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
  }
  .btn-secondary:active:not(:disabled) {
    background: #F1F5F9;
    transform: translateY(0);
  }
  .btn-secondary:focus-visible {
    box-shadow: 0 0 0 3px rgba(99, 91, 255, 0.3), 0 1px 2px rgba(15, 23, 42, 0.03);
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }
`}</style>