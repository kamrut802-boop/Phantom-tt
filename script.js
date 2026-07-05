const desktop = document.getElementById('desktop');
const launcher = document.getElementById('launcher');
const windows = document.getElementById('windows');
const clock = document.getElementById('clock');
const startButton = document.getElementById('start-button');

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
}

function createWindow(app) {
  const windowEl = document.createElement('section');
  windowEl.className = 'window';
  windowEl.style.left = `${20 + Math.random() * 70}px`;
  windowEl.style.top = `${40 + Math.random() * 90}px`;

  const title = app === 'terminal' ? 'Terminal' : app === 'notes' ? 'Notes' : 'About';
  const content = {
    terminal: '<pre>phantom@webos:~$ welcome<br/>phantom@webos:~$ run app</pre>',
    notes: '<p>Welcome to Phantom WebOS.</p><p>This desktop is a simple web-based shell built with HTML, CSS, and JavaScript.</p>',
    about: '<p>Phantom WebOS is a lightweight demo interface.</p><p>It is designed to feel like a tiny desktop environment.</p>'
  }[app];

  windowEl.innerHTML = `
    <div class="window-header">
      <strong>${title}</strong>
      <button class="window-close" data-action="close">×</button>
    </div>
    <div class="window-body">${content}</div>
  `;

  windows.appendChild(windowEl);
}

startButton.addEventListener('click', () => launcher.classList.toggle('hidden'));

document.querySelectorAll('.launcher-card, .taskbar-item').forEach((item) => {
  item.addEventListener('click', () => {
    launcher.classList.add('hidden');
    createWindow(item.dataset.app);
  });
});

windows.addEventListener('click', (event) => {
  if (event.target.dataset.action === 'close') {
    event.target.closest('.window').remove();
  }
});

updateClock();
setInterval(updateClock, 1000);
