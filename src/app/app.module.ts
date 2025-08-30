import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

// Components
import { HomeComponent } from './home/home.component';
import { ConversionToolComponent } from './conversion-tool/conversion-tool.component';
import { HistoryComponent } from './history/history.component';
import { StackVisualizationComponent } from './stack-visualization/stack-visualization.component';
import { QueueVisualizationComponent } from './queue-visualization/queue-visualization.component';
import { VisualizationComponent } from './visualization/visualization.component';

// App Config
import { APP_CONFIG, APP_CONFIG_VALUES } from './app.config';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ConversionToolComponent,
    HistoryComponent,
    StackVisualizationComponent,
    QueueVisualizationComponent,
    VisualizationComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [
    { provide: APP_CONFIG, useValue: APP_CONFIG_VALUES }  // Provide global config
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
