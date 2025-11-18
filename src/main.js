import './style.css';
let counter = 0;

function updateCounter() {
  const el = document.getElementById('counterValue');
  if (el) el.textContent = counter;
}

document.getElementById('incrementBtn')?.addEventListener('click', () => {
  counter++;
  updateCounter();
});

document.getElementById('decrementBtn')?.addEventListener('click', () => {
  counter--;
  updateCounter();
});

document.getElementById('resetBtn')?.addEventListener('click', () => {
  counter = 0;
  updateCounter();
});

function loadComponent(id, url) {
  const placeholder = document.getElementById(id);
  if (!placeholder) return;

  fetch(url)
    .then(response => response.text())
    .then(html => {
      placeholder.outerHTML = html;

      if (id === 'header') {
        const currentPage = location.pathname.split('/').pop() || 'index.html';
        const links = document.querySelectorAll('#header a');
        links.forEach(link => {
          const href = link.getAttribute('href').split('/').pop();
          if (href === currentPage) {
            link.classList.add('font-extrabold', 'underline');
          }
        });
      }
    })
    .catch(err => console.error('Не вдалося завантажити ' + url, err));
}

loadComponent('header', '/header.html');
loadComponent('footer', '/footer.html');

updateCounter();