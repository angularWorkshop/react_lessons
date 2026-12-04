import { startTransition, useOptimistic, useState, type ReactElement } from 'react';

import { INITIAL_MESSAGES, sendMessage, type Message } from './api/messages';

export function Chat(): ReactElement {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [error, setError] = useState<string | null>(null);

  // While an action runs, `optimisticMessages` = messages + pending ones.
  // When the action ends, React drops the optimistic layer and shows the real `messages`.
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(messages, (current, text: string) => [
    ...current,
    { id: `pending-${current.length}`, text, pending: true },
  ]);

  async function sendAction(formData: FormData): Promise<void> {
    const text = String(formData.get('text') ?? '').trim();
    if (!text) return;

    setError(null);
    addOptimisticMessage(text);

    try {
      const saved = await sendMessage(text);
      startTransition(() => setMessages((current) => [...current, saved]));
    } catch (reason) {
      // Nothing to roll back by hand: the optimistic message disappears when the action ends.
      setError(`Could not send: ${(reason as Error).message}`);
    }
  }

  return (
    <section>
      <ul aria-label="Messages">
        {optimisticMessages.map((message) => (
          <li key={message.id}>
            {message.text}
            {message.pending ? <span className="muted"> Sending…</span> : null}
          </li>
        ))}
      </ul>

      {error ? (
        <p role="alert" className="error">
          {error}
        </p>
      ) : null}

      {/* A form action resets uncontrolled inputs after it finishes. */}
      <form className="row" action={sendAction}>
        <input name="text" aria-label="Message" autoComplete="off" />
        <button type="submit">Send</button>
      </form>
    </section>
  );
}
