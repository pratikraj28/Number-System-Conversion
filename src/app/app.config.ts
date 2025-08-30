import { InjectionToken } from '@angular/core';

// Define an interface for the app configuration
export interface AppConfig {
  apiEndpoint: string;
  environment: string;
}

// Create an injection token for the configuration object
export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

// Define the configuration for the application
export const APP_CONFIG_VALUES: AppConfig = {
  apiEndpoint: 'https://api.example.com',  // Replace with your actual API endpoint
  environment: 'production'  // Could be 'development', 'staging', etc.
};
