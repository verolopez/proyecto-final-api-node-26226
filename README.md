# proyecto-final-api-node-26226

REST API developed with Node.js and Express for querying and managing prodcuts. It uses Firebase Firestore for storage and JSON Web Tokens (JWT) to secure write operations.


## Instalación

```bash
git clone this repo
cd proyecto-final-api-node-26226-

npm install pnpm  // for security
ppmm add

```

## Config

1. `.env` file using `.env.example` as reference.
2. Get config firestore projects keys.
3. Change JWT secrets and demo data.

```env
FIREBASE_API_KEY=porject_api_key
FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
FIREBASE_PROJECT_ID=project_id
FIREBASE_STORAGE_BUCKET=project.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=sender_id
FIREBASE_APP_ID=firebase_app_id

JWT_SECRET=una_clave_larga_y_aleatoria_para_desarrollo
DEMO_EMAIL=user@sample.com
DEMO_PASSWORD=pwd123
```


## Init

```shell
npm install pnpm
```

## Dependecy Package and requirements

-Node 20 +
-express
-cors
-dotenv
-firebase
-bcryptjs
-jsonwebtoken


```shell
pnpm add express cors dotenv firebase bcryptjs jsonwebtoken
```

## Endpoints

- `GET /api/products`: Get the product list. Public Route
- `GET /api/products/:id`: Get product by ID. Public Route
- `POST /api/products`: Add new product. Protected Route
- `PUT /api/products/:id`: Update the product by ID. Protected Route
- `DELETE /api/products/:id`: Delete the product by ID. Protected Route

## Login required for private view
-`POST /api/auth/login`: Get JWT token
-`POST /api//auth/register`:Create user  

## Request example

```json 
{    
 "price": 23440,
 "name": "Mouse Pro2",
 "categoryId": 2
}
```

## Response example

```json
[
  { "id": 1, "name": "Product 1", "price": 5000 },
  { "id": 2, "name": "Product 2", "price": 3330 }
]
```


## CRUD

## Api Contract

| What                   | Method | Endpoint         | Response                | State |
| ---------------------- | ------ | ---------------- | --------------------------------| 
| List Products          | GET    | /api/products   | Products JSON Array      | 200   |
| Get  Product detail    | GET    | /api/products/1 | Product detail JSON      | 200   |
| Add Product            | POST   | /api/products   | Product detail JSON      | 201   |
| Update product         | PUT    | /api/products/1 | Product detail JSON      | 200   |
| Delete product         | DELETE | /api/products/1 | ok                     | 200 / 204|



## Login required for protected routes
-`POST /api/auth/login`: Get JWT token
-`POST /api//auth/register`:Create user  

```Request json format
{
  "email":"email@sample.com",
  "password":"pwd12345"
}
```
  

```Login Response `200`:json
{
  "token": "<jwt>"
}
```



