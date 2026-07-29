export class MockChatService {
  private responses: string[] = [
    'Hello! How can I help you today?',
    'That\'s an interesting question.',
    'I am a mock assistant, but I think you are doing great!',
    'Could you please elaborate on that?',
    'Here is your mock response!',
    'I understand. Let me think about it.',
    'Absolutely! Here is what I suggest.',
    'Mock data says: success!'
  ];

  getResponse(): string {
    const index = Math.floor(Math.random() * this.responses.length);
    return this.responses[index];
  }
}
