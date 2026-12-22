# Documents

Review a selected DOCX offline with Aides 0.9.0 or later and its Office helper.
Enable Documents in one Area. Bind the connector to the chosen source with read
access and enable the review Skill with that connector. In a local Chat ask
“Which section mentions the launch? Quote the paragraph and check heading levels.”
Duplicate headings require a second selection. Only a structural preview is supported.

The package has no network, account, background task, script or dataset.
Revoke the file grant to end access. Uninstalling does not delete the original.
This first version requires no data migration.

## Development

Use Node 24.12+ and a separate checkout of Aides-Project/components at the
commit pinned by .github/workflows/check.yml. Set AIDES_COMPONENT_CLI to its
absolute cli/index.mts path. See AGENTS.md before editing.

~~~sh
for check in inspect validate locales test
do
  node "$AIDES_COMPONENT_CLI" "$check" component || exit 1
done
node "$AIDES_COMPONENT_CLI" test component test/fixtures/contracts.json
node --test test/*.test.mjs
node "$AIDES_COMPONENT_CLI" package component dist
node "$AIDES_COMPONENT_CLI" verify dist/*.zip dist/*.sha256
~~~

Use only a disposable debug workspace with synthetic files. Production
installation requires the signed official catalog. Do not publish test archives.

## Draft and save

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

Keep the host and client on compatible 0.9.0 builds with file and format v1,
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
