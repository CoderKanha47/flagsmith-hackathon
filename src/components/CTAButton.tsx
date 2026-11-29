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
        <span className="variant-dot" style={{ backgroundColor: isControl ? '#F87171' : '#4ADE80' }} />
        <span>You are seeing: <strong>{variantLabel}</strong></span>
      </div>
      {conversionRecorded && (
        <p className="conversion-message">
          <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Conversion recorded (cta_click sent to Flagsmith)
        </p>
      )}
      <button className="btn-secondary" onClick={handleNewVisitor}>
        New visitor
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
    padding: 2.5rem 2rem;
    background: #161D31;
    border: 1px solid #2A3350;
    border-radius: 16px;
  }
  .cta-button {
    font-size: 1.125rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    padding: 1rem 2.5rem;
    min-height: 56px;
    min-width: 280px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.15s ease;
    background: #6837FC;
    color: #fff;
    box-shadow: 0 4px 20px rgba(104, 55, 252, 0.35), 0 2px 8px rgba(104, 55, 252, 0.2);
  }
  .cta-button:hover:not(:disabled) {
    background: #9B7BFF;
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(104, 55, 252, 0.45), 0 4px 12px rgba(104, 55, 252, 0.25);
  }
  .cta-button:active:not(:disabled) {
    transform: translateY(0);
    background: #5628E0;
  }
  .cta-button:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(155, 123, 255, 0.5), 0 4px 20px rgba(104, 55, 252, 0.35);
  }
  .cta-button.loading {
    background: #2A3350;
    color: #6B7A9E;
    cursor: not-allowed;
    box-shadow: none;
  }
  .variant-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid #2A3350;
    border-radius: 9999px;
    font-size: 0.875rem;
    color: #A9B4CC;
  }
  .variant-badge strong {
    font-family: var(--font-inter), system-ui, sans-serif;
    color: #fff;
  }
  .variant-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .conversion-message {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.25rem;
    background: rgba(74, 222, 128, 0.12);
    border: 1px solid #4ADE80;
    border-radius: 10px;
    color: #4ADE80;
    font-weight: 600;
    font-size: 0.875rem;
    animation: slideIn 0.2s ease;
  }
  .check-icon {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }
  .error-message {
    padding: 1rem 1.5rem;
    background: rgba(248, 113, 113, 0.12);
    border: 1px solid #F87171;
    border-radius: 10px;
    color: #F87171;
    font-weight: 500;
    font-size: 0.875rem;
    text-align: center;
    max-width: 400px;
  }
  .btn-secondary {
    font-size: 0.875rem;
    font-weight: 600;
    padding: 0.625rem 1.5rem;
    border: 1px solid #2A3350;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.15s ease;
    background: transparent;
    color: #A9B4CC;
  }
  .btn-secondary:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.04);
    border-color: #3A4568;
    color: #fff;
  }
  .btn-secondary:active:not(:disabled) {
    background: rgba(255, 255, 255, 0.08);
  }
  .btn-secondary:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(104, 55, 252, 0.3);
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }
`}</style>