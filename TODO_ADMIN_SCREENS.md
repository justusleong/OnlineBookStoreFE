# Admin Screens – Implementation Plan

## 1) Information gathered
- App is Angular standalone components using `app.routes.ts` for lazy-loading.
- Current AuthService is mock-only and tracks logged in user via `isLoggedIn` + `loggedInUser` signal; no role-based checks exist yet.
- Existing screens: books list/details, cart, checkout, payment, order history.

## 2) Plan (screens to create)
### 2.1 Manage Books (Admin)
- Create route: `/admin/books`
- Create standalone component: `AdminBooksComponent`
- UI:
  - Books table (title, author, price, stock, categoryId)
  - Add/Edit/Delete buttons
  - Add/Edit form with validation (required fields, price format, non-negative stock)
- Behavior:
  - Prevent invalid submissions; show inline errors

### 2.2 Manage Categories (Admin)
- Create route: `/admin/categories`
- Create `AdminCategoriesComponent`
- UI:
  - Categories list
  - Add/Edit/Delete buttons
  - Form with validation
- Behavior:
  - Prevent duplicates by category name (case-insensitive)

### 2.3 Manage Orders (Admin)
- Create route: `/admin/orders`
- Create `AdminOrdersComponent`
- UI:
  - Orders table
  - Status dropdown (Pending/Paid/Shipped/Delivered)
  - Update button
- Behavior:
  - Update status in shared state (extend OrderService)

### 2.4 Manage Users (Admin)
- Create route: `/admin/users`
- Create `AdminUsersComponent`
- UI:
  - Users list
  - Edit/Delete buttons
- Behavior:
  - Restrict unauthorized actions: only allow when logged-in user has role `admin`
  - If role isn't set in mock data, include a simple admin toggle or ensure an admin exists.

## 3) Dependent files
- `src/app/app.routes.ts`
- `src/app/app.ts` / `src/app/app.html` (to add admin nav links and/or hide screens)
- `src/app/auth/auth.service.ts` (extend to include `role` and helpers)
- `src/app/books/book.service.ts` (extend for CRUD or admin state)
- `src/app/orders/order.service.ts` (add `updateStatus`)

## 4) Followup steps
- Run `npm run dev` and verify navigation + CRUD interactions in UI.
- Manually test role restriction.


