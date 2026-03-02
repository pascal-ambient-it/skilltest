export function createTestDb(): { url: string } {
  return { url: process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/examplatform_test' };
}
