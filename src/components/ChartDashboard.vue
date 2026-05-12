<template>
  <div class="chart-dashboard" v-if="headers.length">
    <div class="chart-controls">
      <h3>📈 Visualisasi Data</h3>
      <div class="controls-row">
        <select v-model="chartType" class="select-input">
          <option value="bar">Bar Chart</option>
          <option value="line">Line Chart</option>
          <option value="pie">Pie Chart</option>
          <option value="doughnut">Doughnut Chart</option>
        </select>
        <select v-model="xAxis" class="select-input">
          <option value="" disabled>Sumbu X / Label</option>
          <option v-for="h in headers" :key="h" :value="h">{{ h }}</option>
        </select>
        <select v-model="yAxis" class="select-input">
          <option value="" disabled>Sumbu Y / Nilai</option>
          <option v-for="h in numericHeaders" :key="h" :value="h">{{ h }}</option>
        </select>
      </div>
    </div>

    <div class="chart-container" v-if="xAxis && yAxis">
      <component :is="chartComponent" :data="chartData" :options="chartOptions" />
    </div>

    <div v-else class="chart-placeholder">
      <p>Pilih kolom untuk Sumbu X dan Sumbu Y untuk menampilkan chart</p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Bar, Line, Pie, Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Title, Tooltip, Legend
)

const props = defineProps({
  headers: { type: Array, default: () => [] },
  rows: { type: Array, default: () => [] }
})

const chartType = ref('bar')
const xAxis = ref('')
const yAxis = ref('')

const numericHeaders = computed(() => {
  return props.headers.filter(h =>
    props.rows.some(r => !isNaN(Number(r[h])) && r[h] !== '')
  )
})

const chartComponent = computed(() => {
  const map = { bar: Bar, line: Line, pie: Pie, doughnut: Doughnut }
  return map[chartType.value] || Bar
})

const colors = [
  '#1a237e', '#283593', '#303f9f', '#3949ab', '#3f51b5',
  '#5c6bc0', '#7986cb', '#9fa8da', '#c5cae9', '#e8eaf6',
  '#ff6f00', '#ff8f00', '#ffa000', '#ffb300', '#ffc107'
]

const chartData = computed(() => {
  if (!xAxis.value || !yAxis.value) return { labels: [], datasets: [] }

  const labels = props.rows.slice(0, 30).map(r => String(r[xAxis.value] || ''))
  const values = props.rows.slice(0, 30).map(r => Number(r[yAxis.value]) || 0)

  return {
    labels,
    datasets: [{
      label: yAxis.value,
      data: values,
      backgroundColor: chartType.value === 'pie' || chartType.value === 'doughnut'
        ? colors.slice(0, values.length)
        : '#1a237e',
      borderColor: '#1a237e',
      borderWidth: 1
    }]
  }
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    title: {
      display: true,
      text: `${yAxis.value} per ${xAxis.value}`,
      font: { size: 14 }
    },
    legend: {
      display: chartType.value === 'pie' || chartType.value === 'doughnut'
    }
  },
  scales: chartType.value === 'pie' || chartType.value === 'doughnut' ? {} : {
    y: {
      beginAtZero: true,
      ticks: {
        callback: (val) => new Intl.NumberFormat('id-ID', { notation: 'compact' }).format(val)
      }
    }
  }
}))
</script>

<style scoped>
.chart-dashboard {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.chart-controls {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #eceff1;
}

.chart-controls h3 {
  margin-bottom: 1rem;
  color: #37474f;
}

.controls-row {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.select-input {
  padding: 0.5rem 1rem;
  border: 1px solid #cfd8dc;
  border-radius: 8px;
  font-size: 0.9rem;
  background: white;
  min-width: 150px;
}

.chart-container {
  padding: 1.5rem;
  height: 400px;
}

.chart-placeholder {
  padding: 3rem;
  text-align: center;
  color: #90a4ae;
}
</style>
