import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { ar } from "@payloadcms/translations/languages/ar";
import sharp from "sharp";

import { Users } from "./cms/collections/Users";
import { Members } from "./cms/collections/Members";
import { Media, Files } from "./cms/collections/Media";
import { Projects, Services, Articles, Graduation } from "./cms/collections/Content";
import { Courses, Books, Lessons, Plans, Products, Orders } from "./cms/collections/Commerce";
import { Settings } from "./cms/globals/Settings";
import { Inquiries } from "./cms/collections/Inquiries";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3210",
  secret: process.env.PAYLOAD_SECRET || "",
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " — لوحة توسّم" },
    importMap: { baseDir: path.resolve(dirname) },
  },
  i18n: { supportedLanguages: { ar }, fallbackLanguage: "ar" },
  collections: [Projects, Services, Articles, Graduation, Media, Courses, Lessons, Books, Plans, Products, Files, Orders, Members, Users, Inquiries],
  globals: [Settings],
  // Keep public API responses bounded.
  maxDepth: 3,
  // Large uploads (lesson videos) up to 2 GB; anything bigger goes to a video host.
  upload: { limits: { fileSize: 2 * 1024 * 1024 * 1024 } },
  editor: lexicalEditor(),
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URI || "" } }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
});
