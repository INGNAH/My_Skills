import { hashString, shortHash } from '../utils/hash';

export interface CategoryMeta {
  name: string;
  slug: string;
  icon: string;
  colorVar: string;
}

const MACARON_VARS = ['--m1', '--m2', '--m3', '--m4', '--m5', '--m6'] as const;

/** 已知分类映射（覆盖 Notion 导出现有全部分类 + PLAN 示例分类） */
const CATEGORY_MAP: Record<string, Omit<CategoryMeta, 'name'>> = {
  文档类: { slug: 'docs', icon: 'cat-docs', colorVar: '--m1' },
  视频: { slug: 'video', icon: 'cat-video', colorVar: '--m2' },
  绘图: { slug: 'drawing', icon: 'cat-drawing', colorVar: '--m3' },
  游戏: { slug: 'game', icon: 'cat-game', colorVar: '--m4' },
  网站: { slug: 'web', icon: 'cat-web', colorVar: '--m5' },
  知识: { slug: 'knowledge', icon: 'cat-knowledge', colorVar: '--m6' },
  工具: { slug: 'tools', icon: 'cat-tools', colorVar: '--m2' },
  网页与界面: { slug: 'ui-web', icon: 'cat-ui', colorVar: '--m5' },
  其他: { slug: 'other', icon: 'cat-default', colorVar: '--m6' },
};

export const PRESET_CATEGORIES = Object.keys(CATEGORY_MAP);

const warnedUnconfigured = new Set<string>();

export function getCategoryMeta(categoryName: string): CategoryMeta {
  const clean = categoryName.trim() || '未分类';
  const preset = CATEGORY_MAP[clean];
  if (preset) {
    return { name: clean, ...preset };
  }

  const fallbackSlug = `cat-${shortHash(clean)}`;
  const colorVar = MACARON_VARS[hashString(clean) % MACARON_VARS.length];

  if (!warnedUnconfigured.has(clean)) {
    warnedUnconfigured.add(clean);
    console.warn(
      `[categories] 发现未配置的分类 "${clean}"，已自动生成 slug="${fallbackSlug}"。请在 src/data/categories.ts 中补充英文 slug 与手绘图标映射。`
    );
  }

  return {
    name: clean,
    slug: fallbackSlug,
    icon: 'cat-default',
    colorVar,
  };
}
