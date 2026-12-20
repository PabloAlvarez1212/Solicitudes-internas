# Sistema de gestión de solicitudes internas

Aplicación web para registrar y hacer seguimiento a las solicitudes internas de la empresa.

Permite registrar, listar, editar y eliminar solicitudes, cambiar su estado, buscar por nombre del solicitante y filtrar por estado y categoría.

## Funcionalidades

- Registrar una solicitud con nombre del solicitante, descripción y categoría. La fecha y el estado inicial (Pendiente) se asignan automáticamente.
- Listar las solicitudes, de la más reciente a la más antigua.
- Editar una solicitud, incluido su estado (Pendiente, En proceso o Finalizada).
- Eliminar una solicitud, con confirmación previa.
- Buscar por nombre del solicitante y filtrar por estado y por categoría.
- Validaciones en el backend con mensajes claros.
- Datos persistentes en PostgreSQL.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Backend | Python, Django 6.1, Django REST Framework 3.18 |
| Base de datos | PostgreSQL 15 (en Docker) |
| Frontend | JavaScript , React 19 , Vite 8 , CSS Modules |

## Requisitos previos

- [Python](https://www.python.org/downloads/) 3.12 o superior
- [Node.js](https://nodejs.org/) 20.19 o superior (incluye npm)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (para la base de datos)
- Git

> **Nota sobre el comando de Python:** según el sistema, Python se ejecuta con `python`, `py` (Windows) o `python3` (macOS y Linux). Si `python` no funciona en los pasos de abajo, usa el que corresponda. Una vez activado el entorno virtual, `python` funciona en todos los sistemas.

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/PabloAlvarez1212/Solicitudes-internas.git
cd Solicitudes-internas
```

### 2. Configurar las variables de entorno

Copia el archivo de ejemplo y completa los valores:

```bash
cp .env.example .env
```

| Variable | Descripción |
|---|---|
| `DB_NAME` | Nombre de la base de datos |
| `DB_USER` | Usuario de PostgreSQL |
| `DB_PASSWORD` | Contraseña de PostgreSQL (no puede quedar vacía) |
| `DB_HOST` | Host de la base de datos (`localhost`) |
| `DB_PORT` | Puerto de la base de datos (`5432`) |
| `SECRET_KEY` | Clave secreta de Django |

Para generar una `SECRET_KEY`:

```bash
python -c "from django.core.management.utils import get_random_secret_key as k; print(k())"
```

El archivo `.env` está en `.gitignore` y nunca se sube al repositorio.

### 3. Levantar la base de datos

Con Docker Desktop abierto, desde la raíz del proyecto:

```bash
docker compose up -d
```

Esto crea un contenedor de PostgreSQL 15 con los datos del `.env`. Los datos se guardan en un volumen de Docker, así que no se pierden al apagar el contenedor.

### 4. Instalar el backend

```bash
cd backend
python -m venv venv
```

Activar el entorno virtual:

```bash
# Windows (PowerShell)
venv\Scripts\Activate.ps1

# Windows (Git Bash)
source venv/Scripts/activate

# macOS / Linux
source venv/bin/activate
```

Instalar las dependencias y crear las tablas:

```bash
pip install -r requirements.txt
python manage.py migrate
```

### 5. Instalar el frontend

En otra terminal, desde la raíz del proyecto:

```bash
cd frontend
npm install
```

## Cómo ejecutar

Se necesitan dos terminales, con la base de datos ya levantada (`docker compose up -d`).

**Terminal 1: backend**

```bash
cd backend
# activar el entorno virtual (paso 4)
python manage.py runserver
```

La API queda en `http://127.0.0.1:8000/api/solicitudes/`.

**Terminal 2: frontend**

```bash
cd frontend
npm run dev
```

La aplicación queda en `http://localhost:5173`.

El frontend se conecta a la API en `http://127.0.0.1:8000`, así que el backend debe correr en el puerto 8000.

## API

Todas las respuestas tienen la forma `{ "mensaje": "...", "data": ... }`. Los errores de validación responden con código 400 y la forma `{ "mensaje": "...", "errores": { "campo": ["..."] } }`.

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/solicitudes/` | Lista las solicitudes. Filtros opcionales: `?nombre=`, `?estado=`, `?categoria=` |
| `POST` | `/api/solicitudes/` | Crea una solicitud |
| `GET` | `/api/solicitudes/<id>/` | Obtiene una solicitud |
| `PATCH` | `/api/solicitudes/<id>/` | Edita una solicitud (solo los campos enviados) |
| `DELETE` | `/api/solicitudes/<id>/` | Elimina una solicitud |
| `PATCH` | `/api/solicitudes/<id>/cambiar_estado/` | Cambia solo el estado |

Ejemplo de cuerpo para crear una solicitud:

```json
{
  "nombre_solicitante": "Ana Pérez",
  "descripcion_solicitud": "El computador de la oficina 3 no enciende.",
  "categoria": "SOPORTE"
}
```

Valores válidos:

- `categoria`: `SOPORTE`, `RRHH`, `ADMINISTRATIVA`
- `estado`: `PENDIENTE`, `EN_PROCESO`, `FINALIZADA`

## Supuestos

Decisiones tomadas donde el enunciado no daba detalles:

- **Categorías fijas.** Se manejan tres categorías (Soporte, RRHH y Administrativa) definidas en el modelo con `TextChoices`, igual que los estados. Agregar una categoría requiere cambiar el código.
- **La fecha se asigna al crear.** Si no se envía, el backend usa la fecha y hora actuales. No se permiten fechas futuras.
- **Toda solicitud nueva empieza como Pendiente.** El estado solo se elige al editar.

## Uso de inteligencia artificial

El detalle de cómo se usó la IA durante el desarrollo está en [USO_IA.md](USO_IA.md).
