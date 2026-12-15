## "Works on my machine"

Applications depend on a specific runtime version, system libraries, environment variables and configuration. A **container** packages your application with everything it needs, so it runs the same on your laptop, in CI and in production. **Docker** is the standard tool for building and running containers.

- An **image** is a read-only template (your app plus its runtime).
- A **container** is a running instance of an image.
- A **registry** (Docker Hub, GitHub Container Registry, a cloud provider's registry) stores images.

## A Dockerfile for a Node.js API

```dockerfile
# syntax=docker/dockerfile:1
FROM node:24-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

Key ideas:

- **Multi-stage builds**: compile in one stage, copy only the output into a small final image.
- **Layer caching**: copy `package*.json` and install dependencies before copying source, so dependency installs are cached when only code changes.
- **Run as a non-root user** (`USER node`).
- Add a `.dockerignore` with `node_modules`, `.git` and `.env` so they are not sent into the build.

A Python service follows the same pattern with a `python:3.13-slim` base image.

```bash
docker build -t course-api .
docker run --rm -p 3000:3000 --env-file .env course-api
```

## Docker Compose for local development

Compose runs several containers together, such as your API, PostgreSQL and Redis:

```yaml
# compose.yaml
services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://postgres:dev@db:5432/postgres
      REDIS_URL: redis://cache:6379
    depends_on: [db, cache]
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: dev
    volumes: [db-data:/var/lib/postgresql/data]
  cache:
    image: redis:7
volumes:
  db-data:
```

```bash
docker compose up --build
docker compose logs -f api
docker compose down
```

Containers reach each other by service name (`db`, `cache`).

> **Warning:** Never bake secrets into images. Anyone with the image can extract them. Pass them at runtime as environment variables or through your platform's secret manager.

## Beyond a single machine

In production, containers are run by an orchestrator that restarts failed containers, scales them and rolls out new versions: managed platforms (Cloud Run, AWS ECS/Fargate, Fly.io, Render) or **Kubernetes** for larger organizations. Learn Docker well first; Kubernetes builds on the same concepts.

## Exercises

1. Containerize your course API with a multi-stage Dockerfile and check the final image size with `docker images`.
2. Write a `compose.yaml` that runs the API, PostgreSQL and Redis, and confirm data survives `docker compose down` and `up` thanks to the volume.
3. Containerize a small Python FastAPI app the same way.
