// Wörter für das Wortproblem: je bis zu 3 Elemente und 3 Nicht-Elemente, gemischt.
export function drawWords(lang, rng, perSide = 3) {
  const { members, nonMembers } = lang.classified();
  if (!members.length || !nonMembers.length) return null;
  const take = (a) => rng.shuffle(a).slice(0, perSide);
  const items = [
    ...take(members).map(w => ({ w, truth: true })),
    ...take(nonMembers).map(w => ({ w, truth: false })),
  ];
  return rng.shuffle(items);
}
