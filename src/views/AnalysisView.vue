<template>
  <div class="analysis-view">
    <h2>🔍 Analisis Data Wajib Pajak</h2>
    <p class="subtitle">Upload file Excel/CSV untuk dianalisis oleh AI</p>

    <FileUpload @file-parsed="handleFileParsed" />

    <div v-if="parsedData" class="analysis-content">
      <DataTable :headers="parsedData.headers" :rows="parsedData.rows" />

      <AuditSummary
        :summary="aiSummary"
        :loading="isAnalyzing"
        @refresh="runAnalysis"
      />

      <AiChat :headers="parsedData.headers" :rows="parsedData.rows" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FileUpload from '../components/FileUpload.vue'
import DataTable from '../components/DataTable.vue'
import AuditSummary from '../components/AuditSummary.vue'
import AiChat from '../components/AiChat.vue'
import { analyzeFinancialData } from '../services/mimo.js'
import { dataToSummary } from '../services/parser.js'

const parsedData = ref(null)
const aiSummary = ref('')
const isAnalyzing = ref(false)

function handleFileParsed(result) {
  if (!result) {
    parsedData.value = null
    aiSummary.value = ''
    return
  }
  parsedData.value = result
  runAnalysis()
}

async function runAnalysis() {
  if (!parsedData.value) return

  isAnalyzing.value = true
  aiSummary.value = ''

  try {
    const summary = dataToSummary(parsedData.value.headers, parsedData.value.rows)
    aiSummary.value = await analyzeFinancialData(summary)
  } catch (err) {
    aiSummary.value = `⚠️ Gagal menganalisis: ${err.message}\n\nPastikan API key MiMo sudah dikonfigurasi.`
  } finally {
    isAnalyzing.value = false
  }
}
</script>

<style scoped>
.analysis-view {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.analysis-view h2 {
  color: #1a237e;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #78909c;
  margin-bottom: 2rem;
}

.analysis-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
</style>
