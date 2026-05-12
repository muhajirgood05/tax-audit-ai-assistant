<template>
  <div class="ai-chat">
    <div class="chat-header">
      <h3>🤖 AI Audit Assistant</h3>
      <span class="model-badge">MiMo V2</span>
    </div>

    <div class="chat-messages" ref="messagesContainer">
      <div
        v-for="(msg, i) in messages"
        :key="i"
        class="message"
        :class="msg.role"
      >
        <div class="message-avatar">
          {{ msg.role === 'user' ? '👤' : '🤖' }}
        </div>
        <div class="message-content">
          <pre v-if="msg.role === 'assistant'" class="ai-response">{{ msg.content }}</pre>
          <p v-else>{{ msg.content }}</p>
        </div>
      </div>

      <div v-if="isLoading" class="message assistant">
        <div class="message-avatar">🤖</div>
        <div class="message-content">
          <div class="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </div>

    <div class="chat-input-area">
      <div class="quick-actions" v-if="hasData">
        <button @click="sendQuickAction('anomali')" class="quick-btn">🔍 Deteksi Anomali</button>
        <button @click="sendQuickAction('ringkasan')" class="quick-btn">📝 Ringkasan Data</button>
        <button @click="sendQuickAction('rekomendasi')" class="quick-btn">💡 Rekomendasi</button>
      </div>
      <div class="input-row">
        <input
          v-model="userInput"
          @keyup.enter="sendMessage"
          placeholder="Tanya AI tentang data audit Anda..."
          class="chat-input"
          :disabled="isLoading"
        />
        <button @click="sendMessage" class="send-btn" :disabled="isLoading || !userInput.trim()">
          Kirim
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue'
import { chatCompletion } from '../services/mimo.js'
import { dataToSummary } from '../services/parser.js'

const props = defineProps({
  headers: { type: Array, default: () => [] },
  rows: { type: Array, default: () => [] }
})

const hasData = ref(false)
const messages = ref([
  {
    role: 'assistant',
    content: 'Halo! Saya asisten AI untuk audit pajak. Upload data Excel/CSV Anda, lalu saya bisa membantu menganalisis anomali, membuat ringkasan, atau menjawab pertanyaan tentang data tersebut.'
  }
])
const userInput = ref('')
const isLoading = ref(false)
const messagesContainer = ref(null)

watch(() => props.rows, (newRows) => {
  hasData.value = newRows.length > 0
})

async function sendMessage() {
  const text = userInput.value.trim()
  if (!text || isLoading.value) return

  messages.value.push({ role: 'user', content: text })
  userInput.value = ''
  isLoading.value = true
  scrollToBottom()

  try {
    const systemPrompt = buildSystemPrompt()
    const apiMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.value.filter(m => m.role !== 'assistant' || messages.value.indexOf(m) > 0)
        .slice(-10)
        .map(m => ({ role: m.role, content: m.content }))
    ]

    const response = await chatCompletion(apiMessages)
    messages.value.push({ role: 'assistant', content: response })
  } catch (err) {
    messages.value.push({
      role: 'assistant',
      content: `⚠️ Error: ${err.message}\n\nPastikan API key MiMo sudah dikonfigurasi di file .env`
    })
  } finally {
    isLoading.value = false
    scrollToBottom()
  }
}

function sendQuickAction(type) {
  const actions = {
    anomali: 'Analisis data ini dan identifikasi anomali atau transaksi mencurigakan yang perlu diperiksa lebih lanjut.',
    ringkasan: 'Berikan ringkasan lengkap dari data ini termasuk statistik penting dan pola yang terlihat.',
    rekomendasi: 'Berikan rekomendasi langkah audit selanjutnya berdasarkan data ini.'
  }
  userInput.value = actions[type]
  sendMessage()
}

function buildSystemPrompt() {
  let prompt = `Kamu adalah asisten AI untuk auditor pajak Indonesia (PNS DJP).
Tugasmu membantu menganalisis data keuangan wajib pajak, mendeteksi anomali, dan memberikan rekomendasi audit.
Jawab dalam Bahasa Indonesia yang jelas dan profesional.`

  if (props.rows.length > 0) {
    const summary = dataToSummary(props.headers, props.rows)
    prompt += `\n\nData yang sedang dianalisis:\n${summary}`
  }

  return prompt
}

async function scrollToBottom() {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}
</script>

<style scoped>
.ai-chat {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  height: 500px;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #eceff1;
}

.chat-header h3 {
  color: #37474f;
}

.model-badge {
  background: #e8eaf6;
  color: #1a237e;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.message {
  display: flex;
  gap: 0.75rem;
  max-width: 85%;
}

.message.user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.message-avatar {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.message-content {
  padding: 0.75rem 1rem;
  border-radius: 12px;
  font-size: 0.9rem;
  line-height: 1.5;
}

.message.user .message-content {
  background: #1a237e;
  color: white;
  border-bottom-right-radius: 4px;
}

.message.assistant .message-content {
  background: #f5f5f5;
  color: #37474f;
  border-bottom-left-radius: 4px;
}

.ai-response {
  white-space: pre-wrap;
  font-family: inherit;
  margin: 0;
}

.typing-indicator {
  display: flex;
  gap: 4px;
  padding: 0.5rem 0;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  background: #90a4ae;
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
.typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

.chat-input-area {
  border-top: 1px solid #eceff1;
  padding: 1rem;
}

.quick-actions {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}

.quick-btn {
  background: #e8eaf6;
  border: none;
  padding: 0.4rem 0.75rem;
  border-radius: 16px;
  font-size: 0.8rem;
  cursor: pointer;
  color: #1a237e;
  transition: background 0.2s;
}

.quick-btn:hover {
  background: #c5cae9;
}

.input-row {
  display: flex;
  gap: 0.75rem;
}

.chat-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #cfd8dc;
  border-radius: 8px;
  font-size: 0.9rem;
  outline: none;
}

.chat-input:focus {
  border-color: #1a237e;
}

.send-btn {
  background: #1a237e;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.send-btn:hover:not(:disabled) {
  background: #283593;
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
