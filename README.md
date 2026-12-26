# Documents

## Overview

Use Documents to draft a report or check a Word document offline. The editor
shows the structure of a DOCX file so you can check the exact paragraph
before saving a change. It cannot preview pagination or export a PDF.

Documents 1.0.0 is the signed DOCX release. The 1.3.0 development candidate
keeps the Pages copy editor and Chat summaries. It adds a separately
authorized Google Docs source. Google access awaits project, Picker and
tool approval. [简体中文](README.zh-Hans.md)

## Features

- Inspect headings, paragraph styles, tables and image descriptions.
  Distinguish repeated headings by their paragraph anchors.
- Start a blank or styled draft, fill in a template, insert a table or PNG,
  or change an existing default header or footer.
- Compare text before and after a change, save a copy or request separate
  approval to replace the original DOCX. Check a save by its receipt.
- In development, create Pages documents from templates, edit a copy on
  a selected Mac and export to PDF, Word or EPUB.
- In Google Docs, read a heading or paragraph across nested tabs. Review
  a text change, a style or a table before updating the shared original.
  Create a blank cloud document or export a new DOCX copy independently.

## Getting started

1. Install Documents from the signed Aides catalog and enable it in an Area.
2. Add **Selected documents**, select one DOCX file and grant read access.
3. Connect the **Documents** editor to that source. Choose the file and
   search the outline for a heading. If a heading occurs twice, check the
   nearby text and select the intended paragraph.
4. For questions in local Chat, enable **Draft and review Word documents**
   with the same connector. You can inspect the file without granting writes.
5. For Google Docs, add that connection separately in Area settings. Choose
   your account and one Google document with Picker. Enable only the actions
   you need. The Google Docs page does not fetch data until you request it.
   To start with no file, enable only **Create a blank Google Doc**. After
   creation, select the document in Picker and enable reading.

## Examples

### Edit one shared paragraph

Open **Google Docs** and choose **Read selected paragraphs**. Start with
both text fields blank and numeric fields at zero. An exact heading limits
results to matching sections up to the next heading. Use the next offset
on the last row to continue. Reset it to zero when changing filters.
For duplicate headings, check tab IDs and paragraph numbers. Enter one tab
ID and a one-based paragraph number. An excerpt is not the complete text.

Select a UTF-16 range with a zero-based start and exclusive end. For
“中😀文” use 1 and 3 for the emoji. End 0 reads to the paragraph end.
Use **Replace** with new single-line text, or leave text empty to apply bold,
italic or underline. For **Append** or **Insert table**, set both offsets
to 0. A blank table goes after the paragraph and supports up to 10 rows
and 10 columns. Compare the current paragraph and proposed effect. Check
the file, tab and paragraph before applying within five minutes. Existing
collaborators may see edits and Google may notify them. No sharing changes
are requested. Only a verified read-back confirms the update.

Use **Open original** for comments, linked text, unsupported content and
read-only documents. The editor targets plain body paragraphs only, with a
4,096-byte paragraph and 2,048-byte input limit. Large responses over
2 MiB, inline objects and suggested edits may require the original editor.
If the revision changes, read and compare again. If a create or edit is
interrupted, check the original, Drive and Activity before another attempt.

For a local conversation, separately authorize **Google Docs for local
Chat** and select the same file again. Ask “Which paragraph under Budget
in the Finance tab mentions renewals?” Confirm duplicate matches by ID.
The host uses only Google's reviewed [read_doc](https://developers.google.com/workspace/docs/api/reference/mcp/tools_list/read_doc)
and [update_doc](https://developers.google.com/workspace/docs/api/reference/mcp/tools_list/update_doc)
tools. Without trusted structured tab and revision information, stop and
open the original manually. Chat cannot create, open or export files.

To export the complete current document, open **Export Google Doc**, verify
the selected account and file, and grant storage and a dedicated output
directory. Review the destination. Export saves a new DOCX and never writes
to the source. Check the receipt and compare layout, comments and fonts.
The host limits exports to 10,000,000 bytes. Revoking access keeps saved copies.

### Review a Word report

Ask in local Chat, “Which section mentions the launch? Quote the paragraph
and check heading levels.” If the title repeats, select the intended section
before continuing.

### Check a result in Chat in the development version

Ask a local model to show the outline of your selected Word document.
Check the paragraph anchors, heading levels and read-only flags. A staged
edit shows a preview. Compare the passages in the original and the draft
before approving any save. A partial list may omit a change. Check the
complete document in the editor. Only a successful write receipt with a
matching digest confirms a save. Check pending or unknown results separately.

For Pages, ask for an overview and review the launch request on the selected
Mac. Chat shows structure counts without copying the inspected passage or
placeholder tag onto the card. After an approved edit, check the new filename,
local verification and sync state separately. A verified copy can still be
waiting to upload.

Cards use the approved results on the requesting device for a limited time.
Expanding one does not reread the document, open Pages or repeat a write.
To continue, open the matching authorized editor and reselect the source.
Stop if the selection expires, access is revoked or the document changes.

聊天卡片限发起设备临时查看。请按锚点核对大纲，区分暂存预览和实际写入回执。
Pages 卡片显示结构统计与已复核副本的状态。展开历史消息不会启动 Pages。
授权失效或文稿有变时，请回到原连接重新选择文稿。

### Draft and save a DOCX

To start a report, choose **New draft**, fill in the title, heading and
opening paragraph, then choose **Stage draft**. To edit an existing report,
select a template, search the outline and expand the intended paragraph.
Narrow the original passage to one unique match. Compare the before and
after text, then stage the change.

Inspect the staged paragraphs and choose **Review Save As…** in the same
row. Changing a field invalidates the preview. Use a new `.docx` filename.
Replacement requires a separate update grant, the replacement option and
host approval.

The editor stages one change at a time. For a batch, try asking in local
Chat, “Fill the report template with these findings and insert a table
under the second Results heading. Show the differences and save a copy
as Review.docx.”

Only existing default headers and footers can be edited. Review all linked
section numbers before confirming. Do not edit blocked anchors, tracked
revisions or fields. Use plain single-line text per paragraph, equal-width
table rows and one non-interlaced PNG per job. The editor lists at most 200
files and displays at most 500 rows per table. Limit the source selection
and use local Chat to inspect larger outlines within the host's projection
limits. The Office helper accepts at most 32 MiB of combined input. Unsupported
or encrypted files, macros, external links, stale templates and unsafe changes
can stop the operation. For a conflict, reopen and reselect the intended
passage. For denial, ask the owner to review permissions. For an unknown save
check the approval ID and destination before attempting another write.

### Work on a Pages copy in the development version

1. In the Area, add **Pages on a Mac** and choose the Mac with Pages.
   Select only the actions you need. For work on an existing file include
   **Inspect a selected Pages file**. For a new file you can grant Create
   alone. Add Browse templates to use a template.
2. Complete the macOS Automation prompt on that Mac. Select a downloaded,
   flat, unencrypted .pages file, one optional picture and a folder for new
   files as prompted. Pages may open in front. Unsaved edits in other windows
   are outside the selection. Save those edits yourself before selecting.
3. Attach **Pages documents** to that connector. Enable the Pages skill
   separately if you want Chat. Verify the target Mac and source label before
   approval. Keep model access, file transfer and further sharing separate.
4. For a new report, choose **Create a Pages document** and use a new .pages
   filename. Leave Template empty for a blank document. To browse, start at
   offset zero and use the next offset shown. Select the exact row when names
   repeat. This only sets the template. Review the choice before creating.
   Entered body text replaces the template body. Leave it blank for page layouts.
5. For existing files, inspect Overview first. Start with index 1 and offset 0.
   Read a body, paragraph, page or section in word-processing documents. With
   no body, inspect a text box, shape or placeholder. Each excerpt is at most
   4,096 characters. Continue at the returned offset. Open shows a temporary
   copy for inspection. It does not save changes back to the selected file.
6. In the chosen edit form, enter a new filename and the proposed change.
   Inspect that source again and verify the selected object. Changes to form
   values invalidate the inspection. Review and approve the save separately.
   Each edit starts from the selected source. To continue from an output,
   select the new copy as the next source first. Nothing replaces the original.

To change a passage, enter a unique, nonempty literal match. For a
placeholder, verify the index and tag. To replace all text, enable the
extra option. This may remove formatting throughout the selected object. Body paragraphs use one
line each. Apply an installed PostScript font name, a size from 6 to 144 pt,
or both. Paste plain tab-separated rows for a table. Use at most 12 rows,
8 columns and 48 nonempty cells. Avoid formulas and cells starting with
`=`, `+`, `-` or `@`. For a picture, use the bound image and specify a page,
position and dimensions in points.
The document layout and Pages version determine whether a blank page or
section can be added.

Save a native copy as .pages, or export to .pdf, .docx (Word) or .epub.
Use a new filename of at most 160 UTF-8 bytes with the matching lowercase
extension. Check the document in the intended reader. Representative text
and supported structure can be checked, but exact pagination, floating
objects, fonts, annotations and styles may differ. Only a verified result
confirms the local output. Only `synced` reports system sync. Check visibility
separately on another device.

If Pages is unavailable, check the selected Mac, active login, Automation
permission, downloads, fonts and any dialogs. For a changed source, reopen
the selection and inspect again. Resolve a collision with a fresh name.
Stop after denial or cancellation. After an interruption or unknown result,
check Activity and the destination before another attempt. Never repeat
automatically.

## Requirements

- Documents 1.0.0 requires Aides 0.8.0 or later. Use compatible host and
  client builds with file and format v1, selected-file sources and format
  projections. Aides includes the Office helper. DOCX work requires no
  Microsoft account, Office installation, Pages, Automation access or Widget.
  Use a local model for the Word review Skill.
- The current 1.3.0 development package requires Aides 0.8.3 or later on the
  host and client with Chat summaries and ecosystemServices 2. The earlier 1.1.0 development
  package required Aides 0.8.1.
  Stay on 1.0.0 for older clients. To use the optional Pages editor, sign in
  to the selected Mac and install Pages there.
- All editors support English and Simplified Chinese. English is the
  fallback language.

## Permissions

- **DOCX.** Select an output folder separately and grant creation for Save As.
  Leave source updates disabled unless you intend to replace the original.
  To insert a PNG, grant list and read access to a dedicated source folder
  containing only the template and intended image. Pick one PNG. A folder
  grant covers all its contents.
- **Pages in development.** Approve Automation on the selected Mac. Even
  browsing templates or inspecting a file can launch Pages and requires
  approval. Grant only the actions and files you need. Authorize Chat,
  model access, file transfers and onward sharing separately.

- **Google Docs.** Only this source needs a network connection and a
  Google account. Approved projects use openid and drive.file separately
  for manual Docs REST and local Chat on the Docs MCP self-mode endpoint.
  File access is limited to the selected account and document. Creating a
  blank file is a separate grant. Export requires display and storage.
  Local Chat requires explicit local model use. No cloud model, indexing,
  vectorization, background refresh, training or long-term document cache.
  Organizational restrictions, external approval, region and Google
  quotas apply. Check [Google's usage tiers](https://developers.google.com/workspace/guides/quota-usage-tiers)
  and [Workspace AI terms](https://workspace.google.com/terms/ai-tools/)
  before enabling a project. Higher usage may incur provider charges.
  Disconnect each connection in Aides and revoke it in Google Account.
  Reconnect and pick the file again after permission changes.

The offline DOCX editor and Pages keep their original permissions.
There are no background tasks, package scripts or datasets. Revoke grants or disable the Area to stop access. After rebinding
or restarting, select files again. Removing a binding or uninstalling keeps
originals and saved copies in place. The Pages upgrade introduces no document
store or data migration. Review permissions and check existing bindings when
upgrading. Do not automatically enable a new connection or previously
disabled action. If an upgrade fails, keep the previous installation.
For a rollback, restore the compatible package and workspace backup
together. Do not map a Google binding onto an offline connector.

## Development

Use Node.js 24.12 or later and the [pinned component tools](.github/workflows/check.yml) for the existing package baseline. For 1.3.0 use a matched local ecosystemServices 2 CLI, SDK and debug host until the corresponding tools are released. Keep public workflow pins unchanged. Set `AIDES_COMPONENT_CLI` to the absolute path of `cli/index.mts` in that checkout. Read [the development checklist](AGENTS.md) before editing.

~~~sh
export AIDES_COMPONENT_CLI="${AIDES_COMPONENT_CLI:?Set the absolute path to a CLI with ecosystemServices 2}"
for check in inspect validate locales test
do
  node "$AIDES_COMPONENT_CLI" "$check" component || exit 1
done
for fixture in test/fixtures/contracts*.json
do
  node "$AIDES_COMPONENT_CLI" test component "$fixture" || exit 1
done
node --test test/*.test.mjs
node "$AIDES_COMPONENT_CLI" package component dist
node "$AIDES_COMPONENT_CLI" verify dist/*.zip dist/*.sha256
~~~

Test with synthetic files in a disposable debug workspace. Do not publish
test archives. GitHub Releases are for following changes. Install official
components only from the signed Aides catalog.

### Google Docs verification

Run the four offline preview states in English and Simplified Chinese for
views/googledocs.json and views/docxcopy.json. Use the synthetic contract
cases in test/fixtures/contracts-googledocs.json. In a disposable host,
install 1.2.0 first, then update in place. Check original bindings before
adding a separate Google source. Run EcoE04Tests in the matching host.
Use only approved test projects for live verification. Check revoked
access, a second account, duplicate headings, interrupted writes, stale
revisions, a read-only document and the saved copy independently.

### Chat verification

Use an isolated debug host and the synthetic files below. Compare the two
Sprint anchors in Chat. Verify a staged change appears separately from the
write receipt. Decline a Pages inspection, then approve a fresh one and check
the counts. Close Pages and expand the card. Confirm there is no new process,
launch request or operation. Revoke the binding and verify that old cards no
longer show fields or offer navigation. Repeat after expiry and from another
device. Check both languages and an empty document.

### Offline verification

Set AIDES_DESKTOP to the debug executable. Preview synthetic content with
`node "$AIDES_COMPONENT_CLI" preview component views/editor.json normal test/fixtures/preview.json zh-Hans`.
Also verify English and the empty, error and denied states. Confirm a blank
draft and a styled draft open in an independent reader. Use a synthetic
DOCX with two Sprint headings, a split bold date, header, image and footnote.
Change the second date only. Verify both dates, formatting, numbering, header,
image relationship and footnote after reopening the copy. Substitute the
source after requesting approval and verify the write fails. Disable the Area
and verify the old selection is unusable after enabling again.

### Pages verification

Use a disposable test Mac, an authorized test profile, a synthetic image and
an empty output folder. Preview views/pages.json in English and Simplified
Chinese in normal, empty, denied and error states. Opening the page must not
launch Pages. Check a blank draft, a selected template and a three-page English
and Chinese monthly report. Include two placeholders, a text box, a table
and an image. Verify target selection, the second placeholder, a unique
passage, paragraph, font, table cells, picture, page and section counts by
reopening each copy. Test a separate page layout document and all export
formats in their intended readers. Compare source bytes after every step.

Change the source before approval, repeat a filename, cancel the review,
revoke access, disconnect the target and check an unsupported client. No
case may silently switch device or replace a file. Check the output before
a retry when completion is uncertain. Recheck the DOCX editor without
Pages permission. Use only an official signed catalog in production.

### Pages 文稿（开发版操作核对）

在当前领域单独连接“Mac 上的 Pages 文稿”，选定 Mac，并在该机办理自动化授权。
仅新建可只选创建，使用模板时再选浏览模板。编辑已有文件须同时勾选检查，
按提示选择已下载、未加密的单文件 .pages 文稿、可选图片及输出目录。
将“Pages 文稿”页面绑定至该连接。聊天技能和模型访问需另外授权。

先检查概览，序号从 1 开始，文字起点从 0 开始。无正文的布局文稿可选文本框、
形状和占位文字。请核对标签及序号。每次编辑都从所选源文件开始，填写新文件名和
更改内容后重新检查，再批准另存副本。若要接续编辑，请重新选择刚保存的新文件。
导出 PDF、Word 或 EPUB 后请分别核对排版、字体、表图和分页。仅 synced 表示系统
报告已同步。结果不明时先核对活动记录和输出目录。原件、其他窗口未保存的修改及
独立的 Word 离线编辑器均不受影响。

## Contributing

Follow the [contribution guide](CONTRIBUTING.md) and [development checklist](AGENTS.md).
Include a synthetic regression case and describe any changes to permissions
or compatibility in the [changelog](CHANGELOG.md).

## License

[MIT](LICENSE). Retain the copyright and permission notice in copies.
