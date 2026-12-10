import puzzle1 from '../src/01/puzzle1';
import puzzle2 from '../src/01/puzzle2';

test('Example input', () => {
  const input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
  expect(puzzle1(input)).toBe(186276);
  expect(puzzle2(input)).toBe(193050);
});
