<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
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

interface RegisterData {
  nom: string
  cognoms: string
  email: string
  telefon: string
  dataNaixement: string
  contrasenya: string
  verificacioContrasenya: string
  adreca: string
  comunitat: string
  provincia: string
  poblacio: string
  codiPostal: string
}

defineProps<{
  title: string
  subtitle: string
}>()

const communities = arbolData as Community[]

const form = reactive<RegisterData>({
  nom: '',
  cognoms: '',
  email: '',
  telefon: '',
  dataNaixement: '',
  contrasenya: '',
  verificacioContrasenya: '',
  adreca: '',
  comunitat: '',
  provincia: '',
  poblacio: '',
  codiPostal: '',
})

const errors = ref<Partial<Record<keyof RegisterData, string>>>({})
const submitted = ref(false)
const submitting = ref(false)

const currentCommunity = computed(() =>
  communities.find((community) => community.code === form.comunitat),
)

const provinces = computed(() => currentCommunity.value?.provinces ?? [])

const currentProvince = computed(() =>
  provinces.value.find((province) => province.code === form.provincia),
)

const towns = computed(() => currentProvince.value?.towns ?? [])

function changeCommunity() {
  form.provincia = ''
  form.poblacio = ''
  form.codiPostal = ''
}

function changeProvince() {
  form.poblacio = ''
  form.codiPostal = ''
}

function validateForm() {
  const newErrors: Partial<Record<keyof RegisterData, string>> = {}

  if (!form.nom.trim()) newErrors.nom = 'El nom es obligatori'
  if (!form.cognoms.trim()) newErrors.cognoms = 'Els cognoms son obligatoris'

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = 'Email no valid'
  }

  if (!/^\d{9}$/.test(form.telefon)) {
    newErrors.telefon = 'El telefon ha de tenir 9 digits'
  }

  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(form.dataNaixement)) {
    newErrors.dataNaixement = 'Format: DD/MM/YYYY'
  }

  const passwordOk =
    form.contrasenya.length >= 12 &&
    /\d/.test(form.contrasenya) &&
    /[^a-zA-Z0-9]/.test(form.contrasenya)

  if (!passwordOk) {
    newErrors.contrasenya = 'Minim 12 caracters, 1 numero i 1 caracter especial'
  }

  if (form.contrasenya !== form.verificacioContrasenya) {
    newErrors.verificacioContrasenya = 'Les contrasenyes no coincideixen'
  }

  if (!form.adreca.trim()) newErrors.adreca = "L'adreca es obligatoria"
  if (!form.comunitat) newErrors.comunitat = 'Selecciona una comunitat'
  if (!form.provincia) newErrors.provincia = 'Selecciona una provincia'
  if (!form.poblacio) newErrors.poblacio = 'Selecciona una poblacio'

  const prefix = form.provincia.padStart(2, '0')
  if (!/^\d{5}$/.test(form.codiPostal)) {
    newErrors.codiPostal = 'El codi postal ha de tenir 5 digits'
  } else if (form.provincia && !form.codiPostal.startsWith(prefix)) {
    newErrors.codiPostal = `El codi postal ha de comencar per ${prefix}`
  }

  return newErrors
}

async function sendForm() {
  errors.value = validateForm()

  if (Object.keys(errors.value).length > 0) {
    return
  }

  submitting.value = true

  try {
    const response = await fetch('http://localhost:3001/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    if (!response.ok) throw new Error('Error al servidor')
  } catch (error) {
    console.warn('json-server no esta en marxa', error)
  } finally {
    submitting.value = false
    submitted.value = true
  }
}

function resetForm() {
  form.nom = ''
  form.cognoms = ''
  form.email = ''
  form.telefon = ''
  form.dataNaixement = ''
  form.contrasenya = ''
  form.verificacioContrasenya = ''
  form.adreca = ''
  form.comunitat = ''
  form.provincia = ''
  form.poblacio = ''
  form.codiPostal = ''
  errors.value = {}
  submitted.value = false
}
</script>

<template>
  <section v-if="submitted" class="confirm">
    <h2>Registre completat!</h2>
    <p>
      Benvingut/da, <strong>{{ form.nom }} {{ form.cognoms }}</strong
      >.
    </p>
    <p>
      T'hem enviat un correu a <strong>{{ form.email }}</strong
      >.
    </p>
    <button type="button" @click="resetForm">Nou registre</button>
  </section>

  <section v-else class="box">
    <h2>{{ title }}</h2>
    <p class="subtitle">{{ subtitle }}</p>

    <form @submit.prevent="sendForm" novalidate>
      <fieldset>
        <legend>Dades personals</legend>

        <div class="row">
          <label>
            Nom *
            <input v-model="form.nom" type="text" :class="{ errorInput: errors.nom }" />
            <span v-if="errors.nom">{{ errors.nom }}</span>
          </label>

          <label>
            Cognoms *
            <input v-model="form.cognoms" type="text" :class="{ errorInput: errors.cognoms }" />
            <span v-if="errors.cognoms">{{ errors.cognoms }}</span>
          </label>
        </div>

        <div class="row">
          <label>
            Email *
            <input v-model="form.email" type="email" :class="{ errorInput: errors.email }" />
            <span v-if="errors.email">{{ errors.email }}</span>
          </label>

          <label>
            Telefon *
            <input
              v-model="form.telefon"
              type="tel"
              placeholder="612345678"
              :class="{ errorInput: errors.telefon }"
            />
            <span v-if="errors.telefon">{{ errors.telefon }}</span>
          </label>
        </div>

        <label>
          Data de naixement * (DD/MM/YYYY)
          <input
            v-model="form.dataNaixement"
            type="text"
            placeholder="25/03/1999"
            :class="{ errorInput: errors.dataNaixement }"
          />
          <span v-if="errors.dataNaixement">{{ errors.dataNaixement }}</span>
        </label>
      </fieldset>

      <fieldset>
        <legend>Seguretat</legend>

        <div class="row">
          <label>
            Contrasenya *
            <input
              v-model="form.contrasenya"
              type="password"
              :class="{ errorInput: errors.contrasenya }"
            />
            <span v-if="errors.contrasenya">{{ errors.contrasenya }}</span>
          </label>

          <label>
            Verificacio contrasenya *
            <input
              v-model="form.verificacioContrasenya"
              type="password"
              :class="{ errorInput: errors.verificacioContrasenya }"
            />
            <span v-if="errors.verificacioContrasenya">
              {{ errors.verificacioContrasenya }}
            </span>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Adreca</legend>

        <label>
          Adreca *
          <input
            v-model="form.adreca"
            type="text"
            placeholder="Carrer de la Pau, 42"
            :class="{ errorInput: errors.adreca }"
          />
          <span v-if="errors.adreca">{{ errors.adreca }}</span>
        </label>

        <div class="row">
          <label>
            Comunitat *
            <select
              v-model="form.comunitat"
              :class="{ errorInput: errors.comunitat }"
              @change="changeCommunity"
            >
              <option value="">-- Selecciona --</option>
              <option v-for="community in communities" :key="community.code" :value="community.code">
                {{ community.label }}
              </option>
            </select>
            <span v-if="errors.comunitat">{{ errors.comunitat }}</span>
          </label>

          <label>
            Provincia *
            <select
              v-model="form.provincia"
              :disabled="!form.comunitat"
              :class="{ errorInput: errors.provincia }"
              @change="changeProvince"
            >
              <option value="">-- Selecciona --</option>
              <option v-for="province in provinces" :key="province.code" :value="province.code">
                {{ province.label }}
              </option>
            </select>
            <span v-if="errors.provincia">{{ errors.provincia }}</span>
          </label>
        </div>

        <div class="row">
          <label>
            Poblacio *
            <select
              v-model="form.poblacio"
              :disabled="!form.provincia"
              :class="{ errorInput: errors.poblacio }"
            >
              <option value="">-- Selecciona --</option>
              <option
                v-for="town in towns"
                :key="`${town.parent_code}-${town.code}-${town.label}`"
                :value="town.code"
              >
                {{ town.label }}
              </option>
            </select>
            <span v-if="errors.poblacio">{{ errors.poblacio }}</span>
          </label>

          <label>
            Codi postal *
            <input
              v-model="form.codiPostal"
              type="text"
              maxlength="5"
              placeholder="08001"
              :disabled="!form.provincia"
              :class="{ errorInput: errors.codiPostal }"
            />
            <span v-if="errors.codiPostal">{{ errors.codiPostal }}</span>
          </label>
        </div>
      </fieldset>

      <button type="submit" :disabled="submitting">
        {{ submitting ? 'Enviant...' : 'Registrar-me' }}
      </button>
    </form>
  </section>
</template>

<style scoped>
.box,
.confirm {
  max-width: 760px;
  margin: 0 auto;
  padding: 24px;
  background: white;
  border: 1px solid #d8dee9;
  border-radius: 8px;
}

h2 {
  margin-bottom: 6px;
  color: #243b53;
  font-size: 24px;
}

.subtitle {
  margin-bottom: 18px;
  color: #627d98;
}

form {
  display: grid;
  gap: 18px;
}

fieldset {
  display: grid;
  gap: 12px;
  padding: 16px;
  border: 1px solid #d8dee9;
  border-radius: 8px;
}

legend {
  padding: 0 8px;
  color: #243b53;
  font-weight: 700;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

label {
  display: grid;
  gap: 5px;
  color: #334e68;
  font-weight: 700;
}

input,
select {
  width: 100%;
  padding: 10px;
  border: 1px solid #bcccdc;
  border-radius: 6px;
  background: #f8fafc;
}

input:disabled,
select:disabled,
button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

span {
  color: #c62828;
  font-size: 13px;
  font-weight: 400;
}

.errorInput {
  border-color: #c62828;
}

button {
  width: fit-content;
  padding: 11px 22px;
  border: 0;
  border-radius: 6px;
  background: #2f6f73;
  color: white;
  cursor: pointer;
  font-weight: 700;
}

.confirm {
  margin-top: 32px;
  text-align: center;
}

.confirm p {
  margin-top: 8px;
}

.confirm button {
  margin-top: 18px;
}

@media (max-width: 700px) {
  .row {
    grid-template-columns: 1fr;
  }
}
</style>
