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
2. **Node.js** (versión LTS recomendada, compatible con Next.js 16) y **pnpm** (`npm install -g pnpm`).
3. **Docker Desktop** (incluye Docker Engine y Docker Compose) para levantar la base de datos PostgreSQL.
4. *(Opcional en Windows)* **WSL2** si deseas trabajar en un entorno Linux dentro de Windows.

---

## Paso a paso para correr el proyecto desde GitHub

### 1. Clonar el repositorio
```bash
git clone https://github.com/IsaCode4/Entre-Nubes
cd Entre-Nubes
2. Instalar dependencias
Bash
pnpm install
3. Configurar variables de entorno
Crea un archivo .env en la raíz del proyecto (puedes guiarte con el ejemplo si existe o configurar las variables de base de datos, autenticación JWT y entorno que use el proyecto):

Bash
# Ejemplo — revisa los nombres exactos de variables en tu proyecto
DATABASE_URL="postgresql://<USUARIO>:<PASSWORD>@localhost:5432/<NOMBRE_BD>?schema=public"
Nota: Asegúrate de que las credenciales de DATABASE_URL coincidan con las configuradas en docker-compose.yaml.

4. Levantar PostgreSQL con Docker
Asegúrate de tener Docker Desktop abierto y ejecuta:

Bash
docker compose up -d
5. Aplicar migraciones de base de datos (Prisma)
Ejecuta las migraciones ubicadas en migrations/ y genera el cliente de Prisma:

Bash
pnpm prisma migrate deploy
# o en entorno de desarrollo:
# pnpm prisma migrate dev
6. Cargar datos iniciales y crear usuario administrador
Según el flujo del proyecto:

Ejecuta el script o comando configurado en package.json para cargar el dataset (dataset/) a PostgreSQL.

Crea la cuenta inicial de administrador si aplica:

Bash
pnpm create-admin
(Revisa en package.json los nombres exactos de los scripts de seed/carga de CSV y creación de admin).

7. Iniciar la aplicación
Bash
pnpm dev
Luego abre en tu navegador la dirección que indique la terminal (por lo general http://localhost:3000).

Estructura general del proyecto
src/: código fuente de la aplicación (interfaz, rutas API, servicios, repositorios y validaciones).

migrations/: migraciones de base de datos de Prisma.

dataset/: archivos de datos de la encuesta.

docs/: documentación del proyecto.

docker-compose.yaml: configuración de servicios en Docker.

prisma.config.ts: configuración de Prisma.


---

### Cómo dejarlo 100% exacto
Como en la imagen no se alcanzan a leer los scripts dentro de `package.json` ni las variables de `.env` o `docker-compose.yaml`, **puedes pegar aquí el contenido de `package.json` y `docker-compose.yaml`** (ocultando contraseñas o secretos reales) y te dejo el `README.md` listo con los comandos y variables exactos. ¿Quieres que lo afinemos con esos archivos?
