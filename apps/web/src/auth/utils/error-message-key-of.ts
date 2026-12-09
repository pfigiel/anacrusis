const messageKeys = {
  INVALID_EMAIL_OR_PASSWORD: 'auth.errors.invalidCredentials',
  EMAIL_NOT_VERIFIED: 'auth.errors.notVerified',
  PASSWORD_TOO_SHORT: 'auth.errors.passwordTooShort',
  INVALID_EMAIL: 'auth.errors.invalidEmail',
  INVALID_TOKEN: 'auth.resetPassword.invalid',
} as const

// The auth client throws with Better Auth's response body, which carries the code, as the cause.
export const errorMessageKeyOf = (error: Error) => {
  const code =
    typeof error.cause === 'object' && error.cause !== null && 'code' in error.cause
      ? error.cause.code
      : undefined

  return messageKeys[code as keyof typeof messageKeys] ?? 'auth.errors.unknown'
}
