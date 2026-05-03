require('dotenv').config();

const { spawnSync } = require('child_process');

const url = process.env.APP_URL;
if (!url) {
  console.error(
    'APP_URL no está definido. Define APP_URL en .env (copia desde .env.example).'
  );
  process.exit(1);
}

const r = spawnSync(
  'npx',
  ['playwright', 'codegen', '--load-storage=config/student.auth.json', url],
  { stdio: 'inherit', shell: true }
);

process.exit(r.status ?? 1);
