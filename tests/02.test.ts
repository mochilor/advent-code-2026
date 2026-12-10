import puzzle1 from '../src/02/puzzle1';
import puzzle2 from '../src/02/puzzle2';

test('Example input', () => {
  expect(puzzle1('roygbv')).toBe(11);
  expect(puzzle1('vbgyor')).toBe(30);
  expect(puzzle1('vvvvvv')).toBe(35);

  expect(puzzle2('vrvbvg')).toBe(33);
  expect(puzzle2('groovyyoyo')).toBe(55);
  expect(puzzle2('roygbvroygbvroygbv')).toBe(103);
});
