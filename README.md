# Last.fm Wiki Explorer | Last.fm 维基探索器

在 Last.fm 上查找、预览和复制不同语言的音乐人及专辑维基。  
Find, preview, and copy artist and album wikis across languages on Last.fm.

> 希望大家都能跨越语言的樊篱，自由地汲取知识。  
> I hope we can all learn freely, regardless of the languages we speak.

**使用前请知悉**　本脚本完全由 AI 编写。如果你介意这一点，请谨慎决定是否使用。  
**Before you install** — This userscript was written entirely by AI. If you’re uncomfortable with AI-generated code, you may prefer to skip it.


---

## 简介 Introduction

Last.fm 只会显示当前界面语言下的维基内容。然而，即使某种语言的维基尚未编写，其他语言的社区也可能早已提供了丰富的资料。

Last.fm only displays wiki content in your current interface language. However, even when a wiki is missing in one language, other language communities may have already contributed a wealth of information.

**Last.fm Wiki Explorer** 可以帮助你自动查找、预览和复制其他语言的音乐人及专辑维基，无需反复切换网站语言。

**Last.fm Wiki Explorer** helps you automatically discover, preview and copy artist and album wikis in other languages without repeatedly switching the site language.

---

## 功能 Features

- 自动检测其他语言的维基，亦支持手动检测。  
  Automatically checks for wikis in other languages, with manual detection available.

- 将检测结果直接嵌入 Last.fm 页面，点击即可跳转，悬停即可预览。  
  Displays results directly on Last.fm pages. Click to open or hover to preview.

- 支持单独或批量复制维基正文及来源链接。  
  Copy individual or multiple wikis with optional source links.

- 支持简洁模式、详细模式、深色主题及自定义语言优先级。  
  Supports compact and detailed layouts, dark mode and customizable language priorities.

- 支持 12 种维基语言及 13 种操作界面语言。  
  Supports 12 wiki languages and 13 interface languages.

---

## 使用方法 How to Use

1. 安装 [Tampermonkey](https://www.tampermonkey.net/) 等用户脚本管理器，然后安装本脚本。  
   Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/), then install this script.

2. 访问 Last.fm 上的任意音乐人或专辑页面，例如 [John Coltrane](https://www.last.fm/music/John+Coltrane) 或 [A Love Supreme](https://www.last.fm/music/John+Coltrane/A+Love+Supreme)。  
   Visit any artist or album page on Last.fm, such as [John Coltrane](https://www.last.fm/music/John+Coltrane) or [A Love Supreme](https://www.last.fm/music/John+Coltrane/A+Love+Supreme).

3. 如果当前语言没有维基，脚本会自动检测其他语言；如果已有维基，也可以点击「检查其他语言」手动检测。  
   If a wiki is missing in the current language, the script automatically checks other languages. Otherwise, click **Check other languages** to start a manual search.

4. 点击语言名称阅读完整维基，或通过「⋯」菜单使用更多功能及调整设置。  
   Click a language name to read the full wiki, or open the **⋯** menu for additional features and settings.

---

## 支持语言 Supported Languages

English · 简体中文 · 日本語 · Français · Deutsch · Italiano · Español · Português · Polski · Русский · Svenska · Türkçe

脚本界面额外支持繁體中文。  
Traditional Chinese is additionally supported as an interface language.

---

## 注意事项 Notes

- 本脚本查找各语言社区已有的维基，不提供自动翻译。  
  This script finds existing community-written wikis. It does not provide automatic translation.

- 检测结果会在本地缓存。如需获取最新内容，请点击刷新按钮。  
  Results are cached locally. Click the refresh button to retrieve the latest content.

- 网络异常或 Last.fm 的访问限制可能导致部分检测失败，可稍后重试。  
  Network issues or Last.fm rate limits may cause some checks to fail. Please try again later.

---

## 隐私 Privacy

本脚本仅向 Last.fm 发送请求，用户设置及维基缓存均保存在本地，不包含广告、追踪代码或第三方数据收集服务。

This script only sends requests to Last.fm. Preferences and wiki caches are stored locally. No ads, tracking or third-party data collection services are included.

---

## 反馈 Feedback

欢迎通过 GitHub Issues 反馈问题、提出建议或改进翻译。由于本脚本完全由 AI 编写，作者的技术能力有限，可能无法解决所有问题，敬请谅解。

Bug reports, suggestions and translation improvements are welcome via GitHub Issues. As this script was written entirely by AI and my technical experience is limited, I may not be able to resolve every issue. Thank you for your understanding.

---

## License

MIT
