---
type: topic
title: "學術研究知識庫總覽"
status: active
created: "2026-11-17"
updated: "2026-11-24"
tags: [overview, llm-wiki, research, social-science, education]
sources:
  - "wiki/sources/Agnew2014-SocialConcern.md"
  - "wiki/sources/Chen2021-BystanderBullying.md"
  - "wiki/sources/Zhang2025-BystanderEffect.md"
confidence: high
---

# 學術研究知識庫總覽

## 研究目標

建立以繁體中文維護、可追溯且持續產生複利積累的學術研究知識庫。
全面採用 Andrej Karpathy 所倡導的 LLM Wiki 三層架構（原始來源 `raw/`、編譯知識層 `wiki/`、代理協定 `AGENTS.md`），以嚴謹的學術標準記錄理論奠基、本土大型實證、統計檢定與機制模型。

## 當前已收錄核心研究叢集：校園霸凌防制與社會關懷

截至 2026-11-24，知識庫已完整匯入橫跨半個世紀的六篇核心文獻叢集：
1. **經典奠基篇 · 其の壹**：[Darley1968-BystanderIntervention](sources/Darley1968-BystanderIntervention.md) 癲癇對講實驗，確立責任擴散（Diffusion of Responsibility）機制（85% $\to$ 31%）。
2. **經典奠基篇 · 其の貳**：[Latane1968-GroupInhibition](sources/Latane1968-GroupInhibition.md) 冒煙房間實驗，確立多元無知（Pluralistic Ignorance）機制（75% $\to$ 10%）。
3. **歷史考證篇 · 其の參**：[Lu2014-BystanderReporting](sources/Lu2014-BystanderReporting.md) 凱蒂案真相翻案（Manning et al., 2007）與臺灣 110 報案制度門檻。
4. **理論革命篇 · 其の肆**：[Agnew2014-SocialConcern](sources/Agnew2014-SocialConcern.md) 提出「社會關懷理論（SCT）」，打破單純自利假設。
5. **本土實證篇 · 其の伍**：[Chen2021-BystanderBullying](sources/Chen2021-BystanderBullying.md) 針對高雄市 1,100 名高中職生實證檢驗，揭示「道德直覺制止重度暴力，情感同理關心輕度排擠」之關鍵分流機制。
6. **前沿綜述篇 · 其の陸**：[Zhang2025-BystanderEffect](sources/Zhang2025-BystanderEffect.md) 系統梳理旁觀者效應多維框架與校園/網路欺凌三大角色分化。

## 知識複利運作閉環（LLM Wiki Compounding Loop & Knowledge Graph）

```mermaid
flowchart TD
    subgraph S_RAW ["1. 原始文獻層 (Immutable Source of Truth)"]
        R1["raw/papers/ 學術論文 PDF 原件"]
        R2["raw/articles/ 參考報告與專文"]
    end

    subgraph S_INGEST ["2. 兩階段匯入管線 (Two-Stage Ingest)"]
        I1["第一階段：300 字決策速報 + 人類確認"]
        I2["第二階段：5~10 個 Markdown 頁面連鎖擴散"]
        I1 --> I2
    end

    subgraph S_WIKI ["3. 知識編譯層 (Compounding Wiki Layer)"]
        W1["Sources 單篇文獻精讀"]
        W2["Concepts 理論機制與 LaTeX 公式"]
        W3["Entities 母體樣本與量表實體"]
        W4["Topics 宏觀領域時間軸"]
        W5["Syntheses 橫向對比矩陣與整合模型"]
        W6["Questions 未解假說與評測爭端"]
        W1 <--> W2
        W2 <--> W5
        W1 <--> W3
        W3 <--> W4
        W4 <--> W5
        W5 <--> W6
    end

    subgraph S_QUERY ["4. 探索與回存閉環 (Query & Compounding Loop)"]
        Q1["使用者提問與探索"]
        Q2["生成深度洞察 / 簡報 / 比較分析"]
        Q3["Karpathy 回存機制：沉澱為 Syntheses 永久頁面"]
        Q1 --> Q2 --> Q3
    end

    subgraph S_LINT ["5. 健康巡檢維護 (Wiki Lint)"]
        L1["檢查孤島頁面 (Orphans)"]
        L2["檢查未立頁高頻術語與死鏈"]
        L3["更新 index.md 與 log.md"]
        L1 --> L2 --> L3
    end

    R1 --> I1
    R2 --> I1
    I2 --> W1
    I2 --> W2
    I2 --> W3
    I2 --> W4
    W_NET["wiki/ 知識網"] -.-> Q1
    Q3 --> W5
    L3 -.-> W_NET
```

## 知識庫架構與節點狀態

| 節點類型 | 存放路徑 | 當前收錄狀態 | 說明 |
| :--- | :--- | :--- | :--- |
| **文獻來源** | `wiki/sources/` | 6 篇文獻精讀（Darley1968, Latane1968, Lu2014, Agnew2014, Chen2021, Zhang2025） | 格式嚴格遵循 `AuthorYear-ShortTitle.md` |
| **技術概念** | `wiki/concepts/` | 3 篇核心機制（社會關懷、旁觀者效應、親社會因應） | 包含理論維度、LaTeX 數學模型與決策鏈 |
| **實體檔案** | `wiki/entities/` | 2 篇實體（高雄高中職 1100 人樣本、社會關懷量表） | 包含信效度、人口學特徵與盛行率數據 |
| **研究主題** | `wiki/topics/` | [校園霸凌防制與旁觀者介入](topics/school-bullying-intervention.md) | 技術時間軸、因應矩陣與教育實踐 |
| **橫向綜合** | `wiki/syntheses/` | [社會關懷 vs 旁觀者責任擴散整合分析](syntheses/SocialConcern-vs-BystanderEffect.md) | 對比矩陣、Logit 整合方程式、動態迴圈與因果流向圖 |
| **開放問題** | `wiki/questions/` | [校園霸凌旁觀者介入之未解問題](questions/bystander-intervention-questions.md) | 網路匿名性、報復風險、SEL 跨文化成效 |

## 證據邊界與學術原則

1. **四級標籤嚴格分流**：嚴格標註【作者主張】、【消融佐證/實證數據】、【第三方復現】與【代理推論】。
2. **條件完整性**：所有統計數據均附帶樣本規模 $N$、顯著性水準 $p$、信度 $\alpha$ 與迴歸係數 $\beta$。
3. **持續複利機制**：後續所有提問與新文獻，均基於既有概念持續深化，拒絕孤島式碎片記錄。
