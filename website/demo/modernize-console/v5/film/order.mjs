// The scenes in the order they play, in the four segments the film is built and reviewed in. A scene added after the
// first cut keeps its own number. --seg=N (or FILM_SEG=N) selects one segment; without it, the whole film.
export const SEGMENTS = [["1", "2", "4", "3", "D0", "D1", "D2", "D3", "D4", "D5", "26", "27", "D8", "D9", "D10", "D11", "D12", "D13", "D14", "D15", "D16", "5"], ["6", "7", "8", "8a", "8b", "9", "10", "11", "11a", "11b", "12", "13", "14", "14a", "15a", "15b", "16", "17", "18", "19", "20", "21"], ["22", "23", "24", "25", "48", "28a", "28b", "28c", "29", "30", "31", "32", "32a", "32b", "33", "34", "35", "36", "37", "38", "39"], ["39a", "39b", "40", "41", "41a", "R1", "R2", "R3", "R4", "R5", "42", "M1", "43", "44", "45", "49", "M2", "M3", "M4", "M5", "46", "47", "50", "51"]];
const seg = Number(process.argv.find((a) => a.startsWith("--seg="))?.slice(6) ?? process.env.FILM_SEG ?? 0);
export const SEG = seg;
export const ORDER = seg ? SEGMENTS[seg - 1] : SEGMENTS.flat();
