# Sistema de Gestion de Peliculas y Actores

Proyecto academico para gestionar peliculas y actores, incluyendo una relacion muchos a muchos entre ambas entidades.

## Tecnologias usadas

- Backend: NestJS
- ORM: TypeORM
- Base de datos: MySQL
- Frontend: Angular

## Estructura

```txt
gestion-peliculas-actores/
  api-peliculas/
  front_peliculas/
```

## Entidades

### Peliculas

- pelicula_id
- titulo
- genero
- anio
- director
- actores

### Actores

- actor_id
- nombre
- apellido
- fecha_nacimiento
- nacionalidad
- peliculas

## Relacion muchos a muchos

Una pelicula puede tener varios actores.
Un actor puede participar en varias peliculas.

La relacion se implementa en TypeORM con:

- `@ManyToMany`
- `@JoinTable` en la entidad `Pelicula`

TypeORM genera automaticamente la tabla intermedia `peliculas_actores`.

## Base de datos

Crear la base de datos en MySQL:

```sql
CREATE DATABASE gestion_peliculas_actores;
```

Las tablas se generan automaticamente con TypeORM porque `synchronize` esta configurado en `true`.

## Backend

Entrar a la carpeta:

```bash
cd api-peliculas
```

Instalar dependencias:

```bash
npm install
```

Ejecutar en desarrollo:

```bash
npm run start:dev
```

Compilar:

```bash
npm run build
```

Revisar lint:

```bash
npm run lint
```

### Endpoints Peliculas

- `POST /peliculas`
- `GET /peliculas`
- `GET /peliculas/:id`
- `PATCH /peliculas/:id`
- `DELETE /peliculas/:id`
- `POST /peliculas/:id/actores`

Para asignar actores a una pelicula:

```json
{
  "actoresIds": [1, 2]
}
```

### Endpoints Actores

- `POST /actores`
- `GET /actores`
- `GET /actores/:id`
- `PATCH /actores/:id`
- `DELETE /actores/:id`

## Frontend

Entrar a la carpeta:

```bash
cd front_peliculas
```

Instalar dependencias:

```bash
npm install
```

Ejecutar Angular:

```bash
npm run start
```

Compilar:

```bash
npm run build
```

## Rutas Angular

- `/peliculas`
- `/peliculas/nuevo`
- `/peliculas/editar/:id`
- `/peliculas/asignar/:id`
- `/actores`
- `/actores/nuevo`
- `/actores/editar/:id`

## GitHub

Enlace del repositorio:

```txt
Pendiente de subir a GitHub
```
