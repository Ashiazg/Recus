<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useField, useForm } from 'vee-validate'
import 'bootstrap/dist/css/bootstrap.min.css'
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

const communities = arbolData as Community[]
const submitted = ref(false)
const submittedData = ref<RegisterData | null>(null)

const { handleSubmit, resetForm, isSubmitting, setFieldValue } = useForm<RegisterData>({
  initialValues: {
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
  },
})

const required = (message: string) => (value: string) => value.trim() !== '' || message

const { value: nom, errorMessage: nomError } = useField<string>(
  'nom',
  required('El nom es obligatori'),
)
const { value: cognoms, errorMessage: cognomsError } = useField<string>(
  'cognoms',
  required('Els cognoms son obligatoris'),
)
const { value: email, errorMessage: emailError } = useField<string>('email', (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Email no valid',
)
const { value: telefon, errorMessage: telefonError } = useField<string>('telefon', (value) =>
  /^\d{9}$/.test(value) || 'El telefon ha de tenir 9 digits',
)
const { value: dataNaixement, errorMessage: dataNaixementError } = useField<string>(
  'dataNaixement',
  (value) => /^\d{2}\/\d{2}\/\d{4}$/.test(value) || 'Format: DD/MM/YYYY',
)
const { value: contrasenya, errorMessage: contrasenyaError } = useField<string>(
  'contrasenya',
  (value) => {
    const valid = value.length >= 12 && /\d/.test(value) && /[^a-zA-Z0-9]/.test(value)
    return valid || 'Minim 12 caracters, 1 numero i 1 caracter especial'
  },
)
const { value: verificacioContrasenya, errorMessage: verificacioContrasenyaError } =
  useField<string>('verificacioContrasenya', (value) => {
    return value === contrasenya.value || 'Les contrasenyes no coincideixen'
  })
const { value: adreca, errorMessage: adrecaError } = useField<string>(
  'adreca',
  required("L'adreca es obligatoria"),
)
const { value: comunitat, errorMessage: comunitatError } = useField<string>(
  'comunitat',
  required('Selecciona una comunitat'),
)
const { value: provincia, errorMessage: provinciaError } = useField<string>(
  'provincia',
  required('Selecciona una provincia'),
)
const { value: poblacio, errorMessage: poblacioError } = useField<string>(
  'poblacio',
  required('Selecciona una poblacio'),
)
const { value: codiPostal, errorMessage: codiPostalError } = useField<string>(
  'codiPostal',
  (value) => {
    if (!/^\d{5}$/.test(value)) {
      return 'El codi postal ha de tenir 5 digits'
    }

    const prefix = provincia.value.padStart(2, '0')
    return value.startsWith(prefix) || `El codi postal ha de comencar per ${prefix}`
  },
)

const currentCommunity = computed(() =>
  communities.find((community) => community.code === comunitat.value),
)

const provinces = computed(() => currentCommunity.value?.provinces ?? [])

const currentProvince = computed(() =>
  provinces.value.find((item) => item.code === provincia.value),
)

const towns = computed(() => currentProvince.value?.towns ?? [])

watch(comunitat, () => {
  setFieldValue('provincia', '')
  setFieldValue('poblacio', '')
  setFieldValue('codiPostal', '')
})

watch(provincia, () => {
  setFieldValue('poblacio', '')
  setFieldValue('codiPostal', '')
})

const sendForm = handleSubmit(async (data) => {
  try {
    const response = await fetch('http://localhost:3001/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (!response.ok) throw new Error('Error al servidor')
  } catch (error) {
    console.warn('json-server no esta en marxa', error)
  } finally {
    submittedData.value = { ...data }
    submitted.value = true
  }
})

function newRegister() {
  resetForm()
  submitted.value = false
  submittedData.value = null
}
</script>

<template>
  <main class="container py-4">
    <div v-if="submitted && submittedData" class="card border-primary shadow-sm">
      <div class="card-body text-center py-5">
        <h2 class="text-primary">Registre completat!</h2>
        <p class="text-muted">
          Benvingut/da,
          <strong>{{ submittedData.nom }} {{ submittedData.cognoms }}</strong>
        </p>
        <p class="text-muted">
          Email: <strong>{{ submittedData.email }}</strong>
        </p>
        <button class="btn btn-primary" type="button" @click="newRegister">
          Nou registre
        </button>
      </div>
    </div>

    <div v-else class="card shadow-sm">
      <div class="card-header bg-primary text-white">
        <h2 class="h4 mb-0">Register 2</h2>
        <small>Formulari amb vee-validate i Bootstrap</small>
      </div>

      <div class="card-body">
        <form @submit.prevent="sendForm" novalidate>
          <h3 class="h6 text-uppercase text-muted border-bottom pb-2">Dades personals</h3>

          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Nom *</label>
              <input v-model="nom" class="form-control" :class="{ 'is-invalid': nomError }" />
              <div class="invalid-feedback">{{ nomError }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Cognoms *</label>
              <input
                v-model="cognoms"
                class="form-control"
                :class="{ 'is-invalid': cognomsError }"
              />
              <div class="invalid-feedback">{{ cognomsError }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Email *</label>
              <input
                v-model="email"
                type="email"
                class="form-control"
                :class="{ 'is-invalid': emailError }"
              />
              <div class="invalid-feedback">{{ emailError }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Telefon *</label>
              <input
                v-model="telefon"
                class="form-control"
                placeholder="612345678"
                :class="{ 'is-invalid': telefonError }"
              />
              <div class="invalid-feedback">{{ telefonError }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Data de naixement * (DD/MM/YYYY)</label>
              <input
                v-model="dataNaixement"
                class="form-control"
                placeholder="25/03/1999"
                :class="{ 'is-invalid': dataNaixementError }"
              />
              <div class="invalid-feedback">{{ dataNaixementError }}</div>
            </div>
          </div>

          <h3 class="h6 text-uppercase text-muted border-bottom pb-2 mt-4">Seguretat</h3>

          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Contrasenya *</label>
              <input
                v-model="contrasenya"
                type="password"
                class="form-control"
                :class="{ 'is-invalid': contrasenyaError }"
              />
              <div class="invalid-feedback">{{ contrasenyaError }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Verificacio contrasenya *</label>
              <input
                v-model="verificacioContrasenya"
                type="password"
                class="form-control"
                :class="{ 'is-invalid': verificacioContrasenyaError }"
              />
              <div class="invalid-feedback">{{ verificacioContrasenyaError }}</div>
            </div>
          </div>

          <h3 class="h6 text-uppercase text-muted border-bottom pb-2 mt-4">Adreca</h3>

          <div class="row g-3">
            <div class="col-12">
              <label class="form-label">Adreca *</label>
              <input
                v-model="adreca"
                class="form-control"
                placeholder="Carrer de la Pau, 42"
                :class="{ 'is-invalid': adrecaError }"
              />
              <div class="invalid-feedback">{{ adrecaError }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Comunitat *</label>
              <select
                v-model="comunitat"
                class="form-select"
                :class="{ 'is-invalid': comunitatError }"
              >
                <option value="">-- Selecciona --</option>
                <option v-for="community in communities" :key="community.code" :value="community.code">
                  {{ community.label }}
                </option>
              </select>
              <div class="invalid-feedback">{{ comunitatError }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Provincia *</label>
              <select
                v-model="provincia"
                class="form-select"
                :disabled="!comunitat"
                :class="{ 'is-invalid': provinciaError }"
              >
                <option value="">-- Selecciona --</option>
                <option v-for="item in provinces" :key="item.code" :value="item.code">
                  {{ item.label }}
                </option>
              </select>
              <div class="invalid-feedback">{{ provinciaError }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Poblacio *</label>
              <select
                v-model="poblacio"
                class="form-select"
                :disabled="!provincia"
                :class="{ 'is-invalid': poblacioError }"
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
              <div class="invalid-feedback">{{ poblacioError }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label">Codi postal *</label>
              <input
                v-model="codiPostal"
                class="form-control"
                maxlength="5"
                placeholder="08001"
                :disabled="!provincia"
                :class="{ 'is-invalid': codiPostalError }"
              />
              <div class="invalid-feedback">{{ codiPostalError }}</div>
            </div>
          </div>

          <button class="btn btn-primary btn-lg mt-4" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Enviant...' : 'Registrar-me' }}
          </button>
        </form>
      </div>
    </div>
  </main>
</template>
