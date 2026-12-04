import { useState, type FormEvent, type ReactElement } from 'react';

import { authHeaders, handleUnauthorized } from './api/client';
import { useAppStore } from './store/app-store';

const PRODUCTS = ['keyboard', 'mouse', 'monitor'];

function LoginForm(): ReactElement {
  const [name, setName] = useState('');
  const login = useAppStore((state) => state.login);

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (name.trim()) login(name.trim());
  }

  return (
    <form className="row" onSubmit={handleSubmit}>
      <input aria-label="Name" value={name} onChange={(event) => setName(event.target.value)} />
      <button type="submit">Sign in</button>
    </form>
  );
}

function Shop(): ReactElement {
  const userName = useAppStore((state) => state.user?.name);
  const cartSize = useAppStore((state) => state.cartIds.length);
  const addToCart = useAppStore((state) => state.addToCart);
  const logout = useAppStore((state) => state.logout);

  return (
    <section>
      <p>Signed in as {userName}</p>
      <div className="row">
        {PRODUCTS.map((product) => (
          <button key={product} type="button" onClick={() => addToCart(product)}>
            Add {product}
          </button>
        ))}
      </div>
      <p>Cart: {cartSize}</p>
      <p className="muted">Headers: {JSON.stringify(authHeaders())}</p>
      <div className="row">
        <button type="button" onClick={() => handleUnauthorized(401)}>
          Simulate 401
        </button>
        <button type="button" onClick={logout}>
          Sign out
        </button>
      </div>
    </section>
  );
}

export function App(): ReactElement {
  const isSignedIn = useAppStore((state) => state.user !== null);

  return (
    <main className="page">
      <h1>Zustand slices</h1>
      {isSignedIn ? <Shop /> : <LoginForm />}
    </main>
  );
}
