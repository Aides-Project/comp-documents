# Changelog

## Unreleased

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
