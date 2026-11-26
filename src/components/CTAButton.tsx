'use client';

import { useEffect, useState } from 'react';
import { getExperimentFlag, trackEvent, flushEvents } from '@/lib/flagsmith';

interface CTAButtonProps {
  flagKey?: string;
  onConversion?: () => void;
}

export function CTAButton({ flagKey = 'cta_button', onConversion }: CTAButtonProps) {
  const [variant, setVariant] = useState<'control' | 'treatment' | null>(null);
  const [loading, setLoading] = useState(true);
  const [userId] = useState(() => `user_${Math.random().toString(36).substring(2, 15)}`);

  useEffect(() => {
    let mounted = true;

    async function loadFlag() {
      try {
        // Identify the user first
        const client = await import('@/lib/flagsmith').then(m => m.getFlagsmithClient());
        await client.identify(userId);
        
        // Get the experiment flag - this records exposure automatically
        const flag = await client.getExperimentFlag(flagKey);
        
        if (mounted && flag) {
          setVariant(flag.variant as 'control' | 'treatment');
        }
      } catch (error) {
        console.error('Failed to load experiment flag:', error);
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
      onConversion?.();
    } catch (error) {
      console.error('Failed to track conversion:', error);
    }
  };

  if (loading) {
    return (
      <button className="cta-button loading" disabled>
        Loading...
      </button>
    );
  }

  const isControl = variant === 'control';
  const buttonText = isControl ? 'Sign Up' : 'Get Started Free';
  const buttonClass = isControl ? 'cta-button control' : 'cta-button treatment';

  return (
    <div className="cta-container">
      <button 
        className={buttonClass}
        onClick={handleClick}
        data-variant={variant || 'unknown'}
      >
        {buttonText}
      </button>
      <p className="variant-indicator">
        Current variant: <strong>{variant || 'unknown'}</strong>
      </p>
    </div>
  );
}