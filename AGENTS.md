# LLM 論文研究 Wiki：代理工作指引

## 目的與核心理念

本知識庫遵循 Andrej Karpathy 的 **LLM Wiki** 範式，是一個由代理逐步編譯、交叉互鏈並持續維護的結構化 Markdown 知識層：
- **知識複利（Compounding Artifact）**：跳脫傳統 RAG 每次查詢從零檢索的困境，每讀入一篇新論文，既有實體、概念、主題與比較矩陣便同步深化。
- **人機協同分工（Human-Agent Collaboration）**：使用者擔任研究總監與策展人（負責挑選來源、提供論文、定調核心方向與決策）；代理擔任研究工程師與知識庫策展人（負責下載原件、精讀速報、深度萃取、交叉串聯、維護索引與記帳）。

每次對話開始時，代理應先讀取本指引、`wiki/index.md`、`wiki/overview.md` 與 `wiki/log.md` 的近期紀錄，切勿無差別載入所有原始檔案。

---

## 核心規則與規範（Core Directives）

1. **語言規範**：
   - 內文一律使用**繁體中文（台灣習慣用語）**撰寫。
   - 關鍵技術術語、模型名稱、指標與論文標題**一律保留英文原文**（例如：Self-Attention、Ablation Study、Loss Function、Social Concern、Bystander Effect、In-Context Learning 等）。
2. **檔案命名規範**：
   - **論文來源頁（`wiki/sources/`）**：嚴格採用**選項 A（簡潔代號 + 簡稱）**格式：
     `AuthorYear-ShortTitle.md`（例如：`Vaswani2017-Transformer.md`、`Agnew2014-SocialConcern.md`、`Chen2021-BystanderBullying.md`）。
   - **技術概念頁（`wiki/concepts/`）**：小寫 kebab-case（例如：`social-concern-theory.md`、`bystander-effect.md`、`self-attention.md`）。
   - **實體檔案頁（`wiki/entities/`）**：小寫 kebab-case 或標準官方名稱（例如：`deepseek-r1.md`、`gsm8k.md`）。
   - **研究主題頁（`wiki/topics/`）**：小寫 kebab-case（例如：`school-bullying.md`、`reasoning-scaling.md`）。
   - **橫向綜合頁（`wiki/syntheses/`）**：`TopicA-vs-TopicB.md` 或 kebab-case。
   - **開放問題頁（`wiki/questions/`）**：小寫 kebab-case。
3. **數學推導與演算法規範**：
   - 必須**保留關鍵數學推導、Loss Function 或演算法虛擬碼**。
   - 公式一律使用標準 LaTeX 語法：行內公式使用 `$ ... $`；獨立展示公式使用分行獨立的 `$$ ... $$`。
4. **原始文獻存放與下載協議**：
   - 如果從對話中提供 PDF 論文，**請放入 `raw/papers/` 裡**。
   - 如果提供像是 arXiv 等論文連結，**請下載 PDF 放入 `raw/papers/` 裡**。
   - 原始原件具備絕對不可變性，作為事實真理（Source of Truth）。

---

## 三層架構（Architecture）

1. **原始來源層（`raw/`）—— 不可變的事實真理（Source of Truth）**
   - `raw/papers/`：學術論文 PDF 原件與官方原稿。
   - `raw/inbox/`：暫存收件匣。
   - `raw/reports/` 與 `raw/articles/`：技術報告與參考文獻。
2. **知識層（`wiki/`）—— 代理全權維護的結構化知識網絡**
   - `wiki/sources/`：單篇文獻精讀紀錄（`AuthorYear-ShortTitle.md`）。
   - `wiki/concepts/`：核心機制、演算法、理論架構與 LaTeX 公式。
   - `wiki/entities/`：模型規格、資料集/量表、樣本母體、研究機構。
   - `wiki/topics/`：宏觀研究領域的時間軸與技術地圖。
   - `wiki/syntheses/`：橫向對比矩陣、機制分歧點與問答精華回存。
   - `wiki/questions/`：未解假說、評測爭端與復現疑點。
3. **系統協定層（`AGENTS.md` 與 `templates/`）—— 代理運作規範與範本**

---

## 學術證據與評測規範（Evidence Protocol）

1. **四級標籤嚴格分流**：
   - **【作者主張】（Authors' Claim）**：原作者明確宣稱的觀點，附原文章節或頁碼。
   - **【消融佐證/實證數據】（Empirical / Ablation Evidence）**：有具體消融實驗或統計檢定數據（如 $p$ 值、效應值、樣本數 $N$、Pass@k）支持的結論。
   - **【第三方復現】（Third-party Reproduction）**：獨立研究團隊的復現或評測反饋。
   - **【代理推論】（Agent Conjecture）**：代理根據現有文獻歸納之分析推論，明確標明未經原文直接證實。
2. **研究條件嚴密記錄**：
   - 教育與社會科學研究：記錄研究設計（對照實驗/問卷調查/質性訪談）、樣本規模 $N$、研究對象特徵、測量工具/量表與統計顯著性。
   - 計算與模型研究：記錄 Few-shot 數、提示詞模板、採樣溫度、推論計算預算與測試集切分。缺乏者一律標記為「未報告」。
3. **矛盾與衝突處理**：
   - 當新論文提出與舊文獻相反結論時，**嚴禁靜默覆蓋**。必須並列兩者主張、年份、樣本或評測條件差異，並登記於 `wiki/questions/`。

---

## 核心操作流程（Operations）

### 操作一：論文匯入（Ingest Pipeline）—— 兩階段協同作業

1. **第一階段：文獻下載與 300 字核心決策速報**
   - 若為對話提供之 PDF，存入 `raw/papers/`；若為 arXiv 等網址，下載 PDF 存入 `raw/papers/`。
   - 提取論文核心，向使用者回報 **約 300~400 字的精準決策速報**：
     1. **核心研究問題**（試圖解決什麼痛點？）
     2. **理論與研究方法**（理論架構、對象與樣本 $N$、實驗設計）
     3. **關鍵實證發現與數據**（統計結果、消融數據、核心結論）
     4. **局限性與對本知識庫的啟發**
   - **等待使用者評估與指示**。
2. **第二階段：知識擴散與整合（Compounding Fan-out 5～10 個檔案）**
   - 當使用者指示「深入擴散」後，啟動連鎖更新：
     - **Sources 頁面**：建立 `wiki/sources/AuthorYear-ShortTitle.md`。
     - **Concepts 頁面**：建立/更新理論機制或演算法頁面，補上 LaTeX 數學推導。
     - **Entities 頁面**：建立/更新模型規格、量表或樣本母體檔案。
     - **Topics 頁面**：將文獻貢獻加入對應領域的時間軸與技術演進樹。
     - **Questions / Syntheses**：若有爭端或橫向比較，更新對應頁面。
     - **更新導航與日誌**：更新 `wiki/index.md` 與 `wiki/log.md`（`## [YYYY-MM-DD] ingest | AuthorYear-ShortTitle`）。

### 操作二：查詢與問答回存（Query & Compounding）

1. 先閱讀 `wiki/index.md` 尋找目標頁面，精準引用 Wiki 內的實證回答。
2. **Karpathy 回存機制**：當問答產生了具備長期價值的內容（如深度橫向比較、理論演化梳理），主動提煉為 `wiki/syntheses/TopicA-vs-TopicB.md`，同步更新索引與日誌。

### 操作三：知識庫健康檢查（Lint）

定期檢查孤島頁面（Orphans）、未立頁之高頻術語（出現 3 次以上）、死鏈、格式規範與過時/矛盾主張，並記錄於 `wiki/log.md`。
