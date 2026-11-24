---
type: synthesis
title: "社會關懷理論與旁觀者責任擴散之整合分析"
tags: [synthesis, social-concern, bystander-effect, comparison, SEM]
sources:
  - "wiki/sources/Agnew2014-SocialConcern.md"
  - "wiki/sources/Chen2021-BystanderBullying.md"
  - "wiki/sources/Zhang2025-BystanderEffect.md"
confidence: high
status: active
created: "2026-11-24"
updated: "2026-11-24"
---

# 社會關懷理論與旁觀者責任擴散之整合分析 (Social Concern vs. Bystander Diffusion of Responsibility)

## 1. 綜述背景與核心問題

當突發校園霸凌或人際暴力發生時，為什麼某些學生陷入「集體冷漠（Collective Apathy）」，而某些學生卻能挺身而出（Upstanders）？
- **古典情境論（Situational View - Darley & Latané, 1968）** 認為：**情境壓倒特質**。在場旁觀者越多，責任擴散（Diffusion of Responsibility）越嚴重，任何理性個體都會選擇觀望。
- **現代性格與親社會論（Trait/Prosocial View - Agnew, 2014）** 則主張：**特質超越自利**。人類內在具備生理性的「社會關懷（Social Concern）」，強烈的道德直覺與同理心能夠抗衡外部壓力。

本篇綜合分析旨在橫向梳理這兩大理論的碰撞與融合，並以 [Chen2021-BystanderBullying](../sources/Chen2021-BystanderBullying.md) 的實證數據為依據，建構一套解釋霸凌旁觀因應決策的**整合性交互作用模型**。

## 2. 橫向對比矩陣（Theoretical Comparison Matrix）

| 比較面向 | 經典旁觀者效應 (Bystander Effect) | 社會關懷理論 (Social Concern Theory) | 綜合整合模型 (Integrated Model) |
| :--- | :--- | :--- | :--- |
| **主要開創者** | Darley & Latané (1968, 1970) | Robert Agnew (2014) | 陳柏勳 (2021), 張思雨 (2025) |
| **人性核心假設** | 有限理性、規避風險、順應情境 | 親社會本能、超越自利、重視他人福祉 | 特質與情境動態博弈（Trait-Situation Interaction） |
| **決定行為的核心機制** | 外部情境因素（在場人數 $N$、多元無知、評價焦慮） | 內部特質因素（同理心、合作偏好、道德直覺、規範遵從） | 內在道德直覺與同理心作為「抗擴散」調節器 |
| **預測助人的機率公式** | $P(\text{Help}) \propto \frac{1}{N^\gamma}$ | $U_i = (1-\alpha)\pi_{\text{self}} + \alpha \pi_{\text{other}} - \beta \Phi(\text{Moral})$ | 詳見下方結構方程式 |
| **在霸凌情境中的解釋力** | 完美解釋多數學生為何選擇「局外冷眼旁觀」 | 完美解釋少數學生為何甘冒風險「挺身制止」 | 揭示「輕度霸凌靠同理，重度霸凌靠道德」之細緻路徑 |

## 3. 整合動力學模型（Integrated Mathematical Model）

結合兩者理論，旁觀者在霸凌情境中採取「親社會介入行動」的決策機率，可形式化為一個由內在社會關懷特質與外部情境阻力相互抗衡的勝算對數（Logit）函數：

$$
\text{Logit}(P(\text{Intervention}_i)) = \ln\left( \frac{P_i}{1 - P_i} \right) = \underbrace{\alpha_i \cdot (\omega_E \cdot \text{Empathy}_i + \omega_M \cdot \text{MoralIntuition}_i)}_{\text{內在社會關懷驅動力}} - \underbrace{\left( \gamma \ln N + \lambda \cdot \text{Threat}_{\text{bully}} - \delta \cdot \text{Support}_{\text{school}} \right)}_{\text{外部情境壓制力}}
$$

### 模型關鍵參數意涵：
1. **抗擴散能力（Anti-Diffusion Ability）**：
   當個體的「道德直覺（$\text{MoralIntuition}_i$）」與「社會關懷係數 $\alpha_i$」極高時，內在道德背離代價 $\beta \Phi$ 大於外在恐懼，足以克服 $\gamma \ln N$（人數帶來的責任稀釋效應）。
2. **情境嚴重度的分流路徑（Empirical Path Divergence）**：
   實證檢定證實兩大驅動因子具有任務特異性：
   - 在**輕微霸凌（$\text{Threat} \to \text{low}$，如取綽號、排擠）**：$\omega_E > \omega_M$，「情感同理」扮演主要驅動力，學生多採取「**私下安慰**」。
   - 在**重大暴力霸凌（$\text{Threat} \to \text{high}$，如毆打、圍毆）**：$\omega_M > \omega_E$，「道德直覺」壓過人身安全顧慮，成為驅動「**直接干預制止**」的決定性力量。

## 4. 矛盾與爭議焦點裁決

- **爭端焦點**：*如果人性真有社會關懷本能，為何現實中多數霸凌事件的旁觀者依然保持沉默（76% 旁觀言語霸凌但極少數當場制止）？*
- **理論裁決**：
  【作者主張】這並不代表社會關懷理論被推翻。陳柏勳 (2021) 與張思雨 (2025) 指出：
  1. 旁觀者採取的因應行為存在「隱性親社會」：多數學生雖不敢當場制止（怕被報復），但會私下安慰受害同學或私下向好友傾訴；
  2. 學校若缺乏**安全求助通道（$\text{Support}_{\text{school}} \approx 0$）**，求助即被視為「背叛同儕/告密」，外部懲罰過大將徹底壓制內在親社會表達。

## 5. 知識庫總結與下一步研究方向

本篇綜合分析確立了：**校園防制霸凌的關鍵不在於道德說教，而在於透過制度設計降低介入的「情境成本」，並透過 SEL / SEE Learning 強化學生的「道德直覺與問題因應效能」**。

## 6. 動態反饋迴圈與因果流向圖（Dynamic Loops & Decision Graph）

### 6.1 惡性沉默迴圈 vs. 良性守護迴圈（Feedback Loops）

```mermaid
flowchart TD
    subgraph ViciousLoop ["【惡性沉默迴圈】旁觀者冷漠的自發強化機制 (Vicious Loop)"]
        direction TB
        V1["霸凌或危機事件發生"] --> V2["多元無知 (Pluralistic Ignorance)<br/>觀察他人若無其事，誤判情境為無害"]
        V2 --> V3["責任擴散 (Diffusion of Responsibility)<br/>在場人數眾多，道德責任被等比稀釋"]
        V3 --> V4["恐懼報復與司法程序門檻<br/>擔心做筆錄、被霸凌者肉搜報復"]
        V4 --> V5["集體沉默與局外冷眼<br/>無人通報或出面制止"]
        V5 --> V6["霸凌者獲得權力回饋<br/>暴力行為被環境默認常態化"]
        V6 --> V1
    end

    subgraph VirtuousLoop ["【良性守護迴圈】社會關懷驅動的破局機制 (Virtuous Loop)"]
        direction TB
        U1["霸凌或危機事件發生"] --> U2["激發社會關懷本能 (Social Concern)<br/>道德直覺痛感 + 情感同理悲憫"]
        U2 --> U3["制度安全網支撐 (Institutional Support)<br/>匿名通報 + 免做筆錄 + 反報復保護"]
        U3 --> U4["親社會介入行動 (Prosocial Action)<br/>直接喝止 / 通報求助 / 私下撫慰"]
        U4 --> U5["打破多元無知 (Breaking Pluralistic Ignorance)<br/>挺身示範效應，引發群體仿效"]
        U5 --> U6["確立反霸凌社群常模 (Anti-Bullying Norm)<br/>孤立霸凌者，守護者成為推崇角色"]
        U6 -.->|抑制再次發生| U1
    end
```

### 6.2 旁觀者五階段介入因果決策流向圖（Causal Decision Graph）

```mermaid
flowchart LR
    S1["1. 覺察事件<br/>(Notice Event)"] -->|否：感官盲區/分心| D1["❌ 未注意 (No Action)"]
    S1 -->|是| S2["2. 判斷為緊急危機<br/>(Interpret as Emergency)"]

    S2 -->|否：多元無知誤導| D2["❌ 誤判無害 (No Action)"]
    S2 -->|是：克服多元無知| S3["3. 承擔個人責任<br/>(Assume Responsibility)"]

    S3 -->|否：責任擴散均攤| D3["❌ 認定他人會救 (No Action)"]
    S3 -->|是：道德直覺驅使| S4["4. 評估介入能力與形式<br/>(Know What to Do)"]

    S4 -->|否：技能缺乏/恐慌| D4["❌ 無力求援 (No Action)"]
    S4 -->|是| S5["5. 權衡代價並執行介入<br/>(Decide & Implement)"]

    S5 -->|否：恐懼報復/程序麻煩| D5["❌ 臨陣退縮 (No Action)"]
    S5 -->|是：安全網支撐| ACT["✅ 挺身介入<br/>(Upstander Action)"]

    style ACT fill:#EFF5F1,stroke:#4E6351,stroke-width:2px;
    style D1 fill:#FDF2F0,stroke:#BD3A2C,stroke-width:1px;
    style D2 fill:#FDF2F0,stroke:#BD3A2C,stroke-width:1px;
    style D3 fill:#FDF2F0,stroke:#BD3A2C,stroke-width:1px;
    style D4 fill:#FDF2F0,stroke:#BD3A2C,stroke-width:1px;
    style D5 fill:#FDF2F0,stroke:#BD3A2C,stroke-width:1px;
```

## 7. 引用文獻

- [Darley1968-BystanderIntervention](../sources/Darley1968-BystanderIntervention.md)
- [Latane1968-GroupInhibition](../sources/Latane1968-GroupInhibition.md)
- [Lu2014-BystanderReporting](../sources/Lu2014-BystanderReporting.md)
- [Agnew2014-SocialConcern](../sources/Agnew2014-SocialConcern.md)
- [Chen2021-BystanderBullying](../sources/Chen2021-BystanderBullying.md)
- [Zhang2025-BystanderEffect](../sources/Zhang2025-BystanderEffect.md)
