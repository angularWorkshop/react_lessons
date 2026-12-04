import { Provider, useAtom, useAtomValue, useSetAtom } from 'jotai';
import type { ReactElement } from 'react';

import { averageAtom, celsiusAtom, fahrenheitAtom, readingsAtom, saveReadingAtom } from './atoms';

function round(value: number): number {
  return Math.round(value * 10) / 10;
}

export function Converter(): ReactElement {
  const [celsius, setCelsius] = useAtom(celsiusAtom);
  const [fahrenheit, setFahrenheit] = useAtom(fahrenheitAtom);
  const saveReading = useSetAtom(saveReadingAtom);
  const readings = useAtomValue(readingsAtom);
  const average = useAtomValue(averageAtom);

  return (
    <section>
      <div className="row">
        <label>
          Celsius{' '}
          <input type="number" value={round(celsius)} onChange={(event) => setCelsius(Number(event.target.value))} />
        </label>
        <label>
          Fahrenheit{' '}
          <input
            type="number"
            value={round(fahrenheit)}
            onChange={(event) => setFahrenheit(Number(event.target.value))}
          />
        </label>
        <button type="button" onClick={saveReading}>
          Save reading
        </button>
      </div>
      <p>Readings: {readings.length}</p>
      <p>{average === null ? 'No readings yet' : `Average: ${average.toFixed(1)} °C`}</p>
    </section>
  );
}

export function App(): ReactElement {
  return (
    <Provider>
      <main className="page">
        <h1>Jotai converter</h1>
        <Converter />
      </main>
    </Provider>
  );
}
