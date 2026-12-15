## Resources, not actions

REST APIs model **resources** (nouns) and use HTTP methods as the verbs:

| Action                  | Method and path                  | Success status          |
| ----------------------- | -------------------------------- | ----------------------- |
| List courses            | `GET /courses`                   | 200                     |
| Get one course          | `GET /courses/{slug}`            | 200                     |
| Create a course         | `POST /courses`                  | 201 + `Location` header |
| Replace                 | `PUT /courses/{slug}`            | 200                     |
| Partially update        | `PATCH /courses/{slug}`          | 200                     |
| Delete                  | `DELETE /courses/{slug}`         | 204                     |
| A student's enrollments | `GET /students/{id}/enrollments` | 200                     |

Avoid verbs in paths (`/getCourses`, `/createEnrollment`). For true actions that do not fit, a sub-resource reads well: `POST /enrollments/{id}/complete`.

## Consistent responses

Pick conventions and use them everywhere:

- JSON with consistent casing (camelCase is common for JavaScript clients).
- Timestamps in ISO 8601 UTC: `"2026-12-15T10:30:00Z"`.
- A single error shape:

```json
{
  "error": {
    "code": "validation_failed",
    "message": "Request body is invalid",
    "details": [{ "path": "title", "message": "Required" }]
  }
}
```

## Status codes that mean something

- `400` malformed or invalid input
- `401` not authenticated (who are you?)
- `403` authenticated but not allowed
- `404` not found (also used to avoid revealing that a private resource exists)
- `409` conflict (duplicate email, version mismatch)
- `422` well-formed but semantically invalid (some APIs use this instead of 400)
- `429` rate limited
- `500` your bug; never leak stack traces to clients

## Pagination, filtering, sorting

Never return unbounded lists:

```text
GET /courses?level=beginner&sort=-createdAt&limit=20&cursor=eyJpZCI6NDJ9
```

```json
{ "data": [ ... ], "nextCursor": "eyJpZCI6NjJ9" }
```

**Cursor pagination** (an opaque pointer to the last item) stays fast and correct when data changes; offset pagination is simpler but slows down and skips items on large, changing tables.

## Idempotency and safety

- `GET`, `PUT`, `DELETE` should be **idempotent**: repeating them has the same effect as doing them once.
- `POST` is not. For payments and other critical creates, accept an `Idempotency-Key` header so clients can safely retry after a network failure.

## Versioning and documentation

Plan for change: version in the path (`/v1/...`) or a header, and add fields rather than renaming or removing them. Document your API with **OpenAPI**, which generates interactive docs and typed clients. Good API docs are also what lets AI agents call your API as a tool.

## Beyond REST

You will also meet **GraphQL** (clients request exactly the fields they need), **gRPC** (fast binary RPC between internal services), and **tRPC** (end-to-end TypeScript types between your own frontend and backend). REST remains the default for public APIs.

## Exercises

1. Design the full REST API for this learning platform: tracks, courses, lessons, enrollments and progress. Write it as a table like the one above.
2. Add cursor pagination to `GET /courses`.
3. Write an OpenAPI description for two of your endpoints and view it in Swagger UI or Scalar.
