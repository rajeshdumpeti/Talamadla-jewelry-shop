import { catalogue, type CatalogueItem } from '../data/catalogue'

export const findByNo = (no: number): CatalogueItem | undefined => catalogue.find(i => i.no === no)

/** Telugu digits to ordinary digits, so "౧౧౨" works like "112". */
const asciiDigits = (s: string) => s.replace(/[౦-౯]/g, c => String(c.charCodeAt(0) - 0x0c66))

/**
 * Reads a design number from what a customer types: "112", "#112", "no 112", "No. 112", "నం 112".
 * Returns null if the text is not just a number (with an optional "No" in front).
 */
export function parseDesignNumber(text: string): number | null {
  const m = asciiDigits(text).trim().toLowerCase().match(/^(?:(?:no|num|number|నం|నంబర్|నెంబర్)\.?\s*)?#?\s*(\d{1,6})$/u)
  return m ? Number(m[1]) : null
}
