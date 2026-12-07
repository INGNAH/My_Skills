import fs from 'node:fs';

export interface RepoMeta {
  owner: string;
  name: string;
  avatar?: string;
  stars?: number;
  forks?: number;
  license?: string | null;
  createdAt?: string;
  pushedAt?: string;
  syncedAt?: string;
}

const REPOS_CACHE_FILE = '.cache/repos.json';

export function getRepoMap(): Record<string, RepoMeta> {
  if (!fs.existsSync(REPOS_CACHE_FILE)) return {};
  try {
    const raw = fs.readFileSync(REPOS_CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, RepoMeta>) : {};
  } catch {
    return {};
  }
}

export function getRepoMeta(slug: string): RepoMeta | undefined {
  const repos = getRepoMap();
  return repos[slug];
}

export function formatRepoCount(value?: number): string {
  return typeof value === 'number' && Number.isFinite(value)
    ? value.toLocaleString('en-US')
    : '0';
}

export function formatCnDate(iso?: string): string {
  if (!iso) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso.trim());
  if (!match) return '';
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!year || !month || !day) return '';
  return `${year}年${month}月${day}日`;
}

export function isGitHubUrl(url: string): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return host === 'github.com' || host === 'www.github.com';
  } catch {
    return false;
  }
}
