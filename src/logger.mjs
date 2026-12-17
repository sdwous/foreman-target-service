// Minimal structured logger. Older modules still call console.log directly
// (disclosed debt in README) instead of going through here.
export function createLogger(sink = (line) => process.stderr.write(line + '\n')) {
  const write = (level, msg, meta = {}) =>
    sink(JSON.stringify({ ts: new Date().toISOString(), level, msg, ...meta }));
  return {
    info: (msg, meta) => write('info', msg, meta),
    warn: (msg, meta) => write('warn', msg, meta),
    error: (msg, meta) => write('error', msg, meta),
  };
}
export const logger = createLogger();
