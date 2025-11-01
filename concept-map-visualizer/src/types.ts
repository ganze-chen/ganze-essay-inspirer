export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

export interface KeyInsight {
  id: string;
  text: string;
}
