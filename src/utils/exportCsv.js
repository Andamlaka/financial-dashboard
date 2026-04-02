export function transactionsToCsv(rows) {
  const header = ['date', 'amount', 'category', 'type', 'note']
  const lines = [header.join(',')]
  for (const t of rows) {
    const note = `"${String(t.note).replace(/"/g, '""')}"`
    lines.push([t.date, t.amount, `"${t.category}"`, t.type, note].join(','))
  }
  return lines.join('\r\n')
}

export function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
