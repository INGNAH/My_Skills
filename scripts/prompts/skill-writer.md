核对原始链接、README 和对应子目录的 SKILL.md。优先采用用户指定的分类和重点。资料不足时标明待核实项并询问用户。

保持 name、slug、link、addedAt（YYYY-MM-DD）、category、summary 完整。分类沿用 src/data/categories.ts。摘要用不超过 60 字写清输入和产物。选填 tools、install，仅摘录已核实的安装命令。保留用户的 installed、rating。仓库动态字段仅放缓存，禁止写入 Markdown。新条目设 draft: true。

中文标题与相邻英文单词之间留一个半角空格，保留品牌的官方拼写。正文用中文写清用途与适合场景、具体操作、可替换素材的示例提示词和一项实际限制。区分项目能力和使用建议。保留原有心得，避免编造体验。

## 来自收录队列的条目

按 `.cache/queue-report.json` 中的待撰写清单读取对应文件。`userHint` 中的名称作参考。必须采用用户指定的 `userHint.category`。若分类为「其他」，可在回复中建议更合适的已有分类，不得擅自改写。`userHint.note` 是用户备注，用来决定正文重点，不原样照抄到页面。GitHub 条目的事实以 README 为准，普通网页条目以核对过的原页面为准。沿用报告中的 slug、链接和添加日期，新条目一律设为 `draft: true`。
