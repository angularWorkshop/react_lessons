import type { ComponentPropsWithoutRef, ReactElement } from 'react';

type ButtonAsAnchorProps = {
  as: 'a';
  label: string;
  href: string;
  type?: never;
} & Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'href'>;

type ButtonAsNativeProps = {
  as?: 'button';
  label: string;
  href?: never;
} & Omit<ComponentPropsWithoutRef<'button'>, 'children'>;

type ButtonAsDivProps = {
  as: 'div';
  label: string;
  href?: never;
  type?: never;
} & Omit<ComponentPropsWithoutRef<'div'>, 'children'>;

type ButtonProps = ButtonAsAnchorProps | ButtonAsNativeProps | ButtonAsDivProps;

export function Button(props: ButtonProps): ReactElement {
  if (props.as === 'a') {
    const { as: _as, label, ...anchorProps } = props;

    return (
      <a {...anchorProps} className="poly-button poly-button--link">
        {label}
      </a>
    );
  }

  if (props.as === 'div') {
    const { as: _as, label, ...divProps } = props;

    return (
      <div {...divProps} className="poly-button poly-button--ghost">
        {label}
      </div>
    );
  }

  const { as: _as, label, type = 'button', ...buttonProps } = props;

  return (
    <button {...buttonProps} className="poly-button poly-button--primary" type={type}>
      {label}
    </button>
  );
}
