/**
 * Custom error for when a resource is not found
 */
export class NotFound extends Error {
	public readonly statusCode = 404;

	constructor(message: string) {
		super(message);
		this.name = "NotFound";
		Object.setPrototypeOf(this, NotFound.prototype);
	}
}

/**
 * Custom error for invalid data type
 */
export class InvalidDataType extends Error {
	public readonly statusCode = 400;

	constructor(message: string) {
		super(message);
		this.name = "InvalidDataType";
		Object.setPrototypeOf(this, InvalidDataType.prototype);
	}
}

/**
 * Custom error for invalid query language
 */
export class InvalidQueryLanguage extends Error {
	public readonly statusCode = 400;

	constructor(message: string) {
		super(message);
		this.name = "InvalidQueryLanguage";
		Object.setPrototypeOf(this, InvalidQueryLanguage.prototype);
	}
}

/**
 * Custom error for when client is not initialized
 */
export class ClientNotInitialized extends Error {
	public readonly statusCode = 400;

	constructor(
		message = "Client has not been initialized. Call init() first or provide endpoint in constructor.",
	) {
		super(message);
		this.name = "ClientNotInitialized";
		Object.setPrototypeOf(this, ClientNotInitialized.prototype);
	}
}

/**
 * Custom error for API request failures
 */
export class ApiError extends Error {
	public readonly statusCode: number;
	public readonly statusText: string;

	constructor(statusCode: number, statusText: string, message?: string) {
		super(message ?? `${statusCode} ${statusText}`);
		this.name = "ApiError";
		this.statusCode = statusCode;
		this.statusText = statusText;
		Object.setPrototypeOf(this, ApiError.prototype);
	}
}

/**
 * Custom error for unauthorized requests
 */
export class Unauthorized extends Error {
	public readonly statusCode = 401;

	constructor(message = "Authorization required for this operation") {
		super(message);
		this.name = "Unauthorized";
		Object.setPrototypeOf(this, Unauthorized.prototype);
	}
}
