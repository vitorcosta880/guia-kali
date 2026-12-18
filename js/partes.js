// Agrupa os capítulos por parte, mantendo a ordem do capitulos.json.
export function agruparPorParte(capitulos) {
  const partes = [];
  capitulos.forEach((c, i) => {
    const nome = c.parte || 'Outros capítulos';
    let grupo = partes.find((p) => p.parte === nome);
    if (!grupo) partes.push((grupo = { parte: nome, capitulos: [] }));
    grupo.capitulos.push({ ...c, numero: i + 1 });
  });
  return partes;
}
