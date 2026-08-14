export const skillsData = {
  categories: [
    {
      id: "languages",
      title: "Programming Languages",
      skills: [
        { name: "Java", desc: "Core OOP, Collections, Multi-threading", icon: "Coffee", highlighted: true },
        { name: "JavaScript", desc: "ES6+, Async/Await, DOM, Modules", icon: "Code2", highlighted: true },
        { name: "C", desc: "Memory management, Algorithms, Logic", icon: "Terminal", highlighted: false },
        { name: "Python", desc: "Scripting, Data structures, Logic", icon: "FileCode", highlighted: false }
      ]
    },
    {
      id: "frontend",
      title: "Frontend Development",
      skills: [
        { name: "HTML5", desc: "Semantic Markup, Accessibility", icon: "Layout", highlighted: true },
        { name: "CSS3", desc: "Flexbox, Grid, Custom Properties, Animations", icon: "Palette", highlighted: true },
        { name: "JavaScript", desc: "Dynamic UI, Async Fetch, State logic", icon: "Code2", highlighted: true },
        { name: "React", desc: "Hooks, Context API, Component Architecture", icon: "Atom", highlighted: true },
        { name: "Tailwind CSS", desc: "Utility-first design, Responsive UI", icon: "Wind", highlighted: true }
      ]
    },
    {
      id: "backend",
      title: "Backend & APIs",
      skills: [
        { name: "Node.js", desc: "Asynchronous runtime, NPM ecosystem", icon: "Server", highlighted: true },
        { name: "Express.js", desc: "RESTful routing, Middleware, Auth", icon: "Cpu", highlighted: true },
        { name: "REST APIs", desc: "Endpoint design, JSON serialization, Headers", icon: "Globe", highlighted: true }
      ]
    },
    {
      id: "databases",
      title: "Databases & ORM",
      skills: [
        { name: "PostgreSQL", desc: "Relational modeling, Indexing, SQL queries", icon: "Database", highlighted: true },
        { name: "MySQL", desc: "Relational schemas, Joins, Triggers", icon: "Database", highlighted: false },
        { name: "Supabase", desc: "BaaS, Managed PostgreSQL, Row-level security", icon: "Zap", highlighted: true },
        { name: "Prisma ORM", desc: "Schema migrations, Type-safe client queries", icon: "Layers", highlighted: true }
      ]
    },
    {
      id: "devops-tools",
      title: "DevOps & Tools",
      skills: [
        { name: "Git", desc: "Version control, Branching workflows", icon: "GitBranch", highlighted: true },
        { name: "GitHub", desc: "Pull requests, Code reviews, Actions", icon: "Github", highlighted: true },
        { name: "Docker", desc: "Containerization, Dockerfiles, Compose", icon: "Box", highlighted: true },
        { name: "Vercel", desc: "Automated frontend deployment & CD", icon: "CloudUpload", highlighted: false },
        { name: "Netlify", desc: "Static site hosting & Continuous deploy", icon: "Globe", highlighted: false },
        { name: "Postman", desc: "API testing, Collections, Environment variables", icon: "Send", highlighted: true },
        { name: "Swagger", desc: "OpenAPI specification & Interactive docs", icon: "BookOpen", highlighted: false }
      ]
    },
    {
      id: "mobile",
      title: "Mobile Development",
      skills: [
        { name: "Android Studio", desc: "IDE tools, Profiler, Emulator", icon: "Smartphone", highlighted: true },
        { name: "Android SDK", desc: "Activities, Intents, Lifecycle management", icon: "Cpu", highlighted: true },
        { name: "RecyclerView", desc: "Efficient list adapters, ViewHolders", icon: "List", highlighted: true }
      ]
    },
    {
      id: "design",
      title: "Design & Media",
      skills: [
        { name: "Adobe Photoshop", desc: "Digital graphics, Layout composition, Retouching", icon: "Image", highlighted: true },
        { name: "Adobe Lightroom", desc: "Color grading, Tone adjustment, Visual polish", icon: "Sliders", highlighted: true }
      ]
    },
    {
      id: "technical-areas",
      title: "Technical Specializations",
      skills: [
        { name: "Object-Oriented Programming", desc: "Abstraction, Encapsulation, Inheritance, Polymorphism", icon: "Boxes", highlighted: true },
        { name: "Database Design", desc: "ER modeling, Normalization, Integrity constraints", icon: "Table", highlighted: true },
        { name: "Web App Security", desc: "OWASP Top 10 awareness, Sanitization, Secure Headers", icon: "ShieldCheck", highlighted: true },
        { name: "Software Architecture", desc: "Modular design, Separation of concerns", icon: "Workflow", highlighted: true }
      ]
    }
  ]
};
