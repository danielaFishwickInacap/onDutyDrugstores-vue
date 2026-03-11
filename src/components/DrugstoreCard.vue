<script setup>
defineProps({
  drugstore: {
    type: Object,
    required: true,
  },
})

function formatHour(h) {
  if (!h) return '—'
  return h.substring(0, 5)           // "09:00:00" → "09:00"
}

function formatDistance(km) {
  if (km == null) return ''
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`
}
</script>

<template>
  <article class="drugstore-card">
    <!-- Header -->
    <div class="drugstore-card__header">
      <h3 class="drugstore-card__name">{{ drugstore.name }}</h3>
      <span class="drugstore-card__badge" v-if="drugstore.distance != null">
        📍 {{ formatDistance(drugstore.distance) }}
      </span>
    </div>

    <!-- Body -->
    <div class="drugstore-card__body">
      <div class="drugstore-card__field">
        <span class="drugstore-card__label">Comuna</span>
        <span class="drugstore-card__value">{{ drugstore.storeBasicInfo.comune }}</span>
      </div>

      <div class="drugstore-card__field">
        <span class="drugstore-card__label">Dirección</span>
        <span class="drugstore-card__value">{{ drugstore.storeBasicInfo.address }}</span>
      </div>

      <div class="drugstore-card__field">
        <span class="drugstore-card__label">Teléfono</span>
        <span class="drugstore-card__value">
          <a :href="'tel:' + drugstore.storeBasicInfo.phone" class="drugstore-card__link">
            {{ drugstore.storeBasicInfo.phone }}
          </a>
        </span>
      </div>
    </div>

    <!-- Footer -->
    <div class="drugstore-card__footer">
      <div class="drugstore-card__hours">
        <span class="drugstore-card__hours-icon">🕐</span>
        {{ formatHour(drugstore.opening) }} — {{ formatHour(drugstore.close) }}
      </div>
      <div class="drugstore-card__date">{{ drugstore.date }}</div>
    </div>
  </article>
</template>

<style scoped>
/* ===== Block ===== */
.drugstore-card {
  background: linear-gradient(145deg, #1e293b, #0f172a);
  border: 1px solid rgba(99, 220, 168, 0.15);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  position: relative;
  overflow: hidden;
}

.drugstore-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: radial-gradient(circle at 30% -20%, rgba(99, 220, 168, 0.08), transparent 60%);
  pointer-events: none;
}

.drugstore-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(99, 220, 168, 0.12);
  border-color: rgba(99, 220, 168, 0.35);
}

/* ===== Header ===== */
.drugstore-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 0.75rem;
}

.drugstore-card__name {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: #f1f5f9;
  line-height: 1.3;
}

.drugstore-card__badge {
  flex-shrink: 0;
  font-size: 0.75rem;
  font-weight: 600;
  color: #63dca8;
  background: rgba(99, 220, 168, 0.12);
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  white-space: nowrap;
}

/* ===== Body ===== */
.drugstore-card__body {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.drugstore-card__field {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.drugstore-card__label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #64748b;
}

.drugstore-card__value {
  font-size: 0.92rem;
  color: #cbd5e1;
}

.drugstore-card__link {
  color: #63dca8;
  text-decoration: none;
  transition: color 0.2s;
}

.drugstore-card__link:hover {
  color: #86efac;
  text-decoration: underline;
}

/* ===== Footer ===== */
.drugstore-card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(100, 116, 139, 0.2);
}

.drugstore-card__hours {
  font-size: 0.85rem;
  font-weight: 600;
  color: #63dca8;
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.drugstore-card__hours-icon {
  font-size: 1rem;
}

.drugstore-card__date {
  font-size: 0.75rem;
  color: #475569;
  font-weight: 500;
}
</style>
