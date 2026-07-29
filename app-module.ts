import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { App } from './app';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { Sidebar } from './sidebar';
import { Chat } from './chat';
import { MockChatService } from './mock-chat.service';

@NgModule({
  declarations: [App, Sidebar, Chat],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), MockChatService],
  bootstrap: [App],
})
export class AppModule {}
