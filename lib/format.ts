/** Wstawia wartości w szablon tekstu, np. fill('{n} z {total}', { n: 3, total: 4 }). */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match))
}
