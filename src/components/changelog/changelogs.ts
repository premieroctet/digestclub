import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { remark } from 'remark';
import html from 'remark-html';
import { parse as parseYaml } from 'yaml';
import { z } from 'zod';

const CHANGELOGS_DIR = path.join(process.cwd(), 'changelogs');
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

const frontmatterSchema = z.object({
  title: z.string(),
  publishedAt: z.coerce.date(),
  image: z.string().optional(),
  slug: z.string(),
});

export type Changelog = {
  title: string;
  publishedAt: string;
  image?: string;
  slug: string;
  html: string;
};

async function loadChangelog(fileName: string): Promise<Changelog> {
  const file = await readFile(path.join(CHANGELOGS_DIR, fileName), 'utf8');
  const match = file.match(FRONTMATTER);
  if (!match) {
    throw new Error(`Missing frontmatter in changelogs/${fileName}`);
  }
  const { publishedAt, ...frontmatter } = frontmatterSchema.parse(
    parseYaml(match[1])
  );
  const content = file.slice(match[0].length);
  const body = await remark().use(html).process(content);

  return {
    ...frontmatter,
    publishedAt: publishedAt.toISOString(),
    html: String(body),
  };
}

export async function getChangelogs(): Promise<Changelog[]> {
  const fileNames = (await readdir(CHANGELOGS_DIR)).filter((fileName) =>
    fileName.endsWith('.md')
  );
  const changelogs = await Promise.all(fileNames.map(loadChangelog));

  return changelogs.sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  );
}
