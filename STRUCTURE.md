# How this repo is organized

One repo holds every project from the channel. Projects are grouped by **section**, and each project lives in its own folder with everything needed to run it.

```
youtube-tutorials/
├── README.md            ← index of every project (start here)
├── STRUCTURE.md         ← this file
├── LICENSE
├── coding/              ← section
│   ├── README.md        ← list of projects in this section
│   └── realtime-chat-app/
│       ├── README.md    ← how to run it + how it maps to the video
│       ├── thumbnail.png
│       └── ...code
├── robotics/
│   └── README.md
├── other/
│   └── README.md
├── _template/
│   └── README.md        ← copy this when adding a project
└── .github/             ← issue form and the automatic check
```

## Sections

| Folder | Put a project here if it's mainly... |
| --- | --- |
| `coding/` | software: apps, websites, servers, scripts, games |
| `robotics/` | code that runs on or controls hardware: robots, Arduino, Raspberry Pi, sensors |
| `other/` | anything that doesn't fit the two above |

If a project fits more than one, pick the one a viewer would look in first. A new section (for example `ai/`) is worth adding once there are about three projects that belong in it.

## Project folders

- **Name:** lowercase words joined by dashes, describing what you build, not the video title. Example: `realtime-chat-app`, not `ep01` or `Build-a-Real-Time-Chat-App`.
- **Contents:** the finished code exactly as it is at the end of the video, so it matches what viewers see.
- **Multi-part videos:** keep one folder per part (`realtime-chat-app`, `realtime-chat-website`) and link them to each other in their READMEs.
- **Never commit:** `node_modules/`, virtual environments, build output, `.env` files, API keys, or large media. `.gitignore` already covers the common ones.

Every project folder has a `README.md` with the same sections, in this order:

1. Title, one-line summary, and the YouTube link
2. What you'll build
3. Requirements
4. Run it
5. How it works (mapped to the video's chapters)
6. Common problems
7. Next video, if there is one

## Adding a new project

1. Pick the section and create `<section>/<project-name>/`.
2. Copy in the finished code (no installed dependencies or secrets).
3. Copy `_template/README.md` into the folder and fill it in. Add the video thumbnail as `thumbnail.png`.
4. Add a row to the section's `README.md` and to the **Find a project** table in the main `README.md` (number = episode number). Update the project count badge.
5. Commit with a message like `Add coding/realtime-chat-app (episode 01)` and push. The **Check projects** action confirms every project installs and its code parses.
