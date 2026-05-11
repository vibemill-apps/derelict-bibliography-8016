// Core logic: parse a git diff and produce a conventional commit message.
// This is a heuristic-based generator — it's not perfect, but it's fun.

import { commitTypes } from "./data";

/**
 * Generate a commit message from a raw git diff string.
 * Returns a string like "feat: add login functionality"
 */
export function generateCommitMessage(diff: string): string {
  if (!diff || diff.trim().length === 0) {
    throw new Error("Empty diff");
  }

  // Detect the type of change based on diff content patterns
  const type = detectType(diff);

  // Extract a short description from the diff
  const description = extractDescription(diff);

  // Build the conventional commit string
  const message = `${type}: ${description}`;

  return message;
}

function detectType(diff: string): string {
  // Look for patterns in the diff to guess the conventional commit type

  // Check for test files
  if (/\btest\b/i.test(diff) && /\bspec\b/i.test(diff)) {
    return "test";
  }

  // Check for documentation
  if (/\bdocs?\b/i.test(diff) && /\.(md|txt|rst)/i.test(diff)) {
    return "docs";
  }

  // Check for CI config
  if (/\bci\b/i.test(diff) && /\.(yml|yaml)/i.test(diff) && /github|circle|travis/i.test(diff)) {
    return "ci";
  }

  // Check for build/deps
  if (/package\.json/i.test(diff) || /yarn\.lock/i.test(diff) || /pnpm-lock/i.test(diff)) {
    return "chore";
  }

  // Check for performance-related changes
  if (/perf/i.test(diff) && /optimize|fast|slow|latency/i.test(diff)) {
    return "perf";
  }

  // Check for refactoring patterns
  if (/extract|rename|move|inline|extract/i.test(diff) && !/fix|bug/i.test(diff)) {
    return "refactor";
  }

  // Check for style-only changes
  if (/format|prettier|eslint|whitespace|indent/i.test(diff)) {
    return "style";
  }

  // Check for bug fixes
  if (/fix|bug|error|crash|incorrect|wrong/i.test(diff)) {
    return "fix";
  }

  // Default to feat if new functions/features are added
  if (/^\+.*(function|class|interface|type|const|let|var|async)/im.test(diff)) {
    return "feat";
  }

  // Fallback
  return "chore";
}

function extractDescription(diff: string): string {
  // Heuristic: look at the first file that has changes and extract a meaningful name
  const lines = diff.split("\n");
  let filePath = "";

  for (const line of lines) {
    const match = line.match(/^\+\+\+ b\/(.+)$/);
    if (match) {
      filePath = match[1];
      break;
    }
  }

  if (!filePath) {
    // Fallback: try to find any file mention
    for (const line of lines) {
      const match = line.match(/^diff --git a\/(.+?) b\//);
      if (match) {
        filePath = match[1];
        break;
      }
    }
  }

  if (!filePath) {
    return "update code";
  }

  // Remove extension and split by path separators
  const name = filePath.replace(/\.[^.]+$/, "").split("/").pop() || filePath;

  // Convert camelCase or snake_case to words
  const readable = name
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/-/g, " ")
    .toLowerCase()
    .trim();

  // Try to be more specific: look for added functions
  const addedFunc = findAddedFunction(lines);
  if (addedFunc) {
    return `${readable}: ${addedFunc}`;
  }

  return `update ${readable}`;
}

function findAddedFunction(lines: string[]): string | null {
  for (const line of lines) {
    const match = line.match(/^\+\s*(export\s+)?(async\s+)?function\s+(\w+)/);
    if (match) {
      return match[3];
    }
    // Also detect arrow functions assigned to const
    const arrowMatch = line.match(/^\+\s*(export\s+)?const\s+(\w+)\s*=\s*(async\s*)?\(/);
    if (arrowMatch) {
      return arrowMatch[2];
    }
  }
  return null;
}
