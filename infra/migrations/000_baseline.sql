-- Baseline migration: empty schema
-- This is the foundation migration.
-- No business tables are created here.

CREATE SCHEMA IF NOT EXISTS public;

COMMENT ON SCHEMA public IS 'ExamPlatform baseline schema';
