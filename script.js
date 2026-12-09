// Bilingual copy (Modern Sri Lankan Mix vs Pure English)
const translations = {
  mix: {
    langLabel: 'EN / සිංහල',
    heroPill: 'Sri Lankan Content Creator & Digital Hub',
    heroTitle: 'Ayubowan! Welcome to <span class="gradient-text">SL Wisalaya</span>',
    heroSubtitle:
      'YouTube, TikTok, saha Facebook eke trending videos, creative content, saha community updates serama ekama thanakin. Ape set ekatama ekathu wenna!',
    heroCtaWa: 'WhatsApp Karanna (076 143 5986)',
    heroCtaSocials: 'Social Links Balanna',
    socialsKicker: 'Official Channels',
    socialsTitle: 'Ape Social Media Ekka Set Wenna',
    socialsDesc:
      'Subscribe karala, follow karala, nitharama aluth videos saha updates miss nowee balanna.',
    ytDesc:
      'Full videos, vlogs, creative edits saha special episodes balanna mage official YouTube channel eka subscribe karanna.',
    ttDesc:
      'Daily short clips, fun moments, saha trending TikTok videos balanna @wisal370 follow karanna.',
    fbDesc:
      'Community posts, photos, live updates saha fan discussions walata ape Facebook page eka like karanna.',
    waDesc:
      'Collab ekakata, business inquiry ekakata, nathnam direct katha karanna WhatsApp message ekak danna.',
    vibeKicker: 'What We Create',
    vibeTitle: 'SL Wisalaya Style Eka',
    vibeDesc: 'Sri Lankan youth culture ekata galapena fresh, creative saha entertaining content.',
    connectTitle: 'Direct WhatsApp Message Ekak Danna',
    connectDesc:
      'Promotion ekak, collaboration ekak, nathnam oyage adahas kiyanna pahala form eken kelinma WhatsApp message ekak yawanna puluwan.'
  },
  en: {
    langLabel: 'SL Mix / සිංහල',
    heroPill: 'Sri Lankan Content Creator & Digital Hub',
    heroTitle: 'Ayubowan! Welcome to <span class="gradient-text">SL Wisalaya</span>',
    heroSubtitle:
      'Your central hub for trending YouTube videos, viral TikTok clips, Facebook community updates, and direct WhatsApp collabs from Sri Lanka.',
    heroCtaWa: 'Chat on WhatsApp (076 143 5986)',
    heroCtaSocials: 'Explore All Socials',
    socialsKicker: 'Official Channels',
    socialsTitle: 'Connect Across Every Platform',
    socialsDesc:
      'Follow, subscribe, and stay tuned with fresh uploads, short-form clips, and daily community updates.',
    ytDesc:
      'Watch full-length videos, vlogs, and creative episodes on the official @wisalanuhas YouTube channel.',
    ttDesc:
      'Catch fast-paced daily shorts, trends, and behind-the-scenes clips on @wisal370 TikTok.',
    fbDesc:
      'Join the community on our official Facebook page for posts, reels, and announcements.',
    waDesc:
      'Reach out directly on WhatsApp for collaborations, shoutouts, promotions, or quick chats.',
    vibeKicker: 'What We Create',
    vibeTitle: 'The SL Wisalaya Vibe',
    vibeDesc: 'Fresh, authentic Sri Lankan digital storytelling built for today’s creator community.',
    connectTitle: 'Send a Direct WhatsApp Message',
    connectDesc:
      'Have a collab idea, sponsorship inquiry, or feedback? Fill in the quick form below and launch a direct WhatsApp chat.'
  }
};

let currentLang = 'mix';

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      if (key === 'heroTitle') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });
  const langBtn = document.getElementById('langToggleText');
  if (langBtn) langBtn.textContent = dict.langLabel;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showToast(successMsg);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Language switcher
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const next = currentLang === 'mix' ? 'en' : 'mix';
      applyLanguage(next);
      showToast(next === 'mix' ? 'Switched to SL Mix (Singlish)' : 'Switched to English');
    });
  }

  // Mobile nav menu
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Copy buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') || 'Copied to clipboard!';
      copyText(value, label);
    });
  });

  // Interactive WhatsApp Message Form
  const waForm = document.getElementById('waForm');
  if (waForm) {
    waForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('waName').value.trim() || 'Friend';
      const topic = document.getElementById('waTopic').value;
      const msg = document.getElementById('waMessage').value.trim();

      const composed = [
        `Ayubowan SL Wisalaya!`,
        `Name: ${name}`,
        `Topic: ${topic}`,
        msg ? `Message: ${msg}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      const waUrl = `https://wa.me/94761435986?text=${encodeURIComponent(composed)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Opening WhatsApp chat...');
    });
  }

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));

  // Set current year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
