-- Idempotent CS & IT internship catalog seed (24 domains across 6 categories)
-- Safe to run multiple times in Supabase SQL Editor.

DO $$
DECLARE
  v_domain_id UUID;
  v_assess_id UUID;
BEGIN
  -- Frontend Web Development
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('frontend web development', 'web development', 'frontend development', 'react development') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Frontend Web Development', 'Build accessible, responsive interfaces with HTML, CSS, React, TypeScript, and Tailwind CSS.', 1, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Responsive Portfolio Layout', 'Build a responsive multi-section layout using semantic HTML and Tailwind CSS.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Interactive State & Filtering App', 'Create a searchable catalog component in React with clean state and URL filtering.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'API Integration & Deployed Capstone', 'Connect live JSON API data with loading/error states and deploy on Vercel or Netlify.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Frontend Web Engineering Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which React hook is designed for synchronizing a component with an external system or API after render?', 'useMemo', 'useEffect', 'useReducer', 'useId', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'In CSS Flexbox, which property aligns items along the main axis?', 'align-items', 'place-items', 'justify-content', 'flex-wrap', 'c', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is providing a stable unique key prop important when rendering lists in React?', 'It encrypts component props in the DOM', 'It helps React match elements across re-renders without losing state', 'It automatically adds pagination to arrays', 'It disables strict mode checks', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which HTTP status code indicates a resource was successfully created on the server?', '200', '201', '304', '401', 'b', 4);
  END IF;

  -- Backend & API Engineering
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('backend & api engineering', 'backend development', 'node.js backend') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Backend & API Engineering', 'Design structured REST APIs with Node.js, Express, PostgreSQL, input validation, and JWT auth.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'REST Service & Routing Setup', 'Set up an Express API server with health checks, structured error handlers, and request validation.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Database Schema & Auth Flow', 'Implement user signup/login with password hashing, JWT verification middleware, and PostgreSQL CRUD.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Production API & Integration Tests', 'Add pagination, rate limiting, and API documentation with a GitHub repo and live URL.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Backend & API Architecture Check', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which HTTP method is idempotent and intended to replace an entire resource representation?', 'POST', 'PUT', 'CONNECT', 'TRACE', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why should parameterized queries or ORM bindings always be used instead of string concatenation in SQL?', 'To reduce JSON payload size', 'To prevent SQL injection vulnerabilities', 'To bypass connection pooling limits', 'To skip database indexes', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What HTTP status code should an API return when authentication credentials are missing or invalid?', '400', '401', '404', '502', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which practice best protects passwords stored in a relational database?', 'Base64 encoding before saving', 'Using a slow salted password hash like bcrypt or Argon2', 'Encrypting with client-side JavaScript only', 'Storing MD5 checksums without salt', 'b', 4);
  END IF;

  -- Full Stack Web Development
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('full stack web development', 'full stack development', 'mern stack') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Full Stack Web Development', 'Ship complete web products spanning React/Next.js frontends, backend APIs, relational data, and deployment.', 3, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Full Stack Schema & Wireframe', 'Design the relational data model, API contract, and responsive UI routes in a starter repository.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Authenticated CRUD Workflow', 'Build end-to-end authenticated creation, editing, filtering, and protected dashboard routes.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Full Stack Deployment & QA', 'Deploy frontend and backend with environment variables and submit a walkthrough + live demo.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Full Stack Systems Assessment', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does CORS primarily control in a browser-based full stack application?', 'CSS font loading order', 'Whether web pages on one origin can read responses from another origin', 'Database table partitioning', 'TLS certificate expiration dates', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why are server-side authorization checks required even when routes are hidden in the React UI?', 'React Router strips query parameters in production', 'Clients can bypass UI guards and call API endpoints directly', 'Browsers ignore HTTP GET parameters', 'CSS hides buttons on mobile viewports', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which tool runs automated type checking across TypeScript files without emitting JS output?', 'tsc --noEmit', 'npm audit', 'vite preview', 'eslint --init', 'a', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What helps prevent N+1 database queries when loading nested records?', 'Disabling primary keys', 'Batching with JOINs or IN queries instead of querying inside a loop', 'Putting credentials in localStorage', 'Returning status 204 for every endpoint', 'b', 4);
  END IF;

  -- Software Testing & QA Automation
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('software testing & qa automation', 'qa engineering', 'software testing') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Software Testing & QA Automation', 'Write reliable unit, API, and end-to-end browser test suites using Jest, Playwright, and CI reports.', 1, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Test Plan & Edge-Case Matrix', 'Author structured test cases covering positive, boundary, and failure flows for a web app.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Unit & API Test Suite', 'Write automated Jest/Vitest unit checks and Postman collection assertions.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'End-to-End Browser Automation', 'Automate login, form validation, and navigation flows with Playwright and publish the repo.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'QA & Test Automation Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which level of the testing pyramid focuses on verifying isolated functions quickly with minimal setup?', 'Exploratory UI testing', 'Unit testing', 'Penetration testing', 'Soak testing', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What makes a locator resilient in end-to-end browser tests?', 'Deep nested CSS nth-child selectors', 'Semantic roles, accessible labels, or explicit data-testid attributes', 'Hardcoded fixed-pixel coordinates', 'Randomly generated utility class hashes', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is regression testing?', 'Testing only unimplemented features', 'Re-running existing tests after code changes to verify prior behavior still works', 'Stress testing database backups once a year', 'Removing failing tests before release', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does a good bug report always include?', 'Only a one-word severity label', 'Reproduction steps, expected vs. actual behavior, and environment details', 'Database admin passwords', 'Unformatted screenshots without context', 'b', 4);
  END IF;

  -- Android App Development
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('android app development', 'android development', 'kotlin android') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Android App Development', 'Build native Android apps using Kotlin, Jetpack Compose or XML, ViewModel architecture, and REST APIs.', 3, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Multi-Screen Navigation Shell', 'Create an Android app in Kotlin with structured screens, theme colors, and safe navigation.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Live API & Offline Persistence', 'Fetch remote JSON data into a RecyclerView or LazyColumn with ViewModel and Room cache.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Signed Build & Project Demo', 'Handle configuration changes, add error/empty states, and publish repo plus APK or demo video.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Android Development Readiness Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is Android ViewModel preferred for holding UI state over storing it directly in an Activity?', 'ViewModel compiles Kotlin into C++', 'ViewModel survives configuration changes like screen rotation', 'ViewModel bypasses Android permissions', 'Activity cannot instantiate variables', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which layout component in Jetpack Compose efficiently renders a scrollable list of items?', 'Column with padding', 'LazyColumn', 'ConstraintSet', 'SurfaceView', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Where must an Android app declare internet access permission?', 'gradle.properties', 'AndroidManifest.xml', 'strings.xml', 'proguard-rules.pro', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What library is commonly paired with Kotlin Coroutines on Android for type-safe HTTP requests?', 'Retrofit', 'SQLiteOpenHelper', 'WorkManager', 'MotionLayout', 'a', 4);
  END IF;

  -- Cross-Platform Mobile (Flutter)
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('cross-platform mobile (flutter)', 'flutter development', 'react native') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Cross-Platform Mobile (Flutter)', 'Develop smooth Android and iOS apps from a single Dart/Flutter codebase with state management and APIs.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Responsive Flutter UI Kit', 'Build reusable widgets, bottom navigation, and adaptive layouts for mobile and tablet sizes.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'State Management & REST Integration', 'Implement Provider or Riverpod state management synced with async HTTP calls.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'End-to-End Mobile App Release', 'Add form validation, local storage persistence, and submit GitHub repo with demo recording.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Flutter & Cross-Platform Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is the main difference between StatelessWidget and StatefulWidget in Flutter?', 'StatelessWidget only runs on Android', 'StatefulWidget owns mutable State that triggers rebuilds via setState', 'StatelessWidget cannot display text', 'StatefulWidget bypasses Dart type safety', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which command verifies connected devices, SDK paths, and toolchain readiness in Flutter?', 'flutter build', 'flutter doctor', 'flutter clean', 'dart pub audit', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What file declares packages, dependencies, and asset folders in a Flutter project?', 'package.json', 'pubspec.yaml', 'build.gradle', 'Info.plist', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'In Dart, which keyword marks a function so it can pause cleanly with await?', 'defer', 'async', 'volatile', 'synchronized', 'b', 4);
  END IF;

  -- iOS App Development (Swift)
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('ios app development (swift)', 'ios development', 'swiftui') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('iOS App Development (Swift)', 'Create iPhone and iPad apps with Swift, SwiftUI declarative views, async networking, and local persistence.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'SwiftUI List & Detail Flows', 'Design NavigationStack views with reusable SwiftUI components and dynamic previews.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Async Networking & Codable Models', 'Decode JSON API responses with Codable and async/await using URLSession.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Offline Sync & Capstone Demo', 'Persist user preferences locally, write unit tests in XCTest, and submit repo link.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Swift & iOS Engineering Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which Swift protocol enables automatic encoding and decoding between structs and JSON?', 'Hashable', 'Codable', 'Comparable', 'Identifiable', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does optional binding (if let / guard let) prevent in Swift?', 'Slow compiler optimizations', 'Unsafe crashes from unwrapping nil values', 'CSS overflow issues', 'Background thread usage', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which SwiftUI property wrapper stores simple local view-owned state?', '@State', '@Environment', '@AppStorageOnly', '@PublishedGlobal', 'a', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which concurrency attribute ensures UI state updates execute on the main thread?', '@MainActor', '@BackgroundTask', '@ThreadSafe', '@AsyncQueue', 'a', 4);
  END IF;

  -- Game Development (Unity & C#)
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('game development (unity & c#)', 'game development', 'unity game development', 'unity 3d') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Game Development (Unity & C#)', 'Build playable 2D and 3D interactive games using Unity, C# scripting, physics, and UI HUD systems.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Player Controller & Scene Physics', 'Implement responsive C# player movement, collisions, and camera tracking inside a Unity level.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Scoring, Audio & State Loop', 'Add game state transitions (start, pause, game-over), score persistence, and audio triggers.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Playable Build & Repo Release', 'Export a WebGL or desktop build alongside organized C# scripts in a GitHub repository.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Unity & C# Game Engineering Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which Unity lifecycle callback is recommended for applying physics forces consistently with Fixed Timestep?', 'Awake', 'FixedUpdate', 'OnGUI', 'LateReset', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why multiply movement vectors inside Update() by Time.deltaTime?', 'To encrypt C# assemblies', 'To make movement speed independent of varying frame rates', 'To disable box colliders', 'To reload scenes automatically', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What are Unity Prefabs used for?', 'Reusable configured GameObject templates instantiated or updated across scenes', 'Compressing PostgreSQL schemas', 'Replacing Git version control', 'Compiling HLSL into CSS', 'a', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why prefer GetComponent caching in Awake() or Start() rather than inside every Update() frame?', 'To avoid unnecessary repeated lookups every frame', 'GetComponent cannot run inside Update()', 'It changes C# value types into pointers', 'It increases lighting brightness', 'a', 4);
  END IF;

  -- Data Science & Analytics
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('data science & analytics', 'data analytics', 'python data science', 'business intelligence', 'power bi', 'tableau analytics') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Data Science & Analytics', 'Clean real datasets, run exploratory analysis, query KPIs, and visualize insights with Python & BI tools.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Dataset Cleaning & Profiling', 'Handle missing values, duplicate records, outliers, and type mismatches using Pandas.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Exploratory Data Analysis Notebook', 'Produce grouped aggregations, statistical summaries, and clear charts answering business questions.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'End-to-End Analytics Report', 'Publish a documented Jupyter notebook and executive insights README on GitHub.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Data Science & Python Analytics Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which Pandas method summarizes non-null counts, column dtypes, and memory usage of a DataFrame?', 'df.corr()', 'df.info()', 'df.sample()', 'df.pivot()', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is median often preferred over mean when summarizing skewed numeric data like salaries?', 'Median is always faster to compute in SQL', 'Median is far less distorted by extreme outliers', 'Mean only works for negative values', 'Median automatically removes duplicates', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which chart type best visualizes the relationship between two continuous numeric variables?', 'Pie chart', 'Scatter plot', 'Stacked donut chart', 'Word cloud', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is data leakage in a modeling dataset?', 'Slow CSV disk reads', 'Information from future or test targets accidentally entering training features', 'Exporting DataFrames to Parquet', 'Missing column headers in a CSV file', 'b', 4);
  END IF;

  -- Machine Learning Engineering
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('machine learning engineering', 'machine learning', 'ml engineering') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Machine Learning Engineering', 'Build reproducible Scikit-learn pipelines, tune hyperparameters, evaluate metrics, and serve predictions.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Train/Test Split & Baseline Model', 'Set up leakage-free Scikit-learn Pipelines with encoding, scaling, and a baseline estimator.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Model Comparison & Error Analysis', 'Compare tree ensembles and linear models with k-fold cross-validation and confusion matrices.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Model Inference API & Repo', 'Export the trained pipeline and expose a FastAPI prediction endpoint with input validation.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Machine Learning Engineering Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why should feature scalers like StandardScaler be fit only on the training split?', 'Test splits have fewer columns', 'Fitting on test data leaks test distribution statistics into training', 'StandardScaler rejects validation rows', 'Python raises an ImportError otherwise', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which evaluation metric is most informative on an imbalanced binary fraud detection dataset?', 'Raw accuracy alone', 'Precision, Recall, F1-score, and PR-AUC', 'Mean squared target ID', 'Training execution time', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What symptom usually indicates overfitting?', 'Low score on both training and validation data', 'Very high training accuracy paired with poor validation performance', 'Faster inference latency', 'Fewer features after selection', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What purpose does k-fold cross-validation serve?', 'Encrypts model weights before saving', 'Estimates generalization performance reliably across multiple data splits', 'Automatically collects more training rows from the web', 'Removes class labels', 'b', 4);
  END IF;

  -- Deep Learning & Computer Vision
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('deep learning & computer vision', 'deep learning', 'computer vision', 'ai vision') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Deep Learning & Computer Vision', 'Train neural networks and image classifiers using PyTorch, CNNs, transfer learning, and OpenCV.', 3, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Image Preprocessing with OpenCV', 'Build a PyTorch Dataset and augmentation pipeline with resizing, normalization, and flips.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'CNN & Transfer Learning Training', 'Fine-tune a pretrained ResNet or EfficientNet model and log train/val loss curves.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Inference Demo & Evaluation Report', 'Export predictions on sample images with precision/recall per class in a clean GitHub repo.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Deep Learning & Vision Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is calling optimizer.zero_grad() needed before loss.backward() in a PyTorch training loop?', 'To move tensors from CPU to GPU', 'To clear accumulated gradients from the previous training step', 'To convert weights to float16', 'To disable dropout layers', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does Batch Normalization help stabilize during deep network training?', 'HTTP response headers', 'Layer activation distributions, allowing smoother convergence', 'SQL query plans', 'Keyboard focus states', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'In PyTorch, what effect does calling model.eval() have during validation?', 'Deletes model checkpoints', 'Switches Dropout and BatchNorm to inference behavior', 'Starts multi-GPU training automatically', 'Doubles the learning rate', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is the main benefit of transfer learning on smaller image datasets?', 'Reuses visual edge and texture features learned on large datasets', 'Eliminates the need for evaluation splits', 'Guarantees zero false positives', 'Removes image channels', 'a', 4);
  END IF;

  -- Generative AI & LLM Engineering
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('generative ai & llm engineering', 'generative ai', 'llm engineering', 'ai engineering', 'ai automation') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Generative AI & LLM Engineering', 'Build retrieval-augmented generation (RAG) systems, vector search, structured outputs, and AI evals.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Document Chunking & Embeddings', 'Parse markdown or PDF documents into clean overlapping chunks and index vector embeddings.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Grounded RAG Query API', 'Implement hybrid retrieval, source citations, and JSON schema output validation.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Evaluation Harness & Demo App', 'Create a test set checking retrieval accuracy and hallucination safeguards, then deploy.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Generative AI & RAG Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What problem does Retrieval-Augmented Generation (RAG) primarily solve?', 'CSS bundle size in browsers', 'Grounding LLM answers in up-to-date or private domain documents with citations', 'Replacing relational foreign keys', 'Encrypting JWT signatures', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is chunk overlap commonly used when splitting long documents for vector search?', 'To preserve context across chunk boundaries', 'To reduce GPU VRAM by half', 'To bypass rate limits', 'To disable tokenization', 'a', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does lowering the temperature parameter near 0 do in LLM text generation?', 'Increases random creative variation', 'Makes outputs more deterministic and focused on highest-probability tokens', 'Doubles the context window length', 'Skips system prompts', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why should user-provided text inside prompts be treated as untrusted data?', 'Prompt injection attempts could hijack tool calls or instructions', 'UTF-8 strings always crash JSON parsers', 'Tokenizers reject punctuation', 'APIs prohibit Markdown formatting', 'a', 4);
  END IF;

  -- Cloud Computing (AWS & Azure)
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('cloud computing (aws & azure)', 'aws cloud', 'azure cloud', 'cloud engineering') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Cloud Computing (AWS & Azure)', 'Design secure cloud architectures covering IAM least privilege, compute, VPC subnets, storage, and serverless.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Cloud Architecture & IAM Blueprint', 'Document a two-tier web deployment with least-privilege IAM roles, VPC subnets, and budgets.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Static Hosting & Serverless API', 'Deploy static assets via object storage/CDN and expose an API endpoint with structured logs.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Infrastructure as Code Repo', 'Capture resources cleanly with Terraform or CloudFormation templates and submit docs.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Cloud Architecture Foundations Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does the principle of least privilege require in cloud IAM configuration?', 'Giving every service admin permissions for fast setup', 'Granting an identity only the specific actions and resources needed for its task', 'Sharing root access keys across developers', 'Disabling audit logs on storage buckets', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why are database instances usually placed inside private VPC subnets rather than public subnets?', 'Public subnets do not support PostgreSQL', 'To block direct inbound public internet exposure to database ports', 'Private subnets double CPU speed', 'SQL queries require IPv6-only routes', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is the key benefit of Infrastructure as Code (Terraform / CloudFormation)?', 'Repeatable, version-controlled, reviewable environment provisioning', 'Automatic zero-cost cloud bills', 'Eliminates the need for HTTPS', 'Compiles React components into binaries', 'a', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What role does a Content Delivery Network (CDN) play in front of object storage?', 'Replaces unit testing', 'Caches static assets closer to users to lower latency and origin load', 'Encrypts local Git commits', 'Stores database backups inside browsers', 'b', 4);
  END IF;

  -- DevOps & CI/CD Engineering
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('devops & ci/cd engineering', 'devops', 'ci cd') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('DevOps & CI/CD Engineering', 'Containerize applications with Docker, build GitHub Actions pipelines, configure Nginx, and monitor deployments.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Multi-Stage Dockerfile Setup', 'Package a web service with a multi-stage Dockerfile and Docker Compose stack.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Automated CI/CD Pipeline', 'Configure GitHub Actions to run lint, tests, build checks, and container verification on PRs.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Reverse Proxy & Health Checks', 'Add Nginx reverse proxying, `/health` probes, and rollback notes in the project repository.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'DevOps & CI/CD Pipeline Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why are multi-stage Docker builds widely used in production?', 'They install desktop browsers inside containers', 'They separate build tools from runtime dependencies to keep final images smaller and safer', 'They bypass Linux kernel namespaces', 'They allow secrets to remain hardcoded cleanly', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is the primary goal of a Continuous Integration (CI) pipeline on pull requests?', 'Merge code without reviews', 'Run automated builds, tests, and checks early before changes land on main', 'Replace production database backups', 'Manually restart laptops', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What should a service health check endpoint verify before reporting ready?', 'Only that static text exists in HTML', 'That the process is alive and critical dependencies like the database can respond', 'That developers are logged into GitHub', 'That disk usage is above 95%', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Where should API keys and deploy tokens be stored for GitHub Actions workflows?', 'Committed in config.json', 'Configured as encrypted Repository or Environment Secrets', 'Embedded inside Dockerfile ENV comments', 'Posted in pull request titles', 'b', 4);
  END IF;

  -- Kubernetes & Container Engineering
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('kubernetes & container engineering', 'kubernetes', 'k8s engineering') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Kubernetes & Container Engineering', 'Run containerized workloads with Kubernetes Deployments, Services, Ingress, ConfigMaps, and resource limits.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Pod, Deployment & Service Manifests', 'Write clean YAML manifests for a multi-replica app using liveness and readiness probes.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'ConfigMaps, Secrets & Resource Limits', 'Externalize configuration cleanly and enforce CPU/memory requests and limits.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Helm Chart & Rollout Walkthrough', 'Package the manifests into a reusable Helm chart with rolling-update verification.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Kubernetes & Containers Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'How does a Kubernetes readinessProbe differ from a livenessProbe?', 'Readiness stops traffic routing to an unready Pod; liveness restarts a hung container', 'Liveness exposes public DNS records', 'Readiness deletes persistent volumes', 'They perform identical container restarts', 'a', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is setting memory limits and requests important on Kubernetes Pods?', 'It formats YAML files automatically', 'It helps scheduling and prevents one runaway container from starving node memory', 'It encrypts Ingress TLS certificates', 'It disables Service discovery', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which Kubernetes object provides stable virtual IP/DNS load balancing across matching Pods?', 'ConfigMap', 'Service', 'CronJob', 'Namespace', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What advantage does a RollingUpdate strategy offer for Deployments?', 'Takes all Pods offline simultaneously during deploys', 'Replaces Pods incrementally so service availability stays intact', 'Skips image pull checks permanently', 'Bypasses kube-scheduler', 'b', 4);
  END IF;

  -- Linux & System Administration
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('linux & system administration', 'linux administration', 'system administration') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Linux & System Administration', 'Master Linux filesystem permissions, Bash scripting, systemd services, process inspection, and server logs.', 1, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Permissions & User Audit Script', 'Write a Bash script inspecting disk space, active users, failed SSH attempts, and permissions.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Systemd Service & Log Rotation', 'Configure a custom background service unit file with journalctl logging and automated restarts.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Server Hardening Checklist', 'Document SSH key setup, UFW firewall rules, and diagnostic runbooks in a GitHub repo.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Linux Systems & Shell Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does chmod 600 ~/.ssh/id_ed25519 set on a private key file?', 'Read/write/execute for all users', 'Read and write only for the file owner; no access for group or others', 'Read-only for everyone', 'Execute permission for root only', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which command inspects logs managed by systemd for a specific service unit?', 'journalctl -u service_name', 'lsblk -f', 'df -h', 'chown -R', 'a', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why start production Bash scripts with set -euo pipefail?', 'To suppress all stderr warnings', 'To exit on errors, unset variables, or failed piped commands instead of silently continuing', 'To run commands on remote hosts automatically', 'To increase file descriptor limits', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which command shows listening TCP/UDP sockets and owning processes on modern Linux?', 'ss -tulnp', 'uname -a', 'cat /etc/fstab', 'pwd', 'a', 4);
  END IF;

  -- Cybersecurity & Ethical Hacking
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('cybersecurity & ethical hacking', 'cybersecurity', 'ethical hacking', 'vapt') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Cybersecurity & Ethical Hacking', 'Learn reconnaissance, lab vulnerability scanning, privilege boundaries, and structured penetration reporting.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Target Enumeration & Lab Notes', 'Document legal lab scoping, Nmap service discovery, and banner analysis on authorized targets.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'OWASP Vulnerability Lab Report', 'Reproduce and write remediation steps for broken access control and misconfigurations.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Remediation-First VAPT Report', 'Publish a clean executive + technical report detailing severity, reproduction, and fixes.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Ethical Hacking & Security Foundations Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is the first mandatory step before conducting any security assessment against a target?', 'Running aggressive brute-force scans immediately', 'Obtaining explicit written authorization and clear testing scope', 'Uploading payloads to public repositories', 'Disabling target logging', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'In the OWASP Top 10, what does Broken Access Control (IDOR) allow?', 'Faster TLS handshakes', 'Acting outside intended permissions, such as viewing another user''s records by ID', 'Automatic password resets', 'Compressing HTML assets', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which tool acts as an intercepting proxy to inspect and test HTTP requests manually?', 'Burp Suite', 'Pandas', 'Prettier', 'Docker Compose', 'a', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is defense-in-depth used in system security?', 'To avoid patching known vulnerabilities', 'So multiple independent controls protect assets even if one layer fails', 'To store plaintext secrets faster', 'To rely purely on security by obscurity', 'b', 4);
  END IF;

  -- Web Application Security
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('web application security', 'appsec', 'web security') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Web Application Security', 'Audit web codebases for XSS, SQLi, CSRF, SSRF, broken auth, insecure uploads, and security headers.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Threat Model & Auth Audit', 'Audit login, session cookies, password resets, and RBAC checks on a sample web app.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'XSS, CSRF & Input Sanitization Fixes', 'Patch vulnerable endpoints using output escaping, CSP headers, and server validation.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Secure Code Review Deliverable', 'Submit before/after diffs, unit regression tests for fixes, and an AppSec checklist.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Web AppSec & Secure Coding Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which cookie flags best protect session cookies against client-side JavaScript theft and MITM transport?', 'Public and Mutable', 'HttpOnly, Secure, and appropriate SameSite', 'Domain=* only', 'No-Cache without HTTPS', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'How does Content-Security-Policy (CSP) reduce XSS impact?', 'It encrypts PostgreSQL columns', 'It restricts where scripts, frames, and styles can load or execute from', 'It hides API routes in DevTools', 'It increases upload file sizes', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is Server-Side Request Forgery (SSRF)?', 'Browser font caching errors', 'Tricking a backend server into making unintended requests to internal or metadata URLs', 'Using static typing on React props', 'Compressing PNG assets', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is client-side form validation alone insufficient for security?', 'Attackers can send forged HTTP payloads directly to the server API', 'TypeScript removes validation on Linux', 'Tailwind CSS overrides HTML attributes', 'Browsers strip regex patterns', 'a', 4);
  END IF;

  -- SOC Analyst & Incident Response
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('soc analyst & incident response', 'soc analyst', 'incident response', 'blue team') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('SOC Analyst & Incident Response', 'Analyze SIEM logs, triage suspicious alerts, investigate indicators of compromise, and write incident playbooks.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Log Parsing & IOC Extraction', 'Write Python/CLI scripts to parse auth, firewall, and web access logs for anomalous bursts.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Alert Triage & Detection Rules', 'Author detection rules and map simulated alerts to MITRE ATT&CK tactics.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Incident Response Playbook', 'Create containment, eradication, and post-incident timeline templates in a GitHub repository.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'SOC & Incident Response Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is the main goal during the Containment phase of incident response?', 'Delete all system logs permanently', 'Stop the threat from spreading further while preserving forensic evidence', 'Format user workstations without investigation', 'Turn off backups', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What distinguishes a True Positive alert from a False Positive in a SOC?', 'False positives only occur at night', 'True positives reflect genuine malicious or unauthorized activity verified by evidence', 'True positives are automatically low priority', 'False positives require immediate legal action', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is NTP time synchronization critical across servers feeding a SIEM?', 'Without synced clocks, reconstructing attack timelines across hosts fails', 'SIEM rejects UTF-8 messages otherwise', 'NTP encrypts firewall packets', 'It increases CPU boost speed', 'a', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which framework catalogs adversary tactics and techniques for defenders?', 'Flexbox Grid', 'MITRE ATT&CK', 'ECMAScript 6', 'REST Level 3', 'b', 4);
  END IF;

  -- Computer Networks & Cloud Security
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('computer networks & cloud security', 'networking', 'network security') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Computer Networks & Cloud Security', 'Understand TCP/IP subnetting, DNS, TLS, routing, firewall segmentation, and packet inspection.', 1, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'CIDR Subnetting & Routing Plan', 'Design CIDR subnet allocations across public, app, and isolated database zones.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Packet Capture Analysis', 'Inspect DNS lookups, TCP handshakes, and TLS negotiation traces using Wireshark or tcpdump.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Zero-Trust Network Policy Guide', 'Publish firewall rule tables and network troubleshooting runbooks in GitHub.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Networking & Protocol Security Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What are the three steps of a standard TCP connection establishment?', 'GET, POST, ACK', 'SYN, SYN-ACK, ACK', 'PING, PONG, FIN', 'DNS, TLS, HTTP', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What subnet mask corresponds to a /24 IPv4 CIDR block?', '255.255.0.0', '255.255.255.0', '255.0.0.0', '255.255.255.128', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which protocol translates human-readable domain names into IP addresses?', 'DHCP', 'DNS', 'SNMP', 'ICMP', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why does HTTPS run HTTP inside TLS?', 'To remove TCP port 443', 'To guarantee confidentiality, integrity, and server identity verification in transit', 'To convert IPv4 to MAC addresses', 'To disable caching headers', 'b', 4);
  END IF;

  -- Database Engineering & PostgreSQL
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('database engineering & postgresql', 'database engineering', 'postgresql', 'sql engineering') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('Database Engineering & PostgreSQL', 'Design normalized schemas, composite B-Tree indexes, transactions, RLS policies, and query tuning plans.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Normalized Multi-Tenant Schema', 'Write SQL DDL with foreign keys, check constraints, and safe forward/rollback migrations.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Query Tuning & EXPLAIN ANALYZE', 'Benchmark slow queries on sample data and eliminate sequential scans via targeted indexes.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Row-Level Security & Concurrency Tests', 'Add PostgreSQL RLS rules and document transaction isolation notes in GitHub.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'Database & PostgreSQL Engineering Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does EXPLAIN ANALYZE return in PostgreSQL?', 'Estimated CSS coverage', 'Both the planned execution tree and actual runtime timing and row counts', 'User role passwords', 'Only table column names', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which ACID property guarantees that a transaction executes completely or rolls back entirely?', 'Atomicity', 'Availability', 'Associativity', 'Asynchrony', 'a', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What trade-off comes with adding many unused indexes on a write-heavy table?', 'SELECT queries fail with syntax errors', 'INSERT, UPDATE, and DELETE operations become slower and consume extra storage', 'Primary keys stop enforcing uniqueness', 'Foreign keys detach', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does PostgreSQL Row-Level Security (RLS) enforce?', 'SSL port encryption', 'Per-row access policies evaluated by the database engine for SELECT/INSERT/UPDATE/DELETE', 'Client-side form masking', 'Automatic backup compression', 'b', 4);
  END IF;

  -- DSA & System Design
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('dsa & system design', 'data structures', 'system design', 'algorithms') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('DSA & System Design', 'Strengthen problem solving with core data structures, algorithms, caching, queues, and scalable architecture.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Core Data Structures Implementation', 'Implement LRU Cache, Trie, and Graph BFS/DFS with clean unit tests and Big-O notes.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Algorithm Problem Portfolio', 'Solve and document 15 structured problems across trees, sliding windows, and dynamic programming.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'High-Level System Design Case Study', 'Author a detailed architecture spec (API, DB schema, cache, rate limiter) for a scalable service.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'DSA & System Architecture Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What is the average time complexity of hash table lookup with a well-distributed hash function?', 'O(n log n)', 'O(1)', 'O(n^2)', 'O(log n)', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Which graph traversal finds the shortest path in an unweighted graph?', 'Breadth-First Search (BFS)', 'Depth-First Search (DFS)', 'Bubble Sort', 'Post-order traversal', 'a', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why are message queues placed between user requests and slow background jobs?', 'To block browser rendering', 'To absorb traffic bursts, enable retries, and keep user response times fast', 'To eliminate primary keys', 'To replace DNS servers', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What does idempotency mean for a payment or webhook endpoint?', 'It skips authentication', 'Repeating the exact same request safely does not apply duplicate side effects', 'It deletes old database tables', 'It runs only once per year', 'b', 4);
  END IF;

  -- UI/UX Design & Prototyping
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('ui/ux design & prototyping', 'ui/ux design', 'ux/ui design', 'product design') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('UI/UX Design & Prototyping', 'Create wireframes, accessible component libraries, clickable prototypes, and developer handoff specs in Figma.', 1, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'User Flows & Low-Fi Wireframes', 'Map key onboarding and checkout flows with mobile and desktop responsive frames in Figma.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Design System & Token Library', 'Build reusable button, input, modal, and typography variants meeting WCAG AA contrast.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Interactive Prototype & Case Study', 'Publish a clickable Figma prototype link plus design decisions case study.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'UI/UX & Product Design Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What minimum WCAG 2.1 AA contrast ratio is required for normal body text?', '1.5:1', '4.5:1', '10:1', '2.0:1', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is Auto Layout valuable when designing components in Figma?', 'It deploys sites to AWS automatically', 'Components adapt spacing and wrapping cleanly across varying text lengths and viewports', 'It converts PNGs into SQL', 'It locks font sizes globally', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What should every UI screen design account for alongside the ideal populated state?', 'Only dark mode shadows', 'Empty states, loading states, error states, and keyboard focus states', 'Database index names', 'Server IP addresses', 'b', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'When is it best to run quick usability testing on a flow?', 'Only years after production release', 'Early on clickable wireframes/prototypes before heavy implementation', 'Never during mobile design', 'Only when CSS fails to compile', 'b', 4);
  END IF;

  -- IoT & Embedded Systems
  SELECT id INTO v_domain_id FROM public.internship_domains WHERE lower(trim(title)) IN ('iot & embedded systems', 'embedded systems', 'iot engineering', 'robotics') LIMIT 1;
  IF v_domain_id IS NULL THEN
    INSERT INTO public.internship_domains (title, description, duration_months, is_active)
    VALUES ('IoT & Embedded Systems', 'Write C/C++ firmware for ESP32/Arduino, stream sensor readings over MQTT/HTTP, and visualize telemetry.', 2, true)
    RETURNING id INTO v_domain_id;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_tasks WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Sensor Readout & Debouncing Firmware', 'Write clean non-blocking C/C++ firmware reading simulated or hardware GPIO/I2C data.', 1);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'MQTT Telemetry Pipeline', 'Publish JSON sensor payloads over MQTT/HTTP with reconnect backoff and threshold alerts.', 2);
    INSERT INTO public.internship_tasks (domain_id, title, description, week_number) VALUES (v_domain_id, 'Live Device Dashboard Demo', 'Connect device streams to a lightweight web dashboard and submit GitHub repo + walkthrough.', 3);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.internship_assessments WHERE domain_id = v_domain_id) THEN
    INSERT INTO public.internship_assessments (domain_id, title, type, duration_minutes, questions_count, is_active)
    VALUES (v_domain_id, 'IoT & Embedded Systems Quiz', 'Multiple Choice', 20, 4, true)
    RETURNING id INTO v_assess_id;
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is non-blocking timing with millis() preferred over long delay() calls in microcontroller loops?', 'delay() permanently erases flash memory', 'Long delay() blocks button reads, network heartbeats, and concurrent tasks', 'millis() disables interrupts', 'C++ forbids loops without timers', 'b', 1);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'Why is MQTT well suited for constrained IoT sensors over unstable networks?', 'It uses heavy XML envelopes per packet', 'It is a lightweight pub/sub protocol with tiny headers and QoS delivery options', 'It replaces Wi-Fi radios', 'It runs only in desktop browsers', 'b', 2);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What hardware protocol uses two shared wires (SDA and SCL) to talk to multiple sensors?', 'I2C', 'HDMI', 'SMTP', 'FTP', 'a', 3);
    INSERT INTO public.assessment_questions (assessment_id, question_text, option_a, option_b, option_c, option_d, correct_option, order_number) VALUES (v_assess_id, 'What should embedded firmware do if an MQTT broker temporarily disconnects?', 'Tight infinite spin with zero backoff', 'Retry with exponential backoff and safe watchdog handling', 'Disable TLS certificates', 'Reset device pins to outputs permanently', 'b', 4);
  END IF;

END $$;
