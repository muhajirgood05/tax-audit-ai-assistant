<template>
  <div class="report-view">
    <h2>📈 Laporan Visual</h2>
    <p class="subtitle">Generate chart dan dashboard dari data audit Anda</p>

    <FileUpload @file-parsed="handleFileParsed" />

    <div v-if="parsedData" class="report-content">
      <ChartDashboard :headers="parsedData.headers" :rows="parsedData.rows" />

      <div class="export-section">
        <h3>📥 Export Data</h3>
        <div class="export-buttons">
          <button @click="exportExcel" class="export-btn excel">
            📊 Export ke Excel
          </button>
          <button @click="exportCSV" class="export-btn csv">
            📄 Export ke CSV
          </button>
        </div>
      </div>

      <DataTable :headers="parsedData.headers" :rows="parsedData.rows" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FileUpload from '../components/FileUpload.vue'
import ChartDashboard from '../components/ChartDashboard.vue'
import DataTable from '../components/DataTable.vue'
import { exportToExcel } from '../services/parser.js'

const parsedData = ref(null)

function handleFileParsed(result) {
  parsedData.value = result
}

function exportExcel() {
  if (!parsedData.value) return
  exportToExcel(parsedData.value.rows, 'laporan-audit.xlsx')
}

function exportCSV() {
  if (!parsedData.value) return
  const { headers, rows } = parsedData.value
  const csvContent = [
    headers.join(','),
    ...rows.map(row => headers.map(h => `"${row[h] ?? ''}"`).join(','))
  ].join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'laporan-audit.csv'
  link.click()
}
</script>

<style scoped>
.report-view {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.report-view h2 {
  color: #1a237e;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #78909c;
  margin-bottom: 2rem;
}

.report-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.export-section {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.export-section h3 {
  color: #37474f;
  margin-bottom: 1rem;
}

.export-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.export-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.2s;
}

.export-btn:hover {
  transform: translateY(-2px);
}

.export-btn.excel {
  background: #e8f5e9;
  color: #2e7d32;
}

.export-btn.csv {
  background: #e3f2fd;
  color: #1565c0;
}
</style>
