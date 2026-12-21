export function captureReadingPosition() {
  const { scrollY } = window;
  const focus = document.activeElement;

  return function isUnchanged() {
    const active = document.activeElement;
    const lostFocusOnDisable =
      active === document.body && focus?.matches(':disabled') === true;
    return (
      window.scrollY === scrollY && (active === focus || lostFocusOnDisable)
    );
  };
}
