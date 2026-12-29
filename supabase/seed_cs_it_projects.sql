-- Idempotent seed for CS & IT internship sample projects in public.projects
-- Safe to run multiple times in Supabase SQL Editor.

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'multi-tenant workspace & task portal') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('Multi-Tenant Workspace & Task Portal', 'Full Stack Web Development (3 Months): Build a role-based workspace app with authentication, project tracking, REST endpoints, PostgreSQL schema migrations, and cloud deployment.', ARRAY['React', 'TypeScript', 'Node.js', 'PostgreSQL']::text[], '/internships?category=web-software', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'automated checkout & auth test suite') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('Automated Checkout & Auth Test Suite', 'Software Testing & QA Automation (1 Month): Author cross-browser Playwright test flows, API contract assertions in Postman, and automated CI regression checks with trace reports.', ARRAY['Playwright', 'Vitest', 'Postman', 'GitHub Actions']::text[], '/internships?category=web-software', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'offline-first expense & budget tracker') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('Offline-First Expense & Budget Tracker', 'Android App Development (3 Months): Develop a native Kotlin app using Jetpack Compose, ViewModel state, Room local persistence, and REST sync with clean Material layouts.', ARRAY['Kotlin', 'Jetpack Compose', 'Room DB', 'Retrofit']::text[], '/internships?category=mobile', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'cross-platform campus event & pass app') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('Cross-Platform Campus Event & Pass App', 'Cross-Platform Mobile (Flutter) (2 Months): Ship an Android & iOS Flutter app featuring QR pass scanning, responsive tablet/mobile screens, and real-time schedule updates.', ARRAY['Flutter', 'Dart', 'Riverpod', 'Firebase']::text[], '/internships?category=mobile', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'grounded knowledge base rag assistant') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('Grounded Knowledge Base RAG Assistant', 'Generative AI & LLM Engineering (2 Months): Build a document chunking and vector-retrieval pipeline returning cited answers with JSON validation and a benchmark evaluation set.', ARRAY['Python', 'Embeddings', 'Vector Search', 'FastAPI']::text[], '/internships?category=data-ai', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'customer churn prediction & scoring api') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('Customer Churn Prediction & Scoring API', 'Machine Learning Engineering (2 Months): Train leakage-free Scikit-learn pipelines with cross-validation, ROC/PR evaluation curves, and a FastAPI prediction endpoint.', ARRAY['Python', 'Scikit-learn', 'Pandas', 'FastAPI']::text[], '/internships?category=data-ai', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'dockerized microservice & ci/cd pipeline') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('Dockerized Microservice & CI/CD Pipeline', 'DevOps & CI/CD Engineering (2 Months): Package an application with multi-stage Docker builds, GitHub Actions lint/test gates, Nginx reverse proxying, and `/health` monitoring.', ARRAY['Docker', 'GitHub Actions', 'Nginx', 'Linux']::text[], '/internships?category=cloud-devops', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'two-tier cloud architecture with terraform') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('Two-Tier Cloud Architecture with Terraform', 'Cloud Computing (AWS & Azure) (2 Months): Provision least-privilege IAM roles, private database subnets, CDN-fronted object storage, and serverless endpoints via Terraform.', ARRAY['AWS / Azure', 'Terraform', 'IAM', 'VPC']::text[], '/internships?category=cloud-devops', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'owasp top 10 codebase hardening lab') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('OWASP Top 10 Codebase Hardening Lab', 'Web Application Security (2 Months): Audit auth cookies, RBAC checks, XSS, SQL injection, and SSRF vectors on a sample web app and ship verified patches with tests.', ARRAY['OWASP', 'Burp Suite', 'CSP Headers', 'AppSec']::text[], '/internships?category=cybersecurity', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'siem log parser & incident playbook') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('SIEM Log Parser & Incident Playbook', 'SOC Analyst & Incident Response (2 Months): Parse auth and firewall logs to detect anomalous spikes, map alerts to MITRE ATT&CK, and document containment procedures.', ARRAY['Python', 'SIEM Logs', 'MITRE ATT&CK', 'Triage']::text[], '/internships?category=cybersecurity', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'high-throughput multi-tenant postgresql schema') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('High-Throughput Multi-Tenant PostgreSQL Schema', 'Database Engineering & PostgreSQL (2 Months): Design normalized schemas, composite B-Tree indexes tuned with EXPLAIN ANALYZE, and row-level security isolation policies.', ARRAY['PostgreSQL', 'SQL DDL', 'Indexing', 'RLS Policies']::text[], '/internships?category=core-emerging', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.projects WHERE lower(trim(title)) = 'responsive design system & clickable prototype') THEN
    INSERT INTO public.projects (title, description, tech_stack, live_url, published)
    VALUES ('Responsive Design System & Clickable Prototype', 'UI/UX Design & Prototyping (1 Month): Craft reusable Auto Layout components, accessible WCAG AA color tokens, responsive flows, and interactive handoff specs in Figma.', ARRAY['Figma', 'Design Systems', 'Auto Layout', 'WCAG AA']::text[], '/internships?category=core-emerging', true);
  END IF;
END $$;
