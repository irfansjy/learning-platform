## Two different questions

- **Authentication**: who are you? (log in)
- **Authorization**: what are you allowed to do? (permissions)

Get both right on the server. Hiding a button in the UI is not security.

## Storing passwords

Never store passwords in plain text, and never with a fast hash like SHA-256. Use a slow, salted password-hashing algorithm: **Argon2id** (preferred) or bcrypt.

```ts
import argon2 from 'argon2'

const hash = await argon2.hash(password)               // store this
const ok = await argon2.verify(hash, attemptedPassword)
```

Better still, avoid storing passwords at all: offer "Sign in with Google/GitHub" (OAuth 2.0 / OpenID Connect), magic links or passkeys, or use a managed auth provider. Building auth from scratch is a good learning exercise, but production systems often use a well-reviewed library or service.

## Sessions vs tokens

After login, the server must recognize later requests.

**Session cookies** (good default for web apps): the server stores a session record and sends a random session ID in a cookie.

```ts
res.cookie('sid', sessionId, {
  httpOnly: true,       // JavaScript cannot read it, which limits XSS damage
  secure: true,         // HTTPS only
  sameSite: 'lax',      // limits cross-site request forgery
  maxAge: 1000 * 60 * 60 * 24 * 7,
})
```

**Tokens (JWT)**: the server signs a token containing the user ID and claims; the client sends it in `Authorization: Bearer ...`. Common for mobile apps and service-to-service calls. Tokens are hard to revoke before they expire, so keep them short-lived.

## Authentication middleware

```ts
export async function requireUser(req: Request, res: Response, next: NextFunction) {
  const sid = req.cookies?.sid
  const session = sid ? await sessions.find(sid) : null
  if (!session || session.expiresAt < new Date()) {
    res.status(401).json({ error: { code: 'unauthenticated', message: 'Please sign in' } })
    return
  }
  req.user = await users.findById(session.userId)
  next()
}
```

## Authorization

Check permissions for **every** request that touches protected data. Two common models:

- **Role-based (RBAC)**: users have roles (`student`, `instructor`, `admin`) that grant permissions.
- **Ownership checks**: users may only access their own records.

```ts
app.get('/enrollments/:id', requireUser, async (req, res) => {
  const enrollment = await enrollments.findById(req.params.id)
  if (!enrollment || (enrollment.studentId !== req.user.id && req.user.role !== 'admin')) {
    throw new NotFoundError('enrollment')      // 404 avoids revealing that it exists
  }
  res.json(enrollment)
})
```

> **Warning:** The most common real-world API vulnerability is **broken object-level authorization**: an endpoint that loads `/enrollments/123` without checking that 123 belongs to the caller. Test for it explicitly.

## Other essentials

- Rate-limit login and password-reset endpoints.
- Use generic messages ("email or password is incorrect") to avoid revealing which emails exist.
- Expire and rotate sessions; invalidate them on password change.

## Exercises

1. Add sign-up, login and logout with Argon2 and session cookies to your course API.
2. Add an `instructor` role that can create courses, and return 403 for students.
3. Write a test proving a student cannot read another student's enrollment.
