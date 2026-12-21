export class ApiError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(statusCode: any, message: any) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace?.(this, this.constructor);
  }
}
