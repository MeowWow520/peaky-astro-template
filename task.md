# Escape From Lily 网站多语言开发交接

> 2026-12-17 本地源码核对。本文是 Work 模式的任务说明；本次交接只创建文档，不实施下列开发。后续以执行时的实际工作区为准。

## 目标与边界

- 项目：Astro 静态站点，`astro.config.mjs` 的 `output` 为 `static`；`wrangler.jsonc` 将 `./dist` 作为 Cloudflare Workers 静态资源目录。正式域名：<https://app.efl.meowwow520.moe>。
- 目标语言与网址：`en-US` 为默认语言，不加前缀；`zh-CN` 使用 `/zh-cn/`；`ja-JP` 使用 `/ja-jp/`；`ko-KR` 使用 `/ko-kr/`。保留现有英文 URL，不按浏览器语言或地区自动重定向。
- 复用已有组件和页面结构，使用 JSON 管理界面翻译。保留网站主题、品牌、原有 URL、外链、版权文字和许可证声明；修改链接前先分清站内页面、页面锚点、静态资源及外部地址。
- README 自动同步暂缓。未经用户明确确认，不执行 Git push 或正式部署；先完成本地实现与验证，再提交可审阅的结果供用户决定。不要覆盖或丢弃当前未提交改动。

## 已核对的本地现状

以下仅说明文件存在及源码内容，不代表构建、页面交互或线上效果已经验收。

| 范围 | 当前观察 |
| --- | --- |
| `src/i18n/config.ts` | 已有四种 locale、展示名称、URL 前缀和方向；默认 `en-US`。上轮报错涉及的 TypeScript 语法现在位于 `.ts` 文件。 |
| `src/i18n/utils.ts` | 已有从 URL 判断语言、移除前缀、生成语言路径的函数；应继续验证根路径、锚点、查询串和不同语言之间的切换。 |
| `src/i18n/translations.ts` 与四份 `src/i18n/locales/{en-US,zh-CN,ja-JP,ko-KR}/common.json` | 文件均存在，提供通用导航、菜单、页脚和提示文字。尚未覆盖首页及博客的实际文案；后续需检查键一致性、缺失值和措辞。 |
| `astro.config.mjs` | 已设置正式 `site`、静态输出、sitemap 集成，以及上述 Astro i18n 语言路径和 `prefixDefaultLocale: false`。 |
| `src/data/site.ts` | 上轮建议的 `getLocalizedNavigation()` 已写入工作区，试图翻译导航与页脚文字并改写站内路径；原始导航和外链配置仍在。应验证映射遗漏、锚点及版权文字。 |
| `src/layouts/BaseLayout.astro`、`src/layouts/PageLayout.astro` | 上轮建议的按 URL 设置 `html lang`、方向、跳转主内容文案、Header/Footer 配置已写入工作区；未验证编译和实际布局。 |
| `src/components/SeoHead.astro` | `og:locale` 已改为从 URL 推导；原有 canonical 和 sitemap 链接仍在，但没有看到 `hreflang` 互链逻辑。 |
| 页面 | `src/pages/` 目前只有英文首页、博客列表、博客文章和 404；尚无其他语言页面路由。首页正文来自 `src/content/home.ts`，博客正文来自 `src/content/blog/` 的 Markdown。 |
| 语言选择器 | 当前 Header 使用 `SiteHeader.astro` 和 React 的 `HeaderNav.tsx`，未看到语言选择器组件或入口。 |
| Git 状态 | `astro.config.mjs`、`site.ts`、两个 Layout、`SeoHead.astro` 有未提交修改；整个 `src/i18n/` 尚未跟踪。交接前没有运行新一轮 `npm run build`，所以上轮 `config.js` 报错是否完全解决、是否有新错误均待验证。 |

## 后续任务

### 1. 构建与布局核对

先查看当前差异并运行 `npm run build`（该脚本包含 `astro check`）；修复实际错误后，检查英文首页、博客和 404 的布局与导航。核对 `getLocalizedNavigation()` 的链接处理、外链和页脚版权。记录验证结果，不把源码存在等同于功能完成。

### 2. 语言选择器：桌面与移动端

在现有 Header 设计中加入四语言切换入口，并覆盖桌面导航和移动端抽屉。切换时优先进入当前页面的对应翻译；若无对应版本，按下文确定的缺失翻译策略回退到明确可用的页面。检查键盘操作、焦点、可访问名称、当前语言标记、抽屉关闭行为和小屏布局。

### 3. 共享首页与语言路由

使用共享页面结构生成 `/`、`/zh-cn/`、`/ja-jp/`、`/ko-kr/`，避免复制四份组件。保持英文首页原有 URL。确认各语言的 `html lang`、导航链接、首页按钮和资源路径正确，站内链接带对应前缀，外链与静态资源不被误改。

### 4. 首页实际文案与导航锚点

翻译 `src/content/home.ts` 驱动的所有可见文字，包括 Hero、功能、FAQ、联系区与按钮；必要时为内容建立分语言 JSON 或等效的可维护结构。保持 `#features`、`#faq` 等现有锚点有效，切换语言后导航应指向对应语言的同名区块。保留品牌、专有名词及真实链接的原意。

### 5. 博客多语言与缺失翻译策略

设计博客列表和文章的语言对应关系、翻译文件组织与稳定 slug。当前仅见 `welcome.md` 一篇源文，不能假定其他语言文章已存在。明确并实施缺失翻译时的行为（例如只展示已翻译文章、跨语言入口回退到原文并标明语言），保证列表、卡片、文章页、日期和分类一致；没有对应内容时不生成虚假的翻译 URL。保留现有英文文章 URL。

### 6. 404

翻译 404 标题、说明和返回按钮；检查 Cloudflare Workers 静态资源的 `not_found_handling` 与语言前缀下的实际行为。404 保持 `noindex`，返回按钮进入合适语言的首页；不要把正常的缺失翻译误报为已存在页面。

### 7. SEO、canonical、hreflang 与 sitemap

逐页核对 title、description、Open Graph 语言、canonical 的绝对 URL、`hreflang` 互链及默认英文的 `x-default`。只为真实存在的语言对应页面声明 alternate；博客缺译页按实际策略处理。检查 sitemap 包含可索引的语言页面，排除 404，不包含不存在或重复的 URL，并保持正式域名一致。

### 8. 本地与部署验证

本地运行完整构建与预览，逐一访问四语言首页、博客列表、可用文章及 404；在桌面和移动端检查切换器、布局、链接、锚点、页面源代码与 sitemap。记录构建命令、结果和未解决问题。正式域名上的验证安排在用户确认部署之后；在确认前只提供本地结果与待部署说明，不自动 push 或部署。

## 验收标准

- `npm run build` 成功，Astro 检查无错误；静态输出生成预期语言路由，原有英文路由仍可用。
- 四语言首页的可见文案、Header/Footer、`html lang` 和关键链接与当前语言一致；桌面、移动端语言切换可用，键盘可操作。
- 首页锚点和原有外链、静态资源、品牌、版权及许可证信息保持正确；没有由前缀处理造成的失效链接。
- 博客只展示实际存在的内容版本，缺失翻译有一致且可理解的回退行为；英文文章旧 URL 保留。
- 各语言 404 行为正确且不索引；SEO canonical、alternate 和 sitemap 与实际可访问页面一致。
- 有本地构建和页面检查记录。Git push、正式部署及部署后验证均由用户确认后再执行；README 自动同步不属于本轮交付。
