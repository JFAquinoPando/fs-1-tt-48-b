# Dragon Ball API (Backend)

Este es el backend de una aplicación inspirada en Dragon Ball, construida con Node.js, Express y MySQL. Proporciona una API RESTful para gestionar personajes de la franquicia.

## 🚀 Características

- **CRUD Completo:** Permite crear, leer, actualizar y eliminar personajes.
- **Base de Datos:** Integración con MySQL usando el driver `mysql2`.
- **Inicialización Automática:** Crea la base de datos y la tabla de personajes, e inserta datos iniciales si la tabla está vacía.
- **Middleware:** Soporte para JSON y CORS habilitado.

## 🛠️ Tecnologías

- **Node.js** (Entorno de ejecución)
- **Express 5** (Framework web)
- **MySQL 2** (Driver de base de datos)

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (v14 o superior)
- [MySQL Server](https://www.mysql.com/) (como XAMPP, WAMP o una instalación independiente)

## 🔧 Configuración

1.  **Clonar el repositorio:**
    ```bash
    git clone <url-del-repositorio>
    cd backend
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar la base de datos:**
    Abre el archivo `config.js` y ajusta las credenciales según tu entorno de MySQL local:
    ```javascript
    export const config = {
      database: {
        host: 'localhost',
        user: 'root',
        password: '', // Tu contraseña de MySQL
        database: 'api_dbz' // Asegúrate de crear esta BD en MySQL
      }
    };
    ```

4.  **Crear la base de datos:**
    Asegúrate de crear manualmente la base de datos `api_dbz` en tu servidor MySQL antes de iniciar la aplicación.

## 🏃 Ejecución

Para iniciar el servidor en modo desarrollo o producción:

```bash
npm start
```

El servidor se ejecutará en `http://localhost:5000`.

## 🛣️ Endpoints de la API

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/characters` | Obtiene todos los personajes (acepta query param `?limit=N`) |
| `GET` | `/api/characters/:id` | Obtiene un personaje por su ID |
| `POST` | `/api/characters` | Crea un nuevo personaje |
| `PUT` | `/api/characters/:id` | Actualiza un personaje existente |
| `DELETE` | `/api/characters/:id` | Elimina un personaje |
| `GET` | `/health` | Verifica el estado de la API |

### Ejemplo de POST Character
```json
{
  "name": "Trunks",
  "race": "Saiyan/Human",
  "gender": "Male",
  "ki": "80,000,000",
  "description": "The son of Vegeta and Bulma from the future.",
  "image": "https://url-a-la-imagen.webp"
}
```

## 📝 Licencia

Este proyecto está bajo la Licencia ISC.
