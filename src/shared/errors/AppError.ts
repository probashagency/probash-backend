/** An expected error with an HTTP status. Throw it from services; the global handler formats it. */
export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "AppError";
  }

  static badRequest(message = "Bad request", details?: unknown) {
    return new AppError(400, message, details);
  }
  static unauthorized(message = "Unauthorized") {
    return new AppError(401, message);
  }
  static forbidden(message = "You do not have permission to do this") {
    return new AppError(403, message);
  }
  static notFound(resource = "Resource") {
    return new AppError(404, `${resource} not found`);
  }
  static conflict(message = "Conflict") {
    return new AppError(409, message);
  }
}
