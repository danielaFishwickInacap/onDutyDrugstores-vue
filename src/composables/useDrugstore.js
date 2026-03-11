import { ref, computed, watch } from 'vue'
import { useUserLocation, haversineKm } from './useUserLocation.js'

/**
 * Maps raw API item → domain model.
 */
function mapToDomain(item) {
  return {
    id: item.local_id,
    name: item.local_nombre,
    location: {
      latitude: parseFloat(item.local_lat),
      longitude: parseFloat(item.local_lng),
    },
    storeBasicInfo: {
      comune: item.comuna_nombre,
      address: item.local_direccion,
      phone: item.local_telefono,
    },
    opening: item.funcionamiento_hora_apertura,
    close: item.funcionamiento_hora_cierre,
    date: item.fecha,
  }
}

/**
 * Composable that fetches on-duty drugstores, maps them to the domain model,
 * sorts by distance to the user's geolocation, and exposes a reactive limit
 * for filtering how many cards to display.
 *
 * Consumes useUserLocation for all geolocation concerns.
 */
export function useDrugstore() {
  const { userLocation, locationLoading, locationError } = useUserLocation()

  const drugstores = ref([])
  const limit = ref(10)
  const loading = ref(true)
  const error = ref(null)

  const visibleDrugstores = computed(() => drugstores.value.slice(0, limit.value))

  /**
   * Fetch drugstores from MINSAL API (proxied via Vite).
   */
  async function fetchDrugstores() {
    const res = await fetch('/api/getLocalesTurnos.php')
    if (!res.ok) throw new Error(`Error HTTP ${res.status}`)
    return res.json()
  }

  /**
   * Fetch & sort once user location is available.
   */
  async function loadDrugstores(location) {
    loading.value = true
    error.value = null

    try {
      const raw = await fetchDrugstores()
      const mapped = raw.map(mapToDomain)

      // Sort by distance (ascending)
      const { latitude: uLat, longitude: uLng } = location
      mapped.forEach((d) => {
        d.distance = haversineKm(uLat, uLng, d.location.latitude, d.location.longitude)
      })
      mapped.sort((a, b) => a.distance - b.distance)

      drugstores.value = mapped
    } catch (err) {
      console.error(err)
      error.value = err.message || 'Error desconocido'
    } finally {
      loading.value = false
    }
  }

  // Watch for the location to become available, then fetch.
  watch(
    userLocation,
    (loc) => {
      if (loc) loadDrugstores(loc)
    },
    { immediate: true },
  )

  // Surface location errors
  watch(locationError, (err) => {
    if (err) {
      error.value = err
      loading.value = false
    }
  })

  return {
    drugstores,
    visibleDrugstores,
    limit,
    loading,
    error,
    userLocation,
  }
}
