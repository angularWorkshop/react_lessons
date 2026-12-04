import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { act, fireEvent, render, screen } from '@testing-library/react';
import { Profiler, type ReactElement } from 'react';

import { App } from '../../src/App';
import { counterStore, INITIAL_COUNTER } from '../../src/counter-store';
import { createStore } from '../../src/lib/create-store';
import { useStore } from '../../src/lib/use-store';

beforeEach(() => {
  act(() => {
    counterStore.setState(INITIAL_COUNTER);
  });
});

describe('State map 2 — createStore', () => {
  it('merges an object patch into a new state object', () => {
    const store = createStore({ a: 1, b: 'x' });
    const before = store.getState();

    store.setState({ a: 2 });

    expect(store.getState()).toEqual({ a: 2, b: 'x' });
    expect(store.getState()).not.toBe(before);
  });

  it('accepts an updater function', () => {
    const store = createStore({ count: 1 });

    store.setState((state) => ({ count: state.count + 10 }));

    expect(store.getState().count).toBe(11);
  });

  it('notifies subscribers and stops after unsubscribe', () => {
    const store = createStore({ count: 0 });
    const listener = vi.fn();

    const unsubscribe = store.subscribe(listener);
    store.setState({ count: 1 });
    unsubscribe();
    store.setState({ count: 2 });

    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('does not notify when nothing changed', () => {
    const store = createStore({ count: 0 });
    const listener = vi.fn();
    store.subscribe(listener);

    store.setState({ count: 0 });

    expect(listener).not.toHaveBeenCalled();
  });
});

describe('State map 2 — useStore', () => {
  it('updates the UI after an action', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Increment' }));

    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });

  it('shares one store between components', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Step 5' }));
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }));
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }));

    expect(screen.getByText('Count: 10')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Step 5' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('re-renders a component only when its selected value changes', () => {
    const onRender = vi.fn();

    function StepOnly(): ReactElement {
      const step = useStore(counterStore, (state) => state.step);
      return <span>step={step}</span>;
    }

    render(
      <Profiler id="step" onRender={onRender}>
        <StepOnly />
      </Profiler>,
    );
    const rendersAfterMount = onRender.mock.calls.length;

    act(() => counterStore.setState({ count: 42 }));
    expect(onRender).toHaveBeenCalledTimes(rendersAfterMount);

    act(() => counterStore.setState({ step: 10 }));
    expect(screen.getByText('step=10')).toBeInTheDocument();
  });
});

describe('State map 2 — source checks', () => {
  const hookSource = readFileSync(resolve(process.cwd(), 'src/lib/use-store.ts'), 'utf8');

  it('uses useSyncExternalStore', () => {
    expect(hookSource).toMatch(/useSyncExternalStore\(/);
  });
});
