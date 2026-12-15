## Security is every engineer's job

Most breaches exploit ordinary mistakes, not exotic attacks. The **OWASP Top 10** lists the most critical web application risks. Knowing them and the standard defenses puts you ahead of many working engineers.

## The essentials

### Broken access control

The most common serious vulnerability: users accessing data or actions they should not. Defense: check authorization on the server for every request, deny by default, and test that user A cannot read user B's resources.

### Injection

SQL, command and template injection happen when untrusted input is interpreted as code. Defense: parameterized queries, never build shell commands from user input, use safe templating. **Prompt injection** in LLM apps is a new member of this family (covered in the evals and LLMOps course).

### Cross-site scripting (XSS)

Attacker-controlled script running in your users' browsers. Defense: frameworks like React escape output by default; avoid `dangerouslySetInnerHTML` and `innerHTML` with untrusted data, sanitize any user HTML, and set a Content Security Policy.

### Authentication failures

Defense: strong password hashing (Argon2id), rate-limited logins, multi-factor authentication or passkeys, secure session cookies (`HttpOnly`, `Secure`, `SameSite`).

### Security misconfiguration

Debug mode in production, default credentials, permissive CORS (`*` with credentials), public storage buckets, verbose error messages. Defense: secure defaults, configuration reviewed in code, automated scanning.

### Vulnerable dependencies

Your app includes hundreds of third-party packages. Defense: keep them updated (Dependabot or Renovate), run `npm audit` / `pip-audit`, prefer well-maintained packages, and be wary of typo-squatted names. AI assistants sometimes suggest packages that do not exist; attackers register those names.

### Secrets exposure

API keys committed to Git are found by bots within minutes. Defense: `.env` in `.gitignore`, secret scanning (GitHub's push protection, gitleaks), secret managers in production, and **rotate any key that was ever exposed**. Deleting the commit is not enough.

### Server-side request forgery (SSRF)

Your server fetching a user-supplied URL can be tricked into calling internal services. Defense: allowlist destinations, block private IP ranges. This matters for AI agents with web-fetch tools too.

## Security headers

```ts
import helmet from 'helmet'
app.use(helmet())   // sets CSP, HSTS, X-Content-Type-Options and more
```

## Principle of least privilege

Every user, service, API key, database account and CI job should have only the permissions it needs. When something is compromised, least privilege limits the damage.

## Exercises

1. Audit your course API against the list above and fix at least three findings.
2. Turn on Dependabot and secret scanning for your repository.
3. Write a test for each of: an XSS attempt in a lesson comment, an unauthorized enrollment read, and a SQL injection attempt in a search parameter.
