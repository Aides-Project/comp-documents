# Changelog

## Unreleased

## 1.3.0

### Added

- Select one Google Doc, browse nested tabs and read exact paragraphs.
- Review and apply revision-locked text, style and table edits with read-back.
- Create blank documents, open the original and export a new DOCX copy.
- Separate the manual Google connection from local Chat over official MCP.
- 新增独立 Google 文档来源，支持标签页、标题、段落和选区读取。
  修改前比对，写后回读。另可新建、打开原件和导出 DOCX 副本。

### Upgrade

- Requires Aides 0.8.3 with ecosystemServices 2. Keep Word and Pages
  bindings unchanged. Google access requires separate project approval,
  account and file selection. No automatic data migration or cloud import.
- 保留原有 Word、Pages 入口及授权选择。Google 需独立审核、登录和选取文件。

## 1.2.0

### Added

- Review DOCX outlines, staged paragraphs and save receipts in Chat.
- Check Pages structure and the status of approved edits without launching
  Pages again when expanding a message.
- Add a separately authorized Pages source, Skill and native editor.
- Create a blank or template document, inspect selected content, edit and
  style a copy, insert a table or picture and request a page or section.
- Save new Pages files and export to PDF, Word or EPUB.

### Changed

- Require an explicit choice to replace all text in a Pages object.

### Upgrade

- Review Pages permissions separately. The offline DOCX editor retains
  its original connector and permissions. No document migration is needed.
- Chat cards expire on the requesting device and add no permissions.
- 聊天可临时查看 DOCX 大纲、暂存段落、保存回执及 Pages 检查与编辑结果。
  展开卡片不会启动 Pages，也不会重复执行操作。
- 新增独立授权的 Pages 文稿入口。支持模板、指定内容编辑、表图及页面和章节操作。
  仅另存副本，可导出 PDF、Word 和 EPUB。保留原有 DOCX 离线编辑器。

## 1.0.0

### Added

- Inspect a selected DOCX and distinguish repeated headings by paragraph anchor.
- Stage blank or styled drafts, anchored replacements, inserts and scoped section changes.
- Add the English and Simplified Chinese editor with paragraph comparison, separate Save As and replacement requests, and receipt lookup.
