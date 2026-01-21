import { Component } from '@angular/core';
import { ChatService } from '@app/_services/chat.service';
import { first } from 'rxjs/operators';

@Component({
    selector: 'app-chat-widget',
    templateUrl: './chat-widget.component.html',
    styleUrls: ['./chat-widget.component.less']
})
export class ChatWidgetComponent {
    isOpen = false;
    loading = false;
    userMessage = '';
    messages: { text: string; from: 'user' | 'bot' }[] = [
        { text: 'Hello! How can I help you today?', from: 'bot' }
    ];

    constructor(private chatService: ChatService) { }

    toggleChat() {
        this.isOpen = !this.isOpen;
    }

    sendMessage() {
        if (!this.userMessage.trim()) return;

        // Add user message
        const msg = this.userMessage;
        this.messages.push({ text: msg, from: 'user' });
        this.userMessage = '';
        this.loading = true;

        // Call API
        this.chatService.sendMessage(msg)
            .pipe(first())
            .subscribe({
                next: (res) => {
                    this.messages.push({ text: res.reply, from: 'bot' });
                    this.loading = false;
                },
                error: () => {
                    this.messages.push({ text: 'Sorry, I encountered an error.', from: 'bot' });
                    this.loading = false;
                }
            });
    }
}