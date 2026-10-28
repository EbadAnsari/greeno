# Admin Dashboard Implementation Plan & Architecture Report

## 1. Executive Summary & Objective
This report details the architectural blueprint and execution plan to implement the full-featured **Admin Dashboard** and its corresponding backend **Cloud Functions** for **Upgrade Mandi**. 

The design conforms strictly to the modular project conventions:
- Client admin pages in `app/client/src/pages/admin/*.page.tsx` exported via `admin.tsx` and registered in `index.page.ts`.
- Modular admin stores under `app/client/src/stores/admin/*.store.ts` registered in `index.store.ts`.
- Componentized admin UI in `app/client/src/components/admin/<category>/*.tsx` registered in `app/client/src/components/admin/index.ts`.
- Secure callable cloud functions in `app/cloud/src/admin/*.cloud.ts` verified by `verifyAdmin.utils.ts` and sanitized via `utils/sanitize/*.ts`.
- Proper routing in `AdminRoute.tsx`, `route.ts`, and `AppRoutes.tsx`.

---

## 2. Routing Architecture & Access Control

### 2.1 Route Guard: `AdminRoute.tsx`
- **Location:** `app/client/src/routes/AdminRoute.tsx`
- **Logic:**
  - Reads `user`, `profile`, and `loading` from `useProfile()`.
  - While `loading` is true: Displays a clean spinner screen matching brand aesthetics.
  - If `!user`: Redirects to `AppRoute.auth.login`.
  - If `!profile`: Redirects to `AppRoute.auth.setup`.
  - If user is **NOT** admin (`!profile.admin`): Redirects to `AppRoute.app.home`.
  - If user is **blocked**: Redirects to `AppRoute.blocked`.
  - If user **IS** admin (`profile.admin === true`): Renders `<Outlet />` (or the Admin Layout wrapping the admin sub-routes).

### 2.2 Route Configuration: `AppRoute.tsx` & `route.ts`
- Extend `AppRoute` in `app/client/src/routes/route.ts`:
  ```typescript
  admin: {
    dashboard: "/admin/dashboard",
    products: "/admin/products",
    orders: "/admin/orders",
    orderDetail: (oid: string) => `/admin/orders/${oid}`,
    users: "/admin/users",
    profile: "/admin/profile",
  }
  ```
- In `AppRoutes.tsx`:
  - Mount `<Route path="admin" element={<AdminRoute />}>` containing:
    - `<Route index element={<Navigate to={AppRoute.admin.dashboard} replace />} />`
    - `<Route path="dashboard" element={<Admin.DashboardPage />} />`
    - `<Route path="products" element={<Admin.ProductsPage />} />`
    - `<Route path="orders" element={<Admin.OrdersPage />} />`
    - `<Route path="orders/:oid" element={<Admin.OrderDetailPage />} />`
    - `<Route path="users" element={<Admin.UsersPage />} />`
    - `<Route path="profile" element={<Admin.ProfilePage />} />`

---

## 3. Cloud Functions (Backend Architecture)

All admin actions operate via Firebase Functions `onCall`, verified by `verifyAdmin(request.auth)` and sanitized using dedicated sanitizer functions.

### 3.1 Folder Structure
```
app/cloud/src/
├── admin/
│   ├── manageProduct.cloud.ts     # Create, edit, deactivate/activate, delete product
│   ├── manageOrder.cloud.ts       # Edit order status, items, delivery details, pricing
│   ├── manageUser.cloud.ts        # Block/unblock customer, toggle role
│   ├── updateAdminProfile.cloud.ts# Admin profile updating
│   └── index.ts                   # Barrel export for admin cloud functions
├── utils/
│   ├── sanitize/
│   │   ├── index.ts               # Sanitize namespace aggregator
│   │   ├── sanitizeOrder.ts       # Existing order sanitizer
│   │   ├── sanitizeProduct.ts     # Sanitize product create/update payload
│   │   ├── sanitizeOrderUpdate.ts # Sanitize admin order modifications
│   │   ├── sanitizeUserAction.ts  # Sanitize user block/unblock payload
│   │   └── sanitizeProfile.ts     # Sanitize admin profile payload
│   └── verifyAdmin.utils.ts       # Existing server-side auth & admin check
```

### 3.2 Cloud Operations & Data Flow
1. **Product Operations (`manageProduct.cloud.ts`):**
   - `createProduct(productPayload)`: Sanitizes via `Sanitize.Product(payload)`, assigns `pid`, commits to `products/{pid}`.
   - `updateProduct(pid, productPayload)`: Sanitizes, updates product.
   - `toggleProductStatus(pid, inStock / isDeactivated)`: Toggles active/inactive flag.
   - `deleteProduct(pid)`: Deletes product document.
2. **Order Operations (`manageOrder.cloud.ts`):**
   - `updateOrderStatus(oid, status)`: Validates status against `OrderType.Status`, updates `orders/{oid}`.
   - `updateOrderDetails(oid, updatePayload)`: Sanitizes delivery details/pricing via `Sanitize.OrderUpdate(payload)`.
3. **User Operations (`manageUser.cloud.ts`):**
   - `toggleUserBlock(uid, isBlocked)`: Toggles `isBlocked` flag in `profiles/{uid}`.
   - `getUsersList()`: Fetches customer accounts with their order summaries and statuses.
4. **Admin Profile Operations (`updateAdminProfile.cloud.ts`):**
   - `updateAdminProfile(profileData)`: Sanitizes profile fields and updates `profiles/{uid}`.

---

## 4. Frontend Client Architecture

Following the design system and modular folder structure requested:

### 4.1 Client Pages (`app/client/src/pages/admin/`)
- `Dashboard.page.tsx`: Metric KPIs (total sales, pending orders, stock status, active users), quick action shortcuts, recent activity.
- `Products.page.tsx`: Product catalog table & cards, search/filter, stock toggle, quick edit modal, deactivate toggle, delete confirmation.
- `Orders.page.tsx`: Order table with status filter badges, payment method filters, search by OID/customer, quick status updater.
- `OrderDetail.page.tsx`: Comprehensive order editor (edit status, delivery slot, address info, items list, delivery notes).
- `Users.page.tsx`: User list, search by name/mobile/email, block/unblock action with instant UI feedback.
- `Profile.page.tsx`: Editable admin profile info (name, email, phone, health goals/role details) with avatar upload preview.
- `admin.tsx`: Exports `Admin` namespace wrapping pages with `LazyLoadingWrapper` mirroring `pages/client/client.tsx`.
- `index.page.ts`: Registers `export * from "./admin/admin";`.

### 4.2 Client Stores (`app/client/src/stores/admin/`)
Zustand stores using `FirestoreWrapper` and Firebase callable functions:
- `adminProduct.store.ts`: State and actions for products (live snapshot listener, cloud function dispatchers for save/toggle/delete).
- `adminOrder.store.ts`: State and actions for orders (live snapshot listener, status update, order edit).
- `adminUser.store.ts`: State and actions for users (live user listing, block/unblock customer action).
- `index.store.ts`: Registers admin stores alongside client stores.

### 4.3 Client Components (`app/client/src/components/admin/`)
Modular subcomponents categorized by domain:
- **`layout/`**:
  - `AdminLayout.tsx`: Premium sidebar navigation, top admin header, breadcrumbs, responsive drawer.
  - `AdminSidebar.tsx`: Navigation items with active indicators and icons.
  - `AdminHeader.tsx`: Current page title, quick profile avatar menu, search bar.
- **`product/`**:
  - `ProductTable.tsx`: Tabular view of products with thumbnail, SKU/PID, price, stock status, action buttons.
  - `ProductModal.tsx`: Create / Edit product modal dialog with validation.
  - `ProductDeleteDialog.tsx`: Confirmation modal.
  - `ProductStatusBadge.tsx`: Reusable badge for In Stock / Out of Stock / Deactivated.
- **`order/`**:
  - `OrderTable.tsx`: Filterable orders table with live status color pills.
  - `OrderStatusSelect.tsx`: Dropdown selector for order status transitions.
  - `OrderItemsEditor.tsx`: Subcomponent to display and modify ordered items.
  - `OrderPricingSummary.tsx`: Summary of subtotal, discount, delivery fee, and grand total.
- **`user/`**:
  - `UserTable.tsx`: Customer directory with join date, orders count, blocked status.
  - `UserBlockDialog.tsx`: Modal to confirm blocking/unblocking a customer.
- **`profile/`**:
  - `AdminProfileForm.tsx`: Clean card form for updating personal admin information.
- **`common/`**:
  - `MetricCard.tsx`: KPI cards with trend indicators and icons.
  - `AdminFilterBar.tsx`: Search input, category filter, and sort options.
- **`index.ts`**:
  - Barrel export of all categorized components.

---

## 5. Implementation Roadmap & Steps

| Phase | Description | Files to Create / Modify |
|---|---|---|
| **Phase 1: Cloud Backend** | Cloud functions, verification, and sanitizers | `app/cloud/src/utils/sanitize/*`, `app/cloud/src/admin/*`, `app/cloud/src/index.ts` |
| **Phase 2: Types & Shared** | Shared types for admin requests/responses | `package/shared/src/types/functions/*`, `package/shared/src/types/collections/*` |
| **Phase 3: Client Service & Stores** | Firebase client callables & Zustand admin stores | `app/client/src/services/firebase/adminService.ts`, `app/client/src/stores/admin/*`, `app/client/src/stores/index.store.ts` |
| **Phase 4: Admin Components** | Domain-categorized reusable UI components | `app/client/src/components/admin/**/*`, `app/client/src/components/admin/index.ts` |
| **Phase 5: Admin Pages** | Full admin pages with LazyLoadingWrapper | `app/client/src/pages/admin/*.page.tsx`, `app/client/src/pages/admin/admin.tsx`, `app/client/src/pages/index.page.ts` |
| **Phase 6: Routes Integration** | Route guarding & navigation wiring | `app/client/src/routes/AdminRoute.tsx`, `app/client/src/routes/route.ts`, `app/client/src/routes/AppRoutes.tsx` |
| **Phase 7: Verification** | Type-checking and build validation | `npm run build` or Vite build check across client and cloud packages |

---

## 6. Feedback & Next Action
This blueprint covers all architectural and design specifications outlined in your prompt. Upon your approval, implementation will proceed systematically across Phase 1 through Phase 7.
