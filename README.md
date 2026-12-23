# Documents

Documents 1.1 requires Aides 0.8.1 or later. Choose the DOCX editor for
offline Word files or connect Pages on a selected Mac. The two editors use
separate grants. You can keep using DOCX without Pages or Automation access.
Older clients should stay on Documents 1.0 until they can upgrade.

## Offline Word documents

Review a selected DOCX with the bundled Office helper.
Enable Documents in one Area. Bind the connector to the chosen source with read
access and enable the review Skill with that connector. In a local Chat ask
“Which section mentions the launch? Quote the paragraph and check heading levels.”
Duplicate headings require a second selection. Only a structural preview is supported.

The package has no network, account, background task, script or dataset.
Revoke the file grant to end access. Uninstalling does not delete the original.
The upgrade adds no document store or data migration. Review the new
permissions before updating and confirm existing bindings after upgrading.

## Pages on a selected Mac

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
4. For a new report, choose Create a Pages document and use a new .pages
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

Use a unique, nonempty literal match to change a passage. An empty match is rejected. For a placeholder, verify the
index and tag. Replacing all text requires enabling the extra option and may
remove formatting throughout the selected object. Body paragraphs use one
line each. Apply an installed PostScript font name, a size from 6 to 144 pt,
or both. Paste plain tab-separated rows for a table. Use at most 12 rows,
8 columns and 48 nonempty cells. Reject formula prefixes. For a picture, use
the bound image and specify a page, position and dimensions in points.
The document layout and Pages version determine whether a blank page or
section can be added.

Save a native copy as .pages, or export to .pdf, .docx (Word) or .epub.
Use a new leaf name of at most 160 UTF-8 bytes with the matching lowercase
extension. Check the document in the intended reader. Representative text
and supported structure can be checked, but exact pagination, floating
objects, fonts, annotations and styles may differ. Only a verified result
confirms the local output. Only synced reports system sync. Check visibility
separately on another device.

If Pages is unavailable, check the selected Mac, active login, Automation
permission, downloads, fonts and any dialogs. For a changed source, reopen
the selection and inspect again. Resolve a collision with a fresh name.
Stop after denial or cancellation. After an interruption or unknown result,
check Activity and the destination before another attempt. Never repeat
automatically. Removing the binding or uninstalling does not delete original
documents or independently saved copies.

### Pages 文稿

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

## Development

Use Node 24.12+ and a separate checkout of Aides-Project/components at the
commit pinned by .github/workflows/check.yml. Set AIDES_COMPONENT_CLI to its
absolute cli/index.mts path. See AGENTS.md before editing.

~~~sh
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

Use only a disposable debug workspace with synthetic files. Production
installation requires the signed official catalog. Do not publish test archives.

## Draft and save DOCX

Bind the editor and Skill to the same connector in the Area. Select an output
directory separately and grant creation to save new files. Keep source updates
disabled for ordinary use. The source may be one document. To insert a PNG,
choose a dedicated source folder containing only the template and intended
image, grant list and read, then pick exactly one image. A folder grant covers
its contents. Restrict it before continuing if it contains other material.

In the editor, choose New draft or select a template. Search the outline,
expand the intended paragraph and narrow the original passage to one unique
match. Review the before and after text. Stage the change, inspect the staged
paragraphs, then request Save As in the same row. Changing a field invalidates
the preview. Use a new .docx leaf name. Replacement requires a separate update
grant, the replacement option and host approval. The editor stages one change
at a time. Use local Chat for a batch, for example “Fill the report template
with these findings and insert a table under the second Results heading.
Show the differences and save a copy as Review.docx.”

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

Keep the host and client on compatible 0.8.1 or later builds with file and format v1,
including selected-file page sources and format projections. No Microsoft
account, Office installation or Widget is required. English is the fallback
language. Simplified Chinese is included. External originals and approved
copies stay in their selected locations after uninstall. Revoke grants or
disable the Area to stop access. Rebinding and restarting require fresh handles.

## Offline verification

Set AIDES_DESKTOP to the debug executable. Preview synthetic content with
`node "$AIDES_COMPONENT_CLI" preview component views/editor.json normal test/fixtures/preview.json zh-Hans`.
Also verify English and the empty, error and denied states. Confirm a blank
draft and a styled draft open in an independent reader. Use a synthetic
DOCX with two Sprint headings, a split bold date, header, image and footnote.
Change the second date only. Verify both dates, formatting, numbering, header,
image relationship and footnote after reopening the copy. Substitute the
source after requesting approval and verify the write fails. Disable the Area
and verify the old selection is unusable after enabling again.


## Pages verification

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
