export default function puzzle(input: string): number {
  const waypoints = 'roygbv';

  const sorted: string[] = [];
  input.split('').forEach((waypoint) => {
    let found = false;
    for (let n = 0; n < sorted.length; n += 1) {
      if (sorted[n][0] === waypoint) {
        sorted[n] += waypoint;
        found = true;
        break;
      }
    }

    if (!found) {
      sorted.push(waypoint);
    }
  });

  sorted.sort((a: string, b: string) => {
    const aValue = waypoints.indexOf(a[0]);
    const bValue = waypoints.indexOf(b[0]);

    return bValue - aValue;
  });

  const newWaypoints: string[] = [];

  while (newWaypoints.length < sorted.length) {
    newWaypoints.push(sorted.join(''));
    sorted.push(sorted.splice(0, 1)[0]);
  }

  let currentResult = 0;

  newWaypoints.forEach((newWaypointRow: string) => {
    let position = 0;
    let currentInstruction = 0;
    let done = false;
    let distance = 0;

    while (!done) {
      const waypoint = newWaypointRow[currentInstruction];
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
      if (currentInstruction === newWaypointRow.length) {
        done = true;
      }
    }

    if (distance > currentResult) {
      currentResult = distance;
    }
  });

  return currentResult;
}
