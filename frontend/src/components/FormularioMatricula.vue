<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#05030a] via-[#120a22] to-[#05030a] px-4">
    <div class="grid md:grid-cols-2 bg-[#0b0714] border border-white/10 rounded-3xl shadow-2xl overflow-hidden max-w-5xl w-full">

      <!-- LADO ESQUERDO -->
      <div class="hidden md:flex flex-col justify-center bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white p-10">
        <h1 class="text-4xl font-bold mb-4">Matrícula</h1>
        <p class="text-lg opacity-90">
          Comece sua jornada na tecnologia com cursos modernos e práticos.
        </p>
      </div>

      <!-- LADO DIREITO -->
      <div class="p-8 md:p-12 text-white">
        <h2 class="text-3xl font-bold mb-2">📚 Matrícula</h2>
        <p class="text-gray-400 mb-8">Preencha seus dados</p>

        <form @submit.prevent="handleSubmit" class="space-y-5">
          <!-- Nome -->
          <div>
            <label class="text-sm text-gray-400">Nome completo</label>
            <input
              v-model="form.nome"
              type="text"
              placeholder="Digite seu nome"
              class="w-full mt-1 px-4 py-3 bg-[#05030a] border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <!-- Email -->
          <div>
            <label class="text-sm text-gray-400">E-mail</label>
            <input
              v-model="form.email"
              type="email"
              placeholder="seu@email.com"
              class="w-full mt-1 px-4 py-3 bg-[#05030a] border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <!-- Curso -->
          <div>
            <label class="text-sm text-gray-400">Curso</label>
            <select
              v-model="form.cursoId"
              class="w-full mt-1 px-4 py-3 bg-[#05030a] border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
            >
              <option disabled value="">Selecione um curso</option>
              <option v-for="curso in cursos" :key="curso.id" :value="curso.id">
                {{ curso.nome }}
              </option>
            </select>
          </div>

          <!-- BOTÃO -->
          <button
            type="submit"
            class="w-full bg-gradient-to-r from-purple-600 to-fuchsia-500 hover:opacity-90 transition text-white font-semibold py-3 rounded-xl"
          >
            Confirmar matrícula
          </button>
        </form>

        <p v-if="mensagem" class="mt-5 text-sm text-green-400 font-medium">
          {{ mensagem }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'

type Curso = {
  id: number
  nome: string
}

const cursos = ref<Curso[]>([
  { id: 1, nome: 'Lógica de Programação' },
  { id: 2, nome: 'Python para Iniciantes' },
  { id: 3, nome: 'Banco de Dados com SQL' }
])

const form = reactive({
  nome: '',
  email: '',
  cursoId: ''
})

const mensagem = ref('')

const handleSubmit = () => {
  if (!form.nome || !form.email || !form.cursoId) {
    mensagem.value = 'Preencha todos os campos.'
    return
  }

  mensagem.value = 'Matrícula enviada com sucesso!'
  console.log('Dados enviados:', { ...form })
}
</script>