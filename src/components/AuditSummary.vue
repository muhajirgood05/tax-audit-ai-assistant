<template>
  <div class="audit-summary" v-if="summary">
    <div class="summary-header">
      <h3>📊 Ringkasan Analisis AI</h3>
      <button @click="$emit('refresh')" class="refresh-btn" :disabled="loading">
        🔄 Analisis Ulang
      </button>
    </div>
    <div class="summary-content">
      <pre class="summary-text">{{ summary }}</pre>
    </div>
  </div>

  <div v-else-if="loading" class="audit-summary loading-state">
    <div class="loading-spinner"></div>
    <p>AI sedang menganalisis data Anda...</p>
  </div>
</template>

<script setup>
defineProps({
  summary: { type: String, default: '' },
  loading: { type: Boolean, default: false }
})

defineEmits(['refresh'])
</script>

<style scoped>
.audit-summary {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.summary-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #eceff1;
}

.summary-header h3 {
  color: #37474f;
}

.refresh-btn {
  background: #e8eaf6;
  border: none;
  padding: 0.4rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  color: #1a237e;
}

.refresh-btn:hover:not(:disabled) {
  background: #c5cae9;
}

.summary-content {
  padding: 1.5rem;
}

.summary-text {
  white-space: pre-wrap;
  font-family: 'Segoe UI', sans-serif;
  line-height: 1.7;
  color: #37474f;
  font-size: 0.9rem;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 3rem;
  gap: 1rem;
  color: #78909c;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e0e0e0;
  border-top-color: #1a237e;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
