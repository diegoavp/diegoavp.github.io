// Turns the header nav into a toggle menu on narrow screens.
// Without this script the button stays hidden and the links show as usual.
const button = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');

if (button && nav) {
  document.documentElement.classList.add('has-menu');

  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('menu-open', open);
  };

  button.addEventListener('click', () => {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
}
