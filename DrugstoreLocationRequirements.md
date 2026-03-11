# on duty drugstores project requirements prompt

## feature: useUserLocation composable

- all the logic related to the user location must be implemented in a composable (useUserLocation.js)
- the composable must have the logic of a future new component that will show a map with the user location and the drugstores locations

## feature: DrugstoreMap component

- a user want to see a map with the user location and the drugstores locations
- the map must be implemented in a component (DrugstoreMap.vue)
- the component should consume the composable and render the map
- the component should use leaflet to render the map
- the component will be used by the DrugstoreCard component to show the drugstores locations
