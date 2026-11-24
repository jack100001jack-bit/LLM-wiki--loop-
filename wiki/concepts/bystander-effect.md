---
type: concept
title: "旁觀者效應與介入決策模型"
aliases: ["Bystander Effect", "BIM", "Bystander Intervention Model", "責任擴散"]
tags: [psychology, social-psychology, bullying, decision-model]
sources:
  - "wiki/sources/Zhang2025-BystanderEffect.md"
  - "wiki/sources/Chen2021-BystanderBullying.md"
confidence: high
status: active
created: "2026-11-24"
updated: "2026-11-24"
---

# 旁觀者效應與介入決策模型 (Bystander Effect & Intervention Model)

## 1. 定義與核心直覺（Intuition）

**旁觀者效應（Bystander Effect）** 是由社會心理學家 Bibb Latané 與 John Darley 於 1968 年提出之經典現象：**當突發緊急事件發生時，在場旁觀者人數越多，任何單一旁觀者挺身提供救助的可能性反而越低，且給予援助的反應延遲越長**。
其根本心理機制在於**責任擴散（Diffusion of Responsibility）**、**多元無知（Pluralistic Ignorance）**與**評價焦慮（Evaluation Apprehension）**。

## 2. 旁觀者介入模型（Bystander Intervention Model, BIM）

Latané & Darley (1970) 將旁觀者從「目擊事件」到「採取行動」拆解為五階段認知決策鏈（Five-stage Cognitive Chain）：

```text
[1. 注意事件] ──► [2. 詮釋為緊急求助] ──► [3. 承擔個人責任] ──► [4. 具備救援技能] ──► [5. 付諸實施援助]
     │                   │                       │                    │                   │
   未注意              多元無知                責任擴散             技能不足            恐懼報復/焦慮
     ▼                   ▼                       ▼                    ▼                   ▼
   (忽視)             (不介入)                (集體冷漠)           (手足無措)           (退縮放棄)
```

## 3. 機率鏈形式化數學模型與經典實驗數據

在數學上，個體最終產生介入行為的機率是五個依序相依條件機率之連乘積：

$$
P(\text{Help}) = P(S_1) \cdot P(S_2 \mid S_1) \cdot P(S_3 \mid S_2, S_1) \cdot P(S_4 \mid S_3, S_2, S_1) \cdot P(S_5 \mid S_4, S_3, S_2, S_1)
$$

### 兩大經典實驗的實證佐證：
1. **多元無知（Pluralistic Ignorance, 阻礙 $S_2$）—— 冒煙房間實驗**（[Latane1968-GroupInhibition](../sources/Latane1968-GroupInhibition.md)）：
   在情境模糊時，個體依據其他在場者的外在鎮定來判斷情境危急性：
   - 單獨一人在場：通報率高達 **75%**；
   - 三位真實受試者同處一室：通報率暴跌至 **38%**（低於理論獨立預期值 98.4%）；
   - 與兩位假裝若無其事的實驗同夥同處：通報率僅剩 **10%**（$p < .002$）。
2. **責任擴散（Diffusion of Responsibility, 阻礙 $S_3$）—— 癲癇發作對講實驗**（[Darley1968-BystanderIntervention](../sources/Darley1968-BystanderIntervention.md)）：
   在場人數 $N$ 會直接稀釋個人感知到的道德與法律義務：
   $$P(S_3) \propto \frac{1}{N^\gamma}, \quad \text{其中 } \gamma > 0$$
   - 2 人組（無其他旁觀者）：**85%** 立即求助，平均延遲僅 **52 秒**；
   - 3 人組（1 位其他旁觀者）：求助率降至 **62%**，延遲延長至 **93 秒**；
   - 6 人組（4 位其他旁觀者）：求助率驟降至 **31%**，平均延遲長達 **166 秒**（$p < .01$）。
3. **評價焦慮與風險權衡（Evaluation Apprehension, 阻礙 $S_5$）**：
   在校園與真實暴力情境中，學生極度擔憂「站出來下一個輪到我（報復風險）」，或在社會大眾中擔憂「司法程序繁瑣與出庭做筆錄」（[Lu2014-BystanderReporting](../sources/Lu2014-BystanderReporting.md)），大幅壓低 $S_5$。
4. **歷史神話的科學檢驗**：
   [Lu2014-BystanderReporting](../sources/Lu2014-BystanderReporting.md) 與 Manning et al. (2007) 考證指出，著名的 1964 紐約 Kitty Genovese 兇殺案「38人冷血旁觀」實為媒體誇大與警方吃案，當晚實際有鄰居報警與奔赴現場安撫受害者。這證實旁觀者效應並非源於人性冷血，而是情境壓迫下的群體癱瘓。

## 4. 校園與網路霸凌中的角色分化

張思雨 (2025) 歸納現代校園與網路霸凌中，旁觀者已非無差別的背景，而是分化為三大主要角色矩陣：

| 角色名稱 | 英文名稱 | 行為表徵 | 對霸凌事件的影響力 |
| :--- | :--- | :--- | :--- |
| **助推者 / 協助者** | Reinforcers / Assistants | 起鬨、嘲笑、圍觀、網路轉發或按讚 | 賦予霸凌者社會地位與權力增強回饋。 |
| **局外者 / 冷眼者** | Outsiders | 裝作沒看見、迅速走開、不介入 | 客觀上使暴力常態化，讓受凌者陷入絕望孤立。 |
| **保護者 / 守護者** | Defenders / Upstanders | 當場制止、安慰受害同學、私下尋求師長協助 | 有效縮短霸凌持續時間，降低受害者心理創傷。 |

## 5. 理論突破與破解策略

要打破旁觀者效應，必須在決策鏈各節點施加干預：
- **突破 $S_2$（詮釋）**：推動校園霸凌教育，使學生能清晰識別言語與關係排擠即為霸凌。
- **突破 $S_3$（責任）**：培育 [社會關懷理論](social-concern-theory.md) 中的**道德直覺**，將「他人責任」內化為「不可推卸的公民義務」。
- **突破 $S_4$ & $S_5$（技能與安全）**：推動親社會因應培訓，建立安全、匿名的線上或校園求助通報管道，消除報復焦慮。

## 相關頁面

- **綜述文獻**：[Zhang2025-BystanderEffect](../sources/Zhang2025-BystanderEffect.md)
- **實證文獻**：[Chen2021-BystanderBullying](../sources/Chen2021-BystanderBullying.md)
- **關聯機制**：[親社會旁觀者因應行為](prosocial-bystander-behavior.md) · [社會關懷理論](social-concern-theory.md)
- **橫向比較**：[社會關懷理論與旁觀者責任擴散之整合分析](../syntheses/SocialConcern-vs-BystanderEffect.md)
