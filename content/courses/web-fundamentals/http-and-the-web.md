## What happens when you visit a URL

When you type `https://example.com/courses?track=ai` and press Enter:

1. **DNS lookup**: your computer asks the Domain Name System for the IP address of `example.com`.
2. **Connection**: the browser opens a TCP connection to that address and performs a **TLS handshake**, which is the "s" in https: the traffic is encrypted and the server proves its identity with a certificate.
3. **HTTP request**: the browser sends a request for `/courses?track=ai`.
4. **HTTP response**: the server replies with a status code, headers and a body, usually HTML.
5. **Rendering**: the browser parses the HTML, requests the CSS, JavaScript and images it references, and draws the page.

Every web application, including every AI app with a chat interface or an API, is built on this request and response cycle.

## Anatomy of a URL

```text
https://api.example.com:443/v1/courses/42?include=lessons#intro
scheme  host            port path        query           fragment
```

## HTTP requests

A request has a **method**, a **path**, **headers** and sometimes a **body**:

```http
POST /v1/enrollments HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer eyJhbGci...

{"courseId": 42}
```

| Method          | Meaning                               | Has body?  |
| --------------- | ------------------------------------- | ---------- |
| `GET`           | Read a resource                       | No         |
| `POST`          | Create something or trigger an action | Yes        |
| `PUT` / `PATCH` | Replace / partially update            | Yes        |
| `DELETE`        | Remove                                | Usually no |

## HTTP responses

```http
HTTP/1.1 201 Created
Content-Type: application/json
Cache-Control: no-store

{"id": 7, "courseId": 42, "status": "active"}
```

Status codes are grouped by their first digit:

| Range | Meaning      | Common examples                                                                        |
| ----- | ------------ | -------------------------------------------------------------------------------------- |
| 2xx   | Success      | 200 OK, 201 Created, 204 No Content                                                    |
| 3xx   | Redirect     | 301 Moved Permanently, 304 Not Modified                                                |
| 4xx   | Client error | 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests |
| 5xx   | Server error | 500 Internal Server Error, 503 Service Unavailable                                     |

## HTTP is stateless

Each request stands alone; the server does not automatically remember previous ones. Logins work by sending something with every request, typically a **cookie** set by the server or an `Authorization` header with a token.

## Seeing it yourself

Open your browser's DevTools (F12), go to the **Network** tab and reload a page. Click any request to see its method, status, headers and body. From the terminal, `curl` does the same:

```bash
curl -i https://api.github.com/repos/python/cpython
```

`-i` includes the response headers.

## Exercises

1. Use the Network tab to find the largest file loaded by your favorite website. What type is it?
2. Use `curl -i` to request a URL that does not exist on a site. What status code comes back?
3. Explain in your own words why a login needs cookies or tokens, given that HTTP is stateless.
