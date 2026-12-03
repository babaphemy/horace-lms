import { generate } from "openapi-typescript-codegen"
import { caseSafeSchema } from "./openapi-schema.mjs"
import {
  readFile,
  writeFile,
  mkdtemp,
  rm,
  rename,
  access,
  readdir,
} from "node:fs/promises"

const input = process.env.OPENAPI_INPUT || "openapi/campus.json"
let source
if (/^https?:/.test(input)) {
  const response = await fetch(input)
  if (!response.ok)
    throw new Error(`OpenAPI request failed: ${response.status}`)
  source = await response.text()
} else source = await readFile(input, "utf8")
const schema = JSON.parse(source)
if (
  !schema.openapi?.startsWith("3.") ||
  !Object.keys(schema.paths || {}).length
) {
  throw new Error("Expected a non-empty OpenAPI 3 contract")
}
const staging = await mkdtemp("src/types/.api-")
try {
  await generate({
    input: caseSafeSchema(schema),
    output: staging,
    httpClient: "fetch",
    clientName: "CampusApi",
    useOptions: true,
    useUnionTypes: true,
    indent: "2",
  })
  async function normalizeNewlines(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = `${directory}/${entry.name}`
      if (entry.isDirectory()) await normalizeNewlines(path)
      else if (entry.name.endsWith(".ts")) {
        await writeFile(path, (await readFile(path, "utf8")).trimEnd() + "\n")
      }
    }
  }
  await normalizeNewlines(staging)
  await writeFile("openapi/campus.json", JSON.stringify(schema, null, 2) + "\n")

  await access(`${staging}/CampusApi.ts`)
  await rm("src/types/api", { recursive: true, force: true })
  await rename(staging, "src/types/api")
} finally {
  await rm(staging, { recursive: true, force: true })
}
