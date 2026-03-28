export class HttpError extends Error {
  constructor(message, statusCode, code) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode;
    this.code = code;
  }
}
