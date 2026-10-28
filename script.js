const CONFIG = {
  raised: 500,
  goal: 500,
  dueDate: '2026-10-31T00:00:00+00:00'
};

const I18N = {
  pt: {
    kicker: 'UMA NOVA AVENTURA COMEÇA EM BREVE',
    title1: 'Paizão a chegar!',
    title2: 'Fundo de Sobrevivência',
    intro: 'Ajuda o <strong>Joca</strong> na <s>primeira</s> segunda grande aventura!',
    tag: 'O bebé está quase a chegar. O sono está quase a partir. 😴',
    raised: 'Angariado',
    note: 'Cada euro ajuda.',
    weapon: 'Escolhe a tua arma',
    copy: 'TOCAR PARA COPIAR',
    arrival: 'Chegada prevista',
    days: 'DIAS',
    hours: 'HORAS',
    minutes: 'MINUTOS',
    anyday: '6 de novembro...',
    legend: 'Diz a lenda que cada €10 aumenta a perícia para trocar fraldas em',
    copied: 'Copiado!'
  },
  en: {
    kicker: 'A NEW ADVENTURE BEGINS SOON',
    title1: 'Future Dad Incoming!',
    title2: 'Survival Fund',
    intro: 'Help <strong>Joca</strong> on the <s>first</s> second big adventure!',
    tag: 'Baby arriving soon. Sleep leaving soon. 😴',
    raised: 'Raised',
    note: 'Every euro helps.',
    weapon: 'Choose your weapon',
    copy: 'TAP TO COPY',
    arrival: 'Estimated arrival',
    days: 'DAYS',
    hours: 'HOURS',
    minutes: 'MINUTES',
    anyday: '6 November...',
    legend: 'Legend says every €10 donated increases diaper-changing skills by',
    copied: 'Copied!'
  }
};

let lang = localStorage.getItem('joca-lang') || (navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en');
const byId = id => document.getElementById(id);
const euro = value => new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-IE', {
  style: 'currency', currency: 'EUR', maximumFractionDigits: 0
}).format(value);

function renderLanguage() {
  document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.innerHTML = I18N[lang][element.dataset.i18n];
  });
  document.querySelectorAll('[data-lang]').forEach(button => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  byId('raised').textContent = euro(CONFIG.raised);
  byId('goal').textContent = euro(CONFIG.goal);
}

function renderProgress() {
  const percentage = Math.min(100, Math.round(CONFIG.raised / CONFIG.goal * 100));
  byId('fundPercent').textContent = `${percentage}%`;
  const track = document.querySelector('.track');
  track.setAttribute('aria-valuenow', String(percentage));
  requestAnimationFrame(() => { byId('fundFill').style.width = `${percentage}%`; });
}

function renderCountdown() {
  const difference = Math.max(0, new Date(CONFIG.dueDate).getTime() - Date.now());
  byId('days').textContent = String(Math.floor(difference / 86400000)).padStart(2, '0');
  byId('hours').textContent = String(Math.floor((difference % 86400000) / 3600000)).padStart(2, '0');
  byId('minutes').textContent = String(Math.floor((difference % 3600000) / 60000)).padStart(2, '0');
}

function showToast(message) {
  const toast = byId('toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 1800);
}

async function copyValue(value) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
  }
  showToast(`${I18N[lang].copied} ${value}`);
}

document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => {
    lang = button.dataset.lang;
    localStorage.setItem('joca-lang', lang);
    renderLanguage();
  });
});

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', () => copyValue(button.dataset.copy));
});

renderLanguage();
renderProgress();
renderCountdown();
setInterval(renderCountdown, 30000);
