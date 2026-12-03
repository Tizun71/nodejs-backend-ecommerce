export interface TokenPayload {
    userId: string
    email: string
}

export interface TokenPair {
    accessToken: string
    refreshToken: string
}
