type Id = {
  id: string,
  amount: number,
};

export default function puzzle(input: string): number {
  const rows = input.split('\n');
  const ids: Id[] = [];

  rows.forEach((row: string) => {
    let found = false;
    ids.forEach((id: Id) => {
      if (id.id === row) {
        id.amount += 1;
        found = true;
      }
    });

    if (!found) {
      ids.push({
        id: row,
        amount: 1,
      });
    }
  });

  return ids
    .sort((a: Id, b: Id): number => b.amount - a.amount)
    .slice(0, 3)
    .reduce((accumulator, currentValue: Id) => accumulator * parseInt(currentValue.id, 10), 1);
}
