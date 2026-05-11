// Example diffs for demonstration / quick-fill.
// These are realistic snippets that produce varied commit types.

export interface Example {
  label: string;
  diff: string;
}

export const examples: Example[] = [
  {
    label: "feat: add login",
    diff: `diff --git a/src/auth.ts b/src/auth.ts
index abc123..def456 100644
--- a/src/auth.ts
+++ b/src/auth.ts
@@ -10,6 +10,16 @@ export function validateSession(token: string): boolean {
   // existing logic
 }
 
+export async function loginUser(email: string, password: string): Promise<User> {
+  const user = await db.users.findOne({ email });
+  if (!user) throw new Error("User not found");
+  const valid = await bcrypt.compare(password, user.passwordHash);
+  if (!valid) throw new Error("Invalid password");
+  return user;
+}
+
+export async function logoutUser(sessionId: string): Promise<void> {
+  await db.sessions.deleteOne({ id: sessionId });
+}
+
 // existing code continues`
  },
  {
    label: "fix: correct date parsing",
    diff: `diff --git a/src/utils/date.ts b/src/utils/date.ts
index 789012..345678 100644
--- a/src/utils/date.ts
+++ b/src/utils/date.ts
@@ -5,7 +5,7 @@ export function parseDate(input: string): Date {
   if (!input) return new Date();
-  const parts = input.split("/");
+  const parts = input.split(/[\\/\\-]/);
   const day = parseInt(parts[0], 10);
   const month = parseInt(parts[1], 10) - 1;
   const year = parseInt(parts[2], 10);`
  },
  {
    label: "refactor: extract helper",
    diff: `diff --git a/src/services/order.ts b/src/services/order.ts
index 111222..333444 100644
--- a/src/services/order.ts
+++ b/src/services/order.ts
@@ -22,15 +22,8 @@ export function calculateTotal(items: Item[]): number {
   let total = 0;
   for (const item of items) {
-    total += item.price * item.quantity;
-    if (item.discount) {
-      total -= item.discount;
-    }
+    total += computeLineTotal(item);
   }
   return total;
 }
 
+function computeLineTotal(item: Item): number {
+  return item.price * item.quantity - (item.discount || 0);
+}`
  },
  {
    label: "chore: update deps",
    diff: `diff --git a/package.json b/package.json
index aabbcc..ddeeff 100644
--- a/package.json
+++ b/package.json
@@ -12,8 +12,8 @@
   "dependencies": {
-    "react": "^18.2.0",
+    "react": "^18.3.0",
-    "lodash": "^4.17.21",
+    "lodash": "^4.17.22",
   }`
  },
];

// Common conventional commit types with descriptions
export const commitTypes: Record<string, string> = {
  feat: "A new feature",
  fix: "A bug fix",
  docs: "Documentation only changes",
  style: "Changes that do not affect the meaning of the code (white-space, formatting, etc)",
  refactor: "A code change that neither fixes a bug nor adds a feature",
  perf: "A code change that improves performance",
  test: "Adding missing tests or correcting existing tests",
  chore: "Changes to the build process or auxiliary tools and libraries such as documentation generation",
  ci: "Changes to CI configuration files and scripts",
  build: "Changes that affect the build system or external dependencies",
};
// adjust
// tweak
