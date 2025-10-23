
import type { TopicCategory } from './types';

export const topicsData: TopicCategory[] = [
  {
    "category": "Ngôn ngữ C# cơ bản",
    "topics": [
      "Cấu trúc .NET và CLR",
      "Kiểu dữ liệu: Value vs Reference",
      "Biến, hằng, phạm vi (scope)",
      "Toán tử và biểu thức",
      "Cấu trúc điều khiển (if, switch, loop)",
      "Phương thức (method) và overload",
      "Call by Value / Call by Reference",
      "Struct vs Class",
      "Static vs Non-static members",
      "Readonly, Const, Volatile",
      "Properties và Indexers",
      "Nullable types",
      "Pattern matching",
      "String & StringBuilder",
      "Regular Expressions"
    ]
  },
  {
    "category": "Lập trình hướng đối tượng (OOP)",
    "topics": [
      "4 nguyên lý OOP (Encapsulation, Inheritance, Polymorphism, Abstraction)",
      "Interface vs Abstract class",
      "Constructor & Destructor",
      "Overloading vs Overriding",
      "Virtual / Sealed / Abstract / New",
      "Dependency Injection (DI) cơ bản",
      "SOLID principles"
    ]
  },
  {
    "category": "Collections & Generics",
    "topics": [
      "Array, List, Dictionary, Queue, Stack",
      "Generic types & Generic methods",
      "Constraints (where T : class, new())",
      "IEnumerable & IEnumerator",
      "LINQ cơ bản",
      "Deferred vs Immediate Execution",
      "LINQ nâng cao (Join, GroupBy, Aggregate)"
    ]
  },
  {
    "category": "Exception Handling",
    "topics": [
      "try / catch / finally",
      "throw vs throw ex",
      "Custom exceptions",
      "Exception filters",
      "Logging exceptions (Serilog, NLog)"
    ]
  },
  {
    "category": "Asynchronous Programming",
    "topics": [
      "Threading & Task Parallel Library (TPL)",
      "async / await",
      "CancellationToken",
      "Deadlocks và cách tránh",
      "Parallel.For, PLINQ",
      "BackgroundService & HostedService"
    ]
  },
  {
    "category": "Memory Management",
    "topics": [
      "Stack vs Heap",
      "Boxing & Unboxing",
      "IDisposable và using",
      "Garbage Collector",
      "Finalizer",
      "WeakReference",
      "Large Object Heap (LOH)"
    ]
  },
  {
    "category": "Design Patterns",
    "topics": [
      "Singleton",
      "Factory Method & Abstract Factory",
      "Repository Pattern",
      "Unit of Work",
      "Strategy",
      "Observer",
      "Adapter / Facade / Decorator",
      "CQRS & Mediator",
      "Builder Pattern"
    ]
  },
  {
    "category": "ASP.NET Core",
    "topics": [
      "Middleware Pipeline",
      "Routing (attribute & convention-based)",
      "MVC & Razor Pages",
      "Model Binding & Validation",
      "Filters (Action, Exception, Resource)",
      "Dependency Injection trong ASP.NET Core",
      "Configuration & Options pattern",
      "Hosting & Kestrel",
      "Logging & Monitoring"
    ]
  },
  {
    "category": "Entity Framework Core (EF Core)",
    "topics": [
      "Code First & Database First",
      "DbContext & DbSet",
      "Migration",
      "Relationships (1-1, 1-n, n-n)",
      "Lazy vs Eager Loading",
      "Tracking vs NoTracking",
      "Transaction",
      "Repository + UnitOfWork"
    ]
  },
  {
    "category": "Bảo mật Web",
    "topics": [
      "Authentication vs Authorization",
      "ASP.NET Identity",
      "JWT Token",
      "OAuth2 / OpenID Connect",
      "CSRF / XSS / SQL Injection",
      "HTTPS & HSTS",
      "Role-based & Policy-based Authorization",
      "Data Protection API",
      "Secure Headers"
    ]
  },
  {
    "category": "RESTful API Design",
    "topics": [
      "REST principles",
      "CRUD operations",
      "Status codes",
      "Versioning APIs",
      "Pagination / Filtering / Sorting",
      "Swagger / OpenAPI",
      "CORS",
      "Rate Limiting"
    ]
  },
  {
    "category": "Software Architecture",
    "topics": [
      "SOLID principles",
      "Clean Architecture",
      "Onion Architecture",
      "Domain-Driven Design (DDD)",
      "Microservices basics",
      "API Gateway",
      "Event-driven architecture",
      "CQRS & Event Sourcing",
      "Layered Architecture"
    ]
  },
  {
    "category": "Testing",
    "topics": [
      "Unit Testing (xUnit, NUnit, MSTest)",
      "Mocking (Moq, NSubstitute)",
      "Integration Testing",
      "TDD (Test Driven Development)",
      "API Testing (Postman, Swagger)",
      "Load testing"
    ]
  },
  {
    "category": "DevOps & Triển khai",
    "topics": [
      "Git & GitFlow",
      "CI/CD pipelines (Azure DevOps, GitHub Actions)",
      "Build automation (.NET CLI)",
      "Docker & Containerization",
      "Hosting (IIS, Nginx, Kestrel)",
      "Environment variables",
      "Logging & Monitoring (Serilog, App Insights)"
    ]
  },
  {
    "category": "Database & SQL",
    "topics": [
      "SQL cơ bản (SELECT, JOIN, GROUP BY)",
      "Stored Procedures & Functions",
      "Indexing & Query optimization",
      "Transactions & Isolation levels",
      "ORM vs Raw SQL",
      "Query Execution Plan"
    ]
  },
  {
    "category": "Caching & Messaging",
    "topics": [
      "MemoryCache & Distributed Cache",
      "Redis basics",
      "Message Queue (RabbitMQ, Kafka)",
      "Background Jobs (Hangfire)",
      "SignalR & gRPC"
    ]
  },
  {
    "category": "System Design & Scalability",
    "topics": [
      "Design database schema",
      "Caching strategy",
      "Load balancing",
      "Horizontal & Vertical scaling",
      "Event-driven systems",
      "Microservices communication"
    ]
  }
];
