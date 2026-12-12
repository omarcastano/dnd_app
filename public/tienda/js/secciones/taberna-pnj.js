// Pestaña «Taberna»: quién está y cómo robarles vive en personajes/app/taberna-pnj.js (también lo usa el libro de campañas)
import { montarTaberna } from '../../../personajes/app/taberna-pnj.js?v=10';

export function initTabernaPnj() {
  const zona = document.getElementById('taberna-pnj');
  return zona ? montarTaberna(zona) : null;
}
