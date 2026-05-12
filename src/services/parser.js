/**
 * Excel/CSV Parser Service
 * Uses SheetJS (xlsx) to parse uploaded files
 */
import * as XLSX from 'xlsx'

/**
 * Parse an uploaded file (Excel or CSV) into JSON
 * @param {File} file - The uploaded file
 * @returns {Promise<{headers: string[], rows: Object[], sheetName: string}>}
 */
export async function parseFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result)
        const workbook = XLSX.read(data, { type: 'array' })

        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]

        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })

        if (jsonData.length < 2) {
          reject(new Error('File harus memiliki minimal 1 baris header dan 1 baris data'))
          return
        }

        const headers = jsonData[0].map(h => String(h).trim())
        const rows = jsonData.slice(1).map(row => {
          const obj = {}
          headers.forEach((header, i) => {
            obj[header] = row[i] ?? ''
          })
          return obj
        })

        resolve({ headers, rows, sheetName })
      } catch (err) {
        reject(new Error(`Gagal membaca file: ${err.message}`))
      }
    }

    reader.onerror = () => reject(new Error('Gagal membaca file'))
    reader.readAsArrayBuffer(file)
  })
}

/**
 * Convert parsed data to a text summary for AI analysis
 * @param {string[]} headers
 * @param {Object[]} rows
 * @returns {string}
 */
export function dataToSummary(headers, rows) {
  const totalRows = rows.length
  const numericColumns = headers.filter(h =>
    rows.some(r => typeof r[h] === 'number' || !isNaN(Number(r[h])))
  )

  let summary = `Total baris data: ${totalRows}\n`
  summary += `Kolom: ${headers.join(', ')}\n\n`

  // Calculate basic stats for numeric columns
  numericColumns.forEach(col => {
    const values = rows
      .map(r => Number(r[col]))
      .filter(v => !isNaN(v))

    if (values.length > 0) {
      const sum = values.reduce((a, b) => a + b, 0)
      const avg = sum / values.length
      const min = Math.min(...values)
      const max = Math.max(...values)

      summary += `${col}:\n`
      summary += `  Total: ${formatNumber(sum)}\n`
      summary += `  Rata-rata: ${formatNumber(avg)}\n`
      summary += `  Min: ${formatNumber(min)}\n`
      summary += `  Max: ${formatNumber(max)}\n\n`
    }
  })

  // Add sample rows
  summary += `\nSample data (5 baris pertama):\n`
  rows.slice(0, 5).forEach((row, i) => {
    summary += `${i + 1}. ${JSON.stringify(row)}\n`
  })

  return summary
}

/**
 * Format number with Indonesian locale
 * @param {number} num
 * @returns {string}
 */
function formatNumber(num) {
  return new Intl.NumberFormat('id-ID').format(Math.round(num * 100) / 100)
}

/**
 * Export data to Excel file
 * @param {Object[]} data - Array of objects
 * @param {string} filename - Output filename
 */
export function exportToExcel(data, filename = 'laporan-audit.xlsx') {
  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Laporan')
  XLSX.writeFile(workbook, filename)
}
