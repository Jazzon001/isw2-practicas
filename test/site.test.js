const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'site', 'index.html'), 'utf8');

test('la página tiene título', () => {
  assert.match(html, /<title>.+<\/title>/);
});

test('la página declara el idioma', () => {
  assert.match(html, /<html lang="es">/);
});
