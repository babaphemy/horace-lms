/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS is required for the TypeScript loader and isolated NextAuth mock. */
const fs = require("node:fs")
const ts = require("typescript")
const assert = require("node:assert/strict")
const { test } = require("node:test")

// Run the actual generated TypeScript and adapter without adding a test runtime.
require.extensions[".ts"] = (module, filename) => {
  const result = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
    fileName: filename,
  })
  module._compile(result.outputText, filename)
}
const {
  createCampusClient,
  campusBaseUrl,
} = require("../../src/lib/api/config.ts")
const { browserAccessToken } = require("../../src/lib/api/runtime.ts")
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  })
async function withFetch(mock, work) {
  const original = global.fetch
  global.fetch = mock
  try {
    await work()
  } finally {
    global.fetch = original
  }
}

test("normalizes existing API-prefix settings without duplicating /api/v1", () => {
  assert.equal(
    campusBaseUrl("http://localhost:5071/api/v1/"),
    "http://localhost:5071"
  )
  assert.equal(
    campusBaseUrl("https://example.test/backend/api/v1"),
    "https://example.test/backend"
  )
})
test("named service encodes paths, refreshes bearer tokens and includes cookies", async () => {
  let token = "first-test-token"
  const requests = []
  const client = createCampusClient({
    baseUrl: "http://localhost:5071/api/v1/",
    getToken: () => token,
  })
  await withFetch(
    async (url, init) => {
      requests.push(new Request(url, init))
      return json({ slug: "security" })
    },
    async () => {
      const result = await client.careerTrackCatalog.detail({
        slug: "security/cloud",
      })
      assert.equal(result.slug, "security")
      token = "refreshed-test-token"
      await client.careerTrackCatalog.detail({ slug: "security" })
    }
  )
  assert.equal(
    requests[0].url,
    "http://localhost:5071/api/v1/tracks/security%2Fcloud"
  )
  assert.equal(
    requests[0].headers.get("Authorization"),
    "Bearer first-test-token"
  )
  assert.equal(
    requests[1].headers.get("Authorization"),
    "Bearer refreshed-test-token"
  )
  assert.equal(requests[0].credentials, "include")
})
test("server clients keep concurrent users separate", async () => {
  const seen = []
  await withFetch(
    async (_url, init) => {
      seen.push(init.headers.get("Authorization"))
      return json({})
    },
    async () => {
      await Promise.all(
        ["alice", "bob"].map((token) =>
          createCampusClient({
            baseUrl: "http://localhost:5071",
            getToken: () => token,
          }).careerTrackCatalog.detail({ slug: "security" })
        )
      )
    }
  )
  assert.deepEqual(seen.sort(), ["Bearer alice", "Bearer bob"])
})
test("generated services throw typed errors for authorization failures", async () => {
  const client = createCampusClient({ baseUrl: "http://localhost:5071" })
  await withFetch(
    async () => json({ message: "Forbidden" }, 403),
    async () => {
      await assert.rejects(
        () => client.careerTrackCatalog.detail({ slug: "security" }),
        (error) => error.status === 403 && error.body.message === "Forbidden"
      )
    }
  )
})
test("browser client refuses server-side session lookup", async () => {
  await assert.rejects(browserAccessToken, /request-scoped/)
})
test("browser auth reads the current NextAuth session on every call", async () => {
  const Module = require("node:module")
  const originalLoad = Module._load
  let token = "browser-first"
  global.window = {}
  Module._load = function (id, ...args) {
    if (id === "next-auth/react")
      return { getSession: async () => ({ accessToken: token }) }
    return originalLoad.call(this, id, ...args)
  }
  try {
    assert.equal(await browserAccessToken(), "browser-first")
    token = "browser-refreshed"
    assert.equal(await browserAccessToken(), "browser-refreshed")
  } finally {
    Module._load = originalLoad
    delete global.window
  }
})

test("schema aliases preserve case-colliding models and their references", async () => {
  const { caseSafeSchema } = await import("../openapi-schema.mjs")
  const original = {
    components: {
      schemas: {
        USBankAccount: {
          type: "object",
          properties: { uppercase: { type: "string" } },
        },
        UsBankAccount: {
          type: "object",
          properties: { mixedcase: { type: "string" } },
        },
        Payment: {
          properties: {
            one: { $ref: "#/components/schemas/USBankAccount" },
            two: { $ref: "#/components/schemas/UsBankAccount" },
          },
        },
      },
    },
  }
  const result = caseSafeSchema(original)
  assert.ok(result.components.schemas.USBankAccount.properties.uppercase)
  assert.ok(result.components.schemas.UsBankAccountModel.properties.mixedcase)
  assert.equal(
    result.components.schemas.Payment.properties.two.$ref,
    "#/components/schemas/UsBankAccountModel"
  )
  assert.equal(
    result.components.schemas.Payment.properties.one.$ref,
    "#/components/schemas/USBankAccount"
  )
  assert.ok(original.components.schemas.UsBankAccount)
  assert.deepEqual(caseSafeSchema(original), result)
})

test("refreshed account and learning-path APIs use the shared authenticated client", async () => {
  const client = createCampusClient({
    baseUrl: "http://localhost:5071/api/v1",
    getToken: () => "current-session-token",
  })
  const requests = []
  await withFetch(
    async (url, init) => {
      requests.push(new Request(url, init))
      return json({})
    },
    async () => {
      await client.learnerAccount.profile()
      await client.learningPathController.modules({ slug: "cloud/aws" })
      await client.learningPathController.configure({
        courseId: "kubernetes",
        requestBody: { moduleIds: ["linux"], labIds: [], version: 0 },
      })
      await client.examCoverageController.get({ slug: "cloud/aws" })
      await client.learnerAccount.photo1({
        formData: { file: new Blob(["image"], { type: "image/png" }) },
      })
    }
  )
  assert.deepEqual(
    requests.map((request) => [request.method, new URL(request.url).pathname]),
    [
      ["GET", "/api/v1/account/profile"],
      ["GET", "/api/v1/tracks/cloud%2Faws/modules"],
      ["PUT", "/api/v1/courses/kubernetes/prerequisites"],
      ["GET", "/api/v1/tracks/cloud%2Faws/exam-mappings"],
      ["POST", "/api/v1/account/profile/photo"],
    ]
  )
  for (const request of requests) {
    assert.equal(
      request.headers.get("Authorization"),
      "Bearer current-session-token"
    )
    assert.equal(request.credentials, "include")
  }
  const upload = await requests[4].formData()
  assert.equal(await upload.get("file").text(), "image")
})
