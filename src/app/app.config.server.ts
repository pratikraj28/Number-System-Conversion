import { APP_INITIALIZER, NgModule } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';

// Example: A service to fetch server-side configurations before app bootstraps
export function initializeAppConfig() {
  return (): Promise<any> => {
    return new Promise((resolve, reject) => {
      console.log('Fetching server-side configurations...');
      // Simulate a delay for fetching server config
      setTimeout(() => {
        console.log('Configurations fetched successfully.');
        resolve(true);
      }, 1000);
    });
  };
}

@NgModule({
  imports: [
    // Import any necessary modules here
  ],
  providers: [
    provideServerRendering(),
    {
      provide: APP_INITIALIZER,
      useFactory: initializeAppConfig,
      multi: true
    }
  ]
  // Remove declarations and bootstrap as these should not be used in this module
})
export class AppServerConfigModule { }
