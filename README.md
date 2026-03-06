# Design System PoC

Monorepo proof of concept demonstrating a Design System built with StencilJS, consumed by Angular and React applications.

## Structure

```
design-system-poc/
├── apps/
│   ├── angular-app/         # Angular 21 application
│   └── react-app/           # React 19 + Vite application
├── packages/
│   ├── tokens/              # Design tokens (CSS variables)
│   ├── stencil-library/    # StencilJS Web Components
│   └── react-wrapper/      # React wrapper for Stencil components
├── turbo.json               # Turborepo configuration
├── pnpm-workspace.yaml      # pnpm workspace configuration
└── package.json             # Root package.json
```

## Packages

| Package | Description |
|---------|-------------|
| `@repo/tokens` | Design tokens exposed as CSS variables |
| `@repo/stencil-library` | StencilJS Web Components |
| `@repo/react-wrapper` | React wrapper for Stencil components |

## Installation

```bash
pnpm install
```

## Build

```bash
pnpm build
```

Builds all packages and applications:
- tokens → stencil-library → react-wrapper → apps

## Development

Run both applications in development mode:

```bash
pnpm dev
```

Or run each app individually:

```bash
# React app (port 3000)
cd apps/react-app
pnpm dev

# Angular app (port 4200)
cd apps/angular-app
pnpm start
```

## Usage

### Design Tokens

Import tokens CSS in your application:

```css
/* or in JS/TS */
import '@repo/tokens/dist/tokens.css';
```

Tokens are available as CSS variables:
- `--ds-color-primary`
- `--ds-color-secondary`
- `--ds-radius-sm`
- `--ds-spacing-sm`
- etc.

### React

```tsx
import '@repo/tokens/dist/tokens.css';
import { DsButton } from '@repo/react-wrapper';
import { defineCustomElements } from '@repo/stencil-library/loader';

defineCustomElements();

function App() {
  return (
    <DsButton variant="primary">
      Click me
    </DsButton>
  );
}
```

### Angular

```typescript
import { defineCustomElements } from '@repo/stencil-library/loader';

defineCustomElements();
```

```html
<!-- In component template -->
<ds-button variant="primary">
  Click me
</ds-button>
```

Import tokens globally in `styles.css`:
```css
@import '@repo/tokens/dist/tokens.css';
```

## Component: ds-button

Web Component: `<ds-button>`

Props:
- `variant`: `"primary" | "secondary"` (default: `"primary"`)
- `disabled`: `boolean` (default: `false`)

Example:
```html
<ds-button variant="primary">Primary</ds-button>
<ds-button variant="secondary">Secondary</ds-button>
<ds-button disabled>Disabled</ds-button>
```
