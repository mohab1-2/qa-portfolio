const backLink = document.querySelector('[data-back-to-portfolio]');
if (backLink) {
  backLink.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const destination = new URL(backLink.getAttribute('href'), location.href);
    const referrer = document.referrer ? new URL(document.referrer) : null;
    if (referrer && referrer.origin === destination.origin && referrer.pathname === destination.pathname && history.length > 1) {
      event.preventDefault();
      history.back();
    }
  });
}
