import { createAuthClient } from "better-auth/react"

// authentication client to manage user sessions and auth state
export const authClient = createAuthClient({
    basePath: "/api/v1/auth",
});

