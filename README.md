## TypeScript Examples: Design Principles and Patterns

Organized, runnable TypeScript examples covering software design principles and classic design patterns.

### Quick links
- Principles (SOLID): `design-principles/solid/`
- Principles (General): `design-principles/general/`
- Patterns: `design-patterns/`
- OOP: `oop/`

### Prerequisites
- Node.js 16+
- Run with `npx ts-node <file>` (no setup needed), or compile with `tsc` then run with `node`.

### Structure
```
typescript/
  README.md
  design-principles/
    solid/
      1-single-responsibility-principle.ts
      2-open-closed-principle.ts
      3-liskov-substitution-principle.ts
      4-interface-segregation-principle.ts
      5-dependency-inversion-principle.ts
    general/
      dry.ts
      kiss.ts
      yagni.ts
      separation-of-concerns.ts
      cohesion-coupling.ts
      law-of-demeter.ts
      pola.ts
      composition-over-inheritance.ts
      encapsulation.ts
      immutability.ts
      cqs.ts
      tell-dont-ask.ts
      slap.ts
      dependency-injection.ts
      hexagonal.ts
  design-patterns/
    creational/
      factory-method.ts
      abstract-factory.ts
      singleton.ts
      builder.ts
    structural/
      decorator.ts
      adapter.ts
      facade.ts
    behavioral/
      strategy.ts
      observer.ts
      command.ts
      template-method.ts
  oop/
    1-classes-and-objects.ts
    2-encapsulation.ts
    3-inheritance.ts
    4-polymorphism.ts
    5-abstraction-interfaces.ts
    6-abstract-classes.ts
    7-composition.ts
    8-generics.ts
    9-overriding-and-overloading.ts
    10-access-modifiers.ts
    11-getters-setters.ts
```

### Run examples
- With ts-node (recommended):
  - `npx ts-node typescript/design-principles/solid/1-single-responsibility-principle.ts`
  - `npx ts-node typescript/design-principles/general/dry.ts`
  - `npx ts-node typescript/design-patterns/creational/factory-method.ts`
  - `npx ts-node typescript/oop/1-classes-and-objects.ts`

- Or compile then run:
  - `npx tsc --target ES2019 typescript/design-principles/solid/1-single-responsibility-principle.ts && node typescript/design-principles/solid/1-single-responsibility-principle.js`

### Most-used principles (ranked with links)
1. DRY — `design-principles/general/dry.ts`
2. Single Responsibility (SRP) — `design-principles/solid/1-single-responsibility-principle.ts`
3. Separation of Concerns — `design-principles/general/separation-of-concerns.ts`
4. Encapsulation — `design-principles/general/encapsulation.ts`
5. Low Coupling, High Cohesion — `design-principles/general/cohesion-coupling.ts`
6. KISS — `design-principles/general/kiss.ts`
7. Dependency Injection / DIP — `design-principles/general/dependency-injection.ts`, `design-principles/solid/5-dependency-inversion-principle.ts`
8. Composition over Inheritance — `design-principles/general/composition-over-inheritance.ts`
9. YAGNI — `design-principles/general/yagni.ts`
10. Immutability — `design-principles/general/immutability.ts`

Honorable mentions: Law of Demeter — `design-principles/general/law-of-demeter.ts`, Tell Don’t Ask — `design-principles/general/tell-dont-ask.ts`, CQS — `design-principles/general/cqs.ts`, SLAP — `design-principles/general/slap.ts`, POLA — `design-principles/general/pola.ts`.

### Most-used GoF patterns (ranked with links)
1. Strategy — `design-patterns/behavioral/strategy.ts`
2. Factory Method — `design-patterns/creational/factory-method.ts`
3. Adapter — `design-patterns/structural/adapter.ts`
4. Facade — `design-patterns/structural/facade.ts`
5. Builder — `design-patterns/creational/builder.ts`
6. Observer — `design-patterns/behavioral/observer.ts`
7. Decorator — `design-patterns/structural/decorator.ts`
8. Singleton (use sparingly) — `design-patterns/creational/singleton.ts`
9. Command — `design-patterns/behavioral/command.ts`
10. Template Method — `design-patterns/behavioral/template-method.ts`

Tip: I can add `package.json` and `tsconfig.json` with npm scripts to run any example in one command.

### Beyond patterns and principles: what to learn for scalable, clean code

- Architecture
  - Domain-Driven Design; Clean/Hexagonal/Onion Architecture
  - Modular boundaries, layered architecture, stable interfaces, API versioning
  - API design (REST/GraphQL), backward compatibility strategies

- Testing strategy
  - Unit, integration, contract, e2e, property-based tests; test pyramid
  - Deterministic tests, hermetic environments, fixtures/fakes
  - Mutation testing; coverage as a guardrail, not a target

- Reliability and resilience
  - Timeouts, retries with backoff/jitter, circuit breakers, bulkheads, idempotency
  - Sagas/outbox pattern; at-least-once vs exactly-once trade-offs

- Performance and scalability
  - Profiling, tracing hot paths; async/concurrency; queues and event-driven design
  - Caching (local/distributed), invalidation, TTLs; pagination and streaming
  - Data partitioning/sharding; rate limiting, load shedding

- Data and storage
  - Transactions, isolation levels, locking; schema migrations and evolution
  - Indexing and query plans; CQRS/read models

- Observability
  - Structured logging, metrics, tracing; correlation/trace IDs
  - SLOs/SLIs, alerting, dashboards; error budgets

- Security and robustness
  - Threat modeling, authn/z, least privilege, secrets management
  - Input validation, safe serialization; dependency scanning/SBOM

- Delivery and operations
  - CI/CD, trunk-based development, code review hygiene
  - Feature flags, progressive delivery (canary/blue-green)
  - Containerization (Docker), orchestration (Kubernetes), infra-as-code

- Code quality systems
  - Static typing, strict TypeScript; linters/formatters; API stability checks
  - Refactoring techniques, code smells, complexity awareness

- Team-scale practices
  - Clear ownership, Architecture Decision Records (ADRs), RFC process
  - Documentation standards (README, runbooks, onboarding)

