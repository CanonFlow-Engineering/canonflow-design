# CanonFlow design baseline

Version **0.1.0** defines the shared design tokens, evidence presentation, and accessibility defaults for CanonFlow applications. The canonical file is [DESIGN.md](DESIGN.md). The browser reference reads CSS custom properties exported from that file.

## Preview the reference

Use Node 24.19.0 and Python 3. From the repository root, run these commands.

```sh
npm ci
npm run check
npm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory .build/reference
```

Open the reference at [localhost:4173](http://localhost:4173/). Use the theme control to see System, Light, and Dark. Try the source link and correction history with a keyboard and at a narrow viewport. The page uses synthetic data and includes local Inter and IBM Plex Mono fonts. Font versions and license files are listed in [reference/fonts](reference/fonts/).

Open the [device samples](http://localhost:4173/samples/) to compare one synthetic case on Windows, macOS, iPad, foldable, Android phone, iPhone, watch, and TV layouts. The build also writes `.build/reference/canonflow-form-factors.html` as a standalone page with embedded fonts. Open that file directly to use the same layout and appearance controls offline.

Use **Brand palette** to preview CanonFlow Blue, Teal, Plum, or Graphite. The selected preset applies to both case views in Light and Dark. Record the reviewed preset and baseline revision when adopting a client brand profile. [Brand palettes](DESIGN.md#brand-palettes)

Choose **A2UI** to render the case with the A2UI v1.0 Lit renderer and a small local catalog. Change **Evidence revision** to see an `updateDataModel` message update the mounted surface. Inspect the messages and the exact `DESIGN.md` source below the case. The renderer uses the gallery's exported theme roles. **Reference** opens the HTML case view. [A2UI client integration](https://a2ui.org/guides/client-integration/)

The install step applies the TypeScript declaration corrections in `patches/@a2ui+web_core+0.17.0.patch` for the pinned SDK.

## Adopt it in an application

1. Record the reviewed baseline Git revision in the application's design or agent guidance. Use that revision throughout a task.
2. Read the baseline and the application's existing UI guidance before changing a screen. Map existing components to the baseline roles. Record product overrides with their reason and scope.
3. Export the tokens in the format the host consumes. Map the platform's theme setting to the light or dark group. Use the same token names in each theme.
4. Exercise the same task in both themes and on the product's supported input modes. Check source access, visible focus, contrast, text scaling, and narrow layout. Include missing or conflicting evidence in the fixture.
5. Propose shared changes in this repository and review their effect in a second application before updating adoption references. Keep baseline updates deliberate so agent turns use stable defaults.

The tooling uses Google's open DESIGN.md format. `npm run build` produces the reference CSS. Run `npm exec -- designmd export DESIGN.md --format dtcg` to inspect the portable token values. This pinned exporter puts keys such as `light.canvas` and `dark.canvas` in the `color` group. Map those keys to the native resources described in the platform guide. [DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)

Use the [platform guide](docs/platforms.md) to map the roles into Android Material 3, Apple interfaces, Windows Fluent, and Avalonia. The application retains its platform's controls and accessibility behavior. Exercise the same evidence task on each target.

| Product family | First pattern to adopt |
| --- | --- |
| CanonFlow, GSTFlow, EDIFlow, ONDCFlow | A bounded check result with a source, ruleset version, and unresolved conditions |
| Assay and its playgrounds | Producer verdict, observed scope, and missing checks |
| Hallmark and CanonForge | Delivery plan or release decision with its evidence and current status |
| Workstream and HydraLattice | Accountable decision history or schema fidelity report |
| VERA | Case summary, exact evidence reference, and correction history |
| Foundation site, docs, Labs, and Incubation | Readable hierarchy, project identity, and truthful capability status |

## Verify a change

Run `npm run check` for format, token references, and declared contrast pairs. Run `npm run typecheck` and `npm test` for TypeScript compilation, theme decoding, and the reference's CSS token links. Use the pinned TypeScriptAssay runtime to run `doctor` and `verify` against this repository and retain its JSON receipt. The policy declares the pure theme decoder, the browser and build boundaries, and the compiler and test commands.

Build the reference before scanning it. Run the local HTML5Assay `chain .build/reference --policy cff-web-strict --format json` with the pinned runtime from the estate instructions. Run CssAssay with its `modern` profile over the preview CSS. Retain the commands, scope, verdicts, and raw outputs.

TypeScript is the source for the browser and build scripts. The compiler produces the preview modules. The HTML5Assay chain covers HTML5Assay, TypeScriptAssay, JavaScriptAssay, and STEAssay. CssAssay supplies a separate CSS policy receipt. Use browser and assistive-technology checks for rendered behavior. Use a terminology check on the actual product copy when the product supplies a STEAssay policy. Compare the approved interface in subsequent turns to catch visual changes outside the scope of a static rule. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## A2UI and distribution

Start VERA with a regular case view. If a second host needs a composed case brief, pilot a read-only A2UI surface with registered components for the outcome summary, source reference, and unresolved items. Pin the protocol and catalog revision. The renderer applies local tokens and native accessibility semantics. VERA provides currently authorized data and evidence links. Keep the same brief available as plain text and validate the host's message and action schema. [A2UI catalogs](https://a2ui.org/concepts/catalogs/) · [A2UI v1.0 protocol](https://a2ui.org/specification/v1.0-a2ui/)

Review baseline changes on local Forgejo. An approved public copy can be shared through Designmd.ai under its upload terms. Follow the estate's single-commit publication policy for any authorized GitHub release. [Designmd.ai terms](https://designmd.ai/terms)

## License

The CanonFlow design baseline, sample interfaces, and tooling are available under the [Apache License 2.0](LICENSE). The packaged Inter and IBM Plex Mono fonts retain their [SIL Open Font License 1.1 notices](reference/fonts/README.md).

The declaration patch in `patches/` modifies TypeScript declarations from the Apache-licensed A2UI SDK. [A2UI license](https://github.com/a2ui-project/a2ui/blob/main/LICENSE)
