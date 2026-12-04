import { useState, type FormEvent, type ReactElement } from 'react';

import { INITIAL_MESSAGES, sendMessage, type Message } from './api/messages';

export function Chat(): ReactElement {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [error, _setError] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  // TODO: const [optimisticMessages, addOptimisticMessage] = useOptimistic(messages, (current, text: string) => ...)
  // The reducer adds { id: `pending-...`, text, pending: true }. Render optimisticMessages below.

  // TODO: turn this into `async function sendAction(formData: FormData)` and pass it to <form action={...}>:
  //   1. read and trim formData.get('text'); ignore empty text
  //   2. addOptimisticMessage(text) BEFORE awaiting the server
  //   3. on success add the saved message to `messages` (inside startTransition)
  //   4. on failure set `Could not send: <error.message>`
  // With a form action the uncontrolled input is cleared by React, so `draft` state is not needed.
  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const saved = await sendMessage(text); // the user waits 150 ms and sees nothing
    setMessages((current) => [...current, saved]);
    setDraft('');
  }

  return (
    <section>
      <ul aria-label="Messages">
        {messages.map((message) => (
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

      <form className="row" onSubmit={(event) => void handleSubmit(event)}>
        <input
          name="text"
          aria-label="Message"
          autoComplete="off"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </section>
  );
}
