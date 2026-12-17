import { readFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before running this script.");

const dump = await readFile(new URL("../DB/shelf_db_users.sql", import.meta.url), "utf8");
const insert = dump.match(/INSERT INTO `users` VALUES ([\s\S]*?);/i)?.[1];
if (!insert) throw new Error("Could not find the legacy users data in DB/shelf_db_users.sql.");
const records = [...insert.matchAll(/\((\d+),'((?:[^']|'')*)','((?:[^']|'')*)','(\$2[aby]\$\d+\$[^']+)'\)/g)];
if (!records.length) throw new Error("No bcrypt users were found in the legacy SQL dump.");

const supabase = createClient(url, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
const { data: existingPage, error: listError } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
if (listError) throw listError;
const existingByEmail = new Map(existingPage.users.map((user) => [user.email?.toLowerCase(), user]));
let imported = 0;
let skipped = 0;
for (const [, legacyId, rawName, rawEmail, passwordHash] of records) {
  const name = rawName.replace(/''/g, "'");
  const email = rawEmail.replace(/''/g, "'").trim().toLowerCase();
  let user = existingByEmail.get(email);
  if (user) {
    skipped += 1;
    console.log(`Keeping existing Auth account ${email}`);
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password_hash: passwordHash,
      email_confirm: true,
      user_metadata: { full_name: name, legacy_user_id: legacyId },
    });
    if (error) throw new Error(`Could not import ${email}: ${error.message}`);
    user = data.user;
    existingByEmail.set(email, user);
    imported += 1;
    console.log(`Imported ${email}`);
  }
  const { error: profileError } = await supabase.from("profiles").upsert({
    id: user.id,
    legacy_user_id: Number(legacyId),
    full_name: name,
  }, { onConflict: "id" });
  if (profileError) throw new Error(`Could not link the legacy profile for ${email}: ${profileError.message}`);
}
console.log(`Finished. Imported ${imported}; skipped ${skipped}. Password hashes were passed to Supabase Auth.`);
