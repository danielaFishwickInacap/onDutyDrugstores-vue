import { ref, onMounted } from 'vue'

/**
 * Haversine formula — distance in km between two lat/lng points.
 */
export function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371
  const toRad = (deg) => (deg * Math.PI) / 180
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

/**
 * Composable that encapsulates all user-location logic.
 *
 * Returns reactive refs for the user's coordinates, loading state,
 * and error, plus the haversineKm utility.
 */
export function useUserLocation() {
  const userLocation = ref(null)
  const locationLoading = ref(true)
  const locationError = ref(null)

  /**
   * Request the browser's geolocation.
   */
  function requestLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocalización no soportada por el navegador.'))
        return
      }
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          }),
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000 },
      )
    })
  }

  async function init() {
    locationLoading.value = true
    locationError.value = null
    try {
      userLocation.value = await requestLocation()
    } catch (err) {
      console.error(err)
      locationError.value = err.message || 'Error obteniendo ubicación'
    } finally {
      locationLoading.value = false
    }
  }

  onMounted(init)

  return {
    userLocation,
    locationLoading,
    locationError,
    haversineKm,
  }
}
