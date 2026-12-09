// Thrown by an API call answering 401: the session ended elsewhere, by expiry or a password reset.
export class SignedOutError extends Error {
  constructor(url: string) {
    super(`${url} needs a session`)
  }
}
