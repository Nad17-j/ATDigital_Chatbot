// chatbot1-frontend/src/app/chatbot/chatbot.ts
import { Component, ElementRef, ViewChild } from '@angular/core';
import { HttpClient, HttpClientModule, HttpParams } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientJsonpModule } from '@angular/common/http';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './chatbot.html',  
  styleUrls: ['./chatbot.css']
})

export class ChatbotComponent {
  inputMessage = '';
  messages: { from: 'user' | 'bot'; text: string }[] = [];
  loading = false;

  @ViewChild('messagesContainer') messagesContainer!: ElementRef;

  apiUrl = 'http://127.0.0.1:8000/ask';

  constructor(private http: HttpClient) {}

  sendMessage() {
    const question = this.inputMessage.trim();
    if (!question) return;

    // Add user message
    this.messages.push({ from: 'user', text: question });
    this.inputMessage = '';
    this.loading = true;

    const params = new HttpParams().set('question', question);
    this.http.get<any>(this.apiUrl, { params }).subscribe(
      res => {
        this.messages.push({
          from: 'bot',
          text: `${res.answer}\n\nSource: ${res.page} (${res.url})`
        });
        this.loading = false;
        this.scrollToBottom();
      },
      err => {
        this.messages.push({ from: 'bot', text: 'Error fetching answer.' });
        this.loading = false;
        this.scrollToBottom();
      }
    );
  }

  private scrollToBottom() {
    setTimeout(() => {
      if (this.messagesContainer) {
        const el = this.messagesContainer.nativeElement;
        el.scrollTop = el.scrollHeight;
      }
    }, 0);
  }
}
