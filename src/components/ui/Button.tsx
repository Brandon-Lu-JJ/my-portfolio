import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type Variant = 'primary' | 'accent' | 'outline' | 'ghost';

interface BaseProps {
  variant?: Variant;
  size?: 'sm' | 'md';
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type LinkProps = BaseProps & { href: string; external?: boolean };
type NativeButtonProps = BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>;

export function Button(props: LinkProps | NativeButtonProps) {
  const { variant = 'primary', size = 'md', icon, children, className } = props;
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{children}</span>
    </>
  );

  if ('href' in props) {
    const externalProps = props.external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={props.href} className={classes} {...externalProps}>
        {content}
      </a>
    );
  }

  const {
    variant: _variant,
    size: _size,
    icon: _icon,
    children: _children,
    className: _className,
    type = 'button',
    ...rest
  } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
