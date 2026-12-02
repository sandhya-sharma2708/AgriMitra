(() => {
  const pages = ['dashboard', 'crop', 'price', 'disease', 'weather', 'history'];
  const titles = {dashboard:'Overview',crop:'Crop recommendation',price:'Market price forecast',disease:'Plant disease detection',weather:'Weather & forecast',history:'Prediction history'};
  const toast = document.getElementById('toast');
  let toastTimer;
  function notify(message) {
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  }
  function showPage(name) {
    if (!pages.includes(name)) name = 'dashboard';
    document.querySelectorAll('.page').forEach(el => el.classList.toggle('active', el.id === `page-${name}`));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.page === name));
    document.getElementById('crumbTitle').textContent = titles[name];
    document.getElementById('sidebar').classList.remove('open');
    window.location.hash = name;
    window.scrollTo({top:0, behavior:'smooth'});
  }
  document.querySelectorAll('[data-page]').forEach(el => el.addEventListener('click', () => showPage(el.dataset.page)));
  document.querySelectorAll('.nav-item').forEach(el => el.addEventListener('click', () => showPage(el.dataset.page)));
  document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
  document.getElementById('dismissDisclaimer').addEventListener('click', () => document.querySelector('.disclaimer').remove());
  document.getElementById('profileButton').addEventListener('click', () => notify('Demo workspace profile — account settings need backend integration.'));
  document.getElementById('loginNavButton').addEventListener('click', () => { window.location.href = 'login.html'; });
  document.getElementById('logoutButton').addEventListener('click', () => { localStorage.removeItem('agriMitraDemoSession'); notify('Logged out successfully.'); window.setTimeout(() => { window.location.href = 'login.html'; }, 350); });
  const signedInEmail = localStorage.getItem('agriMitraDemoSession');
  if (signedInEmail) { const initial = signedInEmail.trim().charAt(0).toUpperCase() || 'F'; document.getElementById('topAvatar').textContent = initial; document.querySelector('.profile-copy strong').textContent = signedInEmail; document.querySelector('.profile-copy small').textContent = 'Demo session'; }
  document.getElementById('todayDate').textContent = new Intl.DateTimeFormat('en-IN',{weekday:'short',day:'numeric',month:'short'}).format(new Date());
  window.addEventListener('hashchange', () => showPage(location.hash.slice(1) || 'dashboard'));
  if (location.hash && pages.includes(location.hash.slice(1))) showPage(location.hash.slice(1));

  const cropForm = document.getElementById('cropForm');
  cropForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!cropForm.reportValidity()) return;
    const d = new FormData(cropForm);
    document.getElementById('cropInputSummary').textContent = `N ${d.get('n')} · P ${d.get('p')} · K ${d.get('k')}`;
    document.getElementById('cropResult').hidden = false;
    document.getElementById('cropResult').scrollIntoView({behavior:'smooth',block:'nearest'});
    notify('Demo form completed. No live model was called.');
  });
  document.getElementById('priceForm').addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    document.getElementById('priceResultTitle').textContent = `${d.get('commodity')} · ${d.get('state')}`;
    document.getElementById('priceResult').hidden = false;
    document.getElementById('priceResult').scrollIntoView({behavior:'smooth',block:'nearest'});
    notify('Sample outlook created. No market data was requested.');
  });

  const imageInput = document.getElementById('leafImage');
  const uploadZone = document.getElementById('uploadZone');
  const preview = document.getElementById('imagePreview');
  const fileName = document.getElementById('fileName');
  let selectedImage = null;
  function setImage(file) {
    if (!file) return;
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) { notify('Please choose a JPG, PNG or WEBP image.'); return; }
    if (file.size > 8 * 1024 * 1024) { notify('Image must be smaller than 8 MB.'); return; }
    selectedImage = file;
    preview.src = URL.createObjectURL(file); preview.hidden = false;
    uploadZone.querySelector('.upload-icon').hidden = true;
    uploadZone.querySelector('strong').textContent = 'Image selected';
    uploadZone.querySelectorAll('span:not(.upload-icon),small').forEach(el => el.hidden = true);
    fileName.hidden = false; fileName.textContent = `Selected: ${file.name} · ${(file.size/1024/1024).toFixed(2)} MB`;
  }
  imageInput.addEventListener('change', () => setImage(imageInput.files[0]));
  ['dragenter','dragover'].forEach(type => uploadZone.addEventListener(type, e => {e.preventDefault();uploadZone.classList.add('dragover')}));
  ['dragleave','drop'].forEach(type => uploadZone.addEventListener(type, e => {e.preventDefault();uploadZone.classList.remove('dragover')}));
  uploadZone.addEventListener('drop', e => setImage(e.dataTransfer.files[0]));
  document.getElementById('diseaseForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!selectedImage) { notify('Choose a leaf image first.'); return; }
    document.getElementById('diseaseResultText').textContent = `${selectedImage.name} is selected and ready for the disease detection endpoint.`;
    document.getElementById('diseaseResult').hidden = false;
    document.getElementById('diseaseResult').scrollIntoView({behavior:'smooth',block:'nearest'});
    notify('Image preview is ready. No AI diagnosis has been performed.');
  });

  document.getElementById('weatherForm').addEventListener('submit', e => {
    e.preventDefault();
    const value = document.getElementById('weatherLocation').value.trim();
    if (!value) { notify('Enter a city or district.'); return; }
    document.getElementById('weatherCityTitle').textContent = value;
    notify(`Location set to ${value}. Connect the weather API for live conditions.`);
  });

  function updateHistory() {
    const rows = [...document.querySelectorAll('#historyBody tr')];
    const active = document.querySelector('.filter-tab.active')?.dataset.filter || 'all';
    let count = 0;
    rows.forEach(row => { const visible = active === 'all' || row.dataset.type === active; row.hidden = !visible; if (visible) count++; });
    document.getElementById('emptyHistory').hidden = count !== 0;
    document.getElementById('historyCount').textContent = `Showing ${count} sample record${count === 1 ? '' : 's'}`;
  }
  document.querySelectorAll('.filter-tab').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.toggle('active', b === btn)); updateHistory();
  }));
  document.getElementById('historyBody').addEventListener('click', e => {
    const button = e.target.closest('.row-menu'); if (!button) return;
    button.closest('tr').remove(); updateHistory(); notify('Sample history row removed from this page.');
  });
  document.getElementById('clearHistory').addEventListener('click', () => {
    document.getElementById('historyBody').replaceChildren(); updateHistory(); notify('Demo history cleared from this page.');
  });
})();
