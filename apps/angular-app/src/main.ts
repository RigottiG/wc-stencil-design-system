import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { defineCustomElements } from '@repo/stencil-library/loader';

defineCustomElements();

bootstrapApplication(AppComponent).catch((err) => console.error(err));
