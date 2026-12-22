<p align="center">
  <img src="public/codelens.svg" width="76" height="76" alt="CodeLens logo">
</p>

<h1 align="center">CodeLens</h1>

<p align="center">
  Inspect browser extensions before you install them.<br>
  Read the source, review permissions, and compare findings across Chrome, Edge, and Firefox.
</p>

<p align="center">
  <a href="https://codelens.site">Open CodeLens</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="https://codelens.site/docs">Documentation</a>
</p>

![CodeLens homepage with the extension store URL field and Analyze button](docs/screenshots/home.png)

## Inspect an extension

1. Copy a public listing URL from the Chrome Web Store, Microsoft Edge Add-ons, or Firefox Add-ons.
2. Paste it into [CodeLens](https://codelens.site) and choose **Analyze**. The web app works without a browser add-on.
3. Read the findings in **Overview**, then check **Manifest** for requested permissions and **Inspector** for the code that uses them.
4. Export a TXT or JSON report, or open [Compare](https://codelens.site/compare) and add another listing to compare the results.

For direct access from store pages, install the optional [Chrome extension](https://chromewebstore.google.com/detail/ehaocblggffmileeoeoiafpfjegonhjj) or [Edge add-on](https://microsoftedge.microsoft.com/addons/detail/codelens-extension-sourc/dmgopgfalpffbbkfnjmmaophkkedaclg).

## Screenshots

The screenshots show the web app running locally. The analysis and comparison views use fictional sample packages. Select any image to see it at full size.

| Overview | Compare |
| --- | --- |
| [![Safety score, findings, and report exports](docs/screenshots/overview.png)](docs/screenshots/overview.png) | [![Three sample extensions compared by safety score, permissions, and trackers](docs/screenshots/compare.png)](docs/screenshots/compare.png) |
| **Source inspector** | **Manifest** |
| [![File tree and highlighted JavaScript source](docs/screenshots/inspector.png)](docs/screenshots/inspector.png) | [![Permission list beside the manifest JSON](docs/screenshots/manifest.png)](docs/screenshots/manifest.png) |
| **Audio preview** | **Documentation** |
| [![MP3 playback with looping, speed controls, and download](docs/screenshots/audio.png)](docs/screenshots/audio.png) | [![Getting started guide with section navigation](docs/screenshots/docs.png)](docs/screenshots/docs.png) |

<details>
<summary>Mobile dashboard</summary>

<p align="center">
  <a href="docs/screenshots/mobile.png"><img src="docs/screenshots/mobile.png" width="320" alt="CodeLens overview on a phone with five analysis tabs"></a>
</p>

</details>

## How to read the results

The server retrieves the extension package from the store. The browser unpacks the files and runs static checks against the manifest and source code.

| View | What to look for |
| --- | --- |
| **Overview** | A higher safety score means fewer or lower-weight findings under the current checks. Read the individual findings before drawing conclusions. |
| **Network** | Search domain names referenced in the package. A reference alone does not establish that the extension contacted that domain. |
| **Files** | Explore folders, search filenames, and review the file-type breakdown. |
| **Inspector** | Read source and preview images, audio, or video. Playback depends on browser codec support. |
| **Manifest** | Review declared permissions, host access, and entry points alongside the JSON. |

Automated checks can miss issues or flag harmless patterns. A score of 100 does not guarantee safety. Edits in the inspector stay in the current session. Package downloads use the original archive.

## Run locally

Use Node.js 20.9 or newer and npm. The repository includes a lockfile.

```bash
git clone https://github.com/Subhan-Haider/CodeLens-Website.git
cd CodeLens-Website
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To explore the dashboard without fetching a store package, open the [built-in simulation](http://localhost:3000/analyze?url=demo&demo=true). Its example findings are synthetic and differ from the screenshot fixtures.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npx tsc --noEmit` | Check TypeScript without generating JavaScript |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build after building |

## Code map

The web app uses Next.js App Router, React, TypeScript, Tailwind CSS, and JSZip.

- [Store detection](lib/extension-utils.ts) and [package retrieval](app/actions/analyzer.ts) handle store links and downloads.
- [Analysis engine](lib/analysis-engine.ts) unpacks files, runs the audit, and generates findings.
- [Dashboard](app/analyze/page.tsx) coordinates the analysis views and report exports.
- [File explorer](components/CodeExplorer.tsx) and [media preview](components/MediaPreview.tsx) render package contents.
- [Comparison](components/CompareExtensions.tsx) runs the analyzer for each submitted listing.
- See the [Chrome guide](Chrome%20Extension/README.md) and [Microsoft Edge guide](Microsoft%20Edge%20Extension/README.md) for installation, shortcuts, and screenshots.

## Troubleshooting

- **Store download fails** — Check that the link opens a public extension listing. If the store rate-limits requests, retry later. Use the simulation above to check the UI independently.
- **A media preview fails** — Check the file size and browser codec support. Use **Download file** to inspect the original asset when available.
- **Hydration warnings mention `bis_skin_checked`** — Retry in a clean browser profile. Browser add-ons can modify the page before React loads.

## Contributing

Fork the repository, create a branch, and open a pull request against `main`. Include reproduction steps for fixes and desktop and mobile screenshots for visual changes. Follow [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

For security reports, see the [security policy](SECURITY.md).

## License

[MIT](LICENSE) for source code · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) for assets

Built by [Subhan Haider](https://github.com/Subhan-Haider).
