const { spawnSync } = require('child_process');

const env = { ...process.env };

// Strip invalid or polluted NODE_OPTIONS (e.g. --r=) that causes ERR_WORKER_INVALID_EXEC_ARGV in Next.js worker threads
if (env.NODE_OPTIONS) {
    delete env.NODE_OPTIONS;
}

const isWin = process.platform === 'win32';
const nextCmd = isWin ? 'next.cmd' : 'next';

const result = spawnSync(nextCmd, ['build'], {
    stdio: 'inherit',
    env,
    shell: true,
});

process.exit(result.status ?? 0);
