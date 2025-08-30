import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ConversionToolComponent } from './conversion-tool/conversion-tool.component';
import { HistoryComponent } from './history/history.component';
import { QueueVisualizationComponent } from './queue-visualization/queue-visualization.component';
import { StackVisualizationComponent } from './stack-visualization/stack-visualization.component';
import { VisualizationComponent } from './visualization/visualization.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },  // Redirect to home page
  { path: 'home', component: HomeComponent },  // Home page route
  { path: 'conversion-tool', component: ConversionToolComponent },  // Conversion tool route
  { path: 'history', component: HistoryComponent },  // History page route
  { path: 'queue-visualization', component: QueueVisualizationComponent },  // Queue visualization route
  { path: 'stack-visualization', component: StackVisualizationComponent },  // Stack visualization route
  { path: 'visualization', component: VisualizationComponent },  // Visualization page route
  { path: '**', redirectTo: '/home' }  // Fallback route, redirect to home if no match
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
