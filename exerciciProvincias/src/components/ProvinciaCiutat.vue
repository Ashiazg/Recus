<script setup lang="ts">
import { computed, ref } from 'vue'
import arbolData from '@/data/arbol.json'

interface Town {
  parent_code: string
  code: string
  label: string
}

interface Province {
  parent_code: string
  code: string
  label: string
  towns: Town[]
}

interface Community {
  parent_code: string
  code: string
  label: string
  provinces: Province[]
}

const communities = arbolData as Community[]

const selectedCommunity = ref('')
const selectedProvince = ref('')
const selectedCity = ref('')

const result = ref<{
  comunitat: string
  provincia: string
  ciutat: string
} | null>(null)

const currentCommunity = computed(() =>
  communities.find((community) => community.code === selectedCommunity.value),
)

const provinces = computed(() => currentCommunity.value?.provinces ?? [])

const currentProvince = computed(() =>
  provinces.value.find((province) => province.code === selectedProvince.value),
)

const towns = computed(() => currentProvince.value?.towns ?? [])

function changeCommunity() {
  selectedProvince.value = ''
  selectedCity.value = ''
  result.value = null
}

function changeProvince() {
  selectedCity.value = ''
  result.value = null
}

function showResult() {
  const city = towns.value.find((town) => town.code === selectedCity.value)

  if (!currentCommunity.value || !currentProvince.value || !city) {
    return
  }

  result.value = {
    comunitat: currentCommunity.value.label,
    provincia: currentProvince.value.label,
    ciutat: city.label,
  }

  selectedCommunity.value = ''
  selectedProvince.value = ''
  selectedCity.value = ''
}
</script>

<template>
  <section class="box">
    <h2>Selectors provincia / ciutat</h2>

    <form class="form" @submit.prevent="showResult">
      <label>
        Comunitat autonoma
        <select v-model="selectedCommunity" @change="changeCommunity">
          <option value="">-- Selecciona una comunitat --</option>
          <option v-for="community in communities" :key="community.code" :value="community.code">
            {{ community.label }}
          </option>
        </select>
      </label>

      <label>
        Provincia
        <select v-model="selectedProvince" :disabled="!selectedCommunity" @change="changeProvince">
          <option value="">-- Selecciona una provincia --</option>
          <option v-for="province in provinces" :key="province.code" :value="province.code">
            {{ province.label }}
          </option>
        </select>
      </label>

      <label>
        Poblacio
        <select v-model="selectedCity" :disabled="!selectedProvince" @change="result = null">
          <option value="">-- Selecciona una poblacio --</option>
          <option
            v-for="town in towns"
            :key="`${town.parent_code}-${town.code}-${town.label}`"
            :value="town.code"
          >
            {{ town.label }}
          </option>
        </select>
      </label>

      <button type="submit" :disabled="!selectedCommunity || !selectedProvince || !selectedCity">
        Enviar
      </button>
    </form>

    <div v-if="result" class="result">
      <p>Has seleccionat:</p>
      <ul>
        <li><strong>Comunitat:</strong> {{ result.comunitat }}</li>
        <li><strong>Provincia:</strong> {{ result.provincia }}</li>
        <li><strong>Poblacio:</strong> {{ result.ciutat }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.box {
  max-width: 560px;
  margin: 0 auto;
  padding: 24px;
  background: white;
  border: 1px solid #d8dee9;
  border-radius: 8px;
}

h2 {
  margin-bottom: 18px;
  color: #243b53;
  font-size: 24px;
}

.form {
  display: grid;
  gap: 16px;
}

label {
  display: grid;
  gap: 6px;
  font-weight: 700;
  color: #334e68;
}

select,
button {
  width: 100%;
  padding: 10px;
  border: 1px solid #bcccdc;
  border-radius: 6px;
}

select {
  background: #f8fafc;
}

button {
  border: 0;
  background: #2f6f73;
  color: white;
  cursor: pointer;
  font-weight: 700;
}

button:disabled,
select:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.result {
  margin-top: 20px;
  padding: 14px;
  background: #e8f5e9;
  border: 1px solid #81c784;
  border-radius: 8px;
  color: #1b5e20;
}

.result p {
  margin-bottom: 8px;
  font-weight: 700;
}

.result ul {
  padding-left: 20px;
}
</style>
