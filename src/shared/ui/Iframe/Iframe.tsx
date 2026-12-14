import React from 'react';
import cn from 'classnames';
import styles from './Iframe.module.css';

interface IframeProps extends React.IframeHTMLAttributes<HTMLIFrameElement> {
  src: string;
  title: string;
  aspectRatio?: '16/9' | '4/3' | '1/1' | 'auto';
}

export const Iframe: React.FC<IframeProps> = ({
  src,
  title,
  aspectRatio = '16/9',
  className,
  style,
  ...props
}) => {
  return (
    <div
      className={cn(styles.container, className)}
      style={{
        aspectRatio: style?.height ? 'auto' : aspectRatio,
        ...style,
      }}
    >
      <iframe
        src={src}
        title={title}
        className={styles.iframe}
        loading="lazy"
        {...props}
      />
    </div>
  );
};
