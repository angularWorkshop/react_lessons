import { fireEvent, render, screen, within } from '@testing-library/react';
import { createStore, Provider } from 'jotai';

import { App, Converter } from '../../src/App';
import { averageAtom, celsiusAtom, fahrenheitAtom, readingsAtom, saveReadingAtom } from '../../src/atoms';

describe('Jotai 1 — atoms without React', () => {
  it('derives Fahrenheit from Celsius', () => {
    const store = createStore();

    expect(store.get(fahrenheitAtom)).toBe(68);
    store.set(celsiusAtom, 100);
    expect(store.get(fahrenheitAtom)).toBe(212);
  });

  it('writing Fahrenheit updates Celsius', () => {
    const store = createStore();

    store.set(fahrenheitAtom, 32);

    expect(store.get(celsiusAtom)).toBe(0);
  });

  it('saveReading appends the current Celsius value', () => {
    const store = createStore();

    store.set(saveReadingAtom);
    store.set(celsiusAtom, 30);
    store.set(saveReadingAtom);

    expect(store.get(readingsAtom)).toEqual([20, 30]);
  });

  it('average is null for no readings and the mean otherwise', () => {
    const store = createStore();
    expect(store.get(averageAtom)).toBeNull();

    store.set(readingsAtom, [10, 20, 40]);

    expect(store.get(averageAtom)).toBeCloseTo(23.33, 1);
  });
});

describe('Jotai 1 — UI', () => {
  it('keeps both inputs in sync', () => {
    render(<App />);

    fireEvent.change(screen.getByRole('spinbutton', { name: 'Celsius' }), { target: { value: '100' } });
    expect(screen.getByRole('spinbutton', { name: 'Fahrenheit' })).toHaveValue(212);

    fireEvent.change(screen.getByRole('spinbutton', { name: 'Fahrenheit' }), { target: { value: '50' } });
    expect(screen.getByRole('spinbutton', { name: 'Celsius' })).toHaveValue(10);
  });

  it('shows the average of saved readings', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Save reading' }));
    fireEvent.change(screen.getByRole('spinbutton', { name: 'Celsius' }), { target: { value: '30' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save reading' }));

    expect(screen.getByText('Readings: 2')).toBeInTheDocument();
    expect(screen.getByText('Average: 25.0 °C')).toBeInTheDocument();
  });

  it('each Provider has its own values', () => {
    render(
      <>
        <div data-testid="first">
          <Provider>
            <Converter />
          </Provider>
        </div>
        <div data-testid="second">
          <Provider>
            <Converter />
          </Provider>
        </div>
      </>,
    );
    const first = within(screen.getByTestId('first'));
    const second = within(screen.getByTestId('second'));

    fireEvent.change(first.getByRole('spinbutton', { name: 'Celsius' }), { target: { value: '0' } });

    expect(first.getByRole('spinbutton', { name: 'Fahrenheit' })).toHaveValue(32);
    expect(second.getByRole('spinbutton', { name: 'Fahrenheit' })).toHaveValue(68);
  });
});
