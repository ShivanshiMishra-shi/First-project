// ============================================
// Mobile nav toggle
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ============================================
// Console signature — typed status log
// ============================================
const consoleBody = document.getElementById('consoleBody');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const lines = [
  { prompt: '$', text: 'whoami' },
  { text: 'shivanshi_mishra — CSE student' },
  { prompt: '$', text: 'cat skills.txt' },
  { text: 'C, C++, Python, MySQL' },
  { prompt: '$', text: 'status --current' },
  { text: 'learning · building · shipping' },
];

function renderConsoleStatic(){
  consoleBody.innerHTML = lines.map(l => {
    const prompt = l.prompt ? `<span class="console-prompt">${l.prompt} </span>` : '';
    return `<div class="console-line" style="opacity:1;">${prompt}${l.text}</div>`;
  }).join('') + '<span class="console-cursor"></span>';
}

function typeConsole(){
  let i = 0;

  function nextLine(){
    if (i >= lines.length){
      const cursor = document.createElement('span');
      cursor.className = 'console-cursor';
      consoleBody.appendChild(cursor);
      return;
    }
    const l = lines[i];
    const row = document.createElement('div');
    row.className = 'console-line';
    consoleBody.appendChild(row);

    const fullText = (l.prompt ? l.prompt + ' ' : '') + l.text;
    let charIndex = 0;

    row.style.opacity = '1';

    const typer = setInterval(() => {
      const current = fullText.slice(0, charIndex + 1);
      if (l.prompt && current.length <= l.prompt.length + 1){
        row.innerHTML = `<span class="console-prompt">${current}</span>`;
      } else if (l.prompt){
        row.innerHTML = `<span class="console-prompt">${l.prompt} </span>${current.slice(l.prompt.length + 1)}`;
      } else {
        row.innerHTML = current;
      }
      charIndex++;
      if (charIndex >= fullText.length){
        clearInterval(typer);
        i++;
        setTimeout(nextLine, 180);
      }
    }, 22);
  }

  nextLine();
}

if (reduceMotion){
  renderConsoleStatic();
} else {
  typeConsole();
}

// ============================================
// Scroll reveal for skill bars
// ============================================
const skillBars = document.querySelectorAll('.skill-bar');

if ('IntersectionObserver' in window){
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  skillBars.forEach(bar => observer.observe(bar));
} else {
  skillBars.forEach(bar => bar.classList.add('in-view'));
}
