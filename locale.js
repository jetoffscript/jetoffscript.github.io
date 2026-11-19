const chinese = document.documentElement.lang === 'zh-CN';
try {
  if (chinese) localStorage.setItem('heyjet-language', 'zh');
  else if (localStorage.getItem('heyjet-language') === 'zh')
    location.replace('zh/' + location.search + location.hash);
} catch {}
document.addEventListener('DOMContentLoaded', () => {
  const link = document.querySelector('a.language');
  const update = () => { link.href = (chinese ? '../' : 'zh/') + location.search + location.hash; };
  update();
  window.addEventListener('hashchange', update);
  link.addEventListener('click', () => {
    update();
    try { localStorage.setItem('heyjet-language', chinese ? 'en' : 'zh'); } catch {}
  });
});
