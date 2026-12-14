import React from 'react';
import cn from 'classnames';
import styles from './Slider.module.css';

interface SliderProps<T> {
  items: T[];
  activeIndex: number;
  itemWidth: number;
  visibleCount?: number;
  overscan?: number;
  onChangeIndex: (newIndex: number) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
}

export function Slider<T>({
  items,
  activeIndex,
  itemWidth,
  visibleCount = 3,
  overscan = 1,
  onChangeIndex,
  renderItem,
  className,
}: SliderProps<T>) {
  const maxIndex = Math.max(0, items.length - visibleCount);
  const safeIndex = Math.min(Math.max(0, activeIndex), maxIndex);

  const startIndex = Math.max(0, safeIndex - overscan);
  const endIndex = Math.min(items.length, safeIndex + visibleCount + overscan);

  const visibleItems = items.slice(startIndex, endIndex);
  const paddingLeft = startIndex * itemWidth;
  const paddingRight = Math.max(0, items.length - endIndex) * itemWidth;

  const canPrev = safeIndex > 0;
  const canNext = safeIndex < maxIndex;

  return (
    <div className={cn(styles.slider, className)}>
      <button
        type="button"
        disabled={!canPrev}
        onClick={() => onChangeIndex(Math.max(0, safeIndex - 1))}
        className={styles.navBtn}
      >
        ←
      </button>

      <div
        className={styles.viewport}
        style={{ width: Math.min(items.length, visibleCount) * itemWidth }}
      >
        <div
          className={styles.virtualWindow}
          style={{
            display: 'flex',
            paddingLeft,
            paddingRight,
            transform: `translateX(-${safeIndex * itemWidth}px)`,
            transition: 'transform 0.3s ease',
          }}
        >
          {visibleItems.map((item, idx) => {
            const realIndex = startIndex + idx;
            return (
              <div
                key={realIndex}
                className={styles.slide}
                style={{ width: itemWidth, flexShrink: 0 }}
              >
                {renderItem(item, realIndex)}
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        disabled={!canNext}
        onClick={() => onChangeIndex(Math.min(maxIndex, safeIndex + 1))}
        className={styles.navBtn}
      >
        →
      </button>
    </div>
  );
}
