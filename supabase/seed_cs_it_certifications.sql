-- Idempotent seed for RSverse recognized CS & IT certifications in public.certifications
-- Safe to run multiple times in Supabase SQL Editor.

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.certifications WHERE lower(trim(title)) = 'rsverse certified full stack web intern') THEN
    INSERT INTO public.certifications (title, issuer, date_issued, description, published)
    VALUES ('RSverse Certified Full Stack Web Intern', 'RSverse Engineering Assessment Board', '2026-01-15', 'Full Stack Web Development: Awarded upon completing full-stack React, API, and PostgreSQL project milestones, passing the technical quiz, and finishing the approved cohort timeline.', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.certifications WHERE lower(trim(title)) = 'rsverse certified qa & test automation intern') THEN
    INSERT INTO public.certifications (title, issuer, date_issued, description, published)
    VALUES ('RSverse Certified QA & Test Automation Intern', 'RSverse Software Quality Track', '2026-01-15', 'Software Testing & QA Automation: Recognizes practical skills in Playwright browser testing, API contract verification, CI regression automation, and structured defect reporting.', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.certifications WHERE lower(trim(title)) = 'rsverse certified mobile application intern') THEN
    INSERT INTO public.certifications (title, issuer, date_issued, description, published)
    VALUES ('RSverse Certified Mobile Application Intern', 'RSverse Mobile Engineering Track', '2026-01-15', 'Android App Development: Issued to interns who ship responsive Kotlin or Flutter apps backed by REST sync, offline state persistence, and clean architecture.', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.certifications WHERE lower(trim(title)) = 'rsverse certified data science & ml intern') THEN
    INSERT INTO public.certifications (title, issuer, date_issued, description, published)
    VALUES ('RSverse Certified Data Science & ML Intern', 'RSverse Data & AI Evaluation Track', '2026-01-15', 'Machine Learning Engineering: Validates end-to-end exploratory analysis, Scikit-learn model pipelines, validation metrics, and reproducible FastAPI scoring endpoints.', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.certifications WHERE lower(trim(title)) = 'rsverse certified generative ai engineering intern') THEN
    INSERT INTO public.certifications (title, issuer, date_issued, description, published)
    VALUES ('RSverse Certified Generative AI Engineering Intern', 'RSverse Data & AI Evaluation Track', '2026-01-15', 'Generative AI & LLM Engineering: Certifies hands-on implementation of grounded RAG pipelines, vector indexing, structured JSON outputs, and automated evaluation benchmarks.', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.certifications WHERE lower(trim(title)) = 'rsverse certified cloud & devops engineering intern') THEN
    INSERT INTO public.certifications (title, issuer, date_issued, description, published)
    VALUES ('RSverse Certified Cloud & DevOps Engineering Intern', 'RSverse Cloud & Infrastructure Track', '2026-01-15', 'DevOps & CI/CD Engineering: Earned after shipping container builds, automated GitHub Actions workflows, reverse proxy setups, and least-privilege cloud infrastructure.', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.certifications WHERE lower(trim(title)) = 'rsverse certified cybersecurity & appsec intern') THEN
    INSERT INTO public.certifications (title, issuer, date_issued, description, published)
    VALUES ('RSverse Certified Cybersecurity & AppSec Intern', 'RSverse Security & Systems Lab', '2026-01-15', 'Web Application Security: Recognizes practical vulnerability auditing across OWASP Top 10 vectors, auth boundary checks, SIEM log triage, and remediation playbooks.', true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.certifications WHERE lower(trim(title)) = 'rsverse certified database & product design intern') THEN
    INSERT INTO public.certifications (title, issuer, date_issued, description, published)
    VALUES ('RSverse Certified Database & Product Design Intern', 'RSverse Core CS & Design Board', '2026-01-15', 'Database Engineering & PostgreSQL: Awarded for normalized PostgreSQL schemas, row-level access isolation, indexed query benchmarks, or accessible Figma component kits.', true);
  END IF;
END $$;
