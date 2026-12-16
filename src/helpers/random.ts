// a random number between a and b, and a random index under count
export const between = (a: number, b: number) => a + Math.random() * (b - a);

export const randomIndex = (count: number) => Math.floor(Math.random() * count);
