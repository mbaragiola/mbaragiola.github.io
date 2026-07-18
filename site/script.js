const threadCopy = {
  all: "Showing all threads. The useful work is usually between categories.",
  software: "Open source, Django, agentic tooling, and systems that make the next good decision easier.",
  food: "Local production, insect protein, free-range eggs, and business ideas that respect the living world.",
  practice: "Calisthenics, attention, spirituality, and the slow work of becoming more capable."
};

document.querySelectorAll('.thread').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.thread').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    document.querySelector('#thread-output').textContent = threadCopy[button.dataset.thread];
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
