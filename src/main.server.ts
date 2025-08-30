import { enableProdMode } from '@angular/core';
import { environment } from './environments/environment';  // Ensure this path is correct
import { AppServerModule } from './app/app.server.module';  // Ensure this path is correct

if (environment.production) {
  enableProdMode();
}

export { AppServerModule };
