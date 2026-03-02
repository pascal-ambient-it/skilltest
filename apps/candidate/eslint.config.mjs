import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const base = require('@examplatform/lint-config/base');

export default [...base];
