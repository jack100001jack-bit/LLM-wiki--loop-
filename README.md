# LLM 論文研究知識庫

本專案是以繁體中文維護的個人 LLM 學術論文研究知識庫，嚴格基於 **Andrej Karpathy 的 LLM Wiki 範式** 構建。

核心特點：**每讀進一篇新論文，代理將知識編譯並擴散至實體、概念、主題與比較頁面，讓知識庫隨時間產生複利累積，問答洞察亦可持續回存。**

## 核心入口

- [Wiki 內容索引](wiki/index.md)：所有論文、概念、實體與主題的分類入口。
- [研究總覽](wiki/overview.md)：研究範圍、架構現狀與收錄進度。
- [代理指引 (AGENTS.md)](AGENTS.md)：LLM 的中文操作規範與 Evidence Protocol。
- [操作日誌](wiki/log.md)：只追加的維護與匯入紀錄流水帳。
- [研究主題地圖](wiki/topics/research-map.md)：預訓練、RL 對齊、推論計算放大等研究主線。
- [開放問題清單](wiki/questions/open-questions.md)：等待實證解答的研究爭議與假說。

## 如何使用

1. **匯入論文**：
   - 提供論文 arXiv 網址、將 PDF 放入 `raw/papers/` 或貼上論文文字。
   - 對代理說：「*請依 AGENTS.md 匯入這篇論文，進行深度萃取並更新相關概念、實體、主題、索引與日誌。*」
2. **查詢與提問**：
   - 「*比較這幾篇論文在後訓練 RL 演算法（PPO vs GRPO）上的計算記憶體開銷？*」
   - 代理基於已收錄實證解答，並標記精確引用。
3. **問答成果回存（Karpathy 複利核心）**：
   - 有長期價值的深度比較與分析，代理將主動提煉回存至 `wiki/syntheses/`。
4. **定期健康檢查（Lint）**：
   - 請代理檢查孤島頁面、高頻未建頁術語、評測矛盾與死鏈。

## 資料目錄架構

```text
AGENTS.md              代理的中文操作規範與學術證據準則
README.md              專案入口導覽
raw/                   不可變的原始證據層 (Source of Truth)
  papers/              論文 PDF 與原稿
  reports/             模型技術報告與系統卡
  articles/            研究實驗室技術文章
  datasets/            評測資料集說明
  references/          知識庫設計規範
wiki/                  編譯與維護的知識層 (Compounding Wiki)
  index.md             內容索引清單
  overview.md          研究總覽
  log.md               操作流水帳日誌
  sources/             單篇論文精讀紀錄
  concepts/            演算法原理、模組與 LaTeX 數學公式
  entities/            模型、資料集與研究機構實體
  topics/              宏觀研究主題與演進地圖
  syntheses/           橫向綜合比較矩陣與問答回存
  questions/           開放爭議、矛盾與未解假說
templates/             六種頁面規範範本
```

可直接使用 Markdown 編輯器或作為 Obsidian 知識庫打開，支援雙向鏈接圖譜網絡（Graph View）與 MathJax / KaTeX 數學公式即時預覽。
