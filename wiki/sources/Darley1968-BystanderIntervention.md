---
type: source
title: "Bystander intervention in emergencies: Diffusion of responsibility"
cite_key: "Darley1968"
arxiv: null
doi: "10.1037/h0025589"
year: 1968
authors: ["John M. Darley", "Bibb Latané"]
institutions: ["New York University", "Columbia University"]
venue: "Journal of Personality and Social Psychology, Vol. 8, No. 4, pp. 377-383"
code_url: null
tags: [psychology, social-psychology, bystander-effect, diffusion-of-responsibility, classic-experiment]
sources: []
confidence: high
reading_status: complete
accessed: "2026-11-24"
raw_path: "raw/papers/Darley1968-BystanderIntervention.txt"
---

# Bystander intervention in emergencies: Diffusion of responsibility

## 論文基本資訊

- **原文標題**：Bystander intervention in emergencies: Diffusion of responsibility
- **發表時間**：1968年
- **作者與研究機構**：John M. Darley (New York University), Bibb Latané (Columbia University)
- **出版期刊 / DOI**：*Journal of Personality and Social Psychology*, 8(4, Pt.1), 377–383. DOI: [10.1037/h0025589](https://doi.org/10.1037/h0025589)
- **研讀範圍**：全文精讀（實驗設計、統計檢定、被試者生理情緒反饋與責任擴散機制）

## 核心問題與研究動機

【作者主張】1964 年紐約 Kitty Genovese 兇殺案引發大眾對城市居民「冷酷無情」的廣泛批判。然而作者認為，集體不救助的現象未必源自人格冷血，而是源於特定情境結構下的社會心理力量——**「責任擴散（Diffusion of Responsibility）」**。
本研究旨在嚴格控制視覺與人際溝通干擾，探討受試者在僅僅「感知到有其他旁觀者在場」時，其提供援助的機率與反應速度是否會產生顯著抑制。

## 實驗設計：經典對講機癲癇發作實驗（Seizure Experiment）

- **受試者母體**：紐約大學初階心理學系大學生 $N = 72$（女性 59 人、男性 13 人）。
- **情境設置**：每位受試者被帶入完全隔離的房間，僅能透過耳機與麥克風組成的內部對講系統進行討論。
- **緊急事件操弄**：對講系統中一名預錄的「受害者」在發言時突然劇烈喘息、呼救，表明自己癲癇大發作，無法自控並發出窒息呻吟。
- **自變量（操弄在場人數）**：
  1. **2 人組**：受試者認為只有自己與受害者在線上。
  2. **3 人組**：受試者認為有自己、受害者與另 1 名旁觀學生在線上。
  3. **6 人組**：受試者認為有自己、受害者與另 4 名旁觀學生在線上。

## 關鍵實證數據與實驗結論

【消融佐證/實證數據】通報求救機率與反應時間統計：

| 實驗組別（感知在場規模） | 有效樣本 $n$ | 在受害者呼救結束前立即通報率 | 最終總通報率 | 平均通報延遲（秒） |
| :--- | :--- | :--- | :--- | :--- |
| **2 人組（受試者 + 受害者）** | 13 | **85%** (11/13) | **100%** | **52 秒** |
| **3 人組（受試者 + 1 旁觀者）** | 26 | **62%** (16/26) | **85%** | **93 秒** |
| **6 人組（受試者 + 4 旁觀者）** | 13 | **31%** (4/13) | **62%** | **166 秒** |

- **統計顯著性**：反應速度變異數分析達極顯著水準（$F = 8.09, p < .01$）；2 人組與 6 人組通報率差異顯著（$\chi^2 = 7.56, p < .01$）。
- **心理狀態觀察**：未通報的受試者在實驗結束後皆表現出高度自主神經激發（雙手顫抖、手心出汗），證明他們並非無動於衷，而是陷入「想救助但不知他人是否已處理」的極度內在衝突。

## 形式化數學表達

個人感知責任強度與在場旁觀者總數 $N$ 呈嚴格反比稀釋關係：

$$
\text{Perceived Responsibility}_i = \frac{R_{\text{total}}}{N}, \quad \text{Latency}_i \propto N
$$

當 $N$ 增加時，未行動所帶來的內在負疚感與社會歸責被均攤，大幅壓低立即行動的促發機率。

## 知識庫鏈接擴散（Compounding Links）

- **關聯經典**：[Latane1968-GroupInhibition](Latane1968-GroupInhibition.md)
- **歷史檢驗**：[Lu2014-BystanderReporting](Lu2014-BystanderReporting.md)
- **核心概念**：[旁觀者效應](../concepts/bystander-effect.md) · [親社會旁觀者因應行為](../concepts/prosocial-bystander-behavior.md)
- **橫向比較**：[社會關懷理論與旁觀者責任擴散之整合分析](../syntheses/SocialConcern-vs-BystanderEffect.md)
