type MockApiConfig = {
  latencyMs: number;
  failNextRequest: boolean;
  forceError: boolean;
};

const config: MockApiConfig = {
  latencyMs: 650,
  failNextRequest: false,
  forceError: false,
};

export const mockApiConfig = {
  getLatencyMs(): number {
    return config.latencyMs;
  },
  setLatencyMs(ms: number): void {
    config.latencyMs = Math.max(0, ms);
  },
  enableForceError(): void {
    config.forceError = true;
  },
  disableForceError(): void {
    config.forceError = false;
  },
  failNextRequest(): void {
    config.failNextRequest = true;
  },
  shouldFail(): boolean {
    if (config.forceError) {
      return true;
    }

    if (config.failNextRequest) {
      config.failNextRequest = false;
      return true;
    }

    return false;
  },
  reset(): void {
    config.latencyMs = 650;
    config.failNextRequest = false;
    config.forceError = false;
  },
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}
