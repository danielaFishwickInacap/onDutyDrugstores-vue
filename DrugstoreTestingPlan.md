# on duty drugstores project. step 3 testing plan

## component: DrugstoreCard

- **Unit Tests:**
  - Verify that the drugstore name, address, and distance are rendered correctly.
  - Ensure the "Open/Closed" status badge reflects the `isOpen` prop.
  - Check that the phone number is formatted according to local standards.
- **Interaction Tests:**
  - Verify that clicking the card triggers the navigation to the details page.
  - Ensure the "Call" button initiates a phone call action.
  - Verify that clicking the address opens the location in a map application.
- **Edge Cases:**
  - Display a placeholder image if the drugstore image URL is missing.
  - Handle extremely long drugstore names using text truncation.
  - Show a fallback message if the distance cannot be calculated.

## composable: useDrugstore

- **Unit Tests:**
  - Verify that the drugstore name, address, and distance are rendered correctly.
  - Ensure the "Open/Closed" status badge reflects the `isOpen` prop.
  - Check that the phone number is formatted according to local standards.
- **Interaction Tests:**
  - Verify that clicking the card triggers the navigation to the details page.
  - Ensure the "Call" button initiates a phone call action.
  - Verify that clicking the address opens the location in a map application.
- **Edge Cases:**
  - Display a placeholder image if the drugstore image URL is missing.
  - Handle extremely long drugstore names using text truncation.
  - Show a fallback message if the distance cannot be calculated.
