import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LIFTS } from '../data.js';
import { HISTORIES } from '../histories.js';
import { FORM_ENDPOINT, SUPPORT_EMAIL } from '../config.js';

test('Los 30 ascensores cuentan con relato y fuentes', () => {
  assert.equal(Object.keys(HISTORIES).length, 30);
  for (const lift of LIFTS) {
    const history=HISTORIES[lift.id];
    assert.ok(history,`Historia de ${lift.name}`);
    assert.ok(history.paragraphs.length>=2,`Párrafos de ${lift.name}`);
    assert.ok(history.paragraphs.every(p=>p.length>=75));
    assert.ok(history.sources.length>=1);
    assert.ok(history.sources.every(x=>x.startsWith('https://')));
  }
});

test('Las Cañas distingue fecha documentada y detalles no corroborados', () => {
  const h=HISTORIES['las-canas'].paragraphs.join(' ');
  assert.match(h,/24 de junio de 1980/);
  assert.match(h,/tambores enrolladores/);
  assert.doesNotMatch(h,/Juan Ferrufino|tres pasajeros|20:30|ocho y media/i);
});

test('El endpoint indicado está en config; el correo del plan B no se inventa', () => {
  assert.equal(FORM_ENDPOINT,'https://formspree.io/f/maeegnqo');
  assert.equal(SUPPORT_EMAIL,'');
});

test('La interfaz tiene carga de imagen, historia y envío de correo alternativo', () => {
  const js=readFileSync(new URL('../app.js',import.meta.url),'utf-8');
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf-8');
  assert.match(js,/imageLoading/);
  assert.match(js,/historyMarkup/);
  assert.match(html,/id="emailFallback"/);
  assert.match(js,/formspreeReason/);
});
