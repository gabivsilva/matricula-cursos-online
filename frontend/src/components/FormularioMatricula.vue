<template>
  <div
    style="
      min-height: 100vh;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      box-sizing: border-box;
    "
  >
    <div
      style="
        background: white;
        padding: 36px 28px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        width: 100%;
        max-width: 380px;
      "
    >
      <h1
        style="
          text-align: center;
          font-size: 28px;
          color: #1e40af;
          margin-bottom: 30px;
          font-weight: bold;
        "
      >
        Faça sua matrícula!
      </h1>

      <form
        @submit.prevent="handleSubmit"
        style="
          display: flex;
          flex-direction: column;
          gap: 20px;
        "
      >
        <div>
          <label
            style="
              display: block;
              margin-bottom: 6px;
              font-size: 14px;
              color: #374151;
            "
          >
            Nome Completo
          </label>
          <input
            v-model="form.nome"
            @blur="validateNome"
            type="text"
            placeholder="Seu nome completo"
            style="
              width: 100%;
              padding: 14px;
              border: 1px solid #d1d5db;
              border-radius: 8px;
              font-size: 16px;
              box-sizing: border-box;
            "
          />
          <p
            v-if="errors.nome"
            style="
              color: red;
              font-size: 13px;
              margin-top: 4px;
            "
          >
            {{ errors.nome }}
          </p>
        </div>

        <div>
          <label
            style="
              display: block;
              margin-bottom: 6px;
              font-size: 14px;
              color: #374151;
            "
          >
            E-mail
          </label>
          <input
            v-model="form.email"
            @blur="validateEmail"
            type="email"
            placeholder="seu@email.com"
            style="
              width: 100%;
              padding: 14px;
              border: 1px solid #d1d5db;
              border-radius: 8px;
              font-size: 16px;
              box-sizing: border-box;
            "
          />
          <p
            v-if="errors.email"
            style="
              color: red;
              font-size: 13px;
              margin-top: 4px;
            "
          >
            {{ errors.email }}
          </p>
        </div>

        <div>
          <label
            style="
              display: block;
              margin-bottom: 6px;
              font-size: 14px;
              color: #374151;
            "
          >
            Selecione o Curso
          </label>
          <select
            v-model="form.cursoId"
            @change="validateCurso"
            style="
              width: 100%;
              padding: 14px;
              border: 1px solid #d1d5db;
              border-radius: 8px;
              font-size: 16px;
              background: white;
              box-sizing: border-box;
            "
          >
            <option value="0" disabled>Selecione uma opção</option>
            <option v-for="curso in cursos" :key="curso.id" :value="curso.id">
              {{ curso.nome }}
            </option>
          </select>
          <p
            v-if="errors.cursoId"
            style="
              color: red;
              font-size: 13px;
              margin-top: 4px;
            "
          >
            {{ errors.cursoId }}
          </p>
        </div>

        <button
          type="submit"
          :disabled="loading || !isValid"
          style="
            width: 100%;
            padding: 14px;
            background: #3b82f6;
            color: white;
            font-weight: 600;
            border-radius: 8px;
            font-size: 16px;
            cursor: pointer;
            border: none;
          "
        >
          {{ loading ? 'Enviando...' : 'Matricular' }}
        </button>
      </form>

      <p
        v-if="successMessage"
        style="
          margin-top: 20px;
          color: green;
          text-align: center;
          font-weight: 500;
        "
      >
        {{ successMessage }}
      </p>

      <p
        v-if="errorMessage"
        style="
          margin-top: 20px;
          color: red;
          text-align: center;
          font-weight: 500;
        "
      >
        {{ errorMessage }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'

const API_URL = 'http://127.0.0.1:3000'

interface Curso {
  id: number
  nome: string
}

const cursos = ref<Curso[]>([])
const form = ref({
  nome: '',
  email: '',
  cursoId: 0
})

const errors = ref({
  nome: '',
  email: '',
  cursoId: ''
})

const loading = ref(false)
const successMessage = ref('')
const errorMessage = ref('')

const validateNome = () => {
  errors.value.nome = form.value.nome.trim() ? '' : 'Nome é obrigatório'
}

const validateEmail = () => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  errors.value.email = regex.test(form.value.email) ? '' : 'E-mail inválido'
}

const validateCurso = () => {
  errors.value.cursoId = form.value.cursoId > 0 ? '' : 'Selecione um curso'
}

const isValid = computed(() => {
  return (
    form.value.nome.trim() !== '' &&
    form.value.email !== '' &&
    form.value.cursoId > 0 &&
    !errors.value.nome &&
    !errors.value.email &&
    !errors.value.cursoId
  )
})

onMounted(async () => {
  try {
    const res = await axios.get(`${API_URL}/cursos`)
    cursos.value = res.data
  } catch (e) {
    errorMessage.value = 'Erro ao carregar cursos'
  }
})

const handleSubmit = async () => {
  validateNome()
  validateEmail()
  validateCurso()

  if (!isValid.value) return

  loading.value = true
  successMessage.value = ''
  errorMessage.value = ''

  try {
    const res = await axios.post(`${API_URL}/matricula`, form.value)
    successMessage.value = res.data.message || 'Matrícula realizada com sucesso! 🎉'
    form.value = { nome: '', email: '', cursoId: 0 }
  } catch (err: any) {
    errorMessage.value = err.response?.data?.error || 'Erro ao matricular'
  } finally {
    loading.value = false
  }
}
</script>