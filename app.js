for (const button of document.querySelectorAll('article button')) {
  button.onclick = () => {
    const steps = button.nextElementSibling;
    steps.hidden = !steps.hidden;
    button.textContent = steps.hidden ? 'Як готувати' : 'Згорнути кроки';
    button.setAttribute('aria-expanded', String(!steps.hidden));
  };
}
