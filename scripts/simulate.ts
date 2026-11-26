import { Flagsmith, DefaultFlag } from '@flagsmith/nodejs';

const FLAGSMITH_API_URL = process.env.FLAGSMITH_API_URL || 'http://localhost:8000';
const FLAGSMITH_API_KEY = process.env.FLAGSMITH_CLI_API_KEY || '4655009e8277a8808439c082e8cf070f7614a967';
const DEV_ENV_KEY = process.env.NEXT_PUBLIC_FLAGSMITH_ENV_KEY || '4Aop4JA5PR8YYT2yuH64pR';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

type ListResponse<T> = PaginatedResponse<T> | T[];

async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${FLAGSMITH_API_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Token ${FLAGSMITH_API_KEY}`,
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API request failed: ${response.status} ${response.statusText} - ${errorText}`);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

async function getAllPages<T>(path: string): Promise<T[]> {
  const firstResponse = await apiRequest<ListResponse<T>>(path);
  
  if ('results' in firstResponse) {
    let allResults: T[] = firstResponse.results;
    let nextUrl: string | null = firstResponse.next;

    while (nextUrl) {
      const response = await apiRequest<PaginatedResponse<T>>(nextUrl);
      allResults = allResults.concat(response.results);
      nextUrl = response.next ? new URL(response.next).pathname + new URL(response.next).search : null;
    }

    return allResults;
  } else {
    return firstResponse;
  }
}

async function getExperimentId(): Promise<number> {
  const experiments = await getAllPages<any>(`/api/v1/environments/${DEV_ENV_KEY}/experiments/`);
  const experiment = experiments.find((e) => e.name === 'CTA Button Experiment');
  if (!experiment) {
    throw new Error('Experiment not found');
  }
  return experiment.id;
}

async function refreshResults(envKey: string, experimentId: number): Promise<void> {
  try {
    await apiRequest<any>(`/api/v1/environments/${envKey}/experiments/${experimentId}/results/refresh/`, {
      method: 'POST',
    });
    console.log('Results refresh triggered');
  } catch (error) {
    if (error instanceof Error && error.message.includes('429')) {
      console.log('Results refresh rate limited (once per 5 min), skipping refresh');
    } else {
      throw error;
    }
  }
}

async function getResults(envKey: string, experimentId: number): Promise<any> {
  return apiRequest<any>(`/api/v1/environments/${envKey}/experiments/${experimentId}/results/`);
}

async function simulateTraffic(
  numVisitors: number,
  controlConversionRate: number,
  treatmentConversionRate: number
): Promise<void> {
  console.log(`\n🚀 Simulating ${numVisitors} visitors...`);
  console.log(`   Control conversion rate: ${(controlConversionRate * 100).toFixed(1)}%`);
  console.log(`   Treatment conversion rate: ${(treatmentConversionRate * 100).toFixed(1)}%`);

  // Initialize Flagsmith Node.js SDK
  const flagsmith = new Flagsmith({
    environmentKey: DEV_ENV_KEY,
    enableEvents: true,
    apiUrl: 'http://localhost:8000/api/v1/',
    eventProcessorConfig: { eventsApiUrl: 'http://localhost:8000/api/' },
  });

  let controlExposures = 0;
  let treatmentExposures = 0;
  let controlConversions = 0;
  let treatmentConversions = 0;

  for (let i = 0; i < numVisitors; i++) {
    const userId = `sim_user_${i}_${Math.random().toString(36).substring(2, 10)}`;
    
    // Get experiment flag - this records exposure
    const flag = await flagsmith.getExperimentFlag('CTA Button', userId);
    
    // Check if it's a DefaultFlag (no experiment) or has no variant
    if (!flag || flag instanceof DefaultFlag || !('variant' in flag) || !flag.variant) {
      console.warn(`User ${userId}: No variant assigned`);
      continue;
    }

    const variant = flag.variant;
    const isControl = variant === 'variant_control';
    
    if (isControl) {
      controlExposures++;
    } else {
      treatmentExposures++;
    }

    const conversionRate = isControl ? controlConversionRate : treatmentConversionRate;
    
    // Determine if this user converts
    const converts = Math.random() < conversionRate;
    
    if (converts) {
      // Track conversion event
      await flagsmith.trackEvent('cta_click', { identifier: userId, value: 1 });
      if (isControl) {
        controlConversions++;
      } else {
        treatmentConversions++;
      }
    }

    // Progress indicator
    if ((i + 1) % 50 === 0) {
      console.log(`   Processed ${i + 1}/${numVisitors} visitors...`);
    }
  }

  // Flush all events
  await flagsmith.close();
  console.log(`\n✅ Simulation complete!`);
  console.log(`   Control: ${controlExposures} exposures, ${controlConversions} conversions`);
  console.log(`   Treatment: ${treatmentExposures} exposures, ${treatmentConversions} conversions`);

  // Wait a bit for events to be processed
  console.log('\n⏳ Waiting for events to be processed...');
  await new Promise(resolve => setTimeout(resolve, 5000));

  // Refresh and get results
  const experimentId = await getExperimentId();
  await refreshResults(DEV_ENV_KEY, experimentId);
  
  // Wait for refresh
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  const results = await getResults(DEV_ENV_KEY, experimentId);
  
  console.log('\n📊 Experiment Results:');
  console.log(JSON.stringify(results, null, 2));
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  
  const numVisitors = parseInt(args[0] || '100', 10);
  const controlRate = parseFloat(args[1] || '0.1');
  const treatmentRate = parseFloat(args[2] || '0.15');

  console.log('🎯 Flagsmith Traffic Simulator');
  console.log('===============================');

  try {
    await simulateTraffic(numVisitors, controlRate, treatmentRate);
    
    const experimentId = await getExperimentId();
    console.log(`\n🔗 View results: http://localhost:8000/project/1/environment/${DEV_ENV_KEY}/experiments/${experimentId}`);
  } catch (error) {
    console.error('\n❌ Simulation failed:', error);
    process.exit(1);
  }
}

main();