# consentik-cmp

React component and hook for integrating the [Consentik](https://consentik.com) cookie consent banner.

Ships with TypeScript declarations.

## Installation

```bash
npm install consentik-cmp
# or
pnpm add consentik-cmp
# or
yarn add consentik-cmp
```

## Usage

### Component

```tsx
import { ConsentikCMP } from 'consentik-cmp';

function App() {
  return (
    <>
      <ConsentikCMP
        config={{
          instanceId: 'your-instance-id',
          siteId: 'your-site-id'
        }}
      />
      {/* rest of your app */}
    </>
  );
}
```

### Hook

```tsx
import { useConsentik } from 'consentik-cmp';

function App() {
  useConsentik({
    instanceId: 'your-instance-id',
    siteId: 'your-site-id'
  });

  return <div>{/* your app */}</div>;
}
```

### Config Options

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `instanceId` | `string` | Yes | Your Consentik instance ID |
| `siteId` | `string` | Yes | Your Consentik site ID |
| `timestamp` | `number` | No | Cache bust value. Defaults to `new Date().getMinutes()` |

## Framework Compatibility

Works with any React-based framework:
- React (CRA, Vite)
- Next.js (App Router & Pages Router)
- Remix
- Gatsby

The script is injected client-side via `useEffect`, so it is SSR-safe.

## License

MIT
