// De completat la lansare. Fill in at launch.
const STORE_URL = '';      // linkul din Google Play, ex. https://play.google.com/store/apps/details?id=ro.babymath.app
const FORM_KEY = '8c147176-4c6e-427b-97fa-2291912aa4d2'; // cheia de la web3forms.com pentru formularul de contact

for (const a of document.querySelectorAll('.store')) {
  if (!STORE_URL) continue;
  a.href = STORE_URL;
  a.classList.add('live');
  a.textContent = a.dataset.live;
}

const form = document.getElementById('contact');
if (form) {
  const status = document.getElementById('status'), button = form.querySelector('button');
  if (!FORM_KEY) {
    button.disabled = true;
    status.textContent = form.dataset.off;
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!FORM_KEY) return;
    button.disabled = true;
    status.textContent = form.dataset.wait;
    try {
      const data = Object.fromEntries(new FormData(form));
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: FORM_KEY, subject: 'Mesaj de pe site-ul Baby Math' }),
      });
      if (!r.ok || !(await r.json()).success) throw new Error(r.status);
      form.reset();
      status.textContent = form.dataset.ok;
    } catch {
      status.textContent = form.dataset.fail;
    }
    button.disabled = false;
  });
}
