import { useEffect, useState, type ReactElement } from 'react';

import { createFakeSocket } from './socket';

const SOCKET_URLS = ['wss://alpha.edutec.dev', 'wss://beta.edutec.dev'] as const;

// The same text can show up many times (every ping looks alike),
// so each list entry gets its own id to use as the key.
interface LogEntry {
  id: number;
  text: string;
}

let nextEntryId = 0;

function createEntry(text: string): LogEntry {
  nextEntryId += 1;
  return { id: nextEntryId, text };
}

export function App(): ReactElement {
  const [selectedUrl, setSelectedUrl] =
    useState<(typeof SOCKET_URLS)[number]>('wss://alpha.edutec.dev');
  const [messages, setMessages] = useState<LogEntry[]>([]);
  const [events, setEvents] = useState<LogEntry[]>([]);

  useEffect(() => {
    const connection = createFakeSocket(selectedUrl, {
      onMessage: (message) => {
        const messageEntry = createEntry(message);
        setMessages((currentMessages) => [messageEntry, ...currentMessages].slice(0, 4));
      },
    });

    const connectEntry = createEntry(`connect:${selectedUrl}`);
    setEvents((currentEvents) => [connectEntry, ...currentEvents].slice(0, 6));

    return () => {
      connection.disconnect();
      const disconnectEntry = createEntry(`disconnect:${selectedUrl}`);
      setEvents((currentEvents) => [disconnectEntry, ...currentEvents].slice(0, 6));
    };
  }, [selectedUrl]);

  return (
    <main className="app-shell">
      <div className="hero-card socket-shell">
        <p className="eyebrow">Topic 7.2</p>
        <h1>WebSocket subscription</h1>
        <p className="description">
          Simulate a socket connection and keep the effect lifecycle under control.
        </p>

        <label className="field field--compact">
          <span>Socket URL</span>
          <select
            aria-label="Socket URL"
            value={selectedUrl}
            onChange={(event) =>
              setSelectedUrl(event.target.value as (typeof SOCKET_URLS)[number])
            }
          >
            {SOCKET_URLS.map((url) => (
              <option key={url} value={url}>
                {url}
              </option>
            ))}
          </select>
        </label>

        <div className="socket-grid">
          <section className="socket-card" aria-label="Messages">
            <h2>Messages</h2>
            <ul>
              {messages.length === 0 ? (
                <li>No messages yet.</li>
              ) : (
                messages.map((message) => <li key={message.id}>{message.text}</li>)
              )}
            </ul>
          </section>

          <section className="socket-card" aria-label="Lifecycle log">
            <h2>Lifecycle log</h2>
            <ul>
              {events.length === 0 ? (
                <li>No events yet.</li>
              ) : (
                events.map((event) => <li key={event.id}>{event.text}</li>)
              )}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
