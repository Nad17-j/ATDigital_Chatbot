// chatbot1-frontend/src/app/app.routes.server.ts

import { Routes } from '@angular/router';
//import { ServerRenderMode } from '@angular/ssr';
import { ChatbotComponent } from './chatbot/chatbot';


export const serverRoutes: Routes = [
  {
    path: 'chatbot',
    component: ChatbotComponent
  },
  {
    path: '',
    redirectTo: 'chatbot',
    pathMatch: 'full',
    
  }
];
