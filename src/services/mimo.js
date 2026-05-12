/**
 * MiMo API Client
 * OpenAI-compatible endpoint for Xiaomi MiMo
 */

const API_KEY = import.meta.env.VITE_MIMO_API_KEY
const BASE_URL = import.meta.env.VITE_MIMO_BASE_URL || 'https://api.xiaomimimo.com/v1'
const MODEL = import.meta.env.VITE_MIMO_MODEL || 'mimo-v2-flash'

/**
 * Send a chat completion request to MiMo API
 * @param {Array} messages - Array of {role, content} objects
 * @param {Object} options - Additional options (model, temperature, etc.)
 * @returns {Promise<string>} AI response text
 */
export async function chatCompletion(messages, options = {}) {
  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: options.model || MODEL,
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens || 2048
    })
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(`MiMo API Error: ${response.status} - ${error.message || 'Unknown error'}`)
  }

  const data = await response.json()
  return data.choices[0].message.content
}

/**
 * Analyze financial data for anomalies
 * @param {string} dataDescription - Stringified data summary
 * @returns {Promise<string>} Analysis result
 */
export async function analyzeFinancialData(dataDescription) {
  const messages = [
    {
      role: 'system',
      content: `Kamu adalah asisten AI untuk auditor pajak Indonesia. 
Tugasmu menganalisis data keuangan wajib pajak dan mendeteksi anomali.
Berikan analisis dalam Bahasa Indonesia yang jelas dan terstruktur.
Format output:
1. Ringkasan Data
2. Temuan Anomali (jika ada)
3. Rasio Keuangan Penting
4. Rekomendasi untuk Auditor`
    },
    {
      role: 'user',
      content: `Analisis data keuangan berikut dan identifikasi anomali:\n\n${dataDescription}`
    }
  ]

  return chatCompletion(messages, { model: 'mimo-v2-pro', temperature: 0.3 })
}

/**
 * Generate audit letter draft
 * @param {Object} params - Letter parameters
 * @returns {Promise<string>} Draft letter
 */
export async function draftAuditLetter(params) {
  const { taxpayerName, npwp, auditType, findings } = params

  const messages = [
    {
      role: 'system',
      content: `Kamu adalah asisten AI untuk auditor pajak Indonesia.
Tugasmu membuat draft surat audit sesuai format resmi DJP.
Gunakan bahasa formal Bahasa Indonesia yang sesuai standar surat dinas.`
    },
    {
      role: 'user',
      content: `Buatkan draft surat untuk:
- Nama WP: ${taxpayerName}
- NPWP: ${npwp}
- Jenis Audit: ${auditType}
- Temuan: ${findings}

Buat dalam format surat resmi DJP.`
    }
  ]

  return chatCompletion(messages, { temperature: 0.4, maxTokens: 3000 })
}

/**
 * Summarize a document
 * @param {string} documentText - Full document text
 * @returns {Promise<string>} Summary
 */
export async function summarizeDocument(documentText) {
  const messages = [
    {
      role: 'system',
      content: `Kamu adalah asisten AI untuk auditor pajak Indonesia.
Ringkas dokumen berikut dalam Bahasa Indonesia. Fokus pada:
- Poin-poin utama
- Angka/nominal penting
- Informasi yang relevan untuk audit pajak`
    },
    {
      role: 'user',
      content: `Ringkas dokumen berikut:\n\n${documentText}`
    }
  ]

  return chatCompletion(messages, { temperature: 0.3 })
}

/**
 * Generate chart recommendation based on data
 * @param {Array} headers - Column headers
 * @param {Array} sampleData - First few rows of data
 * @returns {Promise<Object>} Chart configuration suggestion
 */
export async function suggestVisualization(headers, sampleData) {
  const messages = [
    {
      role: 'system',
      content: `Kamu adalah asisten AI untuk visualisasi data audit pajak.
Berikan rekomendasi jenis chart yang tepat untuk data yang diberikan.
Respond dalam format JSON dengan struktur:
{
  "chartType": "bar|line|pie|doughnut|scatter",
  "title": "Judul chart dalam Bahasa Indonesia",
  "xAxis": "nama kolom untuk sumbu X",
  "yAxis": "nama kolom untuk sumbu Y",
  "explanation": "Penjelasan singkat mengapa chart ini dipilih"
}`
    },
    {
      role: 'user',
      content: `Headers: ${JSON.stringify(headers)}\nSample data (3 rows): ${JSON.stringify(sampleData.slice(0, 3))}`
    }
  ]

  const response = await chatCompletion(messages, { temperature: 0.2 })

  try {
    return JSON.parse(response)
  } catch {
    return { chartType: 'bar', title: 'Data Audit', explanation: response }
  }
}
