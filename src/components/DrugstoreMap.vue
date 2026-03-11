<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const props = defineProps({
  drugstores: {
    type: Array,
    required: true,
  },
  userLocation: {
    type: Object,
    default: null,
  },
})

const mapContainer = ref(null)
let map = null
let userMarker = null
const drugstoreMarkers = ref([])

// Custom icons
const userIcon = L.divIcon({
  className: 'drugstore-map__user-icon',
  html: '<div class="drugstore-map__user-pulse"></div>',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
})

const storeIcon = L.divIcon({
  className: 'drugstore-map__store-icon',
  html: `<svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill="#63dca8"/>
    <circle cx="12" cy="11" r="5" fill="#0f172a"/>
  </svg>`,
  iconSize: [24, 32],
  iconAnchor: [12, 32],
  popupAnchor: [0, -34],
})

function initMap() {
  if (!mapContainer.value || map) return

  const center = props.userLocation
    ? [props.userLocation.latitude, props.userLocation.longitude]
    : [-33.45, -70.65] // Santiago default

  map = L.map(mapContainer.value, {
    center,
    zoom: 13,
    zoomControl: true,
    attributionControl: false,
  })

  // Dark tiles
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
  }).addTo(map)

  // Attribution (small)
  L.control
    .attribution({ prefix: false })
    .addAttribution('© <a href="https://carto.com/">CARTO</a>')
    .addTo(map)

  updateMarkers()
}

function updateMarkers() {
  if (!map) return

  // Clear existing drugstore markers
  drugstoreMarkers.value.forEach((m) => map.removeLayer(m))
  drugstoreMarkers.value = []

  const bounds = []

  // User marker
  if (props.userLocation) {
    const latlng = [props.userLocation.latitude, props.userLocation.longitude]
    if (userMarker) {
      userMarker.setLatLng(latlng)
    } else {
      userMarker = L.marker(latlng, { icon: userIcon })
        .addTo(map)
        .bindPopup('<strong>📍 Tu ubicación</strong>')
    }
    bounds.push(latlng)
  }

  // Drugstore markers
  props.drugstores.forEach((ds) => {
    const latlng = [ds.location.latitude, ds.location.longitude]
    const marker = L.marker(latlng, { icon: storeIcon })
      .addTo(map)
      .bindPopup(
        `<strong>${ds.name}</strong><br/>${ds.storeBasicInfo.address}<br/><em>${ds.storeBasicInfo.comune}</em>`,
      )
    drugstoreMarkers.value.push(marker)
    bounds.push(latlng)
  })

  // Fit bounds
  if (bounds.length > 1) {
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 })
  } else if (bounds.length === 1) {
    map.setView(bounds[0], 13)
  }
}

watch(() => props.drugstores, updateMarkers, { deep: true })
watch(() => props.userLocation, updateMarkers, { deep: true })

onMounted(() => {
  initMap()
})

onBeforeUnmount(() => {
  if (map) {
    map.remove()
    map = null
  }
})
</script>

<template>
  <div class="drugstore-map">
    <div ref="mapContainer" class="drugstore-map__container"></div>
  </div>
</template>

<style scoped>
/* ===== Leaflet pane fix (prevent global CSS reset interference) ===== */
:deep(.leaflet-pane),
:deep(.leaflet-tile),
:deep(.leaflet-marker-icon),
:deep(.leaflet-marker-shadow),
:deep(.leaflet-tile-container),
:deep(.leaflet-pane > svg),
:deep(.leaflet-pane > canvas),
:deep(.leaflet-zoom-box),
:deep(.leaflet-image-layer),
:deep(.leaflet-layer) {
  position: absolute;
  left: 0;
  top: 0;
}

/* ===== Block ===== */
.drugstore-map {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(99, 220, 168, 0.15);
  margin-bottom: 2rem;
}

.drugstore-map__container {
  width: 100%;
  height: 400px;
}

/* ===== User marker pulse ===== */
:deep(.drugstore-map__user-icon) {
  background: none;
  border: none;
}

:deep(.drugstore-map__user-pulse) {
  width: 20px;
  height: 20px;
  background: #38bdf8;
  border: 3px solid #ffffff;
  border-radius: 50%;
  box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.4);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.5);
  }
  70% {
    box-shadow: 0 0 0 14px rgba(56, 189, 248, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(56, 189, 248, 0);
  }
}

/* ===== Store icon ===== */
:deep(.drugstore-map__store-icon) {
  background: none;
  border: none;
}

/* ===== Leaflet popup override ===== */
:deep(.leaflet-popup-content-wrapper) {
  background: #1e293b;
  color: #e2e8f0;
  border-radius: 10px;
  border: 1px solid rgba(99, 220, 168, 0.2);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
}

:deep(.leaflet-popup-tip) {
  background: #1e293b;
}

:deep(.leaflet-popup-content) {
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  line-height: 1.5;
  margin: 10px 14px;
}

@media (max-width: 640px) {
  .drugstore-map__container {
    height: 280px;
  }
}
</style>
