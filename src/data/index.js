export const PROJECTS = [
  { id: 1, name: "Student Management System", level: "Beginner", tech: ["Java", "MySQL", "JDBC"], desc: "Full CRUD system for managing student records, grades, and attendance tracking.", color: "#22C55E" },
  { id: 2, name: "Library Management System", level: "Beginner", tech: ["Java", "Swing", "File I/O"], desc: "Desktop app for book inventory, member management, and borrowing tracking.", color: "#22C55E" },
  { id: 3, name: "Banking Application", level: "Intermediate", tech: ["Spring Boot", "JPA", "MySQL"], desc: "Core banking features: accounts, transfers, transaction history, and reports.", color: "#F59E0B" },
  { id: 4, name: "Authentication System", level: "Intermediate", tech: ["Spring Security", "JWT", "Redis"], desc: "Secure auth with JWT tokens, refresh flow, OAuth2, and role-based access.", color: "#F59E0B" },
  { id: 5, name: "E-Commerce Backend", level: "Advanced", tech: ["Spring Boot", "Kafka", "Redis"], desc: "Full e-commerce REST API with cart, orders, payments, and async notifications.", color: "#EF4444" },
  { id: 6, name: "URL Shortener", level: "Beginner", tech: ["Spring Boot", "Redis", "PostgreSQL"], desc: "High-throughput URL shortener with analytics, custom slugs, and expiry.", color: "#22C55E" },
  { id: 7, name: "Chat Application", level: "Intermediate", tech: ["WebSocket", "Spring Boot", "MongoDB"], desc: "Real-time chat with rooms, direct messages, online presence, and file sharing.", color: "#F59E0B" },
  { id: 8, name: "Microservices Project", level: "Advanced", tech: ["Spring Cloud", "Docker", "K8s"], desc: "Production-grade microservices with API Gateway, service discovery, and tracing.", color: "#EF4444" },
]

export const ROADMAP = [
  { id: 1, title: "Java Basics", desc: "Variables, data types, operators, control flow, arrays, and core syntax fundamentals.", topics: ["Syntax & Variables", "Control Flow", "Arrays", "Methods"] },
  { id: 2, title: "OOP Concepts", desc: "Classes, objects, inheritance, polymorphism, encapsulation, and abstraction.", topics: ["Classes & Objects", "Inheritance", "Polymorphism", "Interfaces"] },
  { id: 3, title: "Collections Framework", desc: "List, Set, Map, Queue implementations and their performance characteristics.", topics: ["ArrayList", "HashMap", "LinkedList", "TreeSet"] },
  { id: 4, title: "Exception Handling", desc: "Checked/unchecked exceptions, try-catch-finally, custom exceptions.", topics: ["Try-Catch", "Custom Exceptions", "Finally", "Best Practices"] },
  { id: 5, title: "Multithreading", desc: "Thread lifecycle, synchronization, concurrency utilities, and thread pools.", topics: ["Thread Class", "Runnable", "ExecutorService", "Locks"] },
  { id: 6, title: "JDBC & SQL", desc: "Database connectivity, CRUD operations, prepared statements, transactions.", topics: ["JDBC Driver", "PreparedStatement", "Transactions", "Connection Pool"] },
  { id: 7, title: "Maven & Build", desc: "Dependency management, project structure, lifecycle, and plugins.", topics: ["pom.xml", "Dependencies", "Plugins", "Build Lifecycle"] },
  { id: 8, title: "Git & GitHub", desc: "Version control, branching strategies, pull requests, and collaboration.", topics: ["Git Basics", "Branching", "Pull Requests", "CI/CD"] },
  { id: 9, title: "Spring Core", desc: "IoC container, dependency injection, bean lifecycle, and AOP.", topics: ["IoC Container", "DI", "AOP", "Annotations"] },
  { id: 10, title: "Spring Boot", desc: "Auto-configuration, starters, actuator, embedded servers, and deployment.", topics: ["Auto-config", "Starters", "Actuator", "Profiles"] },
  { id: 11, title: "REST APIs", desc: "RESTful design, HTTP methods, status codes, Swagger, and API versioning.", topics: ["REST Principles", "Controllers", "Swagger", "Versioning"] },
  { id: 12, title: "Spring Security", desc: "Authentication, authorization, JWT, OAuth2, and security best practices.", topics: ["Auth & AuthZ", "JWT", "OAuth2", "CORS"] },
  { id: 13, title: "Microservices", desc: "Service decomposition, inter-service communication, API Gateway, and patterns.", topics: ["Architecture", "Feign Client", "API Gateway", "Resilience4j"] },
  { id: 14, title: "Docker", desc: "Containerization, Dockerfile, Docker Compose, and container registries.", topics: ["Dockerfile", "Images", "Compose", "Registry"] },
  { id: 15, title: "AWS / Cloud", desc: "EC2, S3, RDS, Elastic Beanstalk, and cloud deployment strategies.", topics: ["EC2", "S3", "RDS", "Beanstalk"] },
  { id: 16, title: "System Design", desc: "Scalability patterns, caching, databases, load balancing, and case studies.", topics: ["Scalability", "Caching", "Load Balancing", "Case Studies"] },
  { id: 17, title: "Interview Prep", desc: "Top 200 Java interview questions, DSA patterns, and mock interviews.", topics: ["Core Java Q&A", "DSA Patterns", "System Design", "Mock Interviews"] },
]

export const BLOGS = [
  { id: 1, title: "Spring Boot 3.x: What's New and Why It Matters", cat: "Spring Boot", date: "Jun 24, 2026", time: "8 min", preview: "A deep-dive into the major changes in Spring Boot 3.x — native compilation, virtual threads, and the new observability stack." },
  { id: 2, title: "Mastering Java Streams: 15 Real-World Patterns", cat: "Java", date: "Jun 22, 2026", time: "12 min", preview: "Stream pipelines you'll actually write at work — flatMap tricks, custom collectors, and performance pitfalls to avoid." },
  { id: 3, title: "How I Cracked 3 FAANG Interviews as a Java Dev", cat: "Career Growth", date: "Jun 20, 2026", time: "10 min", preview: "My prep strategy, the exact resources I used, and the mindset shift that made the biggest difference." },
  { id: 4, title: "Virtual Threads vs Platform Threads — Benchmarks", cat: "Java", date: "Jun 18, 2026", time: "9 min", preview: "Loom's virtual threads promise millions of lightweight threads. Here's what the numbers actually look like in practice." },
  { id: 5, title: "JWT Authentication with Spring Security 6", cat: "Spring Boot", date: "Jun 15, 2026", time: "15 min", preview: "Step-by-step guide to secure REST APIs using stateless JWT auth — from filter chains to refresh token rotation." },
  { id: 6, title: "Top 50 DSA Patterns Every Java Dev Must Know", cat: "DSA", date: "Jun 12, 2026", time: "20 min", preview: "Sliding window, two pointers, monotonic stack — categorized and explained with Java code examples for each." },
]

export const RESOURCES = [
  { icon: "📄", title: "Java Core Notes", desc: "300+ pages covering Core Java to Spring Boot", tag: "PDF" },
  { icon: "🎯", title: "Interview Questions", desc: "Top 500 Java interview Q&A with explanations", tag: "PDF" },
  { icon: "⚡", title: "Spring Boot Cheat Sheet", desc: "Quick reference for annotations, config & patterns", tag: "Cheat Sheet" },
  { icon: "🗺️", title: "Developer Roadmap PDF", desc: "Printable 2026 Java Developer roadmap", tag: "Roadmap" },
  { icon: "💻", title: "150 Coding Challenges", desc: "Curated problems from Easy to Hard with Java solutions", tag: "Challenges" },
  { icon: "🔐", title: "Spring Security Guide", desc: "Complete guide to securing Spring Boot applications", tag: "Guide" },
]

export const STATS = [
  { label: "Projects Built", val: 1240, suffix: "+" },
  { label: "Blog Posts", val: 180, suffix: "+" },
  { label: "DSA Problems", val: 3500, suffix: "+" },
  { label: "Developers", val: 12000, suffix: "+" },
]
