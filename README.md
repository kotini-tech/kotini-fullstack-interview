# Full-Stack Interview Exercise

## Context

You're working on a discount code management system. Users can create discount codes with expiration dates and usage limits, and validate whether codes are still active.

## Your Task

You have 20 minutes to improve and complete this codebase. Follow these steps:

1. **Backend Business Logic**: Extract discount validation logic from the service into a separate, reusable class or function. The validation should check if a code is expired and if it has exceeded its usage limit.

2. **Backend Architecture**: Refactor the service to use dependency injection properly. Create an interface for the repository and inject it into the service.

3. **Backend DTOs**: Add proper validation decorators to `CreateDiscountCodeDto` (e.g., `@IsString()`, `@IsNumber()`, `@IsDate()`).

4. **Backend Tests**: Write at least one unit test for the extracted validation logic, one integration test for an API endpoint, and outline what an E2E test would cover.

5. **Frontend Types**: Complete the TypeScript types in `types/discount-code.ts` and ensure the API client (`lib/api.ts`) has proper return types.

6. **Frontend Components**: Refactor `DiscountCodeForm` to use proper component composition. Extract form fields into smaller, reusable components. Create `DiscountCodeItem` component for displaying individual codes.

7. **Frontend State**: Move the discount codes list state to the appropriate level (consider whether it should be in the page component or a separate container).

## What We're Looking For

- Understanding of different test levels (unit, integration, E2E)
- Type safety and comprehensive test coverage
- SOLID principles (dependency injection, interface segregation, single responsibility)
- React component composition and clear interfaces
- Appropriate state management
- Proper backend layering (controller, service, repository)
- Reusable business logic extraction

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. Start the backend:
   ```bash
   cd backend
   npm run start:dev
   ```

3. Start the frontend (in a new terminal):
   ```bash
   cd frontend
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

## Time Management

Focus on demonstrating the competencies above rather than completing everything. It's better to show good architecture and testing practices on a few items than to rush through everything.

