## Connecting from Python

Python ships with SQLite support:

```python
import sqlite3

conn = sqlite3.connect("school.db")
conn.row_factory = sqlite3.Row          # access columns by name

with conn:                               # commits on success, rolls back on error
    conn.execute(
        "INSERT INTO students (name, email) VALUES (?, ?)",
        ("Grace", "grace@example.com"),
    )

for row in conn.execute("SELECT id, name FROM students ORDER BY name"):
    print(row["id"], row["name"])
```

For PostgreSQL, use `psycopg` (Python) or `pg`/`postgres` (Node.js). The patterns are identical.

## Never build SQL with string formatting

```python
# DANGEROUS
conn.execute(f"SELECT * FROM students WHERE email = '{email}'")
```

If `email` is `' OR '1'='1`, this returns every student. Worse inputs can delete data. This is **SQL injection**, one of the most exploited vulnerabilities on the web.

Always use **parameterized queries** (the `?` or `%s` placeholders). The driver sends values separately from the SQL, so they can never be interpreted as code.

## ORMs and query builders

An **ORM** (object-relational mapper) maps tables to classes:

```python
# SQLAlchemy 2.x
from sqlalchemy import String, select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session

class Base(DeclarativeBase):
    pass

class Student(Base):
    __tablename__ = "students"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(unique=True)

with Session(engine) as session:
    students = session.scalars(select(Student).where(Student.name.like("A%"))).all()
```

In TypeScript, popular options are Drizzle, Prisma and Kysely.

**Pros:** less boilerplate, type safety, migrations tooling. **Cons:** it hides the SQL, which makes N+1 problems easy to create. Whatever you use, learn to log and read the SQL it generates.

## Connection pooling

Opening a database connection is slow. Web servers keep a **pool** of open connections and reuse them. Your framework or driver usually does this; just make sure you return connections (use `with` blocks) and size the pool sensibly.

## Configuration

Read the connection string from an environment variable such as `DATABASE_URL`, never from code committed to Git.

## Exercises

1. Write a small Python CLI for your school database with commands to add a student, enroll them, and list enrollments, using parameterized queries.
2. Try a SQL injection against a deliberately unsafe version of your code, then fix it.
3. Rewrite the CLI using SQLAlchemy and turn on SQL logging (`echo=True`) to see the generated queries.
