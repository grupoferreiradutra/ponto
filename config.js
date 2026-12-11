// Endereço da API (o App da Web publicado no Apps Script da planilha "Registro de Ponto").
// Se um dia você criar uma implantação nova no Apps Script, troque só esta linha.
window.PONTO_API = 'https://script.google.com/macros/s/AKfycbzWUAnjyKf5CgW3w1kHHmHxODpMuBU9UC1sEv4E6y2T_Z9AD8Iw0BYCFSc1vfm-v5uRcA/exec';

// Chamada à API: POST com JSON em texto (sem login do Google, funciona com várias contas no celular).
window.pontoApi = async function (acao, dados) {
  let r;
  try {
    r = await fetch(window.PONTO_API, {
      method: 'POST',
      body: JSON.stringify(Object.assign({ acao: acao }, dados || {})),
    });
  } catch (e) {
    throw new Error('Sem conexão com a internet. Tente de novo.');
  }
  let j;
  try { j = await r.json(); } catch (e) { throw new Error('O servidor não respondeu direito. Tente de novo.'); }
  if (!j.ok) throw new Error(j.erro || 'Erro desconhecido.');
  return j.dados;
};
