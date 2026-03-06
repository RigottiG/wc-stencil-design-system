import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <h1>Angular App</h1>
    <p>Design System PoC - Angular Application</p>
    
    <div style="display: flex; gap: 1rem; margin-top: 1rem;">
      <ds-button variant="primary">
        Primary Button
      </ds-button>
      <ds-button variant="secondary">
        Secondary Button
      </ds-button>
      <ds-button variant="primary" disabled>
        Disabled Button
      </ds-button>
    </div>
  `,
})
export class AppComponent {}
