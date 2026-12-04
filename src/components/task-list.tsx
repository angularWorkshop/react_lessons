import { useState, type FormEvent, type ReactElement } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { selectVisibleTasks, useTaskStore } from '../store/task-store';

export function TaskList(): ReactElement {
  const [draft, setDraft] = useState('');
  const visible = useTaskStore(useShallow(selectVisibleTasks));
  const addTask = useTaskStore((state) => state.addTask);
  const toggleTask = useTaskStore((state) => state.toggleTask);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    addTask(draft);
    setDraft('');
  }

  return (
    <section>
      <form className="row" onSubmit={handleSubmit}>
        <input aria-label="Task title" value={draft} onChange={(event) => setDraft(event.target.value)} />
        <button type="submit">Add task</button>
      </form>
      <ul aria-label="Tasks">
        {visible.map((task) => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
              {task.title}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
