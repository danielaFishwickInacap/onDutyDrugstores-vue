# on-duty drugstores project requirements prompt

hi gem. help me drafting the next project:

## feature: drugstore card component

- a user want to see a card that shows information about opens drugstores nearby to the user actual location.

Considerations:

- card must implement bem css pattern
- logic must be implemented in a composable (useDrugstore.js) which must have the logic of the component
- sfc should consume the composable and render the card
- api is at url https://midas.minsal.cl/farmacia_v2/WS/getLocalesTurnos.php
- sfc uses composition api
- use a filter option to render how many drugstores the user wants to see

- Drugstore at domain level is defined as follow:

  ```json
  {
      id: item.local_id,
      name: item.local_nombre,
      location: {
          latitude: parseFloat(item.local_lat),
          longitude: parseFloat(item.local_lng)
      },
      storeBasicInfo: {
          comune: item.comuna_nombre,
          address: item.local_direccion,
          phone: item.local_telefono
      },
      opening: item.funcionamiento_hora_apertura,
      close: item.funcionamient_hora_cierre,
      date: item.fecha,
  }
  ```

## API RESPONSE EXAMPLE:

```json
[{"fecha":"2026-03-11","local_id":"4","fk_region":"6","fk_comuna":"59","fk_localidad":"17","local_nombre":"CRUZ VERDE","comuna_nombre":"LIMACHE","localidad_nombre":"LIMACHE","local_direccion":"REPUBLICA 281","funcionamiento_hora_apertura":"09:00:00","funcionamiento_hora_cierre":"08:59:00","local_telefono":"+56332418343","local_lat":"-33.0025007197382","local_lng":"-71.2654977848501","funcionamiento_dia":"miercoles"}, ...]
```
