import { ChatMessage } from './models';
import { Component, EventEmitter, Input, Output } from '@angular/core';


@Component({
  selector: 'app-chat',
  standalone: false,
  template: `
    <div class="chat-container" [class.empty]="messages.length === 0">
      <div *ngIf="messages.length > 0" class="messages">
        <div
          *ngFor="let msg of messages"
          class="message"
          [class.user]="msg.sender === 'user'"
          [class.bot]="msg.sender === 'bot'"
        >
          <div class="bubble">{{ msg.text }}</div>
        </div>
      </div>
      <div class="input-area">
        <textarea
          [(ngModel)]="newMessage"
          rows="1"
          placeholder="Type a message..."
          (keydown)="onKeydown($event)"
        ></textarea>
        <button (click)="onSend()">Send</button>
      </div>
    </div>
  `,
  styles: [
    `
      .chat-container {
        display: flex;
        flex-direction: column;
        height: 100vh;
        background: #0d0d0d;
        color: #ececec;
      }
      .chat-container.empty {
        justify-content: center;
      }
      .messages {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .message {
        display: flex;
      }
      .message.user {
        justify-content: flex-end;
      }
      .message.bot {
        justify-content: flex-start;
      }
      .bubble {
        padding: 10px 14px;
        border-radius: 12px;
        max-width: 70%;
        word-break: break-word;
        font-size: 14px;
        line-height: 1.4;
      }
      .user .bubble {
        background: #2563eb;
        color: #ffffff;
      }
      .bot .bubble {
        background: #262626;
        color: #ececec;
        border: 1px solid #333333;
      }
      .input-area {
        padding: 12px 16px;
        border-top: 1px solid #2a2a2a;
        display: flex;
        gap: 10px;
        align-items: flex-end;
      }
      textarea {
        flex: 1;
        background: #262626;
        color: #ececec;
        border: 1px solid #333333;
        border-radius: 8px;
        padding: 10px;
        resize: none;
        outline: none;
        font-family: inherit;
        font-size: 14px;
        line-height: 1.4;
        min-height: 40px;
        max-height: 120px;
      }
      button {
        background: #2563eb;
        color: #ffffff;
        border: none;
        border-radius: 8px;
        padding: 10px 18px;
        cursor: pointer;
        font-size: 14px;
      }
      button:hover {
        background: #1d4ed8;
      }
    `
  ]
})
export class Chat {
  @Input() messages: ChatMessage[] = [];
  @Output() sendMessage = new EventEmitter<string>();
  newMessage: string = '';

  onSend(): void {
    const text = this.newMessage.trim();
    if (text) {
      this.sendMessage.emit(text);
      this.newMessage = '';
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.onSend();
    }
  }
}
