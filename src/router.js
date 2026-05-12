import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import AnalysisView from './views/AnalysisView.vue'
import ReportView from './views/ReportView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/analysis', name: 'analysis', component: AnalysisView },
  { path: '/report', name: 'report', component: ReportView }
]

const router = createRouter({
  history: createWebHistory('/tax-audit-ai-assistant/'),
  routes
})

export default router
