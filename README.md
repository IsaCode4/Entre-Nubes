<p align="center">
  <img src="./docs/banner.png" alt="banner"/>
</p>

<p align="center">   
  <img src="https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white" alt="Next.js"/>
  <img src="https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white" alt="Prisma"/>
  <img src="https://img.shields.io/badge/Zod-3E67B1?logo=zod&logoColor=white" alt="Zod"/>
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
</p>

<p align="center">
Prevalencia is a web platform for querying and visualizing information regarding tobacco consumption and the use of electronic cigarettes or nicotine vaporizers in Colombia.
</p>

---

## Entity Relationship Diagram

```mermaid
erDiagram
    HOUSEHOLD ||--|{ PERSON : "has"
    PERSON ||--o| RESPONDENT : "can be"
    RESPONDENT ||--|| TOBACCO_USE : "answers"
    RESPONDENT ||--|| VAPE_USE : "answers"

    CAT_GENDER ||--o{ PERSON : "classifies"
    CAT_ACTIVITY ||--o{ RESPONDENT : "classifies"
    CAT_HEALTH_STATUS ||--o{ RESPONDENT : "classifies"
    CAT_RISK ||--o{ RESPONDENT : "classifies"
    CAT_EDUCATION_LEVEL ||--o{ RESPONDENT : "classifies"
    CAT_ANSWER ||--o{ TOBACCO_USE : "Yes / No / No answer"
    CAT_FIRST_USE_TIMING |o--o{ TOBACCO_USE : "classifies"
    CAT_ANSWER ||--o{ VAPE_USE : "Yes / No / No answer"

    HOUSEHOLD {
        serial id PK
    }
    PERSON {
        serial id PK
        int household_id FK
        smallint person_order
        smallint survey_sequence
        smallint p_sequence
        int gender FK
        smallint age
    }
    RESPONDENT {
        serial id PK
        int person_id FK
        int main_activity FK
        int health_status FK
        int smoking_risk FK
        int education_level FK
    }
    TOBACCO_USE {
        serial id PK
        int respondent_id FK
        int ever_smoked FK
        smallint age_first_use
        int first_use_timing FK
        int smoked_last_12m FK
        int smoked_last_30d FK
    }
    VAPE_USE {
        serial id PK
        int respondent_id FK
        int ever_vaped FK
        smallint age_first_use
        int vaped_last_30d FK
    }
    CAT_GENDER {
        serial id PK
        smallint code
        text label
    }
    CAT_ANSWER {
        serial id PK
        smallint code
        text label
    }
    CAT_ACTIVITY {
        serial id PK
        smallint code
        text label
    }
    CAT_HEALTH_STATUS {
        serial id PK
        smallint code
        text label
    }
    CAT_RISK {
        serial id PK
        smallint code
        text label
    }
    CAT_EDUCATION_LEVEL {
        serial id PK
        smallint code
        text label
    }
    CAT_FIRST_USE_TIMING {
        serial id PK
        smallint code
        text label
    }
```

## Architecture Diagram

<p align="center">
  <img src="./docs/architecture-diagram.png" alt="architecture-diagram">
</p>

---

# Entre Nubes — Prevalencia

Plataforma web para consultar y visualizar datos de salud pública en Colombia (consumo de tabaco y cigarrillo electrónico a partir de la encuesta ENCSPA), construida con **Next.js 16**, **Prisma 8**, **PostgreSQL** y **Docker**.

## Requisitos previos (qué descargar/instalar)

Antes de empezar, asegúrate de tener instalado en tu máquina:

1. **Git:** para clonar el repositorio desde GitHub.
2. **Node.js** (versión LTS recomendada, compatible con Next.js 16).
3. **pnpm:** gestor de paquetes de Node.js. Una vez instalado Node.js, instálalo globalmente desde la terminal con:
   ```bash
   npm install -g pnpm
   ```
4. **Docker Desktop** (incluye Docker Engine y Docker Compose) para levantar la base de datos PostgreSQL.
5. *(Opcional en Windows)* **WSL2** si deseas trabajar en un entorno Linux dentro de Windows (requerido por Docker Desktop en Windows).

> **Nota sobre entornos aislados:** Al ser un proyecto en **Node.js / TypeScript** (y no Python), no requiere crear un `venv`. El aislamiento de dependencias se gestiona automáticamente al instalar los paquetes en la carpeta local `node_modules/`.

---

## Paso a paso para correr el proyecto desde GitHub

### 1. Clonar el repositorio

```bash
git clone [https://github.com/IsaCode4/Entre-Nubes.git](https://github.com/IsaCode4/Entre-Nubes.git)
cd Entre-Nubes
```

### 2. Instalar dependencias

Descarga e instala todas las dependencias del proyecto en la carpeta aislada `node_modules/`:

```bash
pnpm install
```

### 3. Configurar variables de entorno

Crea el archivo `.env` en la raíz del proyecto copiando la plantilla `.env.example`:

* **En Linux / macOS / Git Bash:**
  ```bash
  cp .env.example .env
  ```
* **En Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  ```

Asegúrate de que `POSTGRES_USER` **no** empiece por `pg_` (PostgreSQL rechaza nombres con ese prefijo). Tu archivo `.env` debe quedar así:

```env
POSTGRES_USER=admin
POSTGRES_PASSWORD=pg_password
POSTGRES_DB=entre-nubes

DATABASE_URL=postgres://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:5432/${POSTGRES_DB}
JWT_SECRET_KEY=jwt-secret-key
```

### 4. Levantar PostgreSQL con Docker

Asegúrate de tener **Docker Desktop** abierto y ejecutándose en segundo plano, luego levanta el contenedor de PostgreSQL:

```bash
docker compose up -d
```

*(Opcional) Puedes verificar que el contenedor de la base de datos esté activo con `docker compose ps`.*

### 5. Aplicar migraciones de base de datos (Prisma)

Emite el contrato de Prisma y aplica las migraciones ubicadas en `migrations/`:

```bash
pnpm contract:emit
pnpm prisma db migrate
```

### 6. Cargar datos iniciales y crear usuario administrador

Carga el dataset de la encuesta (`dataset/`) a PostgreSQL y crea la cuenta inicial de administrador indicando su correo y nombre:

```bash
pnpm seed
pnpm create-admin admin@entrenubes.com "Administrador"
```

### 7. Iniciar la aplicación

```bash
pnpm dev
```

Luego abre en tu navegador la dirección que indique la terminal (`http://localhost:3000`).

---

## Estructura general del proyecto

* `src/`: código fuente de la aplicación (interfaz, rutas API, servicios, repositorios y validaciones).
* `migrations/`: migraciones de base de datos de Prisma.
* `dataset/`: archivos de datos de la encuesta.
* `docs/`: documentación del proyecto.
* `docker-compose.yaml`: configuración de servicios en Docker.
* `prisma.config.ts`: configuración de Prisma.
