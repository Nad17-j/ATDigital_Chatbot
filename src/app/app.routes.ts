// chatbot1-frontend/src/app/app.routes.ts

import { Routes } from '@angular/router';
import { ChatbotComponent } from './chatbot/chatbot';

export const routes: Routes = [
  {
    path: 'chatbot',
    component: ChatbotComponent
  },
  {
    path: '',
    redirectTo: 'chatbot',
    pathMatch: 'full'
  }
];