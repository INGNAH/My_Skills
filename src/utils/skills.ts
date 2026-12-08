import { getCollection, type CollectionEntry } from 'astro:content';
import { getCategoryMeta, type CategoryMeta } from '../data/categories';

export type SkillEntry = CollectionEntry<'skills'>;

export interface CategoryWithCount extends CategoryMeta {
  count: number;
}

export function getSkillSlug(entry: SkillEntry): string {
  return (entry.data.slug && entry.data.slug.trim()) || entry.id;
}

/** 读取所有非 draft 的技能，按添加日期倒序排列 */
export async function getPublishedSkills(): Promise<SkillEntry[]> {
  const all = await getCollection('skills', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.addedAt.localeCompare(a.data.addedAt));
}

/** 由已发布技能数据自动汇总分类列表与计数（§4） */
export function summarizeCategories(skills: SkillEntry[]): CategoryWithCount[] {
  const counts = new Map<string, number>();
  for (const s of skills) {
    const cat = s.data.category.trim() || '未分类';
    counts.set(cat, (counts.get(cat) || 0) + 1);
  }

  const otherCount = counts.get('其他') ?? 0;
  counts.delete('其他');
  counts.set('其他', otherCount);
  return Array.from(counts.entries()).map(([name, count]) => ({
    ...getCategoryMeta(name),
    count,
  }));
}
