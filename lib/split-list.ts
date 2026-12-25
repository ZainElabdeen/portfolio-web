/** Splits "A, B (C, D), E" into items, leaving commas inside brackets alone. */
export const splitList = (list: string) => list.split(/,\s*(?![^(]*\))/);
