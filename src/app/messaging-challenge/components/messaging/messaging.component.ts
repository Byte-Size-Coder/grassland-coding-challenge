import { Component } from '@angular/core';
import { Message } from '../../models/message';
import { MessagingService } from '../../services/messaging.service';
import { TextMessage } from '../../models/text-message';
import { ImageMessage } from '../../models/image-message';


@Component({
  selector: 'app-messaging',
  templateUrl: './messaging.component.html',
  styleUrls: ['./messaging.component.scss']
})
export class MessagingComponent {

  messages: Message[] = [];

  constructor(private messagingService: MessagingService) {
    this.messagingService.messages$.subscribe(msgs => this.messages = msgs);
  }

   isTextMessage(message: any): boolean {
    return message instanceof TextMessage;
  }

  isImageMessage(message: any): boolean {
    return message instanceof ImageMessage;
  }

}
