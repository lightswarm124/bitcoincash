import { spawn } from 'node:child_process';

const env = {
  ...process.env,
  CHOKIDAR_USEPOLLING: process.env.CHOKIDAR_USEPOLLING ?? '1',
  CHOKIDAR_INTERVAL: process.env.CHOKIDAR_INTERVAL ?? '1000',
  VITE_USE_POLLING: process.env.VITE_USE_POLLING ?? '1',
};

const child = spawn('vite', [], {
  env,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

const exit = (code: number | null) => {
  process.exit(code ?? 0);
};

process.on('SIGINT', () => {
  child.kill('SIGINT');
});

process.on('SIGTERM', () => {
  child.kill('SIGTERM');
});

child.on('error', (error) => {
  console.error(error);
  process.exit(1);
});

child.on('exit', (code, signal) => {
  exit(signal ? 0 : code);
});
