## Why design matters

Code that works is the minimum. Good design means the next change is easy. Systems are always changing, so the cost of a design shows up over months and years, mostly in how hard it is to modify.

## Core principles

### Cohesion and coupling

- **High cohesion**: things that change together live together. A `billing` module contains billing logic, not email templates.
- **Low coupling**: modules depend on each other through small, stable interfaces. Changing one module's internals should not ripple across the codebase.

### Separation of concerns

Keep HTTP handling, business rules and data access in separate layers. Business rules should not know whether they are called from an API, a CLI or a background job.

### Deep modules

A good module has a **simple interface hiding significant complexity**: `sendEmail(to, template, data)` hides retries, templating and provider quirks. A shallow module with a complex interface and little behavior adds cost without benefit.

### Dependency inversion

High-level logic depends on abstractions you define, not on concrete infrastructure:

```ts
interface PaymentGateway {
  charge(customerId: string, amountCents: number): Promise<{ id: string }>
}

class EnrollmentService {
  constructor(private payments: PaymentGateway) {}
  async enrollPaid(studentId: string, priceCents: number) {
    const charge = await this.payments.charge(studentId, priceCents)
    // ...
  }
}
```

Now you can swap Stripe for another provider, or use a fake in tests, without touching `EnrollmentService`.

### SOLID, briefly

Single responsibility, open/closed (extend without modifying), Liskov substitution (subtypes behave like their parent), interface segregation (small focused interfaces) and dependency inversion. Treat them as guidelines that point toward cohesion and low coupling, not rules to apply mechanically.

## Patterns you will meet

| Pattern                | Problem it solves                                   | Example                                                |
| ---------------------- | --------------------------------------------------- | ------------------------------------------------------ |
| Strategy               | Swap algorithms at runtime                          | Different grading strategies per quiz type             |
| Adapter                | Make an external API fit your interface             | Wrap each LLM provider behind one `ModelClient`        |
| Observer / pub-sub     | Notify many listeners of events                     | "Lesson completed" triggers progress, email, analytics |
| Repository             | Hide data access behind a collection-like interface | `courses.findBySlug(slug)`                             |
| Factory                | Centralize complex object creation                  | Build configured clients from environment settings     |
| Decorator / middleware | Add behavior around a call                          | Logging, caching, retries                              |

Patterns are a shared vocabulary. Use one when you recognize its problem, not to show you know it.

## Architecture styles

- **Modular monolith**: one deployable app with strong internal module boundaries. The best default for most teams and products.
- **Microservices**: many independently deployed services. They help large organizations scale teams, at a big cost in operational complexity, network failures and data consistency. Adopt them for organizational reasons, not fashion.
- **Event-driven**: services communicate by publishing events to a broker; great for decoupling and async workflows.

## Exercises

1. Draw the modules of your course platform backend and the dependencies between them. Where is coupling unnecessarily high?
2. Introduce a `PaymentGateway` (or `EmailSender`) interface into a project and write a fake implementation for tests.
3. For a feature of your choice, write a one-page design doc: problem, options considered, decision and trade-offs.
