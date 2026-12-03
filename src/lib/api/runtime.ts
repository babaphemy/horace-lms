import { createCampusClient } from "./config"

/** Read the current browser session for every request, including token refreshes. */
export async function browserAccessToken(): Promise<string | undefined> {
  if (typeof window === "undefined") {
    throw new Error(
      "Server API calls must use a request-scoped createCampusClient instance"
    )
  }
  const { getSession } = await import("next-auth/react")
  return (await getSession())?.accessToken
}

export const campusApi = createCampusClient({ getToken: browserAccessToken })
