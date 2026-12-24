import { CampusApi } from "../../types/api/CampusApi"

/** Generated paths already contain /api/v1. Accept the existing LMS env value. */
export function campusBaseUrl(value?: string): string {
  const configured =
    value ||
    process.env.NEXT_PUBLIC_CAMPUS_API_URL ||
    process.env.NEXT_PUBLIC_BASEPATH
  if (!configured && process.env.NODE_ENV === "production") {
    throw new Error("Configure NEXT_PUBLIC_CAMPUS_API_URL for the campus API")
  }
  return (configured || "http://localhost:5071")
    .replace(/\/+$/, "")
    .replace(/\/api\/v1$/, "")
}

/** Create one client per server request; never store a user's token globally. */
export function createCampusClient({
  baseUrl,
  getToken,
}: {
  baseUrl?: string
  getToken?: () => string | undefined | Promise<string | undefined>
} = {}) {
  return new CampusApi({
    BASE: campusBaseUrl(baseUrl),
    TOKEN: getToken ? async () => (await getToken()) || "" : undefined,
    WITH_CREDENTIALS: true,
    CREDENTIALS: "include",
    ENCODE_PATH: encodeURIComponent,
  })
}
