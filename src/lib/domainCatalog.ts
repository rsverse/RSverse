import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type CsItCategoryId =
  | "web-software"
  | "mobile"
  | "data-ai"
  | "cloud-devops"
  | "cybersecurity"
  | "core-emerging";

export type CsItCategory = {
  id: CsItCategoryId;
  label: string;
  shortLabel: string;
  description: string;
};

export type CatalogTaskSpec = {
  week_number: number;
  title: string;
  description: string;
};

export type CatalogQuestionSpec = {
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: "a" | "b" | "c" | "d";
};

export type CatalogDomainSpec = {
  key: string;
  title: string;
  aliases?: string[];
  categoryId: CsItCategoryId;
  duration_months: number;
  description: string;
  skills: string[];
  tasks: CatalogTaskSpec[];
  assessmentTitle: string;
  questions: CatalogQuestionSpec[];
};

export const CS_IT_CATEGORIES: CsItCategory[] = [
  {
    id: "web-software",
    label: "Software & Web Engineering",
    shortLabel: "Web & Software",
    description: "Frontend, backend APIs, full-stack systems, and automated testing.",
  },
  {
    id: "mobile",
    label: "Mobile & Game Development",
    shortLabel: "Mobile & Games",
    description: "Native Android, iOS Swift, Flutter cross-platform apps, and Unity 3D games.",
  },
  {
    id: "data-ai",
    label: "Data Science & AI / ML",
    shortLabel: "Data & AI/ML",
    description: "Data analytics, machine learning, deep learning, and generative AI pipelines.",
  },
  {
    id: "cloud-devops",
    label: "Cloud, DevOps & Linux",
    shortLabel: "Cloud & DevOps",
    description: "AWS/Azure infrastructure, CI/CD pipelines, Kubernetes, and Linux admin.",
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity & Networking",
    shortLabel: "Security & Net",
    description: "Ethical hacking, web security auditing, SOC triage, and network defense.",
  },
  {
    id: "core-emerging",
    label: "Databases, Core CS & UI/UX",
    shortLabel: "Core CS & UI/UX",
    description: "PostgreSQL engineering, DSA & system design, UI/UX prototyping, and IoT systems.",
  },
];

export const CS_IT_DOMAIN_CATALOG: CatalogDomainSpec[] = [
  // ── 1. Software & Web Engineering ──
  {
    key: "frontend-web",
    title: "Frontend Web Development",
    aliases: ["web development", "frontend development", "react development"],
    categoryId: "web-software",
    duration_months: 1,
    description: "Build accessible, responsive interfaces with HTML, CSS, React, TypeScript, and Tailwind CSS.",
    skills: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    tasks: [
      { week_number: 1, title: "Responsive Portfolio Layout", description: "Build a responsive multi-section layout using semantic HTML and Tailwind CSS." },
      { week_number: 2, title: "Interactive State & Filtering App", description: "Create a searchable catalog component in React with clean state and URL filtering." },
      { week_number: 3, title: "API Integration & Deployed Capstone", description: "Connect live JSON API data with loading/error states and deploy on Vercel or Netlify." },
    ],
    assessmentTitle: "Frontend Web Engineering Quiz",
    questions: [
      {
        question_text: "Which React hook is designed for synchronizing a component with an external system or API after render?",
        option_a: "useMemo",
        option_b: "useEffect",
        option_c: "useReducer",
        option_d: "useId",
        correct_option: "b",
      },
      {
        question_text: "In CSS Flexbox, which property aligns items along the main axis?",
        option_a: "align-items",
        option_b: "place-items",
        option_c: "justify-content",
        option_d: "flex-wrap",
        correct_option: "c",
      },
      {
        question_text: "Why is providing a stable unique key prop important when rendering lists in React?",
        option_a: "It encrypts component props in the DOM",
        option_b: "It helps React match elements across re-renders without losing state",
        option_c: "It automatically adds pagination to arrays",
        option_d: "It disables strict mode checks",
        correct_option: "b",
      },
      {
        question_text: "Which HTTP status code indicates a resource was successfully created on the server?",
        option_a: "200",
        option_b: "201",
        option_c: "304",
        option_d: "401",
        correct_option: "b",
      },
    ],
  },
  {
    key: "backend-api",
    title: "Backend & API Engineering",
    aliases: ["backend development", "node.js backend"],
    categoryId: "web-software",
    duration_months: 2,
    description: "Design structured REST APIs with Node.js, Express, PostgreSQL, input validation, and JWT auth.",
    skills: ["Node.js", "Express", "PostgreSQL", "JWT & Auth"],
    tasks: [
      { week_number: 1, title: "REST Service & Routing Setup", description: "Set up an Express API server with health checks, structured error handlers, and request validation." },
      { week_number: 2, title: "Database Schema & Auth Flow", description: "Implement user signup/login with password hashing, JWT verification middleware, and PostgreSQL CRUD." },
      { week_number: 3, title: "Production API & Integration Tests", description: "Add pagination, rate limiting, and API documentation with a GitHub repo and live URL." },
    ],
    assessmentTitle: "Backend & API Architecture Check",
    questions: [
      {
        question_text: "Which HTTP method is idempotent and intended to replace an entire resource representation?",
        option_a: "POST",
        option_b: "PUT",
        option_c: "CONNECT",
        option_d: "TRACE",
        correct_option: "b",
      },
      {
        question_text: "Why should parameterized queries or ORM bindings always be used instead of string concatenation in SQL?",
        option_a: "To reduce JSON payload size",
        option_b: "To prevent SQL injection vulnerabilities",
        option_c: "To bypass connection pooling limits",
        option_d: "To skip database indexes",
        correct_option: "b",
      },
      {
        question_text: "What HTTP status code should an API return when authentication credentials are missing or invalid?",
        option_a: "400",
        option_b: "401",
        option_c: "404",
        option_d: "502",
        correct_option: "b",
      },
      {
        question_text: "Which practice best protects passwords stored in a relational database?",
        option_a: "Base64 encoding before saving",
        option_b: "Using a slow salted password hash like bcrypt or Argon2",
        option_c: "Encrypting with client-side JavaScript only",
        option_d: "Storing MD5 checksums without salt",
        correct_option: "b",
      },
    ],
  },
  {
    key: "fullstack-web",
    title: "Full Stack Web Development",
    aliases: ["full stack development", "mern stack"],
    categoryId: "web-software",
    duration_months: 3,
    description: "Ship complete web products spanning React/Next.js frontends, backend APIs, relational data, and deployment.",
    skills: ["React", "Next.js", "Node.js", "PostgreSQL"],
    tasks: [
      { week_number: 1, title: "Full Stack Schema & Wireframe", description: "Design the relational data model, API contract, and responsive UI routes in a starter repository." },
      { week_number: 2, title: "Authenticated CRUD Workflow", description: "Build end-to-end authenticated creation, editing, filtering, and protected dashboard routes." },
      { week_number: 3, title: "Full Stack Deployment & QA", description: "Deploy frontend and backend with environment variables and submit a walkthrough + live demo." },
    ],
    assessmentTitle: "Full Stack Systems Assessment",
    questions: [
      {
        question_text: "What does CORS primarily control in a browser-based full stack application?",
        option_a: "CSS font loading order",
        option_b: "Whether web pages on one origin can read responses from another origin",
        option_c: "Database table partitioning",
        option_d: "TLS certificate expiration dates",
        correct_option: "b",
      },
      {
        question_text: "Why are server-side authorization checks required even when routes are hidden in the React UI?",
        option_a: "React Router strips query parameters in production",
        option_b: "Clients can bypass UI guards and call API endpoints directly",
        option_c: "Browsers ignore HTTP GET parameters",
        option_d: "CSS hides buttons on mobile viewports",
        correct_option: "b",
      },
      {
        question_text: "Which tool runs automated type checking across TypeScript files without emitting JS output?",
        option_a: "tsc --noEmit",
        option_b: "npm audit",
        option_c: "vite preview",
        option_d: "eslint --init",
        correct_option: "a",
      },
      {
        question_text: "What helps prevent N+1 database queries when loading nested records?",
        option_a: "Disabling primary keys",
        option_b: "Batching with JOINs or IN queries instead of querying inside a loop",
        option_c: "Putting credentials in localStorage",
        option_d: "Returning status 204 for every endpoint",
        correct_option: "b",
      },
    ],
  },
  {
    key: "qa-automation",
    title: "Software Testing & QA Automation",
    aliases: ["qa engineering", "software testing"],
    categoryId: "web-software",
    duration_months: 1,
    description: "Write reliable unit, API, and end-to-end browser test suites using Jest, Playwright, and CI reports.",
    skills: ["Playwright", "Vitest / Jest", "Postman", "Bug Triage"],
    tasks: [
      { week_number: 1, title: "Test Plan & Edge-Case Matrix", description: "Author structured test cases covering positive, boundary, and failure flows for a web app." },
      { week_number: 2, title: "Unit & API Test Suite", description: "Write automated Jest/Vitest unit checks and Postman collection assertions." },
      { week_number: 3, title: "End-to-End Browser Automation", description: "Automate login, form validation, and navigation flows with Playwright and publish the repo." },
    ],
    assessmentTitle: "QA & Test Automation Quiz",
    questions: [
      {
        question_text: "Which level of the testing pyramid focuses on verifying isolated functions quickly with minimal setup?",
        option_a: "Exploratory UI testing",
        option_b: "Unit testing",
        option_c: "Penetration testing",
        option_d: "Soak testing",
        correct_option: "b",
      },
      {
        question_text: "What makes a locator resilient in end-to-end browser tests?",
        option_a: "Deep nested CSS nth-child selectors",
        option_b: "Semantic roles, accessible labels, or explicit data-testid attributes",
        option_c: "Hardcoded fixed-pixel coordinates",
        option_d: "Randomly generated utility class hashes",
        correct_option: "b",
      },
      {
        question_text: "What is regression testing?",
        option_a: "Testing only unimplemented features",
        option_b: "Re-running existing tests after code changes to verify prior behavior still works",
        option_c: "Stress testing database backups once a year",
        option_d: "Removing failing tests before release",
        correct_option: "b",
      },
      {
        question_text: "What does a good bug report always include?",
        option_a: "Only a one-word severity label",
        option_b: "Reproduction steps, expected vs. actual behavior, and environment details",
        option_c: "Database admin passwords",
        option_d: "Unformatted screenshots without context",
        correct_option: "b",
      },
    ],
  },

  // ── 2. Mobile App Development ──
  {
    key: "android-dev",
    title: "Android App Development",
    aliases: ["android development", "kotlin android"],
    categoryId: "mobile",
    duration_months: 3,
    description: "Build native Android apps using Kotlin, Jetpack Compose or XML, ViewModel architecture, and REST APIs.",
    skills: ["Kotlin", "Android Studio", "Jetpack Compose", "Retrofit"],
    tasks: [
      { week_number: 1, title: "Multi-Screen Navigation Shell", description: "Create an Android app in Kotlin with structured screens, theme colors, and safe navigation." },
      { week_number: 2, title: "Live API & Offline Persistence", description: "Fetch remote JSON data into a RecyclerView or LazyColumn with ViewModel and Room cache." },
      { week_number: 3, title: "Signed Build & Project Demo", description: "Handle configuration changes, add error/empty states, and publish repo plus APK or demo video." },
    ],
    assessmentTitle: "Android Development Readiness Quiz",
    questions: [
      {
        question_text: "Why is Android ViewModel preferred for holding UI state over storing it directly in an Activity?",
        option_a: "ViewModel compiles Kotlin into C++",
        option_b: "ViewModel survives configuration changes like screen rotation",
        option_c: "ViewModel bypasses Android permissions",
        option_d: "Activity cannot instantiate variables",
        correct_option: "b",
      },
      {
        question_text: "Which layout component in Jetpack Compose efficiently renders a scrollable list of items?",
        option_a: "Column with padding",
        option_b: "LazyColumn",
        option_c: "ConstraintSet",
        option_d: "SurfaceView",
        correct_option: "b",
      },
      {
        question_text: "Where must an Android app declare internet access permission?",
        option_a: "gradle.properties",
        option_b: "AndroidManifest.xml",
        option_c: "strings.xml",
        option_d: "proguard-rules.pro",
        correct_option: "b",
      },
      {
        question_text: "What library is commonly paired with Kotlin Coroutines on Android for type-safe HTTP requests?",
        option_a: "Retrofit",
        option_b: "SQLiteOpenHelper",
        option_c: "WorkManager",
        option_d: "MotionLayout",
        correct_option: "a",
      },
    ],
  },
  {
    key: "flutter-mobile",
    title: "Cross-Platform Mobile (Flutter)",
    aliases: ["flutter development", "react native"],
    categoryId: "mobile",
    duration_months: 2,
    description: "Develop smooth Android and iOS apps from a single Dart/Flutter codebase with state management and APIs.",
    skills: ["Flutter", "Dart", "Provider / Riverpod", "Firebase"],
    tasks: [
      { week_number: 1, title: "Responsive Flutter UI Kit", description: "Build reusable widgets, bottom navigation, and adaptive layouts for mobile and tablet sizes." },
      { week_number: 2, title: "State Management & REST Integration", description: "Implement Provider or Riverpod state management synced with async HTTP calls." },
      { week_number: 3, title: "End-to-End Mobile App Release", description: "Add form validation, local storage persistence, and submit GitHub repo with demo recording." },
    ],
    assessmentTitle: "Flutter & Cross-Platform Quiz",
    questions: [
      {
        question_text: "What is the main difference between StatelessWidget and StatefulWidget in Flutter?",
        option_a: "StatelessWidget only runs on Android",
        option_b: "StatefulWidget owns mutable State that triggers rebuilds via setState",
        option_c: "StatelessWidget cannot display text",
        option_d: "StatefulWidget bypasses Dart type safety",
        correct_option: "b",
      },
      {
        question_text: "Which command verifies connected devices, SDK paths, and toolchain readiness in Flutter?",
        option_a: "flutter build",
        option_b: "flutter doctor",
        option_c: "flutter clean",
        option_d: "dart pub audit",
        correct_option: "b",
      },
      {
        question_text: "What file declares packages, dependencies, and asset folders in a Flutter project?",
        option_a: "package.json",
        option_b: "pubspec.yaml",
        option_c: "build.gradle",
        option_d: "Info.plist",
        correct_option: "b",
      },
      {
        question_text: "In Dart, which keyword marks a function so it can pause cleanly with await?",
        option_a: "defer",
        option_b: "async",
        option_c: "volatile",
        option_d: "synchronized",
        correct_option: "b",
      },
    ],
  },
  {
    key: "ios-swift",
    title: "iOS App Development (Swift)",
    aliases: ["ios development", "swiftui"],
    categoryId: "mobile",
    duration_months: 2,
    description: "Create iPhone and iPad apps with Swift, SwiftUI declarative views, async networking, and local persistence.",
    skills: ["Swift", "SwiftUI", "URLSession", "SwiftData"],
    tasks: [
      { week_number: 1, title: "SwiftUI List & Detail Flows", description: "Design NavigationStack views with reusable SwiftUI components and dynamic previews." },
      { week_number: 2, title: "Async Networking & Codable Models", description: "Decode JSON API responses with Codable and async/await using URLSession." },
      { week_number: 3, title: "Offline Sync & Capstone Demo", description: "Persist user preferences locally, write unit tests in XCTest, and submit repo link." },
    ],
    assessmentTitle: "Swift & iOS Engineering Quiz",
    questions: [
      {
        question_text: "Which Swift protocol enables automatic encoding and decoding between structs and JSON?",
        option_a: "Hashable",
        option_b: "Codable",
        option_c: "Comparable",
        option_d: "Identifiable",
        correct_option: "b",
      },
      {
        question_text: "What does optional binding (if let / guard let) prevent in Swift?",
        option_a: "Slow compiler optimizations",
        option_b: "Unsafe crashes from unwrapping nil values",
        option_c: "CSS overflow issues",
        option_d: "Background thread usage",
        correct_option: "b",
      },
      {
        question_text: "Which SwiftUI property wrapper stores simple local view-owned state?",
        option_a: "@State",
        option_b: "@Environment",
        option_c: "@AppStorageOnly",
        option_d: "@PublishedGlobal",
        correct_option: "a",
      },
      {
        question_text: "Which concurrency attribute ensures UI state updates execute on the main thread?",
        option_a: "@MainActor",
        option_b: "@BackgroundTask",
        option_c: "@ThreadSafe",
        option_d: "@AsyncQueue",
        correct_option: "a",
      },
    ],
  },
  {
    key: "game-unity",
    title: "Game Development (Unity & C#)",
    aliases: ["game development", "unity game development", "unity 3d"],
    categoryId: "mobile",
    duration_months: 2,
    description: "Build playable 2D and 3D interactive games using Unity, C# scripting, physics, and UI HUD systems.",
    skills: ["Unity", "C#", "Game Physics", "UI & Input"],
    tasks: [
      { week_number: 1, title: "Player Controller & Scene Physics", description: "Implement responsive C# player movement, collisions, and camera tracking inside a Unity level." },
      { week_number: 2, title: "Scoring, Audio & State Loop", description: "Add game state transitions (start, pause, game-over), score persistence, and audio triggers." },
      { week_number: 3, title: "Playable Build & Repo Release", description: "Export a WebGL or desktop build alongside organized C# scripts in a GitHub repository." },
    ],
    assessmentTitle: "Unity & C# Game Engineering Quiz",
    questions: [
      {
        question_text: "Which Unity lifecycle callback is recommended for applying physics forces consistently with Fixed Timestep?",
        option_a: "Awake",
        option_b: "FixedUpdate",
        option_c: "OnGUI",
        option_d: "LateReset",
        correct_option: "b",
      },
      {
        question_text: "Why multiply movement vectors inside Update() by Time.deltaTime?",
        option_a: "To encrypt C# assemblies",
        option_b: "To make movement speed independent of varying frame rates",
        option_c: "To disable box colliders",
        option_d: "To reload scenes automatically",
        correct_option: "b",
      },
      {
        question_text: "What are Unity Prefabs used for?",
        option_a: "Reusable configured GameObject templates instantiated or updated across scenes",
        option_b: "Compressing PostgreSQL schemas",
        option_c: "Replacing Git version control",
        option_d: "Compiling HLSL into CSS",
        correct_option: "a",
      },
      {
        question_text: "Why prefer GetComponent caching in Awake() or Start() rather than inside every Update() frame?",
        option_a: "To avoid unnecessary repeated lookups every frame",
        option_b: "GetComponent cannot run inside Update()",
        option_c: "It changes C# value types into pointers",
        option_d: "It increases lighting brightness",
        correct_option: "a",
      },
    ],
  },

  // ── 3. Data Science & AI / ML ──
  {
    key: "data-science",
    title: "Data Science & Analytics",
    aliases: ["data analytics", "python data science", "business intelligence", "power bi", "tableau analytics"],
    categoryId: "data-ai",
    duration_months: 2,
    description: "Clean real datasets, run exploratory analysis, query KPIs, and visualize insights with Python & BI tools.",
    skills: ["Python", "Pandas", "SQL & BI", "Visualization"],
    tasks: [
      { week_number: 1, title: "Dataset Cleaning & Profiling", description: "Handle missing values, duplicate records, outliers, and type mismatches using Pandas." },
      { week_number: 2, title: "Exploratory Data Analysis Notebook", description: "Produce grouped aggregations, statistical summaries, and clear charts answering business questions." },
      { week_number: 3, title: "End-to-End Analytics Report", description: "Publish a documented Jupyter notebook and executive insights README on GitHub." },
    ],
    assessmentTitle: "Data Science & Python Analytics Quiz",
    questions: [
      {
        question_text: "Which Pandas method summarizes non-null counts, column dtypes, and memory usage of a DataFrame?",
        option_a: "df.corr()",
        option_b: "df.info()",
        option_c: "df.sample()",
        option_d: "df.pivot()",
        correct_option: "b",
      },
      {
        question_text: "Why is median often preferred over mean when summarizing skewed numeric data like salaries?",
        option_a: "Median is always faster to compute in SQL",
        option_b: "Median is far less distorted by extreme outliers",
        option_c: "Mean only works for negative values",
        option_d: "Median automatically removes duplicates",
        correct_option: "b",
      },
      {
        question_text: "Which chart type best visualizes the relationship between two continuous numeric variables?",
        option_a: "Pie chart",
        option_b: "Scatter plot",
        option_c: "Stacked donut chart",
        option_d: "Word cloud",
        correct_option: "b",
      },
      {
        question_text: "What is data leakage in a modeling dataset?",
        option_a: "Slow CSV disk reads",
        option_b: "Information from future or test targets accidentally entering training features",
        option_c: "Exporting DataFrames to Parquet",
        option_d: "Missing column headers in a CSV file",
        correct_option: "b",
      },
    ],
  },
  {
    key: "machine-learning",
    title: "Machine Learning Engineering",
    aliases: ["machine learning", "ml engineering"],
    categoryId: "data-ai",
    duration_months: 2,
    description: "Build reproducible Scikit-learn pipelines, tune hyperparameters, evaluate metrics, and serve predictions.",
    skills: ["Scikit-learn", "Feature Engineering", "Cross-Validation", "FastAPI"],
    tasks: [
      { week_number: 1, title: "Train/Test Split & Baseline Model", description: "Set up leakage-free Scikit-learn Pipelines with encoding, scaling, and a baseline estimator." },
      { week_number: 2, title: "Model Comparison & Error Analysis", description: "Compare tree ensembles and linear models with k-fold cross-validation and confusion matrices." },
      { week_number: 3, title: "Model Inference API & Repo", description: "Export the trained pipeline and expose a FastAPI prediction endpoint with input validation." },
    ],
    assessmentTitle: "Machine Learning Engineering Quiz",
    questions: [
      {
        question_text: "Why should feature scalers like StandardScaler be fit only on the training split?",
        option_a: "Test splits have fewer columns",
        option_b: "Fitting on test data leaks test distribution statistics into training",
        option_c: "StandardScaler rejects validation rows",
        option_d: "Python raises an ImportError otherwise",
        correct_option: "b",
      },
      {
        question_text: "Which evaluation metric is most informative on an imbalanced binary fraud detection dataset?",
        option_a: "Raw accuracy alone",
        option_b: "Precision, Recall, F1-score, and PR-AUC",
        option_c: "Mean squared target ID",
        option_d: "Training execution time",
        correct_option: "b",
      },
      {
        question_text: "What symptom usually indicates overfitting?",
        option_a: "Low score on both training and validation data",
        option_b: "Very high training accuracy paired with poor validation performance",
        option_c: "Faster inference latency",
        option_d: "Fewer features after selection",
        correct_option: "b",
      },
      {
        question_text: "What purpose does k-fold cross-validation serve?",
        option_a: "Encrypts model weights before saving",
        option_b: "Estimates generalization performance reliably across multiple data splits",
        option_c: "Automatically collects more training rows from the web",
        option_d: "Removes class labels",
        correct_option: "b",
      },
    ],
  },
  {
    key: "deep-learning-cv",
    title: "Deep Learning & Computer Vision",
    aliases: ["deep learning", "computer vision", "ai vision"],
    categoryId: "data-ai",
    duration_months: 3,
    description: "Train neural networks and image classifiers using PyTorch, CNNs, transfer learning, and OpenCV.",
    skills: ["PyTorch", "CNNs", "OpenCV", "Transfer Learning"],
    tasks: [
      { week_number: 1, title: "Image Preprocessing with OpenCV", description: "Build a PyTorch Dataset and augmentation pipeline with resizing, normalization, and flips." },
      { week_number: 2, title: "CNN & Transfer Learning Training", description: "Fine-tune a pretrained ResNet or EfficientNet model and log train/val loss curves." },
      { week_number: 3, title: "Inference Demo & Evaluation Report", description: "Export predictions on sample images with precision/recall per class in a clean GitHub repo." },
    ],
    assessmentTitle: "Deep Learning & Vision Quiz",
    questions: [
      {
        question_text: "Why is calling optimizer.zero_grad() needed before loss.backward() in a PyTorch training loop?",
        option_a: "To move tensors from CPU to GPU",
        option_b: "To clear accumulated gradients from the previous training step",
        option_c: "To convert weights to float16",
        option_d: "To disable dropout layers",
        correct_option: "b",
      },
      {
        question_text: "What does Batch Normalization help stabilize during deep network training?",
        option_a: "HTTP response headers",
        option_b: "Layer activation distributions, allowing smoother convergence",
        option_c: "SQL query plans",
        option_d: "Keyboard focus states",
        correct_option: "b",
      },
      {
        question_text: "In PyTorch, what effect does calling model.eval() have during validation?",
        option_a: "Deletes model checkpoints",
        option_b: "Switches Dropout and BatchNorm to inference behavior",
        option_c: "Starts multi-GPU training automatically",
        option_d: "Doubles the learning rate",
        correct_option: "b",
      },
      {
        question_text: "What is the main benefit of transfer learning on smaller image datasets?",
        option_a: "Reuses visual edge and texture features learned on large datasets",
        option_b: "Eliminates the need for evaluation splits",
        option_c: "Guarantees zero false positives",
        option_d: "Removes image channels",
        correct_option: "a",
      },
    ],
  },
  {
    key: "genai-llm",
    title: "Generative AI & LLM Engineering",
    aliases: ["generative ai", "llm engineering", "ai engineering", "ai automation"],
    categoryId: "data-ai",
    duration_months: 2,
    description: "Build retrieval-augmented generation (RAG) systems, vector search, structured outputs, and AI evals.",
    skills: ["RAG", "Embeddings", "Vector Search", "Prompt Evals"],
    tasks: [
      { week_number: 1, title: "Document Chunking & Embeddings", description: "Parse markdown or PDF documents into clean overlapping chunks and index vector embeddings." },
      { week_number: 2, title: "Grounded RAG Query API", description: "Implement hybrid retrieval, source citations, and JSON schema output validation." },
      { week_number: 3, title: "Evaluation Harness & Demo App", description: "Create a test set checking retrieval accuracy and hallucination safeguards, then deploy." },
    ],
    assessmentTitle: "Generative AI & RAG Quiz",
    questions: [
      {
        question_text: "What problem does Retrieval-Augmented Generation (RAG) primarily solve?",
        option_a: "CSS bundle size in browsers",
        option_b: "Grounding LLM answers in up-to-date or private domain documents with citations",
        option_c: "Replacing relational foreign keys",
        option_d: "Encrypting JWT signatures",
        correct_option: "b",
      },
      {
        question_text: "Why is chunk overlap commonly used when splitting long documents for vector search?",
        option_a: "To preserve context across chunk boundaries",
        option_b: "To reduce GPU VRAM by half",
        option_c: "To bypass rate limits",
        option_d: "To disable tokenization",
        correct_option: "a",
      },
      {
        question_text: "What does lowering the temperature parameter near 0 do in LLM text generation?",
        option_a: "Increases random creative variation",
        option_b: "Makes outputs more deterministic and focused on highest-probability tokens",
        option_c: "Doubles the context window length",
        option_d: "Skips system prompts",
        correct_option: "b",
      },
      {
        question_text: "Why should user-provided text inside prompts be treated as untrusted data?",
        option_a: "Prompt injection attempts could hijack tool calls or instructions",
        option_b: "UTF-8 strings always crash JSON parsers",
        option_c: "Tokenizers reject punctuation",
        option_d: "APIs prohibit Markdown formatting",
        correct_option: "a",
      },
    ],
  },

  // ── 4. Cloud, DevOps & Linux ──
  {
    key: "cloud-computing",
    title: "Cloud Computing (AWS & Azure)",
    aliases: ["aws cloud", "azure cloud", "cloud engineering"],
    categoryId: "cloud-devops",
    duration_months: 2,
    description: "Design secure cloud architectures covering IAM least privilege, compute, VPC subnets, storage, and serverless.",
    skills: ["AWS / Azure", "IAM", "VPC & DNS", "Serverless"],
    tasks: [
      { week_number: 1, title: "Cloud Architecture & IAM Blueprint", description: "Document a two-tier web deployment with least-privilege IAM roles, VPC subnets, and budgets." },
      { week_number: 2, title: "Static Hosting & Serverless API", description: "Deploy static assets via object storage/CDN and expose an API endpoint with structured logs." },
      { week_number: 3, title: "Infrastructure as Code Repo", description: "Capture resources cleanly with Terraform or CloudFormation templates and submit docs." },
    ],
    assessmentTitle: "Cloud Architecture Foundations Quiz",
    questions: [
      {
        question_text: "What does the principle of least privilege require in cloud IAM configuration?",
        option_a: "Giving every service admin permissions for fast setup",
        option_b: "Granting an identity only the specific actions and resources needed for its task",
        option_c: "Sharing root access keys across developers",
        option_d: "Disabling audit logs on storage buckets",
        correct_option: "b",
      },
      {
        question_text: "Why are database instances usually placed inside private VPC subnets rather than public subnets?",
        option_a: "Public subnets do not support PostgreSQL",
        option_b: "To block direct inbound public internet exposure to database ports",
        option_c: "Private subnets double CPU speed",
        option_d: "SQL queries require IPv6-only routes",
        correct_option: "b",
      },
      {
        question_text: "What is the key benefit of Infrastructure as Code (Terraform / CloudFormation)?",
        option_a: "Repeatable, version-controlled, reviewable environment provisioning",
        option_b: "Automatic zero-cost cloud bills",
        option_c: "Eliminates the need for HTTPS",
        option_d: "Compiles React components into binaries",
        correct_option: "a",
      },
      {
        question_text: "What role does a Content Delivery Network (CDN) play in front of object storage?",
        option_a: "Replaces unit testing",
        option_b: "Caches static assets closer to users to lower latency and origin load",
        option_c: "Encrypts local Git commits",
        option_d: "Stores database backups inside browsers",
        correct_option: "b",
      },
    ],
  },
  {
    key: "devops-cicd",
    title: "DevOps & CI/CD Engineering",
    aliases: ["devops", "ci cd"],
    categoryId: "cloud-devops",
    duration_months: 2,
    description: "Containerize applications with Docker, build GitHub Actions pipelines, configure Nginx, and monitor deployments.",
    skills: ["Docker", "GitHub Actions", "Nginx", "Monitoring"],
    tasks: [
      { week_number: 1, title: "Multi-Stage Dockerfile Setup", description: "Package a web service with a multi-stage Dockerfile and Docker Compose stack." },
      { week_number: 2, title: "Automated CI/CD Pipeline", description: "Configure GitHub Actions to run lint, tests, build checks, and container verification on PRs." },
      { week_number: 3, title: "Reverse Proxy & Health Checks", description: "Add Nginx reverse proxying, `/health` probes, and rollback notes in the project repository." },
    ],
    assessmentTitle: "DevOps & CI/CD Pipeline Quiz",
    questions: [
      {
        question_text: "Why are multi-stage Docker builds widely used in production?",
        option_a: "They install desktop browsers inside containers",
        option_b: "They separate build tools from runtime dependencies to keep final images smaller and safer",
        option_c: "They bypass Linux kernel namespaces",
        option_d: "They allow secrets to remain hardcoded cleanly",
        correct_option: "b",
      },
      {
        question_text: "What is the primary goal of a Continuous Integration (CI) pipeline on pull requests?",
        option_a: "Merge code without reviews",
        option_b: "Run automated builds, tests, and checks early before changes land on main",
        option_c: "Replace production database backups",
        option_d: "Manually restart laptops",
        correct_option: "b",
      },
      {
        question_text: "What should a service health check endpoint verify before reporting ready?",
        option_a: "Only that static text exists in HTML",
        option_b: "That the process is alive and critical dependencies like the database can respond",
        option_c: "That developers are logged into GitHub",
        option_d: "That disk usage is above 95%",
        correct_option: "b",
      },
      {
        question_text: "Where should API keys and deploy tokens be stored for GitHub Actions workflows?",
        option_a: "Committed in config.json",
        option_b: "Configured as encrypted Repository or Environment Secrets",
        option_c: "Embedded inside Dockerfile ENV comments",
        option_d: "Posted in pull request titles",
        correct_option: "b",
      },
    ],
  },
  {
    key: "kubernetes-containers",
    title: "Kubernetes & Container Engineering",
    aliases: ["kubernetes", "k8s engineering"],
    categoryId: "cloud-devops",
    duration_months: 2,
    description: "Run containerized workloads with Kubernetes Deployments, Services, Ingress, ConfigMaps, and resource limits.",
    skills: ["Kubernetes", "Docker", "Helm", "Probes & Scaling"],
    tasks: [
      { week_number: 1, title: "Pod, Deployment & Service Manifests", description: "Write clean YAML manifests for a multi-replica app using liveness and readiness probes." },
      { week_number: 2, title: "ConfigMaps, Secrets & Resource Limits", description: "Externalize configuration cleanly and enforce CPU/memory requests and limits." },
      { week_number: 3, title: "Helm Chart & Rollout Walkthrough", description: "Package the manifests into a reusable Helm chart with rolling-update verification." },
    ],
    assessmentTitle: "Kubernetes & Containers Quiz",
    questions: [
      {
        question_text: "How does a Kubernetes readinessProbe differ from a livenessProbe?",
        option_a: "Readiness stops traffic routing to an unready Pod; liveness restarts a hung container",
        option_b: "Liveness exposes public DNS records",
        option_c: "Readiness deletes persistent volumes",
        option_d: "They perform identical container restarts",
        correct_option: "a",
      },
      {
        question_text: "Why is setting memory limits and requests important on Kubernetes Pods?",
        option_a: "It formats YAML files automatically",
        option_b: "It helps scheduling and prevents one runaway container from starving node memory",
        option_c: "It encrypts Ingress TLS certificates",
        option_d: "It disables Service discovery",
        correct_option: "b",
      },
      {
        question_text: "Which Kubernetes object provides stable virtual IP/DNS load balancing across matching Pods?",
        option_a: "ConfigMap",
        option_b: "Service",
        option_c: "CronJob",
        option_d: "Namespace",
        correct_option: "b",
      },
      {
        question_text: "What advantage does a RollingUpdate strategy offer for Deployments?",
        option_a: "Takes all Pods offline simultaneously during deploys",
        option_b: "Replaces Pods incrementally so service availability stays intact",
        option_c: "Skips image pull checks permanently",
        option_d: "Bypasses kube-scheduler",
        correct_option: "b",
      },
    ],
  },
  {
    key: "linux-sysadmin",
    title: "Linux & System Administration",
    aliases: ["linux administration", "system administration"],
    categoryId: "cloud-devops",
    duration_months: 1,
    description: "Master Linux filesystem permissions, Bash scripting, systemd services, process inspection, and server logs.",
    skills: ["Linux", "Bash Scripting", "systemd", "SSH & Firewall"],
    tasks: [
      { week_number: 1, title: "Permissions & User Audit Script", description: "Write a Bash script inspecting disk space, active users, failed SSH attempts, and permissions." },
      { week_number: 2, title: "Systemd Service & Log Rotation", description: "Configure a custom background service unit file with journalctl logging and automated restarts." },
      { week_number: 3, title: "Server Hardening Checklist", description: "Document SSH key setup, UFW firewall rules, and diagnostic runbooks in a GitHub repo." },
    ],
    assessmentTitle: "Linux Systems & Shell Quiz",
    questions: [
      {
        question_text: "What does chmod 600 ~/.ssh/id_ed25519 set on a private key file?",
        option_a: "Read/write/execute for all users",
        option_b: "Read and write only for the file owner; no access for group or others",
        option_c: "Read-only for everyone",
        option_d: "Execute permission for root only",
        correct_option: "b",
      },
      {
        question_text: "Which command inspects logs managed by systemd for a specific service unit?",
        option_a: "journalctl -u service_name",
        option_b: "lsblk -f",
        option_c: "df -h",
        option_d: "chown -R",
        correct_option: "a",
      },
      {
        question_text: "Why start production Bash scripts with set -euo pipefail?",
        option_a: "To suppress all stderr warnings",
        option_b: "To exit on errors, unset variables, or failed piped commands instead of silently continuing",
        option_c: "To run commands on remote hosts automatically",
        option_d: "To increase file descriptor limits",
        correct_option: "b",
      },
      {
        question_text: "Which command shows listening TCP/UDP sockets and owning processes on modern Linux?",
        option_a: "ss -tulnp",
        option_b: "uname -a",
        option_c: "cat /etc/fstab",
        option_d: "pwd",
        correct_option: "a",
      },
    ],
  },

  // ── 5. Cybersecurity & Networking ──
  {
    key: "cybersecurity-hacking",
    title: "Cybersecurity & Ethical Hacking",
    aliases: ["cybersecurity", "ethical hacking", "vapt"],
    categoryId: "cybersecurity",
    duration_months: 2,
    description: "Learn reconnaissance, lab vulnerability scanning, privilege boundaries, and structured penetration reporting.",
    skills: ["OWASP Top 10", "Nmap", "Burp Suite", "Security Reports"],
    tasks: [
      { week_number: 1, title: "Target Enumeration & Lab Notes", description: "Document legal lab scoping, Nmap service discovery, and banner analysis on authorized targets." },
      { week_number: 2, title: "OWASP Vulnerability Lab Report", description: "Reproduce and write remediation steps for broken access control and misconfigurations." },
      { week_number: 3, title: "Remediation-First VAPT Report", description: "Publish a clean executive + technical report detailing severity, reproduction, and fixes." },
    ],
    assessmentTitle: "Ethical Hacking & Security Foundations Quiz",
    questions: [
      {
        question_text: "What is the first mandatory step before conducting any security assessment against a target?",
        option_a: "Running aggressive brute-force scans immediately",
        option_b: "Obtaining explicit written authorization and clear testing scope",
        option_c: "Uploading payloads to public repositories",
        option_d: "Disabling target logging",
        correct_option: "b",
      },
      {
        question_text: "In the OWASP Top 10, what does Broken Access Control (IDOR) allow?",
        option_a: "Faster TLS handshakes",
        option_b: "Acting outside intended permissions, such as viewing another user's records by ID",
        option_c: "Automatic password resets",
        option_d: "Compressing HTML assets",
        correct_option: "b",
      },
      {
        question_text: "Which tool acts as an intercepting proxy to inspect and test HTTP requests manually?",
        option_a: "Burp Suite",
        option_b: "Pandas",
        option_c: "Prettier",
        option_d: "Docker Compose",
        correct_option: "a",
      },
      {
        question_text: "Why is defense-in-depth used in system security?",
        option_a: "To avoid patching known vulnerabilities",
        option_b: "So multiple independent controls protect assets even if one layer fails",
        option_c: "To store plaintext secrets faster",
        option_d: "To rely purely on security by obscurity",
        correct_option: "b",
      },
    ],
  },
  {
    key: "web-app-security",
    title: "Web Application Security",
    aliases: ["appsec", "web security"],
    categoryId: "cybersecurity",
    duration_months: 2,
    description: "Audit web codebases for XSS, SQLi, CSRF, SSRF, broken auth, insecure uploads, and security headers.",
    skills: ["AppSec", "XSS / CSRF / SQLi", "CSP & Headers", "Threat Modeling"],
    tasks: [
      { week_number: 1, title: "Threat Model & Auth Audit", description: "Audit login, session cookies, password resets, and RBAC checks on a sample web app." },
      { week_number: 2, title: "XSS, CSRF & Input Sanitization Fixes", description: "Patch vulnerable endpoints using output escaping, CSP headers, and server validation." },
      { week_number: 3, title: "Secure Code Review Deliverable", description: "Submit before/after diffs, unit regression tests for fixes, and an AppSec checklist." },
    ],
    assessmentTitle: "Web AppSec & Secure Coding Quiz",
    questions: [
      {
        question_text: "Which cookie flags best protect session cookies against client-side JavaScript theft and MITM transport?",
        option_a: "Public and Mutable",
        option_b: "HttpOnly, Secure, and appropriate SameSite",
        option_c: "Domain=* only",
        option_d: "No-Cache without HTTPS",
        correct_option: "b",
      },
      {
        question_text: "How does Content-Security-Policy (CSP) reduce XSS impact?",
        option_a: "It encrypts PostgreSQL columns",
        option_b: "It restricts where scripts, frames, and styles can load or execute from",
        option_c: "It hides API routes in DevTools",
        option_d: "It increases upload file sizes",
        correct_option: "b",
      },
      {
        question_text: "What is Server-Side Request Forgery (SSRF)?",
        option_a: "Browser font caching errors",
        option_b: "Tricking a backend server into making unintended requests to internal or metadata URLs",
        option_c: "Using static typing on React props",
        option_d: "Compressing PNG assets",
        correct_option: "b",
      },
      {
        question_text: "Why is client-side form validation alone insufficient for security?",
        option_a: "Attackers can send forged HTTP payloads directly to the server API",
        option_b: "TypeScript removes validation on Linux",
        option_c: "Tailwind CSS overrides HTML attributes",
        option_d: "Browsers strip regex patterns",
        correct_option: "a",
      },
    ],
  },
  {
    key: "soc-analyst",
    title: "SOC Analyst & Incident Response",
    aliases: ["soc analyst", "incident response", "blue team"],
    categoryId: "cybersecurity",
    duration_months: 2,
    description: "Analyze SIEM logs, triage suspicious alerts, investigate indicators of compromise, and write incident playbooks.",
    skills: ["SIEM Log Analysis", "Alert Triage", "MITRE ATT&CK", "Playbooks"],
    tasks: [
      { week_number: 1, title: "Log Parsing & IOC Extraction", description: "Write Python/CLI scripts to parse auth, firewall, and web access logs for anomalous bursts." },
      { week_number: 2, title: "Alert Triage & Detection Rules", description: "Author detection rules and map simulated alerts to MITRE ATT&CK tactics." },
      { week_number: 3, title: "Incident Response Playbook", description: "Create containment, eradication, and post-incident timeline templates in a GitHub repository." },
    ],
    assessmentTitle: "SOC & Incident Response Quiz",
    questions: [
      {
        question_text: "What is the main goal during the Containment phase of incident response?",
        option_a: "Delete all system logs permanently",
        option_b: "Stop the threat from spreading further while preserving forensic evidence",
        option_c: "Format user workstations without investigation",
        option_d: "Turn off backups",
        correct_option: "b",
      },
      {
        question_text: "What distinguishes a True Positive alert from a False Positive in a SOC?",
        option_a: "False positives only occur at night",
        option_b: "True positives reflect genuine malicious or unauthorized activity verified by evidence",
        option_c: "True positives are automatically low priority",
        option_d: "False positives require immediate legal action",
        correct_option: "b",
      },
      {
        question_text: "Why is NTP time synchronization critical across servers feeding a SIEM?",
        option_a: "Without synced clocks, reconstructing attack timelines across hosts fails",
        option_b: "SIEM rejects UTF-8 messages otherwise",
        option_c: "NTP encrypts firewall packets",
        option_d: "It increases CPU boost speed",
        correct_option: "a",
      },
      {
        question_text: "Which framework catalogs adversary tactics and techniques for defenders?",
        option_a: "Flexbox Grid",
        option_b: "MITRE ATT&CK",
        option_c: "ECMAScript 6",
        option_d: "REST Level 3",
        correct_option: "b",
      },
    ],
  },
  {
    key: "computer-networks",
    title: "Computer Networks & Cloud Security",
    aliases: ["networking", "network security"],
    categoryId: "cybersecurity",
    duration_months: 1,
    description: "Understand TCP/IP subnetting, DNS, TLS, routing, firewall segmentation, and packet inspection.",
    skills: ["TCP/IP", "Wireshark", "DNS & TLS", "Firewall Rules"],
    tasks: [
      { week_number: 1, title: "CIDR Subnetting & Routing Plan", description: "Design CIDR subnet allocations across public, app, and isolated database zones." },
      { week_number: 2, title: "Packet Capture Analysis", description: "Inspect DNS lookups, TCP handshakes, and TLS negotiation traces using Wireshark or tcpdump." },
      { week_number: 3, title: "Zero-Trust Network Policy Guide", description: "Publish firewall rule tables and network troubleshooting runbooks in GitHub." },
    ],
    assessmentTitle: "Networking & Protocol Security Quiz",
    questions: [
      {
        question_text: "What are the three steps of a standard TCP connection establishment?",
        option_a: "GET, POST, ACK",
        option_b: "SYN, SYN-ACK, ACK",
        option_c: "PING, PONG, FIN",
        option_d: "DNS, TLS, HTTP",
        correct_option: "b",
      },
      {
        question_text: "What subnet mask corresponds to a /24 IPv4 CIDR block?",
        option_a: "255.255.0.0",
        option_b: "255.255.255.0",
        option_c: "255.0.0.0",
        option_d: "255.255.255.128",
        correct_option: "b",
      },
      {
        question_text: "Which protocol translates human-readable domain names into IP addresses?",
        option_a: "DHCP",
        option_b: "DNS",
        option_c: "SNMP",
        option_d: "ICMP",
        correct_option: "b",
      },
      {
        question_text: "Why does HTTPS run HTTP inside TLS?",
        option_a: "To remove TCP port 443",
        option_b: "To guarantee confidentiality, integrity, and server identity verification in transit",
        option_c: "To convert IPv4 to MAC addresses",
        option_d: "To disable caching headers",
        correct_option: "b",
      },
    ],
  },

  // ── 6. Databases, Core CS & Emerging Tech ──
  {
    key: "database-postgresql",
    title: "Database Engineering & PostgreSQL",
    aliases: ["database engineering", "postgresql", "sql engineering"],
    categoryId: "core-emerging",
    duration_months: 2,
    description: "Design normalized schemas, composite B-Tree indexes, transactions, RLS policies, and query tuning plans.",
    skills: ["PostgreSQL", "Indexing & EXPLAIN", "Transactions", "RLS Policies"],
    tasks: [
      { week_number: 1, title: "Normalized Multi-Tenant Schema", description: "Write SQL DDL with foreign keys, check constraints, and safe forward/rollback migrations." },
      { week_number: 2, title: "Query Tuning & EXPLAIN ANALYZE", description: "Benchmark slow queries on sample data and eliminate sequential scans via targeted indexes." },
      { week_number: 3, title: "Row-Level Security & Concurrency Tests", description: "Add PostgreSQL RLS rules and document transaction isolation notes in GitHub." },
    ],
    assessmentTitle: "Database & PostgreSQL Engineering Quiz",
    questions: [
      {
        question_text: "What does EXPLAIN ANALYZE return in PostgreSQL?",
        option_a: "Estimated CSS coverage",
        option_b: "Both the planned execution tree and actual runtime timing and row counts",
        option_c: "User role passwords",
        option_d: "Only table column names",
        correct_option: "b",
      },
      {
        question_text: "Which ACID property guarantees that a transaction executes completely or rolls back entirely?",
        option_a: "Atomicity",
        option_b: "Availability",
        option_c: "Associativity",
        option_d: "Asynchrony",
        correct_option: "a",
      },
      {
        question_text: "What trade-off comes with adding many unused indexes on a write-heavy table?",
        option_a: "SELECT queries fail with syntax errors",
        option_b: "INSERT, UPDATE, and DELETE operations become slower and consume extra storage",
        option_c: "Primary keys stop enforcing uniqueness",
        option_d: "Foreign keys detach",
        correct_option: "b",
      },
      {
        question_text: "What does PostgreSQL Row-Level Security (RLS) enforce?",
        option_a: "SSL port encryption",
        option_b: "Per-row access policies evaluated by the database engine for SELECT/INSERT/UPDATE/DELETE",
        option_c: "Client-side form masking",
        option_d: "Automatic backup compression",
        correct_option: "b",
      },
    ],
  },
  {
    key: "dsa-system-design",
    title: "DSA & System Design",
    aliases: ["data structures", "system design", "algorithms"],
    categoryId: "core-emerging",
    duration_months: 2,
    description: "Strengthen problem solving with core data structures, algorithms, caching, queues, and scalable architecture.",
    skills: ["Arrays & Graphs", "Dynamic Programming", "Caching", "System Design"],
    tasks: [
      { week_number: 1, title: "Core Data Structures Implementation", description: "Implement LRU Cache, Trie, and Graph BFS/DFS with clean unit tests and Big-O notes." },
      { week_number: 2, title: "Algorithm Problem Portfolio", description: "Solve and document 15 structured problems across trees, sliding windows, and dynamic programming." },
      { week_number: 3, title: "High-Level System Design Case Study", description: "Author a detailed architecture spec (API, DB schema, cache, rate limiter) for a scalable service." },
    ],
    assessmentTitle: "DSA & System Architecture Quiz",
    questions: [
      {
        question_text: "What is the average time complexity of hash table lookup with a well-distributed hash function?",
        option_a: "O(n log n)",
        option_b: "O(1)",
        option_c: "O(n^2)",
        option_d: "O(log n)",
        correct_option: "b",
      },
      {
        question_text: "Which graph traversal finds the shortest path in an unweighted graph?",
        option_a: "Breadth-First Search (BFS)",
        option_b: "Depth-First Search (DFS)",
        option_c: "Bubble Sort",
        option_d: "Post-order traversal",
        correct_option: "a",
      },
      {
        question_text: "Why are message queues placed between user requests and slow background jobs?",
        option_a: "To block browser rendering",
        option_b: "To absorb traffic bursts, enable retries, and keep user response times fast",
        option_c: "To eliminate primary keys",
        option_d: "To replace DNS servers",
        correct_option: "b",
      },
      {
        question_text: "What does idempotency mean for a payment or webhook endpoint?",
        option_a: "It skips authentication",
        option_b: "Repeating the exact same request safely does not apply duplicate side effects",
        option_c: "It deletes old database tables",
        option_d: "It runs only once per year",
        correct_option: "b",
      },
    ],
  },
  {
    key: "uiux-prototyping",
    title: "UI/UX Design & Prototyping",
    aliases: ["ui/ux design", "ux/ui design", "product design"],
    categoryId: "core-emerging",
    duration_months: 1,
    description: "Create wireframes, accessible component libraries, clickable prototypes, and developer handoff specs in Figma.",
    skills: ["Figma", "Wireframing", "Design Systems", "Accessibility"],
    tasks: [
      { week_number: 1, title: "User Flows & Low-Fi Wireframes", description: "Map key onboarding and checkout flows with mobile and desktop responsive frames in Figma." },
      { week_number: 2, title: "Design System & Token Library", description: "Build reusable button, input, modal, and typography variants meeting WCAG AA contrast." },
      { week_number: 3, title: "Interactive Prototype & Case Study", description: "Publish a clickable Figma prototype link plus design decisions case study." },
    ],
    assessmentTitle: "UI/UX & Product Design Quiz",
    questions: [
      {
        question_text: "What minimum WCAG 2.1 AA contrast ratio is required for normal body text?",
        option_a: "1.5:1",
        option_b: "4.5:1",
        option_c: "10:1",
        option_d: "2.0:1",
        correct_option: "b",
      },
      {
        question_text: "Why is Auto Layout valuable when designing components in Figma?",
        option_a: "It deploys sites to AWS automatically",
        option_b: "Components adapt spacing and wrapping cleanly across varying text lengths and viewports",
        option_c: "It converts PNGs into SQL",
        option_d: "It locks font sizes globally",
        correct_option: "b",
      },
      {
        question_text: "What should every UI screen design account for alongside the ideal populated state?",
        option_a: "Only dark mode shadows",
        option_b: "Empty states, loading states, error states, and keyboard focus states",
        option_c: "Database index names",
        option_d: "Server IP addresses",
        correct_option: "b",
      },
      {
        question_text: "When is it best to run quick usability testing on a flow?",
        option_a: "Only years after production release",
        option_b: "Early on clickable wireframes/prototypes before heavy implementation",
        option_c: "Never during mobile design",
        option_d: "Only when CSS fails to compile",
        correct_option: "b",
      },
    ],
  },
  {
    key: "iot-embedded",
    title: "IoT & Embedded Systems",
    aliases: ["embedded systems", "iot engineering", "robotics"],
    categoryId: "core-emerging",
    duration_months: 2,
    description: "Write C/C++ firmware for ESP32/Arduino, stream sensor readings over MQTT/HTTP, and visualize telemetry.",
    skills: ["C / C++", "ESP32 / Arduino", "MQTT", "Telemetry UI"],
    tasks: [
      { week_number: 1, title: "Sensor Readout & Debouncing Firmware", description: "Write clean non-blocking C/C++ firmware reading simulated or hardware GPIO/I2C data." },
      { week_number: 2, title: "MQTT Telemetry Pipeline", description: "Publish JSON sensor payloads over MQTT/HTTP with reconnect backoff and threshold alerts." },
      { week_number: 3, title: "Live Device Dashboard Demo", description: "Connect device streams to a lightweight web dashboard and submit GitHub repo + walkthrough." },
    ],
    assessmentTitle: "IoT & Embedded Systems Quiz",
    questions: [
      {
        question_text: "Why is non-blocking timing with millis() preferred over long delay() calls in microcontroller loops?",
        option_a: "delay() permanently erases flash memory",
        option_b: "Long delay() blocks button reads, network heartbeats, and concurrent tasks",
        option_c: "millis() disables interrupts",
        option_d: "C++ forbids loops without timers",
        correct_option: "b",
      },
      {
        question_text: "Why is MQTT well suited for constrained IoT sensors over unstable networks?",
        option_a: "It uses heavy XML envelopes per packet",
        option_b: "It is a lightweight pub/sub protocol with tiny headers and QoS delivery options",
        option_c: "It replaces Wi-Fi radios",
        option_d: "It runs only in desktop browsers",
        correct_option: "b",
      },
      {
        question_text: "What hardware protocol uses two shared wires (SDA and SCL) to talk to multiple sensors?",
        option_a: "I2C",
        option_b: "HDMI",
        option_c: "SMTP",
        option_d: "FTP",
        correct_option: "a",
      },
      {
        question_text: "What should embedded firmware do if an MQTT broker temporarily disconnects?",
        option_a: "Tight infinite spin with zero backoff",
        option_b: "Retry with exponential backoff and safe watchdog handling",
        option_c: "Disable TLS certificates",
        option_d: "Reset device pins to outputs permanently",
        correct_option: "b",
      },
    ],
  },
];

export function normalizeDomainTitle(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function findCatalogEntry(title: string): CatalogDomainSpec | undefined {
  const norm = normalizeDomainTitle(title);
  return CS_IT_DOMAIN_CATALOG.find((item) => {
    if (normalizeDomainTitle(item.title) === norm) return true;
    return (item.aliases || []).some((alias) => normalizeDomainTitle(alias) === norm);
  });
}

export function getDomainCategory(title: string, description?: string | null): CsItCategoryId {
  const exact = findCatalogEntry(title);
  if (exact) return exact.categoryId;

  const text = `${title} ${description || ""}`.toLowerCase();
  if (/(android|ios|swift|flutter|react native|kotlin|mobile|unity|game)/.test(text)) return "mobile";
  if (/(security|cyber|hack|soc|siem|owasp|pentest|network|firewall|vapt)/.test(text)) return "cybersecurity";
  if (/(data|machine learning|deep learning|ai|llm|rag|nlp|vision|pytorch|tensorflow|analytics|power bi|tableau)/.test(text)) return "data-ai";
  if (/(cloud|aws|azure|gcp|devops|docker|kubernetes|k8s|linux|ci\/cd|terraform|ansible)/.test(text)) return "cloud-devops";
  if (/(web|react|frontend|backend|full stack|node|next|django|spring|qa|testing|playwright|javascript|typescript)/.test(text)) return "web-software";
  return "core-emerging";
}

export function getCategoryMeta(categoryId: CsItCategoryId): CsItCategory {
  return CS_IT_CATEGORIES.find((c) => c.id === categoryId) || CS_IT_CATEGORIES[0];
}

export function getDomainSkills(title: string): string[] {
  return findCatalogEntry(title)?.skills || [];
}

export function groupDomainsByCategory<T extends { title: string; description?: string | null }>(
  items: T[]
): Array<{ category: CsItCategory; items: T[] }> {
  const buckets = new Map<CsItCategoryId, T[]>();
  CS_IT_CATEGORIES.forEach((cat) => buckets.set(cat.id, []));

  items.forEach((item) => {
    const categoryId = getDomainCategory(item.title, item.description);
    buckets.get(categoryId)?.push(item);
  });

  return CS_IT_CATEGORIES.map((category) => ({
    category,
    items: buckets.get(category.id) || [],
  })).filter((group) => group.items.length > 0);
}

export function getUnseededCatalogEntries(existingDomains: Array<{ title: string }>): CatalogDomainSpec[] {
  const existingSet = new Set(existingDomains.map((d) => normalizeDomainTitle(d.title)));
  return CS_IT_DOMAIN_CATALOG.filter((spec) => {
    if (existingSet.has(normalizeDomainTitle(spec.title))) return false;
    return !(spec.aliases || []).some((alias) => existingSet.has(normalizeDomainTitle(alias)));
  });
}

export type SyncCatalogResult = {
  addedDomains: number;
  addedTasks: number;
  addedAssessments: number;
  addedQuestions: number;
  error?: string;
};

/**
 * Idempotently seeds CS & IT catalog domains along with starter weekly tasks,
 * active MCQ assessments, and questions into Supabase using the signed-in Admin session.
 */
export async function syncCsItCatalog(
  client: SupabaseClient<Database>,
  existingDomains: Array<{ id: string; title: string }>,
  existingTasks: Array<{ domain_id: string }>,
  existingAssessments: Array<{ id: string; domain_id: string }>,
  existingQuestions: Array<{ assessment_id: string }>
): Promise<SyncCatalogResult> {
  const unseeded = getUnseededCatalogEntries(existingDomains);
  let allDomains = [...existingDomains];
  let addedDomains = 0;

  if (unseeded.length > 0) {
    const domainPayloads = unseeded.map((spec) => ({
      title: spec.title,
      description: spec.description,
      duration_months: spec.duration_months,
      is_active: true,
    }));

    const { data: insertedDomains, error: domainErr } = await client
      .from("internship_domains")
      .insert(domainPayloads)
      .select("id, title");

    if (domainErr) {
      return { addedDomains: 0, addedTasks: 0, addedAssessments: 0, addedQuestions: 0, error: domainErr.message };
    }
    addedDomains = insertedDomains?.length || 0;
    allDomains = [...allDomains, ...(insertedDomains || [])];
  }

  // Ensure every domain matching a catalog spec has starter tasks & an active quiz
  const domainsWithTasks = new Set(existingTasks.map((t) => t.domain_id));
  const domainsWithAssessments = new Set(existingAssessments.map((a) => a.domain_id));

  const taskPayloads: Database["public"]["Tables"]["internship_tasks"]["Insert"][] = [];
  const assessmentQueue: Array<{
    payload: Database["public"]["Tables"]["internship_assessments"]["Insert"];
    questions: CatalogQuestionSpec[];
  }> = [];

  for (const domain of allDomains) {
    const spec = findCatalogEntry(domain.title);
    if (!spec) continue;

    if (!domainsWithTasks.has(domain.id)) {
      spec.tasks.forEach((task) => {
        taskPayloads.push({
          domain_id: domain.id,
          title: task.title,
          description: task.description,
          week_number: task.week_number,
        });
      });
      domainsWithTasks.add(domain.id);
    }

    if (!domainsWithAssessments.has(domain.id)) {
      assessmentQueue.push({
        payload: {
          domain_id: domain.id,
          title: spec.assessmentTitle,
          type: "Multiple Choice",
          duration_minutes: 20,
          questions_count: spec.questions.length,
          is_active: true,
        },
        questions: spec.questions,
      });
      domainsWithAssessments.add(domain.id);
    }
  }

  let addedTasks = 0;
  if (taskPayloads.length > 0) {
    const { error: taskErr } = await client.from("internship_tasks").insert(taskPayloads);
    if (taskErr) {
      return { addedDomains, addedTasks: 0, addedAssessments: 0, addedQuestions: 0, error: taskErr.message };
    }
    addedTasks = taskPayloads.length;
  }

  let addedAssessments = 0;
  let addedQuestions = 0;
  if (assessmentQueue.length > 0) {
    const { data: insertedAssessments, error: assessErr } = await client
      .from("internship_assessments")
      .insert(assessmentQueue.map((item) => item.payload))
      .select("id, domain_id");

    if (assessErr) {
      return { addedDomains, addedTasks, addedAssessments: 0, addedQuestions: 0, error: assessErr.message };
    }

    addedAssessments = insertedAssessments?.length || 0;
    const questionPayloads: Database["public"]["Tables"]["assessment_questions"]["Insert"][] = [];

    (insertedAssessments || []).forEach((created) => {
      const match = assessmentQueue.find((q) => q.payload.domain_id === created.domain_id);
      if (!match) return;
      match.questions.forEach((q, idx) => {
        questionPayloads.push({
          assessment_id: created.id,
          question_text: q.question_text,
          option_a: q.option_a,
          option_b: q.option_b,
          option_c: q.option_c,
          option_d: q.option_d,
          correct_option: q.correct_option,
          order_number: idx + 1,
        });
      });
    });

    const assessmentsWithQuestions = new Set(existingQuestions.map((q) => q.assessment_id));
    const filteredQuestions = questionPayloads.filter((q) => !assessmentsWithQuestions.has(q.assessment_id));

    if (filteredQuestions.length > 0) {
      const { error: qErr } = await client.from("assessment_questions").insert(filteredQuestions);
      if (qErr) {
        return { addedDomains, addedTasks, addedAssessments, addedQuestions: 0, error: qErr.message };
      }
      addedQuestions = filteredQuestions.length;
    }
  }

  return { addedDomains, addedTasks, addedAssessments, addedQuestions };
}

export type InternshipShowcaseProject = {
  id: string;
  title: string;
  domainTitle: string;
  categoryId: CsItCategoryId;
  durationText: string;
  description: string;
  tech_stack: string[];
  deliverables: string[];
};

export const INTERNSHIP_SHOWCASE_PROJECTS: InternshipShowcaseProject[] = [
  // ── Web & Software ──
  {
    id: "proj-fullstack-saas",
    title: "Multi-Tenant Workspace & Task Portal",
    domainTitle: "Full Stack Web Development",
    categoryId: "web-software",
    durationText: "3 Months",
    description:
      "Build a role-based workspace app with authentication, project tracking, REST endpoints, PostgreSQL schema migrations, and cloud deployment.",
    tech_stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    deliverables: ["GitHub Repository", "Live Deployment", "API Docs"],
  },
  {
    id: "proj-qa-suite",
    title: "Automated Checkout & Auth Test Suite",
    domainTitle: "Software Testing & QA Automation",
    categoryId: "web-software",
    durationText: "1 Month",
    description:
      "Author cross-browser Playwright test flows, API contract assertions in Postman, and automated CI regression checks with trace reports.",
    tech_stack: ["Playwright", "Vitest", "Postman", "GitHub Actions"],
    deliverables: ["Test Matrix", "E2E Repo", "CI Report"],
  },

  // ── Mobile & Games ──
  {
    id: "proj-android-tracker",
    title: "Offline-First Expense & Budget Tracker",
    domainTitle: "Android App Development",
    categoryId: "mobile",
    durationText: "3 Months",
    description:
      "Develop a native Kotlin app using Jetpack Compose, ViewModel state, Room local persistence, and REST sync with clean Material layouts.",
    tech_stack: ["Kotlin", "Jetpack Compose", "Room DB", "Retrofit"],
    deliverables: ["Source Code", "Signed APK", "Feature Demo"],
  },
  {
    id: "proj-flutter-booking",
    title: "Cross-Platform Campus Event & Pass App",
    domainTitle: "Cross-Platform Mobile (Flutter)",
    categoryId: "mobile",
    durationText: "2 Months",
    description:
      "Ship an Android & iOS Flutter app featuring QR pass scanning, responsive tablet/mobile screens, and real-time schedule updates.",
    tech_stack: ["Flutter", "Dart", "Riverpod", "Firebase"],
    deliverables: ["Flutter Repo", "Build Artifacts", "Walkthrough"],
  },

  // ── Data Science & AI / ML ──
  {
    id: "proj-rag-assistant",
    title: "Grounded Knowledge Base RAG Assistant",
    domainTitle: "Generative AI & LLM Engineering",
    categoryId: "data-ai",
    durationText: "2 Months",
    description:
      "Build a document chunking and vector-retrieval pipeline returning cited answers with JSON validation and a benchmark evaluation set.",
    tech_stack: ["Python", "Embeddings", "Vector Search", "FastAPI"],
    deliverables: ["RAG API", "Eval Benchmark", "Live Demo"],
  },
  {
    id: "proj-churn-ml",
    title: "Customer Churn Prediction & Scoring API",
    domainTitle: "Machine Learning Engineering",
    categoryId: "data-ai",
    durationText: "2 Months",
    description:
      "Train leakage-free Scikit-learn pipelines with cross-validation, ROC/PR evaluation curves, and a FastAPI prediction endpoint.",
    tech_stack: ["Python", "Scikit-learn", "Pandas", "FastAPI"],
    deliverables: ["EDA Notebook", "Model Pipeline", "API Endpoint"],
  },

  // ── Cloud, DevOps & Linux ──
  {
    id: "proj-devops-pipeline",
    title: "Dockerized Microservice & CI/CD Pipeline",
    domainTitle: "DevOps & CI/CD Engineering",
    categoryId: "cloud-devops",
    durationText: "2 Months",
    description:
      "Package an application with multi-stage Docker builds, GitHub Actions lint/test gates, Nginx reverse proxying, and `/health` monitoring.",
    tech_stack: ["Docker", "GitHub Actions", "Nginx", "Linux"],
    deliverables: ["Dockerfile", "CI Workflow", "Runbook"],
  },
  {
    id: "proj-aws-serverless",
    title: "Two-Tier Cloud Architecture with Terraform",
    domainTitle: "Cloud Computing (AWS & Azure)",
    categoryId: "cloud-devops",
    durationText: "2 Months",
    description:
      "Provision least-privilege IAM roles, private database subnets, CDN-fronted object storage, and serverless endpoints via Terraform.",
    tech_stack: ["AWS / Azure", "Terraform", "IAM", "VPC"],
    deliverables: ["Architecture Diagram", "Terraform Repo", "Cost Plan"],
  },

  // ── Cybersecurity & Networking ──
  {
    id: "proj-appsec-audit",
    title: "OWASP Top 10 Codebase Hardening Lab",
    domainTitle: "Web Application Security",
    categoryId: "cybersecurity",
    durationText: "2 Months",
    description:
      "Audit auth cookies, RBAC checks, XSS, SQL injection, and SSRF vectors on a sample web app and ship verified patches with tests.",
    tech_stack: ["OWASP", "Burp Suite", "CSP Headers", "AppSec"],
    deliverables: ["Audit Report", "Patch Diffs", "Security Checklist"],
  },
  {
    id: "proj-soc-playbook",
    title: "SIEM Log Parser & Incident Playbook",
    domainTitle: "SOC Analyst & Incident Response",
    categoryId: "cybersecurity",
    durationText: "2 Months",
    description:
      "Parse auth and firewall logs to detect anomalous spikes, map alerts to MITRE ATT&CK, and document containment procedures.",
    tech_stack: ["Python", "SIEM Logs", "MITRE ATT&CK", "Triage"],
    deliverables: ["Log Analyzer", "Detection Rules", "IR Playbook"],
  },

  // ── Databases, Core CS & UI/UX ──
  {
    id: "proj-pg-multitenant",
    title: "High-Throughput Multi-Tenant PostgreSQL Schema",
    domainTitle: "Database Engineering & PostgreSQL",
    categoryId: "core-emerging",
    durationText: "2 Months",
    description:
      "Design normalized schemas, composite B-Tree indexes tuned with EXPLAIN ANALYZE, and row-level security isolation policies.",
    tech_stack: ["PostgreSQL", "SQL DDL", "Indexing", "RLS Policies"],
    deliverables: ["SQL Migrations", "Query Benchmarks", "ER Diagram"],
  },
  {
    id: "proj-figma-system",
    title: "Responsive Design System & Clickable Prototype",
    domainTitle: "UI/UX Design & Prototyping",
    categoryId: "core-emerging",
    durationText: "1 Month",
    description:
      "Craft reusable Auto Layout components, accessible WCAG AA color tokens, responsive flows, and interactive handoff specs in Figma.",
    tech_stack: ["Figma", "Design Systems", "Auto Layout", "WCAG AA"],
    deliverables: ["Figma Prototype", "Component Kit", "UX Case Study"],
  },
];

export async function syncShowcaseProjects(
  client: SupabaseClient<Database>,
  existingProjects: Array<{ title: string }>
): Promise<{ added: number; error?: string }> {
  const existingTitles = new Set(existingProjects.map((p) => normalizeDomainTitle(p.title)));
  const missing = INTERNSHIP_SHOWCASE_PROJECTS.filter(
    (proj) => !existingTitles.has(normalizeDomainTitle(proj.title))
  );

  if (missing.length === 0) return { added: 0 };

  const payloads = missing.map((proj) => ({
    title: proj.title,
    description: `${proj.domainTitle} (${proj.durationText}): ${proj.description}`,
    tech_stack: proj.tech_stack,
    live_url: `/internships?category=${encodeURIComponent(proj.categoryId)}`,
    published: true,
  }));

  const { error } = await client.from("projects").insert(payloads);
  if (error) return { added: 0, error: error.message };
  return { added: payloads.length };
}

export function getFlexCardBasis(count: number): string {
  if (count === 1) return "w-full";
  if (count === 2) return "w-full md:w-[calc(50%-0.75rem)]";
  if (count === 3) return "w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]";
  return "w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)]";
}

export type RecognizedCertification = {
  id: string;
  title: string;
  issuer: string;
  categoryId: CsItCategoryId;
  domainTitle: string;
  date_issued: string;
  description: string;
  competencies: string[];
};

export const RSVERSE_RECOGNIZED_CERTIFICATIONS: RecognizedCertification[] = [
  {
    id: "cert-fullstack-web",
    title: "RSverse Certified Full Stack Web Intern",
    issuer: "RSverse Engineering Assessment Board",
    categoryId: "web-software",
    domainTitle: "Full Stack Web Development",
    date_issued: "2026-01-15",
    description:
      "Awarded upon completing full-stack React, API, and PostgreSQL project milestones, passing the technical quiz, and finishing the approved cohort timeline.",
    competencies: ["React & TypeScript", "REST APIs", "PostgreSQL", "Cloud Deployment"],
  },
  {
    id: "cert-qa-automation",
    title: "RSverse Certified QA & Test Automation Intern",
    issuer: "RSverse Software Quality Track",
    categoryId: "web-software",
    domainTitle: "Software Testing & QA Automation",
    date_issued: "2026-01-15",
    description:
      "Recognizes practical skills in Playwright browser testing, API contract verification, CI regression automation, and structured defect reporting.",
    competencies: ["Playwright E2E", "API Testing", "Vitest", "CI/CD Gates"],
  },
  {
    id: "cert-mobile-eng",
    title: "RSverse Certified Mobile Application Intern",
    issuer: "RSverse Mobile Engineering Track",
    categoryId: "mobile",
    domainTitle: "Android App Development",
    date_issued: "2026-01-15",
    description:
      "Issued to interns who ship responsive Kotlin or Flutter apps backed by REST sync, offline state persistence, and clean architecture.",
    competencies: ["Kotlin / Flutter", "State Management", "Offline Cache", "REST Sync"],
  },
  {
    id: "cert-data-ml",
    title: "RSverse Certified Data Science & ML Intern",
    issuer: "RSverse Data & AI Evaluation Track",
    categoryId: "data-ai",
    domainTitle: "Machine Learning Engineering",
    date_issued: "2026-01-15",
    description:
      "Validates end-to-end exploratory analysis, Scikit-learn model pipelines, validation metrics, and reproducible FastAPI scoring endpoints.",
    competencies: ["Python & Pandas", "Scikit-learn", "Model Validation", "FastAPI"],
  },
  {
    id: "cert-genai-llm",
    title: "RSverse Certified Generative AI Engineering Intern",
    issuer: "RSverse Data & AI Evaluation Track",
    categoryId: "data-ai",
    domainTitle: "Generative AI & LLM Engineering",
    date_issued: "2026-01-15",
    description:
      "Certifies hands-on implementation of grounded RAG pipelines, vector indexing, structured JSON outputs, and automated evaluation benchmarks.",
    competencies: ["RAG Pipelines", "Vector Search", "Prompt Design", "Eval Suites"],
  },
  {
    id: "cert-cloud-devops",
    title: "RSverse Certified Cloud & DevOps Engineering Intern",
    issuer: "RSverse Cloud & Infrastructure Track",
    categoryId: "cloud-devops",
    domainTitle: "DevOps & CI/CD Engineering",
    date_issued: "2026-01-15",
    description:
      "Earned after shipping container builds, automated GitHub Actions workflows, reverse proxy setups, and least-privilege cloud infrastructure.",
    competencies: ["Docker", "CI/CD Pipelines", "AWS / Azure", "Linux & Nginx"],
  },
  {
    id: "cert-cybersecurity",
    title: "RSverse Certified Cybersecurity & AppSec Intern",
    issuer: "RSverse Security & Systems Lab",
    categoryId: "cybersecurity",
    domainTitle: "Web Application Security",
    date_issued: "2026-01-15",
    description:
      "Recognizes practical vulnerability auditing across OWASP Top 10 vectors, auth boundary checks, SIEM log triage, and remediation playbooks.",
    competencies: ["OWASP AppSec", "Auth Hardening", "SIEM Triage", "Incident Notes"],
  },
  {
    id: "cert-db-uiux",
    title: "RSverse Certified Database & Product Design Intern",
    issuer: "RSverse Core CS & Design Board",
    categoryId: "core-emerging",
    domainTitle: "Database Engineering & PostgreSQL",
    date_issued: "2026-01-15",
    description:
      "Awarded for normalized PostgreSQL schemas, row-level access isolation, indexed query benchmarks, or accessible Figma component kits.",
    competencies: ["PostgreSQL & RLS", "Query Indexing", "Figma Systems", "WCAG AA"],
  },
];

export async function syncShowcaseCertifications(
  client: SupabaseClient<Database>,
  existingCerts: Array<{ title: string }>
): Promise<{ added: number; error?: string }> {
  const existingTitles = new Set(existingCerts.map((c) => normalizeDomainTitle(c.title)));
  const missing = RSVERSE_RECOGNIZED_CERTIFICATIONS.filter(
    (cert) => !existingTitles.has(normalizeDomainTitle(cert.title))
  );

  if (missing.length === 0) return { added: 0 };

  const payloads: Database["public"]["Tables"]["certifications"]["Insert"][] = missing.map(
    (cert) => ({
      title: cert.title,
      issuer: cert.issuer,
      date_issued: cert.date_issued,
      description: `${cert.domainTitle}: ${cert.description}`,
      published: true,
    })
  );

  const { error } = await client.from("certifications").insert(payloads);
  if (error) return { added: 0, error: error.message };
  return { added: payloads.length };
}
