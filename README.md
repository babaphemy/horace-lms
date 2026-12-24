## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Prettier

- Format all files:

```bash
npm run format
```

- Check formatting:

```bash
npm run lint
```

- Validate code:

```bash
npm run validate
```

- Run the full CI gate locally:

```bash
npm run ci
```

- Build for production:

```bash
npm run build
```

## Generated backend API client

Generated APIs follow the shared project structure:

- `src/types/api/services/`: named services grouped by backend controller.
- `src/types/api/models/`: individual request and response models.
- `src/types/api/core/`: generated HTTP transport and errors.
- `src/lib/api/`: handwritten URL and NextAuth configuration.

```ts
import { campusApi } from "@/lib/api"

const track = await campusApi.careerTrackCatalog.detail({
  slug: "cybersecurity",
})
```

For server requests, create a separate client with the current request's session:

```ts
import { createCampusClient } from "@/lib/api"

const api = createCampusClient({ getToken: () => session?.accessToken })
const track = await api.careerTrackCatalog.detail({ slug: "cybersecurity" })
```

Set `NEXT_PUBLIC_CAMPUS_API_URL` to the backend origin. The existing
`NEXT_PUBLIC_BASEPATH` value is also supported. Generated methods throw `ApiError`
for unsuccessful responses. Services are instance-based to keep server users' tokens
separate; the service/model/core folders use the same generator as chrisema and
horace-campusb.

Run `npm run generate-api` to regenerate from the saved OpenAPI contract. To refresh
from a running backend, use
`OPENAPI_INPUT=http://localhost:5071/v3/api-docs npm run generate-api`.
Generated files must not be edited by hand.

The saved contract was refreshed from campus `main` at `0b07976` on 2026-12-24:
240 paths and 265 operations. It includes accounts/onboarding/profile photos,
public profiles, audit events, learning prerequisites/modules/recommendations,
exam catalogs/track mappings and administrator learning actions. Unmerged
assessment/execution branch APIs are intentionally excluded.

All generated services and models are available through `@/lib/api`. For example:

```ts
const api = createCampusClient({ getToken: () => session?.accessToken })
const profile = await api.learnerAccount.profile()
const modules = await api.learningPathController.modules({ slug: "cloud" })
const coverage = await api.examCoverageController.get({ slug: "cloud" })
```

Use the deployed backend's `/v3/api-docs` for future refreshes after backend
changes are released, then run `npm run generate-api`, `npm run test:api-client`,
`npm run check-types` and `npm run check-lint`. The saved JSON is the source for
generation; adding a backend controller does not update the frontend snapshot
automatically. The existing `/apidocs` page is separately authored documentation;
refreshing this client does not rewrite that page or add frontend screens.
