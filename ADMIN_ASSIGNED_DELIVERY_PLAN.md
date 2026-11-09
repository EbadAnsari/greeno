# Admin-Assigned Delivery & OTP Verification Plan

## 1. Core Workflow Overview

1. **Admin Assignment**:
    - Admin creates an assignment record (`DeliveryAssignment`) pointing order $\to$ delivery boy (`did`).
    - Order status moves to `ASSIGNED` / `PREPARING`.
2. **Delivery Boy Notification & Pickup**:
    - The delivery boy's app automatically listens to assignments (`did == currentBoyId`).
    - Delivery boy marks the order as **Picked Up** from store/mandi $\to$ status moves to `OUT_FOR_DELIVERY` / `PICKED_UP`.
3. **Live City Transit & Tracking**:
    - Delivery boy turns on GPS tracking $\to$ coordinates sync to `DeliveryBoyProfile.currentLocation` so admin/client can track transit across the city.
    - Delivery boy opens Google Maps navigation to customer address.
4. **OTP Handshake & Delivery Confirmation**:
    - Customer provides the delivery confirmation OTP to the delivery boy upon arrival.
    - Delivery boy enters OTP in the app $\to$ system validates OTP $\to$ order marks `DELIVERED`, assignment marks `DELIVERED`, and boy's completed orders metric increments.

---

## 2. Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Admin
    participant Firestore
    actor DeliveryBoy as Delivery Boy (App)
    actor Customer

    Admin->>Firestore: Assigns Order to Delivery Boy (creates DeliveryAssignment)
    Firestore-->>DeliveryBoy: Real-time update (Assigned Task appears)
    DeliveryBoy->>Firestore: Clicks "Pick Up Order" (Order -> OUT_FOR_DELIVERY)
    loop Every 10-15s (During transit)
        DeliveryBoy->>Firestore: Push live GPS (Lat/Lng) to DeliveryBoyProfile
    end
    DeliveryBoy->>Customer: Arrives at customer doorstep
    Customer->>DeliveryBoy: Gives delivery OTP
    DeliveryBoy->>DeliveryBoy: Inputs OTP in App
    DeliveryBoy->>Firestore: Complete Delivery (Verify OTP & mark DELIVERED)
    Firestore-->>Admin: Order marked DELIVERED & Delivery Boy available
```

---

## 3. Detailed Tasks Breakdown

### Task 1: Admin Assignment Data Layer & Store Sync

- **Service & Store Update**:
    - [`app/delivery/src/services/delivery.service.ts`](file:///d:/Programming/Project/upgrade-mandi/app/delivery/src/services/delivery.service.ts):
        - Real-time listener for assignments where `did == currentDeliveryBoy.did` with status in `[ASSIGNED, ACCEPTED, PICKED_UP]`.
        - Function to fetch associated `Order` details for each assignment (customer name, delivery address, items, payment mode, OTP reference).
    - [`app/delivery/src/stores/delivery.store.ts`](file:///d:/Programming/Project/upgrade-mandi/app/delivery/src/stores/delivery.store.ts):
        - Stores active assignment, loaded order details, pickup trigger, and OTP submission method.

---

### Task 2: Mobile UI Shell & Live GPS Tracking

- **Files**:
    - `app/delivery/src/main.tsx` & `app/delivery/src/App.delivery.tsx`
    - `app/delivery/src/components/layout.delivery.component.tsx` (Top Status + Live Tracking Pill)
    - `app/delivery/src/services/location-tracker.delivery.ts`
- **Behavior**:
    - Starts geolocation watcher when `dutyStatus === ONLINE`.
    - Pushes `{ latitude, longitude, updatedAt }` to Firestore `DeliveryBoyProfile`.
    - Displays persistent banner: _"Live tracking active - broadcasting location to admin"_.

---

### Task 3: Assigned Orders Dashboard & Tasks Feed

- **Files**:
    - `app/delivery/src/pages/dashboard.delivery.page.tsx`
    - `app/delivery/src/pages/orders.delivery.page.tsx`
- **Features**:
    - **Duty Switch**: Online / Offline toggle.
    - **Assigned by Admin Card**:
        - Order ID, Store pickup address, and Destination address.
        - Status badge: `Assigned`, `Picked Up`, `Out for Delivery`.
        - Primary CTA button:
            - If assigned: **"Confirm Pickup from Store"**
            - If picked up: **"Navigate to Customer & Deliver"**

---

### Task 4: Navigation & Customer Contact Screen

- **Files**:
    - `app/delivery/src/pages/order-detail.delivery.page.tsx`
- **Features**:
    - Complete list of items in the order.
    - Customer contact actions:
        - **"Call Customer"** (`tel:...`)
        - **"Directions in Google Maps"** (`https://www.google.com/maps/dir/?api=1&destination=lat,lng`)
    - Order amount to collect (if COD / Cash on Delivery).

---

### Task 5: Customer OTP Verification Modal

- **Files**:
    - `app/delivery/src/components/otp-modal.delivery.component.tsx`
- **Verification Flow**:
    - Prompts delivery boy: _"Ask customer for 4 or 6 digit delivery OTP"_.
    - Input field with auto-focus and clear digit inputs.
    - Submits to `DeliveryService.completeDelivery(assignmentId, oid, did, { otp, ... })`:
        - Validates against order OTP / cloud verification.
        - Updates Firestore `Order.status = DELIVERED`.
        - Updates `DeliveryAssignment.status = DELIVERED` with timestamp.
        - Updates delivery boy `metrics.completedToday += 1` and marks status back to `Online` (ready for next delivery).
    - Displays instant success confirmation screen.

---

## 4. Implementation Checklist

- [ ]   1. Scaffold `src/main.tsx`, `src/App.delivery.tsx`, and responsive Layout.
- [ ]   2. Implement partner session loader (single delivery boy profile).
- [ ]   3. Integrate real-time GPS location tracker hook.
- [ ]   4. Build Assigned Orders feed & Dashboard.
- [ ]   5. Build Order Detail screen with Google Maps navigation & Call button.
- [ ]   6. Build OTP Verification dialog to finalize delivery.
- [ ]   7. End-to-end testing of flow: Admin Assigns $\to$ Delivery Boy Picks Up $\to$ GPS Tracks $\to$ Customer OTP entered $\to$ Delivered.
