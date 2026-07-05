export function sin2(n: number) {
  return (1 - Math.cos(2 * n)) / 2;
}

export function cos2(n: number) {
  return (1 + Math.cos(2 * n)) / 2;
}

export function tan2(n: number) {
  return (1 - Math.cos(2 * n)) / (1 + Math.cos(2 * n));
}
