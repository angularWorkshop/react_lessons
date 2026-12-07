import type { Key, ReactElement, ReactNode } from 'react';

interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  keyExtractor?: (item: T) => string;
}

function getDefaultKey(item: unknown, index: number): Key {
  // Strings and numbers can be keys themselves; for anything else fall back to the position.
  return typeof item === 'string' || typeof item === 'number' ? item : index;
}

export function List<T>({ items, renderItem, keyExtractor }: ListProps<T>): ReactElement {
  return (
    <ul className="generic-list">
      {items.map((item, index) => (
        <li
          key={keyExtractor ? keyExtractor(item) : getDefaultKey(item, index)}
          className="generic-list__item"
        >
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}
