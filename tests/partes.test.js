import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { agruparPorParte } from '../js/partes.js';

test('agrupa na ordem em que as partes aparecem e numera os capitulos em sequencia', () => {
  const caps = [
    { id: 'a', parte: 'Conhecendo o Kali' },
    { id: 'b', parte: 'Conhecendo o Kali' },
    { id: 'c', parte: 'Começando a usar' },
  ];
  assert.deepEqual(agruparPorParte(caps), [
    { parte: 'Conhecendo o Kali', capitulos: [{ id: 'a', parte: 'Conhecendo o Kali', numero: 1 }, { id: 'b', parte: 'Conhecendo o Kali', numero: 2 }] },
    { parte: 'Começando a usar', capitulos: [{ id: 'c', parte: 'Começando a usar', numero: 3 }] },
  ]);
});

test('capitulo sem parte vai para "Outros capítulos"', () => {
  assert.equal(agruparPorParte([{ id: 'x' }])[0].parte, 'Outros capítulos');
});

test('capitulos.json: ids unicos, todo capitulo tem parte e arquivo existente', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  assert.equal(new Set(caps.map((c) => c.id)).size, caps.length);
  for (const c of caps) {
    assert.ok(c.parte, c.id);
    readFileSync(new URL(`../conteudo/capitulos/${c.arquivo}`, import.meta.url));
  }
});

test('capitulo de redes existe na Parte 3 e "proximos" fica por ultimo', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const redes = caps.find((c) => c.id === 'redes');
  assert.ok(redes && redes.parte.startsWith('Parte 3'));
  assert.equal(caps.at(-1).id, 'proximos');
});

test('capitulo de nmap vem logo depois de redes, na Parte 3', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const i = caps.findIndex((c) => c.id === 'nmap');
  assert.equal(caps[i - 1]?.id, 'redes');
  assert.ok(caps[i].parte.startsWith('Parte 3'));
});

test('capitulo de enumeracao vem logo depois do nmap', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const i = caps.findIndex((c) => c.id === 'enumeracao');
  assert.equal(caps[i - 1]?.id, 'nmap');
});

test('capitulo de trafego vem logo depois de enumeracao', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const i = caps.findIndex((c) => c.id === 'trafego');
  assert.equal(caps[i - 1]?.id, 'enumeracao');
});

test('capitulo de web vem logo depois de trafego', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const i = caps.findIndex((c) => c.id === 'web');
  assert.equal(caps[i - 1]?.id, 'trafego');
});

test('capitulo de senhas vem logo depois de web', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const i = caps.findIndex((c) => c.id === 'senhas');
  assert.equal(caps[i - 1]?.id, 'web');
});

test('capitulo de metasploit vem logo depois de senhas', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const i = caps.findIndex((c) => c.id === 'metasploit');
  assert.equal(caps[i - 1]?.id, 'senhas');
});

test('capitulo de escalacao vem logo depois de metasploit', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const i = caps.findIndex((c) => c.id === 'escalacao');
  assert.equal(caps[i - 1]?.id, 'metasploit');
});

test('capitulo de relatorio vem logo depois de escalacao e antes de proximos', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const i = caps.findIndex((c) => c.id === 'relatorio');
  assert.equal(caps[i - 1]?.id, 'escalacao');
  assert.equal(caps.at(-1).id, 'proximos');
});

test('receituario fica na Parte 4, logo depois de relatorio', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const i = caps.findIndex((c) => c.id === 'receituario');
  assert.equal(caps[i - 1]?.id, 'relatorio');
  assert.ok(caps[i].parte.startsWith('Parte 4'));
});

test('ha cinco exercicios na Parte 5, logo depois do receituario', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  const ex = caps.filter((c) => c.parte.startsWith('Parte 5'));
  assert.equal(ex.length, 5);
  assert.ok(ex.every((c) => c.id.startsWith('ex-')));
  const i = caps.findIndex((c) => c.id === ex[0].id);
  assert.equal(caps[i - 1]?.id, 'receituario');
});

test('proximos fica sozinho na Parte 6 e por ultimo', () => {
  const caps = JSON.parse(readFileSync(new URL('../conteudo/capitulos.json', import.meta.url)));
  assert.equal(caps.at(-1).id, 'proximos');
  assert.ok(caps.at(-1).parte.startsWith('Parte 6'));
});
