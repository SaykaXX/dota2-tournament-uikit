import React from 'react';
import cn from 'classnames';
import styles from './Text.module.css';

type TextTag = 'h1' | 'h2' | 'h3' | 'p' | 'span';

interface TextProps {
  as?: TextTag;
  variant?: 'title' | 'subtitle' | 'body' | 'caption';
  weight?: 'regular' | 'medium' | 'bold';
  className?: string;
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({
  as: Component = 'p',
  variant = 'body',
  weight = 'regular',
  className,
  children,
}) => {
  return (
    <Component className={cn(styles.text, styles[variant], styles[weight], className)}>
      {children}
    </Component>
  );
};
