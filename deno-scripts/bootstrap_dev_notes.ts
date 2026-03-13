/// <reference lib="deno.ns" />
/// <reference lib="deno.window" />

type Action =
  | { type: "mkdir"; path: string }
  | { type: "create-file"; path: string }
  | { type: "append-line"; path: string; value: string };

const CANONICAL_DIRS = [
  "dev-notes",
  "dev-notes/plans",
  "dev-notes/research",
  "dev-notes/adrds",
  "dev-notes/issues",
  "dev-notes/concepts",
  "dev-notes/private",
  "dev-notes/private/concepts",
  "dev-notes/private/wip",
];

const CANONICAL_FILES = ["dev-notes/private/wip/current.md"];
const GITIGNORE_ENTRY = "dev-notes/private";

function parseArgs(args: string[]) {
  let repoRoot = "";
  let apply = false;
  const allow: string[] = [];

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--repo-root") {
      repoRoot = args[++index] ?? "";
    } else if (arg === "--apply") {
      apply = true;
    } else if (arg === "--allow") {
      allow.push(args[++index] ?? "");
    } else {
      throw new Error(`unknown argument: ${arg}`);
    }
  }

  if (!repoRoot) {
    throw new Error("missing required --repo-root");
  }

  return { repoRoot, apply, allow };
}

async function exists(path: string): Promise<boolean> {
  try {
    await Deno.stat(path);
    return true;
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) {
      return false;
    }
    throw error;
  }
}

async function loadGitignoreLines(path: string): Promise<string[]> {
  if (!(await exists(path))) {
    return [];
  }
  const content = await Deno.readTextFile(path);
  return content.split(/\r?\n/).filter((line) => line.length > 0);
}

async function planActions(repoRoot: string): Promise<Action[]> {
  const actions: Action[] = [];

  for (const relPath of CANONICAL_DIRS) {
    if (!(await exists(`${repoRoot}/${relPath}`))) {
      actions.push({ type: "mkdir", path: relPath });
    }
  }

  for (const relPath of CANONICAL_FILES) {
    if (!(await exists(`${repoRoot}/${relPath}`))) {
      actions.push({ type: "create-file", path: relPath });
    }
  }

  const gitignorePath = `${repoRoot}/.gitignore`;
  const existingLines = await loadGitignoreLines(gitignorePath);
  if (!(await exists(gitignorePath))) {
    actions.push({ type: "create-file", path: ".gitignore" });
  }
  if (!existingLines.includes(GITIGNORE_ENTRY)) {
    actions.push({ type: "append-line", path: ".gitignore", value: GITIGNORE_ENTRY });
  }

  return actions;
}

function printPlan(actions: Action[]) {
  if (actions.length === 0) {
    console.log("No bootstrap actions required.");
    return;
  }

  for (const action of actions) {
    if (action.type === "mkdir") {
      console.log(`PLAN mkdir ${action.path}`);
    } else if (action.type === "create-file") {
      console.log(`PLAN create-file ${action.path}`);
    } else {
      console.log(`PLAN append-line ${action.path} :: ${action.value}`);
    }
  }
}

function ensureAllowed(actions: Action[], allowed: Set<string>) {
  const disallowed = actions
    .map((action) => action.path)
    .filter((path) => !allowed.has(path));
  if (disallowed.length > 0) {
    throw new Error(
      `Refusing to apply unapproved bootstrap actions for:\n${disallowed
        .map((path) => `- ${path}`)
        .join("\n")}\nPass one --allow per confirmed path.`,
    );
  }
}

async function ensureParentDir(path: string) {
  const slash = path.lastIndexOf("/");
  if (slash > 0) {
    await Deno.mkdir(path.slice(0, slash), { recursive: true });
  }
}

async function applyActions(repoRoot: string, actions: Action[]) {
  for (const action of actions) {
    const path = `${repoRoot}/${action.path}`;
    if (action.type === "mkdir") {
      await Deno.mkdir(path, { recursive: true });
      console.log(`APPLIED mkdir ${action.path}`);
    } else if (action.type === "create-file") {
      await ensureParentDir(path);
      if (!(await exists(path))) {
        await Deno.writeTextFile(path, "");
      }
      console.log(`APPLIED create-file ${action.path}`);
    } else {
      let content = "";
      if (await exists(path)) {
        content = await Deno.readTextFile(path);
      } else {
        await ensureParentDir(path);
      }
      const lines = content.length === 0 ? [] : content.split(/\r?\n/).filter((line) => line.length > 0);
      if (!lines.includes(action.value)) {
        const prefix = content.length > 0 && !content.endsWith("\n") ? "\n" : "";
        await Deno.writeTextFile(path, `${content}${prefix}${action.value}\n`);
      }
      console.log(`APPLIED append-line ${action.path} :: ${action.value}`);
    }
  }
}

async function main() {
  const { repoRoot, apply, allow } = parseArgs(Deno.args);
  const actions = await planActions(repoRoot);

  if (!apply) {
    printPlan(actions);
    return;
  }

  if (actions.length === 0) {
    console.log("No bootstrap actions required.");
    return;
  }

  if (allow.length === 0) {
    console.error("Refusing to apply without at least one --allow path.");
    Deno.exit(1);
  }

  ensureAllowed(actions, new Set(allow));
  await applyActions(repoRoot, actions);
}

if (import.meta.main) {
  try {
    await main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    Deno.exit(1);
  }
}
