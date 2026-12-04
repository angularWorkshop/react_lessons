export interface Message {
  id: string;
  text: string;
  pending?: boolean;
}

export const INITIAL_MESSAGES: Message[] = [
  { id: 'm1', text: 'Hi! How is the course going?' },
  { id: 'm2', text: 'Almost done with state management' },
];

let nextId = 3;

// A slow, sometimes failing "server".
export async function sendMessage(text: string): Promise<Message> {
  await new Promise((resolve) => setTimeout(resolve, 150));
  if (text.toLowerCase().includes('fail')) {
    throw new Error('server is unavailable');
  }
  return { id: `m${nextId++}`, text };
}
