import type { ReactElement } from 'react';

import { Chat } from './Chat';

export function App(): ReactElement {
  return (
    <main className="page">
      <h1>Optimistic chat</h1>
      <Chat />
    </main>
  );
}
