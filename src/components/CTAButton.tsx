'use client';

import { useEffect, useState } from 'react';
import { getExperimentFlag, trackEvent, flushEvents, getFlagsmithClient } from '@/lib/flagsmith';

interface CTAButtonProps {
  flagKey?: string;
  onConversion?: () => void;
}

export function CTAButton({ flagKey = 'cta_button', onConversion }: CTAButtonProps) {
  const [variant, setVariant] = useState<'variant_control' | 'variant_treatment' | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [conversionRecorded, setConversionRecorded] = useState(false);
  const [userId] = useState(() => `user_${Math.random().toString(36).substring(2, 15)}`);

  useEffect(() => {
    let mounted = true;

    async function loadFlag() {
      try {
        // Identify the user first
        const client = await getFlagsmithClient();
        await client.identify(userId);
        
        // Get the experiment flag - this records exposure automatically
        const flag = await client.getExperimentFlag(flagKey);
        
        if (mounted && flag) {
          setVariant(flag.variant as 'variant_control' | 'variant_treatment');
        } else if (mounted) {
          setError('No variant returned from Flagsmith');
        }
      } catch (error) {
        if (mounted) {
          setError('Flagsmith is unreachable - start it with docker compose up -d');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadFlag();

    // Flush events on unmount
    return () => {
      mounted = false;
      flushEvents().catch(console.error);
    };
  }, [flagKey, userId]);

  const handleClick = async () => {
    try {
      // Track conversion event
      await trackEvent('cta_click', 1);
      setConversionRecorded(true);
      setTimeout(() => setConversionRecorded(false), 3000);
      onConversion?.();
    } catch (error) {
      console.error('Failed to track conversion:', error);
    }
  };

  if (loading) {
    return (
      <button className="cta-button loading" disabled>
        Loading…
      </button>
    );
  }

  if (error) {
    return (
      <div className="cta-container">
        <p className="error-message">{error}</p>
      </div>
    );
  }

  const isControl = variant === 'variant_control';
  const buttonText = isControl ? 'Sign Up' : 'Get Started Free';
  const buttonClass = isControl ? 'cta-button control' : 'cta-button treatment';
  const displayVariant = variant || 'unknown';

  return (
    <div className="cta-container">
      <button 
        className={buttonClass}
        onClick={handleClick}
        data-variant={displayVariant}
      >
        {buttonText}
      </button>
      <p className="variant-indicator">
        You are seeing: <strong>{displayVariant}</strong>
      </p>
      {conversionRecorded && (
        <p className="conversion-message">
          ✅ Conversion recorded
        </p>
      )}
    </div>
  );
}

<style jsx>{`
  .cta-container {
    text-align: center;
    padding: 2rem;
    background: #f8f9fa;
    border-radius: 12px;
    margin-bottom: 2rem;
  }
  .cta-button {
    font-size: 1.5rem;
    padding: 1.25rem 3rem;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    font-weight: 700;
    transition: all 0.2s ease;
    min-width: 280px;
    letter-spacing: 0.02em;
  }
  .cta-button.control {
    background: #2563eb;
    color: white;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.4);
  }
  .cta-button.control:hover:not(:disabled) {
    background: #1d4ed8;
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(37, 99, 235, 0.5);
  }
  .cta-button.treatment {
    background: #059669;
    color: white;
    box-shadow: 0 4px 14px rgba(5, 150, 105, 0.4);
  }
  .cta-button.treatment:hover:not(:disabled) {
    background: #047857;
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(5, 150, 105, 0.5);
  }
  .cta-button.loading {
    background: #9ca3af;
    cursor: not-allowed;
    box-shadow: none;
  }
  .cta-button:active:not(:disabled) {
    transform: translateY(-1px);
  }
  .variant-indicator {
    margin-top: 1.25rem;
    font-size: 1rem;
    color: #4b5563;
  }
  .variant-indicator strong {
    color: #1f2937;
    font-family: monospace;
  }
  .conversion-message {
    margin-top: 1rem;
    padding: 0.75rem 1.5rem;
    background: #d1fae5;
    border: 2px solid #10b981;
    border-radius: 8px;
    color: #065f46;
    font-weight: 600;
    font-size: 1rem;
    display: inline-block;
    animation: fadeIn 0.2s ease;
  }
  .error-message {
    margin-top: 1rem;
    padding: 1rem 1.5rem;
    background: #fef2f2;
    border: 2px solid #ef4444;
    border-radius: 8px;
    color: #dc2626;
    font-weight: 500;
    font-size: 1rem;
    text-align: center;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-4px); }
    to { opacity: 1; transform: translateY(0); }
  }
`}</style>