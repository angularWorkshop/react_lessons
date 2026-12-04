import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { Profiler } from 'react';

import { App } from '../../src/App';
import { FilterBar } from '../../src/components/filter-bar';
import { TaskStats } from '../../src/components/task-stats';
import { selectVisibleTasks, useTaskStore } from '../../src/store/task-store';

beforeEach(() => {
  act(() => {
    useTaskStore.setState(useTaskStore.getInitialState(), true);
  });
});

const store = () => useTaskStore.getState();

describe('Zustand 1 — actions', () => {
  it('adds trimmed tasks and ignores empty titles', () => {
    act(() => {
      store().addTask('  Learn Zustand ');
      store().addTask('   ');
    });

    expect(store().tasks).toEqual([{ id: 1, title: 'Learn Zustand', done: false }]);
  });

  it('toggles a task without mutating the old array', () => {
    act(() => store().addTask('A'));
    const before = store().tasks;

    act(() => store().toggleTask(1));

    expect(store().tasks[0]!.done).toBe(true);
    expect(before[0]!.done).toBe(false);
  });

  it('selects visible tasks by filter', () => {
    act(() => {
      store().addTask('A');
      store().addTask('B');
      store().toggleTask(2);
      store().setFilter('done');
    });

    expect(selectVisibleTasks(store()).map((task) => task.title)).toEqual(['B']);
    act(() => store().setFilter('active'));
    expect(selectVisibleTasks(store()).map((task) => task.title)).toEqual(['A']);
  });
});

describe('Zustand 1 — UI', () => {
  it('adds, toggles and filters tasks', () => {
    render(<App />);

    for (const title of ['Write tests', 'Ship it']) {
      fireEvent.change(screen.getByRole('textbox', { name: 'Task title' }), { target: { value: title } });
      fireEvent.click(screen.getByRole('button', { name: 'Add task' }));
    }
    fireEvent.click(screen.getByRole('checkbox', { name: 'Write tests' }));

    expect(screen.getByText('Done: 1 / 2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'active' }));
    expect(screen.queryByText('Write tests')).not.toBeInTheDocument();
    expect(screen.getByText('Ship it')).toBeInTheDocument();
  });
});

describe('Zustand 1 — render isolation', () => {
  it('FilterBar does not re-render when tasks change', () => {
    const onRender = vi.fn();
    render(
      <Profiler id="filter" onRender={onRender}>
        <FilterBar />
      </Profiler>,
    );
    const mounted = onRender.mock.calls.length;

    act(() => useTaskStore.setState({ tasks: [{ id: 1, title: 'Something new', done: false }] }));

    expect(onRender).toHaveBeenCalledTimes(mounted);
  });

  it('TaskStats does not re-render when the filter changes', () => {
    const onRender = vi.fn();
    render(
      <Profiler id="stats" onRender={onRender}>
        <TaskStats />
      </Profiler>,
    );
    const mounted = onRender.mock.calls.length;

    act(() => useTaskStore.setState({ filter: 'done' }));
    expect(onRender).toHaveBeenCalledTimes(mounted);

    act(() => useTaskStore.setState({ tasks: [{ id: 1, title: 'Counted', done: false }] }));
    expect(screen.getByText('Done: 0 / 1')).toBeInTheDocument();
  });
});

describe('Zustand 1 — source checks', () => {
  const statsSource = readFileSync(resolve(process.cwd(), 'src/components/task-stats.tsx'), 'utf8');

  it('uses useShallow from zustand/react/shallow', () => {
    expect(statsSource).toMatch(/import\s*\{\s*useShallow\s*\}\s*from\s*['"]zustand\/react\/shallow['"]/);
    expect(statsSource).toMatch(/useShallow\(/);
  });
});
