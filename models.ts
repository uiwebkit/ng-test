export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}


export interface Chat {
  id: number;
  title: string;
  messages: ChatMessage[];
}
