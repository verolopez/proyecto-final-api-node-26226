# proyecto-final-api-node-26226

## Init

```shell
npm install pnpm
```

## Dependecy Package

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

- `GET /api/products`: Get the product list.
- `GET /api/products/:id`: Get product by ID.
- `POST /api/products`: Add new product.
- `PUT /api/products/:id`: Update the product by ID.
- `DELETE /api/products/:id`: Delete the product by ID.

## Ejemplo de respuesta

```json
[
  { "id": 1, "nombre": "Producto 1", "precio": 100 },
  { "id": 2, "nombre": "Producto 2", "precio": 200 }
]
```

## CRUD

| CRUD   | Uso Habitual | Método HTTP habitual |
| ------ | ------------ | -------------------- |
| Create | Crear        | POST                 |
| Read   | Leer         | GET                  |
| Update | Actualizar   | PUT / PATCH          |
| Delete | Eliminar     | DELETE               |

## Api Contract

| Necesidad              | Method | Endpoint         | Response                | State |
| ---------------------- | ------ | ---------------- | --------------------------------| 
| List Products          | GET    | /api/products   | Products JSON Array      | 200   |
| Get  Product detail    | GET    | /api/products/1 | Product detail JSON      | 200   |
| Add Product            | POST   | /api/products   | Product detail JSON      | 201   |
| Update product         | PUT    | /api/products/1 | Product detail JSON      | 200   |
| Delete product         | DELETE | /api/products/1 | Confirmación o sin contenido | 200 / 204|

/api/products/{id}
