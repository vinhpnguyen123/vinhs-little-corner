# Content model

Describes the publication data later builders implement. No application code exists for it yet.

## Schema

```ts
// The default is pending. The pending variant declares no usable value.
type Field<T> =
  | { status: 'pending'; value?: never; evidence?: never }
  | { status: 'approved'; value: T; evidence: string }; // evidence: public-safe reference ID, never the evidence itself

type Link = { label: string; url: string }; // https only
type StackItem = { name: string; purpose: string };
type Art = { src: string; alt: string };

type Chapter = {
  slug: Field<string>; // lowercase words joined by hyphens, unique
  title: Field<string>;
  attribution: Field<string>;
  contribution: Field<string>;
  beats: {
    spark: Field<string>; // owner-written
    question: Field<string>;
    build: Field<string>;
    result: Field<string>;
    lesson: Field<string>; // owner-written
  };
  stack: Field<StackItem>[];
  limitations: Field<string>[];
  links: Field<Link>[];
  art: Field<Art>[];
};
```

**Limitation:** the type is not a privacy safeguard. Casts, `any` and widened values can get past it, and any text written into a source file is public once committed, whatever its type. Never write unapproved text into the repository; check diffs for it. The allowlisted projection below controls what is rendered and serialized, not what is committed.

## Beats

Order is fixed. Render in this order, not in object key order.

| Beat | Holds | Writer |
| --- | --- | --- |
| Spark | Why the owner chose it | Owner only. Empty until supplied. |
| Question | The specific constraint or problem | Pending approval per chapter |
| Build | The owner's contribution, engineering choices and trade-offs | Pending approval per chapter |
| Result | Observed outcome with limits and measurement conditions | Pending approval per chapter. No unapproved metrics. |
| Lesson | The owner's own reflection | Owner only. Empty until supplied. |

Nobody drafts, suggests or fills in Spark or Lesson on the owner's behalf.

## Public projection

`project(chapters)` runs before any rendering or serialization. The page, metadata, deep links and client props receive only its output. Inline chapters and the "More info" dialog share this one typed source.

- **Allowlist:** it builds a new object by naming each permitted field. It never copies or spreads a source record and deletes from it, so a new field is private until someone adds it.
- Only `approved` values are copied. `status` and `evidence` are not emitted.
- Pending list entries are dropped. A pending optional value is omitted, with no placeholder.
- A chapter is withheld from production until all five beats are approved. It also needs approved contribution, evidence and artwork, plus a slug and title.
- A withheld chapter is absent: no `?project=slug` target, card, index entry, count, teaser, metadata or client data.
- Previews use the same projection.

Whether pending attribution also withholds a chapter is **Pending** — evidence needed: owner decision. Until then, withhold it.

## Chapter status

Planned order is in `DECISIONS.md`. No chapter has approved content.
