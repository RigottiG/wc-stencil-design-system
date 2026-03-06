import { DsButton } from '@repo/react-wrapper';

function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'var(--ds-font-family)' }}>
      <h1>React App</h1>
      <p>Design System PoC - React Application</p>
      
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
        <DsButton variant="primary">
          Primary Button
        </DsButton>
        <DsButton variant="secondary">
          Secondary Button
        </DsButton>
        <DsButton variant="primary" disabled>
          Disabled Button
        </DsButton>
      </div>
    </div>
  );
}

export default App;
