<div align="center">

# Linux-CMD · YouTube Tutorials

**The source code for every project on the Linux-CMD YouTube channel, in one place.**

Find the video you watched, open its folder, and you'll have the finished code plus a guide to run it.

[![YouTube](https://img.shields.io/badge/YouTube-@linux--CMD-red?logo=youtube)](https://www.youtube.com/@linux-CMD)

[![Check projects](https://github.com/linux-cmd/youtube-tutorials/actions/workflows/check.yml/badge.svg)](https://github.com/linux-cmd/youtube-tutorials/actions/workflows/check.yml)
![Projects](https://img.shields.io/badge/projects-1-4ade80)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

</div>

---

## Find a project

| # | Project | Section | What you build | Stack | Video |
| --- | --- | --- | --- | --- | --- |
| 01 | [Real-time chat app](coding/realtime-chat-app) | Coding | A chat server and any number of terminal clients that message each other instantly | Node.js, WebSockets (`ws`) | [▶ Watch](https://www.youtube.com/watch?v=nTZUCbLJgYY) |

New videos are added to the top of their section and to this table.

## Sections

| Section | What's in it |
| --- | --- |
| [**Coding**](coding) | Apps, servers, and scripts: web, Node.js, Python, and more |
| [**Robotics**](robotics) | Robot code, microcontrollers, sensors, and hardware builds |
| [**Other**](other) | Everything else: tools, setups, and one-off experiments |

How the repo is laid out, and how new projects are added, is explained in [STRUCTURE.md](STRUCTURE.md).

## Use a project

```bash
git clone https://github.com/linux-cmd/youtube-tutorials.git
cd youtube-tutorials/coding/realtime-chat-app
```

Every project folder has its own `README.md` with what you need installed, how to run it, and how the code maps to the video.

Only want one project? Download the repo as a ZIP (**Code → Download ZIP**) and keep the folder you need, or use a sparse checkout:

```bash
git clone --filter=blob:none --sparse https://github.com/linux-cmd/youtube-tutorials.git
cd youtube-tutorials
git sparse-checkout set coding/realtime-chat-app
```

## Questions

Stuck on a tutorial? [Open an issue](https://github.com/linux-cmd/youtube-tutorials/issues/new/choose) and say which project and which step. You can also ask in the video's comments on [YouTube](https://www.youtube.com/@linux-CMD).

## License

[MIT](LICENSE): use the code in your own projects, school work, or anything else.
