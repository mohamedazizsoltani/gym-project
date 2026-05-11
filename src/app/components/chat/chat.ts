import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.css']
})
export class ChatComponent implements OnInit {

  activeCoach: any = null;
  userMessage = '';
  messages: any[] = [];

  allCoaches = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const coachName = params['coach'];
      if (coachName) {
        this.activeCoach = { name: coachName };
        this.messages = [{
          sender: coachName,
          text: `Hello 👋 I am ${coachName}. How can I help you today?`
        }];
      }
    });
  }

  sendMessage() {
    if (!this.userMessage.trim()) return;

    this.messages.push({ sender: 'You', text: this.userMessage });

    this.messages.push({
      sender: this.activeCoach.name,
      text: "Great 💪 Let's work on your goals step by step!"
    });

    this.userMessage = '';
  }

  closeChat() {
    this.activeCoach = null;
    this.messages = [];
  }
}