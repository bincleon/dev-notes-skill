/// <reference lib="deno.ns" />
/// <reference lib="deno.window" />

const EXPECTED_TOP_LEVEL = new Set([
  "plans",
  "research",
  "adrds",
  "issues",
  "concepts",
  "private",
]);

const EXPECTED_PRIVATE = new Set(["concepts", "wip"]);
const KEBAB_FILE_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]+$/;
const THINKBALL_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*\.think\.md$/;
const WIP_EOS_PATTERN = /^eos-\d{4}-\d{2}-\d{2}-\d{2}-\d{2}\.md$/;
const WIP_TASK_DIR_PATTERN = /^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ADR_PATTERN =
  /^\d{4}-[a-z0-9]+(?:-[a-z0-9]+)*-\d{4}-\d{2}-\d{2}-\d{2}-\d{2}\.md$/;

function parseArgs(args: string[]) {
  let repoRoot = "";
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--repo-root") {
      repoRoot = args[++index] ?? "";
    } else {
      throw new Error(`unknown argument: ${arg}`);
    }
  }
  if (!repoRoot) {
    throw new Error("missing required --repo-root");
  }
  return { repoRoot };
}

async function statOrNull(path: string) {
  try {
    return await Deno.stat(path);
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) {
      return null;
    }
    throw error;
  }
}

function printLine(kind: string, detail: string) {
  console.log(`${kind} ${detail}`);
}

function isValidFilename(name: string) {
  return name === "current.md" || WIP_EOS_PATTERN.test(name) ||
    THINKBALL_PATTERN.test(name) ||
    KEBAB_FILE_PATTERN.test(name);
}

async function listDir(path: string) {
  const entries = [];
  for await (const entry of Deno.readDir(path)) {
    entries.push(entry);
  }
  entries.sort((left, right) => left.name.localeCompare(right.name));
  return entries;
}

async function auditFilenames(path: string, prefix: string): Promise<void> {
  for (const entry of await listDir(path)) {
    const relPath = `${prefix}/${entry.name}`;
    const fullPath = `${path}/${entry.name}`;
    if (entry.isDirectory) {
      if (
        prefix === "dev-notes/private/wip" &&
        !WIP_TASK_DIR_PATTERN.test(entry.name)
      ) {
        printLine(
          "NOTICE",
          `wip dir should match YYYY-MM-DD-slug or use canonical filenames like current.md at root: ${relPath}`,
        );
      }
      await auditFilenames(fullPath, relPath);
      continue;
    }
    if (prefix === "dev-notes/adrds") {
      if (!ADR_PATTERN.test(entry.name)) {
        printLine(
          "NOTICE",
          `ADR filename should match NNNN-explicit-kebab-case-title-YYYY-MM-DD-HH-MM.md: ${relPath}`,
        );
      }
      continue;
    }
    if (!isValidFilename(entry.name)) {
      printLine(
        "NOTICE",
        `filename should be lowercase kebab-case: ${relPath}`,
      );
    }
  }
}

async function audit(repoRoot: string) {
  const devNotes = `${repoRoot}/dev-notes`;
  const gitignore = `${repoRoot}/.gitignore`;

  const devNotesStat = await statOrNull(devNotes);
  if (!devNotesStat) {
    printLine("MISSING", "dev-notes/");
    return;
  }
  if (!devNotesStat.isDirectory) {
    printLine("INVALID", "dev-notes exists but is not a directory");
    return;
  }

  for (const name of [...EXPECTED_TOP_LEVEL].sort()) {
    if (!(await statOrNull(`${devNotes}/${name}`))) {
      printLine("MISSING", `dev-notes/${name}`);
    }
  }

  for (const entry of await listDir(devNotes)) {
    if (!EXPECTED_TOP_LEVEL.has(entry.name)) {
      printLine("UNEXPECTED", `dev-notes/${entry.name}`);
    }
  }

  const privateDir = `${devNotes}/private`;
  const privateStat = await statOrNull(privateDir);
  if (privateStat?.isDirectory) {
    for (const name of [...EXPECTED_PRIVATE].sort()) {
      if (!(await statOrNull(`${privateDir}/${name}`))) {
        printLine("MISSING", `dev-notes/private/${name}`);
      }
    }
  }

  const wipDir = `${privateDir}/wip`;
  const wipStat = await statOrNull(wipDir);
  if (wipStat?.isDirectory) {
    if (!(await statOrNull(`${wipDir}/current.md`))) {
      printLine("NOTICE", "dev-notes/private/wip/current.md is missing");
    }
  }

  const gitignoreStat = await statOrNull(gitignore);
  if (!gitignoreStat) {
    printLine("NOTICE", ".gitignore is missing");
  } else {
    const lines = (await Deno.readTextFile(gitignore)).split(/\r?\n/);
    if (!lines.includes("dev-notes/private")) {
      printLine("NOTICE", ".gitignore is missing dev-notes/private");
    }
  }

  await auditFilenames(devNotes, "dev-notes");
}

if (import.meta.main) {
  try {
    const { repoRoot } = parseArgs(Deno.args);
    await audit(repoRoot);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    Deno.exit(1);
  }
}
