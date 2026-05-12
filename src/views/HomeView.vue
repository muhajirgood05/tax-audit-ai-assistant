<template>
  <div class="home-view">
    <section class="hero">
      <h2>🏛️ Tax Audit AI Assistant</h2>
      <p>Asisten AI untuk membantu auditor pajak Indonesia menganalisis data, mendeteksi anomali, dan membuat laporan visual.</p>
    </section>

    <section class="features">
      <div class="feature-card">
        <span class="feature-icon">📄</span>
        <h3>Otomasi Klerikal</h3>
        <p>Draft surat audit, ringkasan dokumen, dan klasifikasi berkas secara otomatis.</p>
        <router-link to="/analysis" class="feature-link">Mulai →</router-link>
      </div>

      <div class="feature-card">
        <span class="feature-icon">🔍</span>
        <h3>Analisis Data</h3>
        <p>Upload Excel/CSV, deteksi anomali transaksi, dan cross-reference data wajib pajak.</p>
        <router-link to="/analysis" class="feature-link">Mulai →</router-link>
      </div>

      <div class="feature-card">
        <span class="feature-icon">📊</span>
        <h3>Laporan Visual</h3>
        <p>Generate chart dan dashboard dari data audit untuk presentasi yang mudah dipahami.</p>
        <router-link to="/report" class="feature-link">Mulai →</router-link>
      </div>

      <div class="feature-card">
        <span class="feature-icon">🔒</span>
        <h3>AI Safety</h3>
        <p>Input sanitization, audit trail, dan role-based access untuk keamanan data pemerintah.</p>
        <span class="feature-badge">Coming Soon</span>
      </div>
    </section>

    <section class="quick-start">
      <h3>🚀 Quick Start</h3>
      <ol>
        <li>Siapkan file Excel/CSV data wajib pajak</li>
        <li>Buka halaman <router-link to="/analysis">Analisis Data</router-link></li>
        <li>Upload file dan biarkan AI menganalisis</li>
        <li>Lihat hasil di <router-link to="/report">Laporan Visual</router-link></li>
      </ol>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home-view {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero {
  text-align: center;
  padding: 2rem 0 3rem;
}

.hero h2 {
  font-size: 2rem;
  color: #1a237e;
  margin-bottom: 0.75rem;
}

.hero p {
  font-size: 1.1rem;
  color: #546e7a;
  max-width: 600px;
  margin: 0 auto;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.feature-card {
  background: white;
  border-radius: 12px;
  padding: 1.75rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s, box-shadow 0.2s;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 2rem;
  display: block;
  margin-bottom: 1rem;
}

.feature-card h3 {
  color: #37474f;
  margin-bottom: 0.5rem;
}

.feature-card p {
  color: #78909c;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 1rem;
}

.feature-link {
  color: #1a237e;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
}

.feature-link:hover {
  text-decoration: underline;
}

.feature-badge {
  background: #fff3e0;
  color: #e65100;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.quick-start {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.quick-start h3 {
  color: #37474f;
  margin-bottom: 1rem;
}

.quick-start ol {
  padding-left: 1.5rem;
  color: #546e7a;
  line-height: 2;
}

.quick-start a {
  color: #1a237e;
  font-weight: 500;
}
</style>
