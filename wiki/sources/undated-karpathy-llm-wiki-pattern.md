---
type: source
title: "LLM Wiki：持續累積的個人知識庫模式"
status: active
created: 2026-11-17
updated: 2026-11-17
tags: [wiki, knowledge-management, design-reference]
sources: []
confidence: medium
reading_status: complete
authors: ["Karpathy（依使用者描述，未獨立核實）"]
published: null
version: null
original_url: null
accessed: 2026-11-17
raw_path: "../../raw/references/karpathy-llm-wiki-user-provided.txt"
---

# LLM Wiki：持續累積的個人知識庫模式

## 來源與讀取範圍

已讀使用者貼上的全文，未取得或核實外部原文網址、發布日期與版本。作者歸屬來自使用者描述。

[保留的原始文字](../../raw/references/karpathy-llm-wiki-user-provided.txt)；原始附件位置為使用者提供的 Codex 附件。此資料是工作流設計參考，不是經實驗驗證的 LLM 能力研究。

## 核心主張

- **來源主張**：讓 LLM 把資料逐步編纂成持續維護的 Wiki，能讓摘要、連結、矛盾與綜合結果留存，而不是每次查詢都重新拼湊。定位：原文「The core idea」。
- **來源主張**：分為不可變原始資料、LLM 維護的 Wiki、規範維護行為的 schema 三層。定位：「Architecture」。
- **來源主張**：以 ingest、query、lint 三種操作持續整合來源、回存有價值答案與檢查知識健康。定位：「Operations」。
- **來源主張**：索引按內容導航，日誌按時間記錄；初期可先用 Markdown 索引，不必立即建立複雜搜尋系統。定位：「Indexing and logging」及「Optional: CLI tools」。

## 本專案的採用方式

**設計決策**：採用 raw/wiki/AGENTS.md 三層與索引、追加日誌；加入繁體中文格式、LLM 研究用的版本與評測條件欄位、矛盾記錄及來源讀取狀態。

**設計決策**：先維持檔案式工作流。來源中的 Obsidian、qmd、Marp、Dataview 僅是可選工具，本次未安裝或設定。

## 限制與待確認

原文是構想說明，沒有在貼上內容中提供可重現的效益實驗。維護品質仍需實際檢查；不把「LLM 不會忘記維護」當作保證。本專案以完成檢查清單、來源定位與日誌降低漏改風險。

## 相關頁面

[中文操作指引](../../AGENTS.md) · [研究總覽](../overview.md) · [索引](../index.md)
