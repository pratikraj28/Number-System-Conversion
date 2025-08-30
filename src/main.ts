import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppRoutingModule } from './app/app-routing.module';

// Bootstrap the Angular application
bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(HttpClientModule),
    importProvidersFrom(AppRoutingModule),
    // Add any other providers or configurations you need here
    // For example, environment configuration can be provided here
  ],
}).catch(err => console.error(err));
