# Flagsmith Experiment Starter

> A reusable starter kit that gets a developer from zero to a running A/B experiment on **self-hosted Flagsmith** in minutes.

## 🚀 Quick Start (5 Commands)

```bash
# 1. Start Flagsmith (self-hosted with experimentation)
make up

# 2. Bootstrap experiment (creates flag, variants, metric, experiment)
make bootstrap

# 3. Start demo app
make dev

# 4. Open http://localhost:3000 - see the CTA button experiment in action

# 5. Simulate traffic to see results
make simulate
```

That's it! You now have a running A/B experiment on self-hosted Flagsmith.

## 📋 What Gets Created

- **Multivariate flag**: `cta_button` with variants `control` ("Sign Up") and `treatment` ("Get Started Free")
- **Metric**: `CTA Click Conversion` tracking `cta_click` events
- **Experiment**: 50/50 rollout, 100% traffic allocation
- **Environments**: Development and Production, both connected to Flagsmith database warehouse

## 🏗️ Architecture

```mermaid
graph TB
    subgraph "Developer Machine"
        A[make up] --> B[Docker Compose]
        B --> C[Flagsith API :8000]
        B --> D[Flagsith Task Processor :8001]
        B --> E[PostgreSQL :5432]
        
        F[make bootstrap] --> G[Bootstrap Script]
        G --> C
        G --> H[.env.local]
        
        I[make dev] --> J[Next.js App :3000]
        J --> C
        J --> K[Flagsith Events API :8000/api/]
        
        L[make simulate] --> M[Traffic Simulator]
        M --> C
        M --> K
    end
    
    C -.->|Dashboard| N[Browser :8000]
    J -.->|Demo Page| O[Browser :3000]
```

## 🔧 How This Uses Flagsmith

### Self-Hosted Flagsmith
- Runs via official `docker-compose.yml` from Flagsmith repository
- Includes experimentation infrastructure (task processor, warehouse)
- Dashboard at `http://localhost:8000`
- API at `http://localhost:8000/api/v1/`
- Events ingestion at `http://localhost:8000/api/`

### Experimentation Setup
1. **Multivariate Feature Flag** - Created via Management API with two variants
2. **Variants with Keys** - Each variant has a unique key (`variant_control`, `variant_treatment`) - required for exposure tracking
3. **Warehouse Connection** - Each environment connected to Flagsmith database for event storage
4. **Metric** - Occurrence-based metric tracking `cta_click` event
5. **Experiment** - 50/50 split, 100% rollout, started automatically

### Client-Side Integration (Next.js)
```typescript
// src/lib/flagsmith.ts
await flagsmith.init({
  environmentID: 'YOUR_ENV_KEY',
  enableEvents: true,
  api: 'http://localhost:8000/api/v1/',           // Flag evaluation
  eventProcessorConfig: { eventsApiUrl: 'http://localhost:8000/api/' }  // Event ingestion
});

// Record exposure (automatic)
const flag = await flagsmith.getExperimentFlag('cta_button');

// Track conversion
flagsmith.trackEvent('cta_click', { value: 1 });
```

### Server-Side Simulation (Node.js SDK)
```typescript
// scripts/simulate.ts
const flagsmith = new Flagsmith({
  environmentKey: 'YOUR_ENV_KEY',
  enableEvents: true,
  apiUrl: 'http://localhost:8000/api/v1/',
  eventProcessorConfig: { eventsApiUrl: 'http://localhost:8000/api/' }
});

// Get experiment flag (records exposure)
const flag = await flagsmith.getExperimentFlag('CTA Button', userId);

// Track conversion
await flagsmith.trackEvent('cta_click', { identifier: userId, value: 1 });
```

## ⚠️ Troubleshooting

### Events Going to Flagsmith Cloud
**Problem**: Events don't appear in self-hosted Flagsmith experiment.
**Cause**: SDK defaults to `https://events.flagsmith.com/` for event ingestion.
**Fix**: Always set `eventProcessorConfig.eventsApiUrl` to your self-hosted events URL:
```typescript
eventProcessorConfig: { eventsApiUrl: 'http://localhost:8000/api/' }
```

### No Exposures Recorded
**Problem**: Experiment shows 0 exposures.
**Checklist**:
- [ ] Variants have unique keys (not "control" - it's reserved)
- [ ] Experiment is running (status: "running")
- [ ] Environment has warehouse connection (status: "connected")
- [ ] User is identified before calling `getExperimentFlag`
- [ ] `enableEvents: true` is set in SDK init
- [ ] Events are flushed before app exits (`flushEvents()` or `close()`)

### Conversions Not Counted
**Problem**: Conversions don't match metric.
**Checklist**:
- [ ] Event name exactly matches metric's event name (case-sensitive)
- [ ] Same identifier used for exposure and conversion
- [ ] Identity is within experiment rollout (100% in this case)

### SDK Returns Default Flag
**Problem**: `getExperimentFlag` returns disabled default flag.
**Cause**: Using feature key instead of feature name (Node.js SDK) or vice versa.
- **Node.js SDK** (`@flagsmith/nodejs`): Use feature **name** ("CTA Button")
- **Browser SDK** (`@flagsmith/flagsmith`): Use feature **key** ("cta_button")

### Rate Limited Results Refresh
**Problem**: "A refresh was requested recently. Try again later."
**Cause**: Results refresh limited to once per 5 minutes.
**Fix**: Wait 5 minutes or use cached results.

## 🔄 Reusing This Kit for Your Own App

### 1. Clone and Customize
```bash
git clone <this-repo>
cd flagsmith-experiment-starter
```

### 2. Update Configuration
- Edit `scripts/bootstrap.ts` with your flag name, variants, metric, experiment
- Update `src/lib/flagsmith.ts` with your feature key
- Modify `src/components/CTAButton.tsx` for your UI

### 3. Run Bootstrap
```bash
make up
make bootstrap
```

### 4. Integrate SDK
```bash
# Client-side (React/Next.js)
pnpm add @flagsmith/flagsmith

# Server-side (Node.js)
pnpm add @flagsmith/nodejs
```

### 5. Use Your Flag
```typescript
// Your component
const flag = await flagsmith.getExperimentFlag('your_flag_key');
if (flag.variant === 'variant_treatment') {
  // Show treatment UI
}
```

### 6. Track Conversions
```typescript
flagsmith.trackEvent('your_conversion_event', { value: 100 });
```

## 📁 Project Structure

```
flagsmith-experiment-starter/
├── docker-compose.yml          # Self-hosted Flagsmith
├── Makefile                    # One-command DX
├── package.json                # Dependencies & scripts
├── scripts/
│   ├── bootstrap.ts            # Idempotent experiment setup
│   └── simulate.ts             # Traffic simulator
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # Demo landing page
│   │   └── layout.tsx
│   ├── components/
│   │   └── CTAButton.tsx       # Experiment-driven CTA
│   └── lib/
│       └── flagsmith.ts        # SDK initialization
├── docs/
│   └── spike.md                # Verified API endpoints
├── .env.example                # Environment template
├── .env.local                  # Generated by bootstrap (gitignored)
├── STATUS.md                   # Project status tracker
└── LICENSE                     # MIT
```

## 📚 Key Files

| File | Purpose |
|------|---------|
| `scripts/bootstrap.ts` | Creates flag, variants, metric, experiment via Management API |
| `scripts/simulate.ts` | Simulates traffic with configurable conversion rates |
| `src/lib/flagsmith.ts` | Client-side SDK init with self-hosted URLs |
| `src/components/CTAButton.tsx` | React component using experiment flag |
| `docs/spike.md` | All verified Flagsmith API endpoints and gotchas |

## 🔗 Useful Links

- [Flagsmith Documentation](https://docs.flagsmith.com/)
- [Experimentation Guide](https://docs.flagsmith.com/experimentation/run-an-experiment)
- [Self-Hosting](https://docs.flagsmith.com/deployment/docker)
- [JavaScript SDK](https://github.com/Flagsmith/flagsmith-js-client)
- [Node.js SDK](https://github.com/Flagsmith/flagsmith-nodejs-client)

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.