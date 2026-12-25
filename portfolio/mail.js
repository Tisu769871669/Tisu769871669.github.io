// 把打乱的邮箱还原成可以点的地址
for (const a of document.querySelectorAll('a.mail')) { const m = [...atob(a.dataset.m)].reverse().join(''); a.href = 'mailto:' + m; a.textContent = m; }
