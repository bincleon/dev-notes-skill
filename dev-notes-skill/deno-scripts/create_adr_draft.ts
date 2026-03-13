/// <reference lib="deno.ns" />
/// <reference lib="deno.window" />

const ADR_NAME_PATTERN = /^(?<number>\d{4})-.*-\d{4}-\d{2}-\d{2}-\d{2}-\d{2}\.md$/;
const TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}-\d{2}-\d{2}$/;

function parseArgs(args: string[]) {
  let repoRoot = "";
  let title = "";
  let apply = false;
  let timestamp = "";
  const allow: string[] = [];

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--repo-root") {
      repoRoot = args[++index] ?? "";
    } else if (arg === "--title") {
      title = args[++index] ?? "";
    } else if (arg === "--apply") {
      apply = true;
    } else if (arg === "--allow") {
      allow.push(args[++index] ?? "");
    } else if (arg === "--timestamp") {
      timestamp = args[++index] ?? "";
    } else {
      throw new Error(`unknown argument: ${arg}`);
    }
  }

  if (!repoRoot) {
    throw new Error("missing required --repo-root");
  }
  if (!title.trim()) {
    throw new Error("missing required --title");
  }

  return { repoRoot, title: title.trim(), apply, allow, timestamp };
}

function slugify(value: string) {
  const slug = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "");
  if (!slug) {
    throw new Error("title must contain at least one alphanumeric character");
  }
  return slug;
}

function formatTimestamp(date: Date) {
  const year = String(date.getUTCFullYear());
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hour = String(date.getUTCHours()).padStart(2, "0");
  const minute = String(date.getUTCMinutes()).padStart(2, "0");
  return `${year}-${month}-${day}-${hour}-${minute}`;
}

function parseTimestamp(raw: string) {
  if (!raw) {
    return formatTimestamp(new Date());
  }
  if (!TIMESTAMP_PATTERN.test(raw)) {
    throw new Error(`invalid --timestamp value: ${raw}`);
  }
  return raw;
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

async function nextAdrNumber(adrDir: string) {
  const stat = await statOrNull(adrDir);
  if (!stat?.isDirectory) {
    return 1;
  }

  let highest = 0;
  for await (const entry of Deno.readDir(adrDir)) {
    if (!entry.isFile) {
      continue;
    }
    const match = entry.name.match(ADR_NAME_PATTERN);
    const number = match?.groups?.number ? Number(match.groups.number) : 0;
    if (number > highest) {
      highest = number;
    }
  }
  return highest + 1;
}

async function renderContent(number: number, title: string, dateValue: string) {
  const templateUrl = new URL("../references/adr-template.md", import.meta.url);
  const template = await Deno.readTextFile(templateUrl);
  return template
    .replace("ADR-NNNN", `ADR-${String(number).padStart(4, "0")}`)
    .replace("Title", title)
    .replace("YYYY-MM-DD", dateValue);
}

if (import.meta.main) {
  try {
    const { repoRoot, title, apply, allow, timestamp } = parseArgs(Deno.args);
    const resolvedTimestamp = parseTimestamp(timestamp);
    const adrDir = `${repoRoot}/dev-notes/adrds`;
    const number = await nextAdrNumber(adrDir);
    const filename = `${String(number).padStart(4, "0")}-${slugify(title)}-${resolvedTimestamp}.md`;
    const relativePath = `dev-notes/adrds/${filename}`;
    const content = await renderContent(number, title, resolvedTimestamp.slice(0, 10));

    console.log(`PATH ${relativePath}`);
    console.log("---");
    console.log(content.endsWith("\n") ? content.slice(0, -1) : content);

    if (!apply) {
      Deno.exit(0);
    }

    if (!new Set(allow).has(relativePath)) {
      console.error(
        `Refusing to create unapproved ADR draft: ${relativePath}\nPass --allow with the exact relative path after user confirmation.`,
      );
      Deno.exit(1);
    }

    await Deno.mkdir(adrDir, { recursive: true });
    const fullPath = `${repoRoot}/${relativePath}`;
    if (await statOrNull(fullPath)) {
      console.error(`Refusing to overwrite existing file: ${relativePath}`);
      Deno.exit(1);
    }
    await Deno.writeTextFile(fullPath, content);
    console.log(`CREATED ${relativePath}`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    Deno.exit(1);
  }
}
