<template>
  <div class="file-upload">
    <div
      class="drop-zone"
      :class="{ 'drag-over': isDragging }"
      @dragover.prevent="isDragging = true"
      @dragleave="isDragging = false"
      @drop.prevent="handleDrop"
    >
      <div class="drop-content">
        <span class="drop-icon">📁</span>
        <p class="drop-text">Drag & drop file Excel/CSV di sini</p>
        <p class="drop-subtext">atau</p>
        <label class="upload-btn">
          Pilih File
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            @change="handleFileSelect"
            hidden
          />
        </label>
        <p class="file-types">Format: .xlsx, .xls, .csv</p>
      </div>
    </div>

    <div v-if="fileName" class="file-info">
      <span class="file-icon">✅</span>
      <span>{{ fileName }}</span>
      <button class="clear-btn" @click="clearFile">✕</button>
    </div>

    <div v-if="error" class="error-message">
      <span>⚠️</span> {{ error }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { parseFile } from '../services/parser.js'

const emit = defineEmits(['file-parsed'])

const isDragging = ref(false)
const fileName = ref('')
const error = ref('')

async function processFile(file) {
  error.value = ''
  fileName.value = ''

  if (!file) return

  const validTypes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'text/csv'
  ]

  const ext = file.name.split('.').pop().toLowerCase()
  if (!['xlsx', 'xls', 'csv'].includes(ext)) {
    error.value = 'Format file tidak didukung. Gunakan .xlsx, .xls, atau .csv'
    return
  }

  try {
    fileName.value = file.name
    const result = await parseFile(file)
    emit('file-parsed', result)
  } catch (err) {
    error.value = err.message
    fileName.value = ''
  }
}

function handleDrop(e) {
  isDragging.value = false
  const file = e.dataTransfer.files[0]
  processFile(file)
}

function handleFileSelect(e) {
  const file = e.target.files[0]
  processFile(file)
}

function clearFile() {
  fileName.value = ''
  emit('file-parsed', null)
}
</script>

<style scoped>
.file-upload {
  margin-bottom: 1.5rem;
}

.drop-zone {
  border: 2px dashed #90a4ae;
  border-radius: 12px;
  padding: 2.5rem;
  text-align: center;
  transition: all 0.3s;
  background: #fafafa;
  cursor: pointer;
}

.drop-zone:hover,
.drop-zone.drag-over {
  border-color: #1a237e;
  background: #e8eaf6;
}

.drop-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 0.75rem;
}

.drop-text {
  font-size: 1.1rem;
  font-weight: 500;
  color: #37474f;
}

.drop-subtext {
  color: #78909c;
  margin: 0.5rem 0;
}

.upload-btn {
  display: inline-block;
  background: #1a237e;
  color: white;
  padding: 0.6rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;
}

.upload-btn:hover {
  background: #283593;
}

.file-types {
  margin-top: 0.75rem;
  font-size: 0.8rem;
  color: #90a4ae;
}

.file-info {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  background: #e8f5e9;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.clear-btn {
  margin-left: auto;
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: #78909c;
}

.error-message {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  background: #fbe9e7;
  border-radius: 8px;
  color: #d32f2f;
}
</style>
