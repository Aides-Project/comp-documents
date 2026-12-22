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
