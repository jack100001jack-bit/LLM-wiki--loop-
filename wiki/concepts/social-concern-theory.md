---
type: concept
title: "社會關懷理論"
aliases: ["Social Concern Theory", "SCT", "社會關懷"]
tags: [criminology, sociology, prosocial-behavior, theory]
sources:
  - "wiki/sources/Agnew2014-SocialConcern.md"
  - "wiki/sources/Chen2021-BystanderBullying.md"
confidence: high
status: active
created: "2026-11-24"
updated: "2026-11-24"
---

# 社會關懷理論 (Social Concern Theory)

## 1. 定義與核心直覺（Intuition）

**社會關懷理論（Social Concern Theory, 簡稱 SCT）** 是由美國犯罪學學者 Robert Agnew 於 2014 年所提出之開創性理論。
傳統社會科學與犯罪學長年將個體行為簡化為「純粹自利（Simple Self-Interest）」的理性計算；Agnew 則指出，人類在演化生物學與神經生理機制的塑造下，具有天生的**親社會傾向（Prosocial Inclinations）**，常促使個體主動關切群體福祉，甚至在「考量他人利益更甚於自身利益」的情況下行動。

## 2. 理論核心維度（Four Core Dimensions）

社會關懷由四大相互交織的心理與行為維度構成：

1. **關懷他人福祉（Care for the Welfare of Others）**：
   - 包含對他人處境的**情感同理（Affective Empathy）**與**同情（Sympathy）**，主動希望減輕他人的痛苦或促進他人幸福。
2. **渴望並維持親密人際連結與合作（Desire for Close Ties and Cooperation）**：
   - 重視夥伴關係、人際互惠與團體協作，傾向建立支持性人際網絡。
3. **遵循道德直覺（Following Moral Intuitions）**：
   - 個體具備先天的倫理感知，包括公平正義（Fairness）、互惠義務（Reciprocity）與避免傷害無辜者（Harm Avoidance）。
4. **遵從社會常模與權威（Conformity to Social Rules and Norms）**：
   - 重視社會讚許（Social Approval），自發性遵守群體既定的規範與秩序，排斥無序與越軌。

## 3. 數學表達與形式化模型（Mathematical Formulation）

在行為決策中，社會關懷理論打破了古典個人效用函數 $U(x) = u(\pi_{\text{self}})$ 的局限，將他人福祉與道德直覺內生化（Endogenized）為效用的一環：

$$
U_i(a) = (1 - \alpha_i) \cdot \pi_{\text{self}}(a) + \alpha_i \cdot \sum_{j \in G} w_{ij} \cdot \pi_{\text{other}, j}(a) - \beta_i \cdot \Phi(\text{Moral Violation}(a))
$$

- $a$：個體可採取的行動方案（如「挺身制止霸凌」或「冷眼旁觀」）。
- $\pi_{\text{self}}(a)$：採取方案 $a$ 對自身帶來的直接收益（扣除風險與代價）。
- $\pi_{\text{other}, j}(a)$：方案 $a$ 對受凌者或群體 $j$ 產生的福祉改善。
- $w_{ij} \in [0, 1]$：個體 $i$ 與受害者 $j$ 的心理距離或人際連結係數。
- $\alpha_i \in [0, 1]$：個體 $i$ 的**社會關懷特質強度（Social Concern Trait）**。當 $\alpha_i \to 1$ 時，個體表現出高度利他主義。
- $\Phi(\text{Moral Violation})$：違反道德直覺時所產生的內在道德懲罰（負疚感、道德焦慮），$\beta_i$ 為其敏感權重。

## 4. 影響反社會與親社會行為的結構機制

在結構方程模型（Structural Equation Modeling, SEM）中，社會關懷對偏離與助人行為的作用包含四條途徑：

1. **直接抑制與驅動路徑**：高 $\alpha_i$ 直接抑制攻擊性，並直接驅動親社會介入行為。
2. **中介社會鍵（Social Bond）路徑**：高社會關懷有助於建立健康依附（Attachment）與承諾（Commitment），從而強化社會控制。
3. **調節負面緊張（Strain Buffering）路徑**：在面對學業挫折或人際衝突時，高社會關懷能緩衝憤怒、焦慮等負面情緒轉化為越軌行為。
4. **反向同儕依附條件（Conditioning Effect）**：若個體的社會關懷被錯誤投注於偏差同儕團體，對同儕的忠誠可能演變為集體反社會暴力。

## 5. 實證檢驗與微觀應用

- **宏觀犯罪實證**：Agnew (2014) 透過美國青少年健康縱貫數據（Add Health）證實，即使控制年齡、性別、自控力與社會鍵後，社會關懷對暴力犯罪仍具獨立且強烈的負向預測力（$p < .001$）。
- **校園霸凌防制實證**：[Chen2021-BystanderBullying](../sources/Chen2021-BystanderBullying.md) 針對臺灣 1,100 名高中職生實測發現，社會關懷特性顯著預測學生在目睹霸凌時採取「親社會旁觀者因應行為（$\beta = .412, p < .001$）」。特別是**道德直覺**能激勵學生在面對高危險的肢體暴力時挺身而出。

## 相關頁面

- **理論來源**：[Agnew2014-SocialConcern](../sources/Agnew2014-SocialConcern.md)
- **本土實證**：[Chen2021-BystanderBullying](../sources/Chen2021-BystanderBullying.md)
- **關聯機制**：[親社會旁觀者因應行為](prosocial-bystander-behavior.md) · [旁觀者效應](bystander-effect.md)
- **橫向比較**：[社會關懷理論與旁觀者責任擴散之整合分析](../syntheses/SocialConcern-vs-BystanderEffect.md)
