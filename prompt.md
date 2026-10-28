create admin dashboard and folder structure will be

1. pages: inside app/client/src/pages/admin/\*.page.tsx and should register in side index.page.ts file,

2. store: if needed should be inside the stores/\*.store.ts and it should be register in the index.store.ts file

3. components: inside app/client/src/components/admin/\*.tsx and should register in side index.ts file

and create folder in side admin based on the category means if the component is of product it should be inside the product folder and remember to reuse the component where possible.

Create pages like produc list (each product can be editable, update/delete and product can be deactivated), order details and order edit,
profile editable, users can be blocked

For the admin operations use cloud functions to operate and also set on call functions

cloud function folder structure
function: ./app/cloud/src/admin/\*.cloud.ts

should verify (./app/cloud/src/utils/verifyAdmin.utils.ts) before running any admin operations

and sanitization of the data should be dont in the another functuon which is situated in the utils\sanitize folder and the sanitization function should return the sanitized data and the function should be used in the cloud functions

how i create the ./app/client/src/pages/client/\* just like this create folder structure for the admin

also see ./app/client/src/routes folder and i have created the private, public route but admin route is empty so just fill it with the proper code and just add outlet in admin route component and donot create PrivateAdminRoute just like PrivateRoute or public route vise versa.

Admin route instruction if the current user is not admin just redirect that user to the AppRoute.home and if user is admin then just redirect that user to the AppRoute.admin.dashboard

And see structure of the AppRoute.tsx in the routes folder of app/client

And write modular code means you can write as much file as needed and folder, split large component in smaller chunks.

Before doing anything give me report in the md file
