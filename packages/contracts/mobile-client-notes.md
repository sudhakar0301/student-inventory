# Mobile Client Notes (Android + iOS)

Use the same backend APIs for both Android and iOS clients.

## Contract
- Base path: `/api/v1`
- Payload type: JSON
- Auth pattern: token-based (demo token in current scaffold)

## Suggested mobile stack
- React Native with a shared API client module
- Reuse endpoint models from this folder

## Key flows exposed
- Auth: `/auth/register`, `/auth/login`
- Students: `/students`, `/recommendations/:studentId`
- Catalog: `/products`, `/products/:productId`
- Cart: `/cart/*`
- Checkout and payment: `/checkout`, `/payments/authorize`
- Orders and invoices: `/orders`, `/invoices/:orderId`
