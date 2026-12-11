# Answer datasets

Wikidata structured data is offered under CC0 (https://www.wikidata.org/wiki/Wikidata:Licensing). Review each snapshot for category membership, English common names, ambiguous aliases and inappropriate entries before importing. The extraction query is a candidate discovery mechanism, not a taxonomic authority. Large queries may time out.

```sh
node scripts/fetch-wikidata-answers.mjs 10 /tmp/birds.json
# Review the snapshot before importing.
node scripts/import-answers.mjs 10 /tmp/birds.json
npm test
```

Keep reviewed snapshots and source metadata in version control. Never fetch external data during gameplay. Future adapters: MusicBrainz instrument data, GeoNames cities, ISO 639-3 languages. Verify each source's redistribution terms before importing. No external snapshot has yet been reviewed or imported by this change.
