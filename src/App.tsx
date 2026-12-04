import type { ReactElement } from 'react';

import { counterStore, increment, resetCounter, setStep } from './counter-store';
import { useStore } from './lib/use-store';

const STEPS = [1, 5, 10];

export function CounterValue(): ReactElement {
  const count = useStore(counterStore, (state) => state.count);
  return <p>Count: {count}</p>;
}

export function StepPicker(): ReactElement {
  const step = useStore(counterStore, (state) => state.step);

  return (
    <div className="row" role="group" aria-label="Step">
      {STEPS.map((value) => (
        <button key={value} type="button" aria-pressed={step === value} onClick={() => setStep(value)}>
          Step {value}
        </button>
      ))}
    </div>
  );
}

export function App(): ReactElement {
  return (
    <main className="page">
      <h1>External store</h1>
      <CounterValue />
      <StepPicker />
      <div className="row">
        <button type="button" onClick={increment}>
          Increment
        </button>
        <button type="button" onClick={resetCounter}>
          Reset
        </button>
      </div>
    </main>
  );
}
