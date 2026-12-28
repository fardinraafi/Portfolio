// The outline of the model. It is no longer a square: Mirpur 10 in the middle, the metro strip from Mirpur 11 to just past Kazipara, west to Rupnagar, and south-west past Sony Cinema to the Mirpur 1 circle.
export const CORE = [-640, -570, 500, 500], FINE = [-1362, -722, -1060, -332];
export const OUT = [[-1480, -1090], [-650, -1090], [-600, -1500], [-110, -1500], [40, -570], [500, -570], [500, 500], [410, 500], [641, 1080], [219, 1080], [20, 500], [-640, 500], [-1250, 860], [-1400, 1090], [-1690, 1110], [-1740, 940], [-1600, 480], [-1480, 90]];
export const BB = [-1740, -1500, 641, 1110];
const N = OUT.length;
export const inPoly = (P, x, z) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; };
const near = (x, z) => { let b = 1e9, X = x, Z = z; for (let i = 0; i < N; i++) { const [a, c] = OUT[i], [d, e] = OUT[(i + 1) % N], dx = d - a, dz = e - c, t = Math.max(0, Math.min(1, ((x - a) * dx + (z - c) * dz) / (dx * dx + dz * dz))), px = a + dx * t, pz = c + dz * t, q = (x - px) ** 2 + (z - pz) ** 2; if (q < b) { b = q; X = px; Z = pz; } } return [Math.sqrt(b), X, Z]; };
// metres to the nearest edge: positive on the model, negative off it
export const edge = (x, z) => { const d = near(x, z)[0]; return inPoly(OUT, x, z) ? d : -d; };
export const inside = (x, z, m = 0) => x > BB[0] && x < BB[2] && z > BB[1] && z < BB[3] && (x > -600 && x < 460 && z > -530 && z < 460 ? true : m ? edge(x, z) > m : inPoly(OUT, x, z));
export const clampIn = (x, z) => { if (inPoly(OUT, x, z)) return [x, z]; const [, X, Z] = near(x, z); return [X, Z]; };
export const inFine = (x, z) => x > FINE[0] && x < FINE[2] && z > FINE[1] && z < FINE[3];
export const inCore = (x, z) => x > CORE[0] - 2 && x < CORE[2] + 2 && z > CORE[1] - 2 && z < CORE[3] + 2;
// the stops of MRT Line 6 on this map: middle of the platform (metres south), index in the line's list of stations, names
export const STOPS = [[-1345, 4, 'মিরপুর ১১', 'Mirpur 11'], [-147.5, 5, 'মিরপুর ১০', 'Mirpur 10'], [854, 6, 'কাজীপাড়া', 'Kazipara']];
