import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { act, render, screen, waitFor } from '@testing-library/react';
import type { ReactElement } from 'react';

import { App } from '../../src/App';
import { type InfiniteScrollPage, useInfiniteScroll } from '../../src/hooks/useInfiniteScroll';

class IntersectionObserverMock {
  public static instances: IntersectionObserverMock[] = [];
  // Like a real observer: when the sentinel is on screen, observe() delivers
  // a first entry with isIntersecting: true right after subscribing.
  public static sentinelVisible = false;

  public readonly observe = vi.fn(() => {
    if (IntersectionObserverMock.sentinelVisible) {
      queueMicrotask(() => {
        if (!this.disconnected) {
          act(() => {
            this.trigger(true);
          });
        }
      });
    }
  });

  public readonly disconnect = vi.fn(() => {
    this.disconnected = true;
  });

  private disconnected = false;

  public constructor(
    private readonly callback: IntersectionObserverCallback,
  ) {
    IntersectionObserverMock.instances.push(this);
  }

  public unobserve(): void {}

  public trigger(isIntersecting: boolean): void {
    this.callback(
      [
        {
          isIntersecting,
          target: document.createElement('div'),
        } as unknown as IntersectionObserverEntry,
      ],
      this as unknown as IntersectionObserver,
    );
  }
}

function installIntersectionObserver(): void {
  IntersectionObserverMock.instances = [];
  IntersectionObserverMock.sentinelVisible = false;
  globalThis.IntersectionObserver = IntersectionObserverMock as unknown as typeof IntersectionObserver;
}

type Fetcher = (page: number) => Promise<InfiniteScrollPage<string>>;

function createHost(fetcher: Fetcher): () => ReactElement {
  return function Host(): ReactElement {
    const { items, hasMore, sentinelRef } = useInfiniteScroll<string>(fetcher);

    return (
      <div>
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{hasMore ? 'More pages available' : 'All pages loaded'}</p>
        <div ref={sentinelRef} data-testid="sentinel" />
      </div>
    );
  };
}

describe('Topic 22.2 runtime', () => {
  beforeEach(() => {
    installIntersectionObserver();
  });

  it('renders the infinite scroll workspace shell', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Infinite scroll workspace' })).toBeInTheDocument();
    expect(await screen.findByText('Team A shipped the dashboard header')).toBeInTheDocument();
  });

  it('loads the next page when the sentinel intersects', async () => {
    const fetcher = vi
      .fn<Fetcher>()
      .mockResolvedValueOnce({ items: ['page-1-item', 'page-1-item-2'], hasMore: true })
      .mockResolvedValueOnce({ items: ['page-2-item', 'page-2-item-2'], hasMore: false });
    const Host = createHost(fetcher);

    render(<Host />);

    expect(await screen.findByText('page-1-item')).toBeInTheDocument();
    expect(fetcher).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(IntersectionObserverMock.instances.length).toBeGreaterThan(0);
    });

    act(() => {
      IntersectionObserverMock.instances.at(-1)?.trigger(true);
    });

    expect(await screen.findByText('page-2-item')).toBeInTheDocument();
    expect(fetcher).toHaveBeenLastCalledWith(2);
    await waitFor(() => {
      expect(screen.getByText('All pages loaded')).toBeInTheDocument();
    });
  });

  it('keeps loading while the sentinel stays visible after a page arrives', async () => {
    IntersectionObserverMock.sentinelVisible = true;
    const fetcher = vi
      .fn<Fetcher>()
      .mockResolvedValueOnce({ items: ['page-1-item'], hasMore: true })
      .mockResolvedValueOnce({ items: ['page-2-item'], hasMore: true })
      .mockResolvedValueOnce({ items: ['page-3-item'], hasMore: false });
    const Host = createHost(fetcher);

    render(<Host />);

    expect(await screen.findByText('page-3-item')).toBeInTheDocument();
    expect(screen.getByText('page-1-item')).toBeInTheDocument();
    expect(screen.getByText('page-2-item')).toBeInTheDocument();
    expect(fetcher).toHaveBeenCalledTimes(3);
    expect(screen.getByText('All pages loaded')).toBeInTheDocument();
  });

  it('disconnects the observer on cleanup', async () => {
    const fetcher = vi.fn<Fetcher>().mockResolvedValue({
      items: ['page-1-item'],
      hasMore: true,
    });
    const Host = createHost(fetcher);

    const view = render(<Host />);
    await waitFor(() => {
      expect(IntersectionObserverMock.instances.length).toBeGreaterThan(0);
    });

    view.unmount();

    IntersectionObserverMock.instances.forEach((instance) => {
      expect(instance.disconnect).toHaveBeenCalled();
    });
  });
});

describe('Topic 22.2 source checks', () => {
  const hookSource = readFileSync(resolve(process.cwd(), 'src/hooks/useInfiniteScroll.ts'), 'utf8');

  it('defines a generic infinite scroll hook', () => {
    expect(hookSource).toMatch(/useInfiniteScroll<T>\(\s*fetcher: InfiniteScrollFetcher<T>\s*\)/);
  });

  it('uses IntersectionObserver and cleanup logic', () => {
    expect(hookSource).toMatch(/new IntersectionObserver/);
    expect(hookSource).toMatch(/\.disconnect\(\)/);
  });
});
