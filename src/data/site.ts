export const SITE_CONFIG = {
  title: '我的 Skill 手账',
  subtitle: 'AI 技能便利贴收藏夹',
  description: '米白点阵纸上的个人 AI Skill 手账收藏夹',
  repoUrl: 'https://github.com/INGNAH/My_Skills',
  /** 分享给他人预览时可设为 false 隐藏「＋ 新增 Skill / 待收录清单」入口 */
  showAddSkillButton: true,
} as const;

/** 为静态资源（如 /covers/xxx.png）补齐 Astro base 前缀 */
export function withBase(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = assetPath.replace(/^\/+/, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** 为站内页面路由补齐 base 前缀与尾部斜杠，兼容 GitHub Pages 目录索引 */
export function pageUrl(route = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = route.replace(/^\/+|\/+$/g, '');
  return clean ? `${base}/${clean}/` : `${base}/`;
}
