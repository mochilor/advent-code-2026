export default function puzzle(input: string): number {
  const waypoints = 'roygbv';
  let position = 0;
  let currentInstruction = 0;
  let done = false;
  let distance = 0;

  while (!done) {
    const waypoint = input[currentInstruction];
    let found = false;
    while (!found) {
      position += 1;
      if (position === waypoints.length) {
        position = 0;
      }
      distance += 1;
      if (waypoints[position] === waypoint) {
        found = true;
      }
    }

    currentInstruction += 1;
    if (currentInstruction === input.length) {
      done = true;
    }
  }

  return distance;
}
