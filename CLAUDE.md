# CLAUDE.md — Innowave Frontend

> **Last updated**: 2026-03-09
> **Changelog**: Added video provider switchover architecture, MinIO env vars, avatar upload pattern, theme/style conventions

---

## Project Overview

**Innowave** is a comprehensive web platform for startups: LMS (Learning Management System), Mentor Matching, AI Virtual Assistant, Startup Programs, Network Building, and Investor Connections.

---

## Tech Stack

| Layer            | Technology                                           |
| ---------------- | ---------------------------------------------------- |
| Framework        | Next.js 15 (App Router, Turbopack)                   |
| Language         | TypeScript 5 (strict mode)                           |
| Runtime          | Bun (preferred), Node.js 18+                         |
| UI Library       | Mantine 8.3                                          |
| Styling          | CSS Modules + PostCSS (postcss-preset-mantine)       |
| Client State     | Zustand 5                                            |
| Server State     | TanStack React Query 5                               |
| Backend/DB       | Supabase (PostgreSQL + Auth + Realtime)              |
| i18n             | Lingui 5 (en, vi)                                    |
| Video            | Mux + MinIO (dual-provider, switching via DB config) |
| AI               | OpenAI                                               |
| HTTP Client      | ky                                                   |
| Icons            | @tabler/icons-react, lucide-react                    |
| Rich Text        | TipTap                                               |
| Animations       | Motion (Framer Motion)                               |
| Date/Time        | dayjs, moment                                        |
| Linter/Formatter | Biome                                                |
| Git Hooks        | Lefthook                                             |
| Commit Lint      | Commitlint (Conventional Commits)                    |
| Deployment       | Vercel                                               |

---

## Common Commands

```bash
# Development
bun dev              # Start dev server with Turbopack

# Build
bun run build        # Extract i18n + compile + next build

# Linting / Formatting (Biome)
bunx biome check .
bunx biome check --write .

# i18n
bun run extract      # Extract translation strings (lingui extract --clean)
bun run compile      # Compile translations to TypeScript (lingui compile --typescript)

# Install dependencies
bun install
```

---

## Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── [locale]/           # Localized pages (en, vi)
│   │   └── layout.tsx      # Root layout (auth + providers)
│   ├── actions/            # Server Actions
│   └── api/                # API Routes
│       ├── mux/            # Legacy Mux routes (upload webhook)
│       └── video/          # Unified video routes (NEW)
│           ├── upload/     # POST — unified upload entry point
│           ├── complete/   # POST — MinIO finalization
│           └── reset/      # POST — deactivate source on replace
├── components/             # React components
│   ├── App/                # Feature-specific components
│   ├── Auth/
│   ├── Cart/
│   ├── Form/
│   ├── Header/
│   ├── Modal/
│   └── ...
├── data/                   # Static data & constants
├── fonts/                  # Custom font files
├── hooks/                  # Global custom hooks
├── i18n/                   # i18n config and helpers
├── lib/                    # Shared utilities & constants
├── locales/                # Translation JSON (en/, vi/)
├── mocks/                  # Mock data for development
├── mux/                    # Mux video integration utilities (legacy)
├── providers/              # React Context providers (root composition)
├── queries/                # React Query query functions (Supabase calls)
├── stores/                 # Zustand stores (domain-based)
├── theme/                  # Mantine theme + globals.css
├── types/                  # Shared TypeScript types
├── utils/                  # Utility functions
└── middleware.ts            # Locale routing + auth guard
```

---

## Naming Conventions

| Item                  | Convention                      | Example                              |
| --------------------- | ------------------------------- | ------------------------------------ |
| Component files       | PascalCase                      | `CourseLearning.tsx`                 |
| Component dirs        | PascalCase                      | `components/Modal/`                  |
| Utility/query files   | camelCase                       | `coursePreview.ts`                   |
| Store/hooks dirs      | kebab-case                      | `stores/course-lessons/`             |
| Variables / functions | camelCase                       | `currentLesson`, `playLesson`        |
| Types / Interfaces    | PascalCase, `I` prefix          | `ICoursePreview`, `IModalStore`      |
| Constants (enums)     | PascalCase enum, SCREAMING keys | `ModalType.LEAVE_RATING_STEP1`       |
| CSS Modules           | `ComponentName.module.css`      | `VideoPlayer.module.css`             |
| Custom hooks          | `use` prefix                    | `useGetListCourses`, `useNavigation` |

---

## Patterns & Architecture

### Import Aliases

All src imports use the `@/` alias (maps to `./src/`):

```typescript
import { createDBClient } from "@/lib/supabase/client"
import { useModalStore } from "@/stores/modal/ModalProvider"
import { getAllCoursesByMentorID } from "@/queries/courses"
```

### Component Pattern

```typescript
"use client" // Required for client components

interface MyComponentProps {
  // ...
}

export const MyComponent: React.FC<MyComponentProps> = ({ prop }) => {
  // hooks at top, logic, then JSX
}
```

### Zustand Store Pattern

Stores live in `src/stores/<domain>/`. Each store is typically wrapped in a Context Provider for instance isolation:

```typescript
// stores/modal/index.ts — create store factory
export const createModalStore = (initState) =>
  createStore<IModalStore>()((set) => ({ ...initState, actions: { ... } }))

// stores/modal/ModalProvider.tsx — context wrapper
export const ModalProvider = ({ children }) => { ... }
export const useModalStore = <T>(selector: (store: IModalStore) => T): T => { ... }
```

Use `useShallow` for object selectors to avoid unnecessary re-renders.

### React Query Pattern

Query **functions** live in `src/queries/*.ts` (pure async Supabase calls).
Query **hooks** live in `src/stores/<domain>/hooks/useGetXXX.ts`:

```typescript
// queries/course-listing.ts
export const getPublishedCourses = async (client: TypedDbClient) => {
  return client.from("courses").select(`...`).eq("status", "published")
}

// stores/course/hooks/useGetListCourses.ts
export const useGetListCourses = (userId: string) => {
  const client = createDBClient()
  return useQuery({
    queryKey: ["courses", userId],
    queryFn: async () => (await getAllCoursesByMentorID(client, userId)).data,
    enabled: !!userId,
  })
}
```

### Provider Composition

`src/providers/index.tsx` nests all providers in order:

```
I18nProvider → ThemeProvider → QueryProvider → AuthProviders → RolesProvider → StoreProviders
```

### Internationalization

- Locales: `en` (default), `vi`
- Translation macros from `@lingui/macro`: `t`, `Trans`, `msg`
- After adding new strings: `bun run extract` then `bun run compile`
- All user-facing strings must be wrapped in Lingui macros

### Routing & Middleware

- All pages are under `src/app/[locale]/`
- `src/middleware.ts` handles: locale detection, Supabase session refresh, auth guard, role-based redirects
- Public routes: `/mentor/booking`, `/launchpad`, `/become-mentor`, `/auth/*`
- Protected routes require authenticated Supabase session

### Supabase Usage

```typescript
import { createDBClient } from "@/lib/supabase/client" // client-side
import { createDBServer } from "@/lib/supabase/server" // server-side / RSC
```

Use `.overrideTypes<T[]>()` for typed responses. Always `.throwOnError()` at the end of query chains.

---

## Video Provider Architecture (Dual-Provider)

> Implemented ~2026-03-01. Mux đang được phase out dần, MinIO + FFmpeg là hướng dài hạn.

### Cơ chế switch provider

Active provider được đọc từ `configs` table trong DB (key: `video_provider_active`, value: `mux` | `minio`), **không phải env var**. API route đọc config này mỗi request để route đến đúng provider.

### API Routes (`src/app/api/video/`)

| Route                 | Method | Mô tả                                                                                     |
| --------------------- | ------ | ----------------------------------------------------------------------------------------- |
| `/api/video/upload`   | POST   | Unified entry point — đọc active provider từ DB config, route sang Mux hoặc MinIO handler |
| `/api/video/complete` | POST   | MinIO only — finalize sau khi browser upload xong                                         |
| `/api/video/reset`    | POST   | Deactivate source record hiện tại khi mentor replace video                                |
| `/api/mux/upload`     | POST   | Legacy — vẫn còn nhưng nên dùng `/api/video/upload` thay thế                              |

### Hooks liên quan

| Hook                     | Mô tả                                                                    |
| ------------------------ | ------------------------------------------------------------------------ |
| `useUploadToMinIO`       | XHR-based upload với progress tracking (không dùng fetch để có progress) |
| `useCompleteVideoUpload` | Gọi `/api/video/complete` sau khi MinIO upload xong                      |
| `useVideoStatus`         | Poll trạng thái video — handle cả Mux (`mux_asset_id`) và MinIO          |

### VideoPlayer component

Dual-provider: kiểm tra `video_provider` field → render `<MuxPlayer>` hoặc native `<video>` với URL từ MinIO.

### Lưu ý quan trọng

- `course_lessons` **không còn** chứa `mux_asset_id`, `mux_playback_id`, `duration_seconds` — đã chuyển sang bảng `lesson_video_sources`
- Query cũ nào reference các cột này sẽ **runtime error** — phải check trước khi dùng lại
- MinIO cần CORS config đúng trong Docker Compose: `MINIO_API_CORS_ALLOW_ORIGIN`

---

## Avatar Upload Pattern

> Refactored ~2026-02-28. Thay timestamp-based filename bằng fixed filename + upsert.

**Pattern cũ (tránh)**: `avatar_1234567890.jpg` → tạo orphaned files mỗi lần update

**Pattern mới**:

1. Upload với fixed filename: `avatars/{userId}/avatar.{ext}`
2. Upsert file (overwrite nếu đã tồn tại)
3. Lưu URL vào DB **kèm timestamp query param** để bust cache: `?t=1234567890`

```typescript
// Cache-busting khi lưu URL vào DB
const urlWithCacheBust = `${publicUrl}?t=${Date.now()}`
await updateUserProfile({ avatar_url: urlWithCacheBust })
```

Lý do: static URL không trigger browser cache invalidation khi file thay đổi — thêm timestamp là cách đáng tin cậy nhất.

---

## Theme & Style Conventions

> Ongoing refinement từ 2026-03-07.

### Theme files

```
src/theme/
├── theme.ts          — createTheme(), primaryShade, colors
├── colors.ts         — baseGreen, secondary, appDark palettes
├── components.tsx    — Button, Card, Tooltip defaults
├── globals.css       — CSS imports + root CSS variables
└── fonts.ts          — Poppins, Roboto
```

### CSS Variables chuẩn (globals.css)

```css
:root {
  --card-shadow:
    0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.07);
  --card-border: 1px solid #e5e7eb;
}
```

### Nguyên tắc khi style

- Ưu tiên `defaultProps` và `styles` trong `createTheme()` — ảnh hưởng toàn app
- CSS Modules cho component-specific styles
- Không dùng inline style trừ khi bắt buộc
- Không dùng `!important`
- Mantine `shadow-xs` quá nhẹ — dùng `--card-shadow` custom thay thế

### Quy trình style refinement

1. Paste screenshot + file CSS/component liên quan vào Claude.ai
2. Phân tích selector/line cụ thể cần sửa
3. Viết prompt rõ cho Claude Code (file path + thay đổi cụ thể)
4. Paste screenshot sau khi sửa → review tiếp

---

## Code Style (Biome Config)

- Indent: **2 spaces**
- Line width: **80 chars**
- Quotes: **single quotes** in JS/TS
- Trailing commas: **always**
- Arrow function params: **always parentheses**
- `noUnusedVariables`: error — prefix intentionally unused with `_`
- `useConst`: warn — prefer `const` over `let`

---

## Commit Convention

Uses **Conventional Commits** (enforced by commitlint + lefthook):

```
feat: add mentor booking flow
fix: correct date format in notification
chore: update dependencies
refactor: extract course card to separate component
```

Types: `feat`, `fix`, `chore`, `refactor`, `docs`, `test`, `style`, `ci`

---

## Key Files

| File                                | Purpose                                                 |
| ----------------------------------- | ------------------------------------------------------- |
| `src/app/[locale]/layout.tsx`       | Root layout — auth, providers, fonts, metadata          |
| `src/middleware.ts`                 | Locale routing + auth guard                             |
| `src/providers/index.tsx`           | Root provider composition                               |
| `src/theme/globals.css`             | Global CSS reset + Mantine overrides + CSS variables    |
| `src/i18n/i18n-config.ts`           | Locale list and default locale                          |
| `src/queries/client/queryClient.ts` | React Query client config                               |
| `src/app/api/video/upload/route.ts` | Unified video upload entry point (NEW)                  |
| `next.config.ts`                    | Next.js config (Turbopack, i18n loader, React Compiler) |
| `biome.json`                        | Linter/formatter config                                 |
| `lingui.config.ts`                  | i18n extraction/compilation config                      |
| `lefthook.yml`                      | Git hooks (pre-commit, commit-msg)                      |

---

## Rules

- KHÔNG tự ý thay đổi Provider composition order
- KHÔNG dùng fetch trực tiếp, phải qua React Query
- KHÔNG bỏ qua Lingui macro cho user-facing strings
- KHÔNG sửa database.types.ts tay
- Sau khi thêm string mới: chạy `bun run extract` rồi `bun run compile`
- KHÔNG tự động push git hay deploy
- KHÔNG query `course_lessons.mux_asset_id` hay `mux_playback_id` — các cột này đã xóa, dùng `lesson_video_sources` thay thế

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `MUX_TOKEN_ID` / `MUX_TOKEN_SECRET` — Mux API credentials
- `MINIO_ENDPOINT` — MinIO server URL (e.g. `https://storage.traefik.me`)
- `MINIO_ACCESS_KEY` / `MINIO_SECRET_KEY` — MinIO credentials (request từ company team)
- `MINIO_BUCKET` — bucket name (`supa-storage-bucket`)
- `OPENAI_API_KEY`
