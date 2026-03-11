<script setup>
import { useDrugstore } from './composables/useDrugstore.js'
import DrugstoreCard from './components/DrugstoreCard.vue'
import DrugstoreMap from './components/DrugstoreMap.vue'

const { visibleDrugstores, limit, loading, error, userLocation } = useDrugstore()

const filterOptions = [5, 10, 15, 20]
</script>

<template>
  <div class="app">
    <!-- Header -->
    <header class="app__header">
      <h1 class="app__title">🏥 Farmacias de Turno</h1>
      <p class="app__subtitle">Farmacias abiertas más cercanas a tu ubicación</p>
    </header>

    <!-- Filter controls -->
    <nav class="app__filter">
      <span class="app__filter-label">Mostrar:</span>
      <label
        v-for="opt in filterOptions"
        :key="opt"
        class="app__filter-option"
        :class="{ 'app__filter-option--active': limit === opt }"
      >
        <input
          type="radio"
          :value="opt"
          v-model="limit"
          class="app__filter-radio"
        />
        {{ opt }}
      </label>
    </nav>

    <!-- Loading state -->
    <div v-if="loading" class="app__status">
      <div class="app__spinner"></div>
      <p>Obteniendo ubicación y farmacias…</p>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="app__status app__status--error">
      <p>⚠️ {{ error }}</p>
    </div>

    <!-- Map -->
    <DrugstoreMap
      v-else
      :drugstores="visibleDrugstores"
      :user-location="userLocation"
    />

    <!-- Cards grid -->
    <div v-if="!loading && !error" class="app__grid">
      <DrugstoreCard
        v-for="ds in visibleDrugstores"
        :key="ds.id"
        :drugstore="ds"
      />
    </div>
  </div>
</template>

<style>
/* ===== Reset & base ===== */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background: #0b1120;
  color: #e2e8f0;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

/* ===== App block ===== */
.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 4rem;
}

/* ===== Header ===== */
.app__header {
  text-align: center;
  margin-bottom: 2rem;
}

.app__title {
  font-size: 2.2rem;
  font-weight: 800;
  background: linear-gradient(135deg, #63dca8, #38bdf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.4rem;
}

.app__subtitle {
  color: #64748b;
  font-size: 1rem;
}

/* ===== Filter ===== */
.app__filter {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
}

.app__filter-label {
  font-weight: 600;
  color: #94a3b8;
  margin-right: 0.25rem;
}

.app__filter-option {
  cursor: pointer;
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  border: 1px solid rgba(99, 220, 168, 0.2);
  font-size: 0.88rem;
  font-weight: 600;
  color: #94a3b8;
  transition: all 0.2s ease;
  user-select: none;
}

.app__filter-radio {
  display: none;
}

.app__filter-option:hover {
  border-color: rgba(99, 220, 168, 0.45);
  color: #cbd5e1;
}

.app__filter-option--active {
  background: rgba(99, 220, 168, 0.15);
  border-color: #63dca8;
  color: #63dca8;
}

/* ===== Status / Loading ===== */
.app__status {
  text-align: center;
  padding: 4rem 1rem;
  color: #94a3b8;
  font-size: 1.05rem;
}

.app__status--error {
  color: #f87171;
}

.app__spinner {
  width: 40px;
  height: 40px;
  margin: 0 auto 1rem;
  border: 3px solid rgba(99, 220, 168, 0.15);
  border-top-color: #63dca8;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ===== Card grid ===== */
.app__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

/* Responsive */
@media (max-width: 640px) {
  .app {
    padding: 1.5rem 1rem 3rem;
  }

  .app__title {
    font-size: 1.6rem;
  }

  .app__grid {
    grid-template-columns: 1fr;
  }
}
</style>
