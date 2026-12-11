// Tema de Natal do login: ativo de 1º/dez a 6/jan (Dia de Reis).
// Forçar para testes: ?natal=1 liga, ?natal=0 desliga.
export function getNatalInfo(now = new Date()) {
  let forced = null;
  try {
    const q = new URLSearchParams(window.location.search).get('natal');
    if (q === '1') forced = true;
    if (q === '0') forced = false;
  } catch { /* sem window (SSR) */ }

  const m = now.getMonth();
  const d = now.getDate();
  const y = now.getFullYear();
  const inSeason = m === 11 || (m === 0 && d <= 6);

  let message;
  if (m === 11 && d < 24)       message = `Faltam ${25 - d} dias para o Natal`;
  else if (m === 11 && d === 24) message = 'Amanhã é Natal';
  else if (m === 11 && d === 25) message = 'Feliz Natal!';
  else if (m === 11)             message = `Boas festas e feliz ${y + 1}!`;
  else if (m === 0 && d <= 6)    message = `Feliz ${y}!`;
  else {
    const today = new Date(y, m, d);
    const n = Math.round((new Date(y, 11, 25) - today) / 864e5);
    message = `Faltam ${n} dias para o Natal`;
  }

  return { active: forced ?? inSeason, message };
}
