<p align="center">
  <img src="icons/icon-128.png" width="72" height="72" alt="CodeLens logo">
</p>

<h1 align="center">CodeLens for Microsoft Edge</h1>

<p align="center">Inspect extension packages, review permissions, and read source files in Microsoft Edge.</p>

<p align="center">
  <a href="https://microsoftedge.microsoft.com/addons/detail/codelens-extension-sourc/dmgopgfalpffbbkfnjmmaophkkedaclg">Microsoft Edge Add-ons</a> ·
  <a href="#load-the-development-build">Local setup</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="../README.md">Website project</a>
</p>

![Package overview with the file tree, permissions, security findings, and script entry points](screenshots/overview.png)

## Inspect your first package

1. Open a supported listing in [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/codelens-extension-sourc/dmgopgfalpffbbkfnjmmaophkkedaclg) and select **CodeLens** in the Extensions menu.
2. Choose **Inspect source**. For a local package, select **Open explorer** and drop a CRX, XPI, or ZIP file into the file picker.
3. Check **Package summary** for the file count, manifest version, and unpacked size. Review **Permissions** and **Security findings** together.
4. Select an **Entry point** to read its script. Use the file tree to open `manifest.json` and check when the script runs.

The overview uses manifest checks. A flagged permission may be necessary for the extension’s purpose, and a clean result cannot guarantee safety.

## Screenshots

Captured in Chromium with the Microsoft Edge build v2.1.0. Tab Garden is a fictional sample package. The popup uses a simulated store tab and the loading screen uses simulated transfer progress. Select a screenshot for the full-size image.

| Toolbar popup | Open a package |
| --- | --- |
| [![Inspect source, download ZIP, or upload to GitHub](screenshots/popup.png)](screenshots/popup.png) | [![Store URL field and local file picker](screenshots/open.png)](screenshots/open.png) |
| **Loading and recent history** | **Settings** |
| [![Transfer progress and recent packages](screenshots/loading.png)](screenshots/loading.png) | [![Context menu switch and URL filters](screenshots/settings.png)](screenshots/settings.png) |

### Source viewer in dark mode

![JavaScript source with syntax highlighting and the selected file in the sidebar](screenshots/source.png)

The popup, explorer, settings, and privacy page follow the system color scheme.

## Explorer controls

| Control | What it does |
| --- | --- |
| Search field | Filter filenames, or prefix a query with `!` to search file contents. |
| Code, Markup, Images, Locales, Other | Show or hide groups of files. |
| Ctrl+P or Cmd+P | Open the command palette to jump to a file. |
| Download ZIP | Save the package as a ZIP from the toolbar popup. |
| Settings | Toggle the right-click menu or enter URL patterns, one per line. |
| Clear history | Remove the recent packages shown in the explorer. |

## Load the development build

This folder contains the browser extension. You can load it without starting the Next.js website.

1. Clone the [repository](https://github.com/Subhan-Haider/CodeLens-Website) or extract a source archive.
2. Make a working copy of **Microsoft Edge Extension** outside the repository. Exclude the reserved `_metadata` folder if present.
3. Enter `edge://extensions/` in the address bar and enable **Developer mode**.
4. Select **Load unpacked** and choose the working copy containing [manifest.json](manifest.json).
5. After changing files, refresh the working copy, select **Reload** on the extension card, and reopen the explorer.

If the popup closes immediately, open a supported store listing first. To start from a local file, open **Settings → Open explorer**.

## Privacy and sharing

Store links require a network request to retrieve the package. The explorer keeps recent inspections in browser storage. GitHub upload is optional and sends selected content to GitHub. Review repository visibility and only upload code you have permission to share.

[Extension privacy policy](PRIVACY_POLICY.md) · [Source license](LICENSE) · [Subhan Haider](https://github.com/Subhan-Haider)
