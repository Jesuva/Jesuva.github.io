import { useReveal } from '../hooks/useReveal';

/**
 * Viewport-triggered entrance. `enter` picks a non-traditional arrival grammar:
 * mask | unfold | wipe-x | wipe-y | zoom | slide-left | slide-right | fan | rise | curtain
 *
 * Use `type` only for native button/input type — it is NOT the animation name.
 */
export default function Enter({
  as: Tag = 'div',
  enter = 'rise',
  delay = 0,
  className = '',
  children,
  style,
  ...rest
}) {
  const [ref, visible] = useReveal();

  return (
    <Tag
      ref={ref}
      data-enter={enter}
      data-visible={visible ? 'true' : 'false'}
      className={className}
      style={{ '--enter-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
