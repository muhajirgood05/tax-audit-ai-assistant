<template>
  <div class="data-table-wrapper" v-if="headers.length">
    <div class="table-header">
      <h3>📋 Data Preview</h3>
      <span class="row-count">{{ rows.length }} baris</span>
    </div>
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th v-for="header in headers" :key="header">{{ header }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in displayedRows" :key="index">
            <td class="row-num">{{ index + 1 }}</td>
            <td v-for="header in headers" :key="header">
              {{ formatCell(row[header]) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="rows.length > maxDisplay" class="table-footer">
      <p>Menampilkan {{ maxDisplay }} dari {{ rows.length }} baris</p>
      <button @click="showAll = !showAll" class="show-more-btn">
        {{ showAll ? 'Tampilkan Sedikit' : 'Tampilkan Semua' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  headers: { type: Array, default: () => [] },
  rows: { type: Array, default: () => [] }
})

const maxDisplay = 20
const showAll = ref(false)

const displayedRows = computed(() => {
  return showAll.value ? props.rows : props.rows.slice(0, maxDisplay)
})

function formatCell(value) {
  if (value === null || value === undefined || value === '') return '-'
  if (typeof value === 'number') {
    return new Intl.NumberFormat('id-ID').format(value)
  }
  return String(value)
}
</script>

<style scoped>
.data-table-wrapper {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #eceff1;
}

.table-header h3 {
  font-size: 1rem;
  color: #37474f;
}

.row-count {
  background: #e3f2fd;
  color: #1565c0;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
}

.table-scroll {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.data-table th {
  background: #f5f5f5;
  padding: 0.75rem 1rem;
  text-align: left;
  font-weight: 600;
  color: #455a64;
  white-space: nowrap;
  border-bottom: 2px solid #e0e0e0;
}

.data-table td {
  padding: 0.6rem 1rem;
  border-bottom: 1px solid #f5f5f5;
  white-space: nowrap;
}

.data-table tbody tr:hover {
  background: #f5f7fa;
}

.row-num {
  color: #90a4ae;
  font-size: 0.75rem;
}

.table-footer {
  padding: 0.75rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #eceff1;
  font-size: 0.85rem;
  color: #78909c;
}

.show-more-btn {
  background: #e3f2fd;
  color: #1565c0;
  border: none;
  padding: 0.4rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.show-more-btn:hover {
  background: #bbdefb;
}
</style>
