import styles from './BrandFrame.module.css';

type BrandFrameProps = {
  size?: 'small' | 'medium' | 'large';
  theme?: 'dark' | 'light';
  entrance?: 'reveal';
  className?: string;
};

export function BrandFrame({size, theme, entrance, className}: BrandFrameProps) {
  return <span
    aria-hidden="true"
    data-brand-frame
    className={[
      styles.frame,
      size && styles[size],
      theme && styles[theme],
      entrance && styles[entrance],
      className,
    ].filter(Boolean).join(' ')}
  />;
}
