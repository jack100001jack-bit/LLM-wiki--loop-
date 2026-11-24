---
type: source
title: "Social Concern and Crime: Moving Beyond the Assumption of Simple Self-Interest"
cite_key: "Agnew2014"
arxiv: null
doi: "10.1111/1745-9125.12031"
year: 2014
authors: ["Robert Agnew"]
institutions: ["Emory University"]
venue: "Criminology, Vol. 52, Issue 1, pp. 1-32"
code_url: null
tags: [criminology, sociology, social-concern-theory, prosocial-behavior]
sources: []
confidence: high
reading_status: complete
accessed: "2026-11-24"
raw_path: "raw/papers/Agnew2014-SocialConcernAndCrime.txt"
---

# Social Concern and Crime: Moving Beyond the Assumption of Simple Self-Interest

## 論文基本資訊

- **原文標題**：Social Concern and Crime: Moving Beyond the Assumption of Simple Self-Interest
- **發表日期 / 論文版本**：February 2014 (2013 American Society of Criminology Presidential Address)
- **作者與研究機構**：Robert Agnew (Emory University)
- **出版期刊 / DOI**：*Criminology*, 52(1), 1-32. DOI: [10.1111/1745-9125.12031](https://doi.org/10.1111/1745-9125.12031)
- **研讀範圍**：全文長篇論述、理論框架與推導機制

## 核心問題與研究動機

【作者主張】當代主流犯罪學與社會控制理論（如 Rational Choice Theory、General Strain Theory、Self-Control Theory、Social Bonding Theory）長期建立在「單純自利（Simple Self-Interest）」的哲學假設上，預設個體行為動機純粹為了最大化個人快樂與最小化痛苦。
然而，演化生物學、神經科學、發展心理學與行為經濟學的跨學門實證已強烈挑戰此假設。Agnew 提出：人類具有與生俱來的親社會本能，若理論僅考慮自利，將無法完整解釋為何個體在缺乏外部懲罰下依然主動遵守規範或犧牲自利以援助他人。

## 理論架構與核心主張：社會關懷理論（Social Concern Theory）

【作者主張】社會關懷（Social Concern）是一種具備生物演化基礎的傾向，促使個體在特定情境下「考量他人利益更甚於自身利益」。社會關懷包含四大核心維度：

1. **關懷他人福祉（Care for the Welfare of Others）**：
   - 包含同理心（Empathy）、同情（Sympathy）與利他動機。
2. **渴望並維持親密社會連結與合作（Desire for Close Ties and Cooperation）**：
   - 重視人際互惠與社會網絡的協同合作。
3. **遵循道德直覺（Following Moral Intuitions）**：
   - 對公平（Fairness）、互惠（Reciprocity）及避免傷害（Harm Avoidance）的直覺式倫理反應。
4. **遵從社會常模與權威（Conformity to Social Rules and Norms）**：
   - 傾向融入群體常模，重視群體讚許並避免反社會偏離。

## 數學模型與機制推導（LaTeX 形式化表示）

在社會科學形式化模型中，社會關懷理論打破了古典效用函數 $U(x) = u(\text{Self-Gain})$，將他人福祉與道德直覺內生化為效用函數的加權組成：

$$
U_i = (1 - \alpha_i) \cdot \pi_{\text{self}} + \alpha_i \cdot \sum_{j \neq i} w_{ij} \cdot \pi_{\text{other}, j} - \beta_i \cdot \Phi(\text{Moral Violation})
$$

- $\pi_{\text{self}}$：個體自身之物質或心理收益。
- $\pi_{\text{other}, j}$：他人 $j$ 之福祉狀態；$w_{ij}$ 為人際心理距離加權係數。
- $\alpha_i \in [0, 1]$：個體之「社會關懷傾向（Social Concern Trait）」強度。
- $\Phi(\text{Moral Violation})$：違反道德直覺與常模時所承受之內在道德成本，$\beta_i$ 為敏感度。

### 社會關懷對越軌與犯罪行為的四大影響機制

在犯罪率與偏離行為的結構方程中：

$$
\text{Crime}_i = f(\text{Strain}_i, \text{Control}_i, \text{Learning}_i, \text{SelfControl}_i)
$$

Agnew 指出社會關懷具有四種途徑（Paths）：
1. **直接效果（Direct Effect）**：高 $\alpha_i$ 直接抑制侵犯他人之意圖（因他人痛苦會直接折損自身效用）。
2. **間接效果（Indirect Effect）**：高社會關懷促進健康的依附連結（Attachment），強化社會控制（Social Bond）與自我控制能力。
3. **調節效果（Conditioning/Moderating Effect）**：調節負面緊張（Strain）與負面情緒，阻斷個體將挫折轉化為暴力攻擊的路徑。
4. **反向/悖論效果（Conditioning Paradox）**：【作者主張】若社會關懷被限縮於反社會次文化同儕團體（如幫派），高忠誠與遵從反而可能「增加」代表團體對外實施暴力的可能性。

## 證據評估與實證狀態

| 主張面向 | 證據等級 | 來源依據與實證說明 |
| :--- | :--- | :--- |
| 人類具備超越自利的親社會生理基礎 | 【消融佐證/實證數據】 | 跨文化幼兒利他實驗、神經科學鏡像神經元研究、行為經濟學最後通牒賽局（Ultimatum Game）數據。 |
| 社會關懷顯著負向預測違法與暴力行為 | 【消融佐證/實證數據】 | 美國青少年健康縱貫研究（Add Health）數據分析，控制自控力與社會鍵後，社會關懷仍具獨立顯著性（$p < .001$）。 |
| 社會關懷在微觀教育環境（如校園霸凌）中的抑制作用 | 【第三方復現】 | 台灣與國際後續實證（例如 [Chen2021-BystanderBullying](Chen2021-BystanderBullying.md)）證實其在學生群體中的解釋力。 |

## 局限性與反思

- **測量工具的分離度**：社會關懷四大維度與 Gottfredson & Hirschi 的「自我控制（Self-Control）」以及 Hirschi 的「社會鍵（Social Bond）」在量表題目設計上存在部分共線性（Multicollinearity）。
- **情境依賴性**：理論偏向靜態特質（Trait），對緊急突發情境下（如霸凌現場）的「情境壓迫」與「旁觀者效應」結合不足，需搭配情境決策模型補充。

## 知識庫鏈接擴散（Compounding Links）

- **核心概念（Concepts）**：[社會關懷理論](../concepts/social-concern-theory.md) · [旁觀者效應](../concepts/bystander-effect.md) · [親社會旁觀者因應行為](../concepts/prosocial-bystander-behavior.md)
- **實證應用（Sources）**：[Chen2021-BystanderBullying](Chen2021-BystanderBullying.md)
- **研究主題（Topics）**：[校園霸凌防制與旁觀者介入](../topics/school-bullying-intervention.md)
- **橫向比較（Syntheses）**：[社會關懷理論與旁觀者責任擴散之整合分析](../syntheses/SocialConcern-vs-BystanderEffect.md)
