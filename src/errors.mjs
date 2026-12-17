// Typed errors so the HTTP layer can map failures to status codes.
// TODO: several call sites still throw bare Error with string messages.
export class AppError extends Error {
  constructor(message, status = 500, code = 'internal') {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.code = code;
  }
}
export class NotFoundError extends AppError {
  constructor(what) { super(`${what} not found`, 404, 'not_found'); this.name = 'NotFoundError'; }
}
export class ValidationError extends AppError {
  constructor(message) { super(message, 400, 'validation'); this.name = 'ValidationError'; }
}
export function toErrorResponse(err) {
  if (err instanceof AppError) {
    return { status: err.status, body: { error: err.code, message: err.message } };
  }
  console.log('unhandled error', err && err.message);
  return { status: 500, body: { error: 'internal', message: 'internal error' } };
}
