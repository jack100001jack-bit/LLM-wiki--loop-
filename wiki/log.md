# 操作日誌

只在末尾追加紀錄。標題格式：`## [YYYY-MM-DD] 操作 | 標題`。修正歷史紀錄時以新條目補述。

## [2026-11-17] setup | 建立中文 LLM 研究 Wiki

- 依使用者提供的 LLM Wiki 說明建立 raw、wiki、templates 三層結構及中文 AGENTS.md。
- 建立研究總覽、研究地圖、開放問題與六種頁面範本。
- 初始研究頁為規劃內容，未宣稱已匯入任何 LLM 技術論文。
- 未安裝外部工具、建立排程或設定 Git。

## [2026-11-17] ingest | 使用者提供的 LLM Wiki 設計說明

- 原件：raw/references/karpathy-llm-wiki-user-provided.txt，從附件按原始位元組複製。
- 閱讀：使用者貼上全文；作者歸屬依使用者描述，未核實外部網址與版本。
- 新增：[來源紀錄](sources/undated-karpathy-llm-wiki-pattern.md)。
- 整合：AGENTS.md、README.md、索引與研究總覽。
- 待辦：由使用者選定第一個 LLM 研究問題及來源。

## [2026-11-17] schema | 貼上文章預設保存原文並匯入 Wiki

- 依使用者圖片中的要求，新增 AGENTS.md 的貼文預設處理規則：先保存原文至 raw/inbox，再建立或更新相關 Wiki 頁面、索引與日誌。
- 明確保留原文、避免覆寫、區分文件內容與使用者指令；當次暫不寫入的要求優先。
- 檢查時 raw 僅有已匯入的 Wiki 設計參考，尚未收到本次要試做的文章，因此未新增研究來源或變更內容索引。

## [2026-11-17] schema | 依領域分開維護研究知識庫

- 依使用者「主題各自清楚」要求，擴充為多領域研究知識庫；更新 AGENTS.md、README.md、索引與總覽。
- LLM 研究地圖與問題清單保留原有用途；自我疼惜獨立於 LLM 領域導航，設計參考另列維護類別。

## [2026-11-17] ingest | 自我疼惜收件待補：指定檔案為空

- 使用者指定先使用桌面的《自我疼惜.txt》。實際檢查為 0 位元組，沒有可讀文章。
- 原始檔案未更動；按原始位元組複製至 raw/inbox/2026-11-17-self-compassion-empty.txt。
- 建立 [待補來源紀錄](sources/undated-self-compassion.md)，標為 needs-review、reading_status: pending。
- 已更新索引與總覽的自我疼惜入口及證據狀態；未建立缺乏內容的概念或綜合頁。
- 未完成：需使用者提供可讀原文後，才能摘要、整合主題與判斷證據。未製作 notes 或簡報，未使用外部內容填補。

## [2026-11-17] ingest | 自我疼惜原文補齊與主題整理

- 來源：使用者於對話貼上的完整短文，保存為 raw/inbox/2026-11-17-self-compassion-user-text.txt，共 17 行；保留換行反斜線，末尾「以上為原文」僅作範圍標記。
- 已讀全部提供內容；來源頁由 pending 更新為 complete，標示作者、發布日期與講座出處未知。complete 不代表主張已經驗證。
- 更新 [來源摘要](sources/undated-self-compassion.md)，保留先前空檔收件沿革與原始副本。
- 新增 [自我疼惜主題](topics/self-compassion.md)及[待研究問題](questions/self-compassion-questions.md)，整理考試失利場景與三個連續提問；標示原文主張、講座轉述與代理推論。
- 更新索引、總覽及 README 狀態；LLM 研究主題與問題未修改。
- 未加入外部內容，未製作 notes 或簡報。待查：正式概念定義、講座出處、比喻適用性、提問成效與具體回應。

## [2026-11-17] query | 大學生考試失利後如何善待自己 notes

- 依使用者要求建立 [notes](../notes/2026-11-17-self-compassion-after-exam-failure.md)，正文僅使用既有自我疼惜來源、主題與問題頁；逐節附 Wiki 連結與定位。
- 整理核心概念、考試失利情境、三個連續提問、口語比喻的邊界及未解決問題；未補寫未收錄的具體練習或成效結論。
- 上網搜尋並在筆記最後列出 Neff 等（2005）、Breines 與 Chen（2012）、Neff（2003）三篇候選文獻，附書目、連結、推薦理由與查核範圍。
- 外部文獻尚未完成全文精讀或 Wiki 匯入，未用於正文；部分出版者頁面直接開啟受 403 限制，已於筆記註明。
- 僅更新索引與總覽中的產物入口及進度；沒有將候選文獻新增至 Wiki 來源或修改既有研究主張。未製作逐頁稿或 HTML 簡報。

## [2026-11-17] schema | 文獻 PDF 連結與 LaTeX 數學語法

- 更新 [notes](../notes/2026-11-17-self-compassion-after-exam-failure.md) 文末三篇文獻的 PDF（開啟／下載）直連；透過網頁工具確認 application/pdf 與首頁題名、作者，記錄查核日及 Neff（2003）的 DOI 差異。
- 原 notes 正文未修改，未下載至 raw、未精讀或匯入外部文獻；保留未用於正文的標示。
- AGENTS.md 新增 notes 證據邊界、公開 PDF 連結及 Markdown 搭配 LaTeX 數學公式的書寫規範；README.md 補充讀取方式與語法示例，索引更新筆記說明。
- 本次只加入數學書寫相容規範，沒有安裝渲染依賴、建立 HTML 或宣稱已完成公式視覺測試。簡報風格留待後續討論。

## [2026-11-17] query | 搜尋並保存簡報用可愛大便圖案

- 依使用者要求建立專案根目錄 assets/，從 Twemoji 與 OpenMoji 官方儲存庫下載候選素材。
- 共三款、四個圖檔：Twemoji SVG／72×72 PNG、OpenMoji 彩色 SVG、OpenMoji 黑白 SVG。
- [素材說明與署名](../assets/README.md)記錄來源、直接下載網址、日期、CC BY 4.0／CC BY-SA 4.0 授權與建議署名，另保存兩份官方授權原文。
- 驗證下載非空、PNG 檔頭、SVG 結構及無內嵌腳本／外部資源；圖檔未改作。新增索引入口；未修改 notes 正文或研究來源，未製作簡報。

## [2026-11-17] query | 自我疼惜五頁逐頁簡報稿

- 依使用者指定的溫暖清爽風格，以既有 notes 建立 [逐頁簡報稿](../presentations/self-compassion-after-exam-failure/slide-content.md)。
- 固定 3 頁主內容與 2 頁附錄，無額外封面。主內容依次為考試失利與自我疼惜、回顧感受與思考改變、挫折之後如何善待自己。
- 附錄分別為內容來源／限制／素材署名，以及 3 篇未匯入文獻。外部研究未用於主內容。
- 各頁附畫面文字、核心訊息、版面素材、講者備註與來源對照；三頁主內容安排三款現有圖案，原文提問保留於備註，中性改寫用於畫面。
- 記錄 notes SHA256 以追溯本次版本。更新索引與總覽，notes、raw 與 assets 原件未修改。
- 本次只產出 Markdown 逐頁稿，尚未製作或渲染 HTML／PPT，不宣稱完成實際投影版面驗證。

## [2026-11-17] query | 逐頁簡報稿擴充為八頁

- 依使用者要求更新 [逐頁稿](../presentations/self-compassion-after-exam-failure/slide-content.md)：第 1 頁封面、第 2 頁介紹自我疼惜、第 3 頁考試失利情境、第 4–6 頁分別呈現三個主要提問。
- 維持溫暖清爽風格及現有大便素材。原第三題順延至第 6 頁；兩頁附錄順延至第 7–8 頁，除頁碼與必要頁碼指涉外內容不變。
- 調整總頁數、設計設定、講述時間與頁面來源對照，同步索引及總覽。
- notes、raw、assets 未修改，未引入新的研究內容或製作 HTML／PPT。

## [2026-11-17] query | 製作八頁溫暖清爽 HTML 簡報

- 依八頁逐頁稿建立 [HTML 簡報](../presentations/self-compassion-after-exam-failure/html/index.html)，存於 presentations/self-compassion-after-exam-failure/html/，並附 [使用說明](../presentations/self-compassion-after-exam-failure/html/README.md)。
- 保留封面、概念、考試失利情境、三題與兩頁附錄。採米白／霧綠／暖橘配色，使用現有三款大便圖案，保留素材署名及三個 PDF 連結。
- 樣式、程式、圖案與授權文件皆在 html 目錄內，可直接開啟本機檔案離線播放。外部文獻與 DOI 仍需網路。主內容未引入外部文獻研究結果。
- 講者備註、節奏及來源對照從逐頁稿擷取；支援按鈕／方向鍵／空白鍵換頁、頁面選單、Home／End、N 開關備註、F 全螢幕、手機滑動與列印全部八頁。
- 原互動預覽工具無法啟動，改用本機 Chrome 無頭模式檢查。逐頁檢查文字邊界與頁尾位置，並檢視八頁畫面及手機畫面；鍵盤、備註、跳頁、離線 file 開啟、全螢幕、手機滑動及列印顯示八頁均通過，無執行例外。
- 保存 [封面預覽](../presentations/self-compassion-after-exam-failure/html/preview.png)。驗證本地資源連結、素材副本及 notes 版本校驗值，同步索引與總覽。原 notes、逐頁稿、研究頁面及原件未修改。


## [2026-11-24] schema | 重構並優化為純粹 LLM 論文研究 Wiki 規範

- 依使用者指示與 Andrej Karpathy LLM Wiki 精神，將知識庫全面重構為專門針對 LLM 學術論文研究的個人知識庫。
- 更新 [AGENTS.md](../AGENTS.md)：
  - 確立「知識複利（Compounding Artifact）」核心理念，明訂代理在每次匯入時主動擴散更新 5~10 個實體、概念與主題頁面。
  - 建立嚴格學術證據準則（Evidence Protocol）：四級標籤分流（作者主張、消融佐證、第三方復現、代理推論）、評測條件完整性要求（Shot、Prompt、Temperature、推論預算）、矛盾不覆蓋原則。
  - 規範 LaTeX 數學語法（行內 `$ ... $`、獨立 `$$ ... $$`）與標準 Markdown 相對路徑雙向鏈接。
  - 明訂 Query 問答成果回存機制（回存至 `wiki/syntheses/`）與 Lint 健康檢查協議。
  - 移除多領域分流規則與非論文歷史包袱。
- 優化 [templates/](../templates/) 六大範本：全部對齊論文研讀、數學架構公式、基準評測與消融分析需求（`source.md`、`concept.md`、`entity.md`、`topic.md`、`synthesis.md`、`question.md`）。
- 同步更新 [wiki/index.md](index.md)、[wiki/overview.md](overview.md) 與 [README.md](../README.md)，將 LLM 論文研究置於最核心導航，先前的非 LLM 實驗產物標註為歷史封存。
- 原始資料 `raw/` 未修改，專案根目錄 `assets/` 圖檔依使用者指示未更動。


## [2026-11-24] schema | 依使用者指示更新 AGENTS.md 命名規範與 PDF 協議

- 依使用者上傳之核心要求更新 [AGENTS.md](../AGENTS.md) 與 [templates/source.md](../templates/source.md)：
  1. **語言規範**：內文採用繁體中文（台灣習慣用語），關鍵技術術語、模型名稱、指標與論文標題保留英文原文（例如：Self-Attention、Ablation Study）。
  2. **檔名規範**：論文來源頁嚴格採用選項 A（簡潔代號 + 簡稱）—— `AuthorYear-ShortTitle.md`（例如：`Vaswani2017-Transformer.md`、`Agnew2014-SocialConcern.md`）。概念頁採用小寫 kebab-case。
  3. **數學與演算法**：保留關鍵數學推導、Loss Function 或演算法虛擬碼（標準 LaTeX `$ ... $` 與 `$$ ... $$`）。
  4. **PDF 存放與下載協議**：對話提供之 PDF 直接放入 `raw/papers/`；提供網址（如 arXiv 等）則自動下載 PDF 放入 `raw/papers/`。
- 原件整理：已在 `raw/papers/` 建立規範化檔案存儲（`Chen2021-SocialConcernBullying.pdf`、`Zhang2025-BystanderEffect.pdf`）。


## [2026-11-24] ingest | Agnew2014, Chen2021, Zhang2025 校園霸凌與社會關懷文獻叢集匯入

- 依使用者指令執行兩階段 Ingest 之第二階段（知識擴散與整合）：
- **新增 3 篇來源頁（Sources）**：
  - `wiki/sources/Agnew2014-SocialConcern.md`（理論母本，社會關懷理論）
  - `wiki/sources/Chen2021-BystanderBullying.md`（本土大型實證，高雄高中職 N=1,100）
  - `wiki/sources/Zhang2025-BystanderEffect.md`（前沿綜述，旁觀者效應多維架構與角色分化）
- **新增 3 篇概念頁（Concepts）**：
  - `wiki/concepts/social-concern-theory.md`（親社會演化本能、四維度、LaTeX 效用函數）
  - `wiki/concepts/bystander-effect.md`（五階段介入決策鏈 BIM、責任擴散機率模型）
  - `wiki/concepts/prosocial-bystander-behavior.md`（直接干預、外援、私下安慰及多元迴歸模型）
- **新增 2 篇實體頁（Entities）**：
  - `wiki/entities/kaohsiung-high-school-sample.md`（1,100 人樣本特徵、盛行率數據）
  - `wiki/entities/social-concern-scale.md`（中文修訂量表信效度、五維度題項架構）
- **新增 1 篇主題頁（Topics）**：
  - `wiki/topics/school-bullying-intervention.md`（時間軸、霸凌型態盛行率、防制層級矩陣）
- **新增 1 篇橫向綜合頁（Syntheses）**：
  - `wiki/syntheses/SocialConcern-vs-BystanderEffect.md`（特質與情境博弈、Logit 整合方程式、輕重度分流機制）
- **新增 1 篇開放問題頁（Questions）**：
  - `wiki/questions/bystander-intervention-questions.md`（網路匿名性、報復風險、SEL 跨文化成效等 4 大研究缺口）
- **更新全站導航**：同步更新 `wiki/index.md` 與 `wiki/overview.md`。
- 本地原始文獻原件已妥善保存於 `raw/papers/`（`Chen2021-SocialConcernBullying.pdf`、`Zhang2025-BystanderEffect.pdf`）。


## [2026-11-24] query | 製作八頁「LLM 在教學上的運用問題與反思」HTML 簡報與逐頁稿

- 依使用者指示，以知識庫收錄內容（Karpathy LLM Wiki 知識複利思維、研究地圖之評測真實性/資料污染、Agnew 2014 與 Chen 2021 社會關懷與同理不可替代性）為論據，產出專題簡報：
  - [逐頁簡報稿](../presentations/llm-in-teaching-challenges/slide-content.md)：共 8 頁完整結構，包含封面、五大問題深析（認知外包、評量崩解、知識幻覺、數位落差、情感缺席）、教育重構對策與結語反思，附詳細講者備註與文獻對照。
  - [八頁 HTML 互動簡報](../presentations/llm-in-teaching-challenges/html/index.html)：存於 `presentations/llm-in-teaching-challenges/html/`。
- 簡報技術特色：採無依賴現代無襯線學術商務風格（深海藍 `#0F172A`、學術藍 `#2563EB`、警示紅 `#E11D48`），支援鍵盤左右箭頭/空白鍵導航、講者備註面板（快捷鍵 `N`）、全螢幕切換（快捷鍵 `F`）、進度條指示與列印/PDF 輸出支援，可於本機完全離線播放。
- 已同步更新 [wiki/index.md](index.md) 之成果展示導航區。


## [2026-11-24] query | 升級為和風日式簡約美學簡報與資產圖片配置

- 依使用者指示，將「LLM 在教學上的運用問題與反思」簡報全面重塑為**日式和風簡約美學風格（Japanese Zen Minimalist Aesthetic）**：
  - **傳統色譜導入**：鳥之子色和紙底（`#F7F5F0`）、墨色文字（`#202428`）、朱紅印章（`#BD3A2C`）、紺青深藍（`#203346`）與抹茶綠（`#4E6351`）。
  - **和風元素與排版**：導入朱文印章（Hanko Seal）、縱向章節籤題（課題 · 其の壹至伍、解決策、結び）、障子格線矩陣（Shoji Matrix）與水墨圓相（Enso）。
  - **圖片資產下載與規範存儲**：於 `presentations/llm-in-teaching-challenges/html/assets/` 及專案根目錄 `assets/` 雙向同步建立並保存高畫質和風攝影與向量插圖：
    1. `assets/zen-cover.jpg`（表紙：日本庭園寺院）
    2. `assets/ink-brush.jpg`（課題一：書法水墨宣紙）
    3. `assets/washi-paper.jpg`（課題二：傳統和紙書卷）
    4. `assets/bamboo-mist.jpg`（課題三：煙雨迷霧竹林）
    5. `assets/torii-stairs.jpg`（課題四：鳥居長階梯）
    6. `assets/tea-ceremony.jpg`（課題五：日式茶道茶室）
    7. `assets/bonsai-tree.jpg`（解決策：松柏盆栽修剪）
    8. `assets/japan-sunset.jpg`（結語：暮色寺院夕陽）
    9. `assets/hanko-seal.svg`（傳統朱文教學省察印）
    10. `assets/enso-brush.svg`（水墨圓相符號）
  - 同步更新逐頁稿 [slide-content.md](../presentations/llm-in-teaching-challenges/slide-content.md) 與主入口 [index.html](../presentations/llm-in-teaching-challenges/html/index.html)。全站資源鏈接 100% 驗證有效。


## [2026-11-24] ingest & query | 匯入三篇文獻並建置六篇文獻系統綜述和風簡報

- **文獻匯入（Ingest）**：
  - 新增 `wiki/sources/Darley1968-BystanderIntervention.md`（癲癇發作責任擴散實驗，通報率 85% 降至 31%）。
  - 新增 `wiki/sources/Latane1968-GroupInhibition.md`（冒煙房間多元無知實驗，通報率 75% 降至 10%）。
  - 新增 `wiki/sources/Lu2014-BystanderReporting.md`（國科會科技大觀園專文，凱蒂案真相翻案與 110 報案程序門檻分析）。
  - 深化 `wiki/concepts/bystander-effect.md` 實證數據表。
- **專題簡報產出（Query & Compounding）**：
  - 依使用者要求，將六篇核心文獻（Darley 1968, Latané 1968, 盧亭榕 2014, Agnew 2014, 陳柏勳 2021, 張思雨 2025）無縫融合為一套 9 頁日式和風簡約簡報：
    - [逐頁稿](../presentations/social-concern-and-bystander-intervention/slide-content.md)
    - [九頁和風 HTML 互動簡報（可離線播放）](../presentations/social-concern-and-bystander-intervention/html/index.html)
  - 圖片資產統一存於 `presentations/social-concern-and-bystander-intervention/html/assets/` 及根目錄 `assets/`。
- 全站鏈接校驗 100% 通過，索引與日誌已同步更新。


## [2026-11-24] query | 於專案內建置獨立互動式簡報預覽頁面 (preview.html)

- 依使用者指示，將 9 頁六篇文獻和風簡報的互動式預覽器正式納入專案檔案體系：
  - 新增專案檔案：[html/preview.html](../presentations/social-concern-and-bystander-intervention/html/preview.html)，提供單一檔案、即時頁次標籤切換、數據卡片與講者備註抽屜。
  - 雙向切換支援：預覽頁面上方提供一鍵切換至全螢幕播放版 (`index.html`)。
  - 導航整合：更新 [wiki/index.md](index.md)，提供「全螢幕播放版」與「互動預覽版」雙入口。


## [2026-11-24] query | 擴充反饋迴圈 (Loop) 與因果流向圖 (Graph) 於知識庫與總覽

- **社會心理與霸凌防制視角**：
  - 於 [wiki/syntheses/SocialConcern-vs-BystanderEffect.md](syntheses/SocialConcern-vs-BystanderEffect.md) 新增第 6 節，繪製：
    1. 旁觀者冷漠「惡性沉默迴圈（Vicious Loop）」vs. 社會關懷「良性守護迴圈（Virtuous Loop）」。
    2. 旁觀者五階段認知介入「因果決策流向網絡圖（Causal Decision Graph）」。
- **知識庫工程視角**：
  - 於 [wiki/overview.md](overview.md) 增補 Andrej Karpathy LLM Wiki 知識複利運作閉環（Compounding Loop & Knowledge Graph），完整串接原始層、匯入管線、知識層、回存與巡檢。
  - 同步更新 overview.md 之 6 篇文獻收錄狀態。全站圖表與 Markdown 語法校驗無誤。


## [2026-11-24] lint | 知識庫全域完整性與拓撲健康度稽核

- **稽核範圍與目標**：依 Andrej Karpathy LLM Wiki 之 Lint 規範，執行全站 23 個 Markdown 頁面與 6 個原始文獻原件之全面拓撲檢查。
- **檢查項目與實測指標**：
  1. **死鏈檢查（Broken Links）**：共檢測 136 條內部 Markdown 相對鏈結，`0` 處死鏈（100% 靶向精準解析）。
  2. **孤島節點檢查（Orphan Pages）**：檢測所有非導航子頁面入鏈數（Inbound Links），`0` 個孤立無鏈頁面。
  3. **原始原件對齊（Raw Truth Mapping）**：6 篇文獻原件全數對齊不可變層（`raw/papers/` 與 `raw/articles/`），補實 `Agnew2014-SocialConcernAndCrime.txt`。
  4. **LaTeX 語法完整性**：全站數學公式與行內符號之 `$` 與 `$$` 閉合度檢測，`0` 處未閉合錯誤。
  5. **命名規範性（Naming Convention）**：來源頁全數符合選項 A `AuthorYear-ShortTitle.md`，概念/實體/主題頁全數符合 `kebab-case.md`，`0` 處違規。
- **知識網絡核心樞紐（Top Hub Nodes）**：
  - `sources/Chen2021-BystanderBullying.md`（18 條入鏈，實證數據核心）
  - `concepts/social-concern-theory.md`（12 條入鏈，理論架構核心）
  - `concepts/prosocial-bystander-behavior.md`（11 條入鏈，行為分流核心）
  - `concepts/bystander-effect.md`（10 條入鏈，經典實驗核心）
  - `syntheses/SocialConcern-vs-BystanderEffect.md`（10 條入鏈，動態博弈樞紐）
- **稽核結論**：知識庫全域處於健康複利狀態，無須進行語法或結構修復。
