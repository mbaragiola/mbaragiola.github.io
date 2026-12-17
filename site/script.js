const threadCopy = {
  all: "Software, ethical food ventures, calisthenics and spirituality.",
  software: "I contribute to Django and Linux, work on MCP tools and study AI answer consistency. I build Turnate, an agent-first and WhatsApp-first POS for Argentine shops.",
  food: "I’m exploring ethical food ventures in Santa Fe, from insect protein and free-range eggs to resilient local production.",
  practice: "Calisthenics and spirituality as practical ways to pay attention."
};

const threads = document.querySelectorAll('.thread');
threads.forEach((button) => {
  button.addEventListener('click', () => {
    threads.forEach((item) => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    document.querySelector('#thread-output').textContent = threadCopy[button.dataset.thread];
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
