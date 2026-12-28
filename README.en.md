<div align="center">

# dsh Agent Style

**Fourteen agent-UI skins for DeepSeek Harness in one plugin — Claude Code, DeepSeek, WorkBuddy, Doubao, Baidu DuMate, Wenxin, Coze, Qwen, Qoder, Trae, Sensenova, ZCode, Grok and Antigravity — with one-click skin switching.**

> Forked from [Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) (MIT); upstream changes can be merged.

[![English](https://img.shields.io/badge/lang-English-blue.svg)](README.en.md)
[![简体中文](https://img.shields.io/badge/lang-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-red.svg)](README.md)
[![GitHub stars](https://img.shields.io/github/stars/Jessicaisleep/dsh-agent-style?style=flat&label=%E2%98%85&color=6d4aff)](https://github.com/Jessicaisleep/dsh-agent-style)
[![upstream](https://img.shields.io/badge/upstream-Nwflower%2Fdsh--claude--style-8a8a8a.svg)](https://github.com/Nwflower/dsh-claude-style)

</div>

## Preview

Switch between 14 agent skins under Appearance → Skins in plugin settings: Claude Code, DeepSeek, WorkBuddy, Doubao, Baidu DuMate, Wenxin, Coze, Qwen, Qoder, Trae, Sensenova, ZCode, Grok and Antigravity. Every skin carries its own brand lockup, brand accents, message bubbles and semantic colours, and applies to both light and dark appearances in one click. The brand switch under Theme style and the original colour-scheme manager (Claude, DeepSeek, Parchment, Forest, Dusk, Rose; edit/create/duplicate/rename/delete) remain available.

### Agent skins

<table>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-claude.png"><img src="docs/screenshots/skins/home-claude.png" alt="Claude Code skin" /></a><br />Claude Code</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-deepseek.png"><img src="docs/screenshots/skins/home-deepseek.png" alt="DeepSeek skin" /></a><br />DeepSeek</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-workbuddy.png"><img src="docs/screenshots/skins/home-workbuddy.png" alt="WorkBuddy skin" /></a><br />WorkBuddy</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-doubao.png"><img src="docs/screenshots/skins/home-doubao.png" alt="Doubao skin" /></a><br />Doubao</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-wenxin.png"><img src="docs/screenshots/skins/home-wenxin.png" alt="Wenxin skin" /></a><br />Wenxin</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-qwen.png"><img src="docs/screenshots/skins/home-qwen.png" alt="Qwen skin" /></a><br />Qwen</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-coze.png"><img src="docs/screenshots/skins/home-coze.png" alt="Coze skin" /></a><br />Coze</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-trae.png"><img src="docs/screenshots/skins/home-trae.png" alt="Trae skin" /></a><br />Trae</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-qoder.png"><img src="docs/screenshots/skins/home-qoder.png" alt="Qoder skin" /></a><br />Qoder</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-sensenova.png"><img src="docs/screenshots/skins/home-sensenova.png" alt="Sensenova skin" /></a><br />Sensenova</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-zcode.png"><img src="docs/screenshots/skins/home-zcode.png" alt="ZCode skin" /></a><br />ZCode</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-grok.png"><img src="docs/screenshots/skins/home-grok.png" alt="Grok skin" /></a><br />Grok</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-dumate.png"><img src="docs/screenshots/skins/home-dumate.png" alt="Baidu DuMate skin" /></a><br />Baidu DuMate</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-antigravity.png"><img src="docs/screenshots/skins/home-antigravity.png" alt="Antigravity skin" /></a><br />Antigravity</td>
  </tr>
</table>

Where the host declares the matching native slots, the home greeting headline, the workspace execution-machine mark and the official team icon on the self-drawn model seat use those slots first, and plugin section groups and custom entries found in search open their section details directly. When the host supports deletion reservations, archived-session deletion holds the write lock before removing storage and archive membership, while storage backends that cannot delete sessions (such as SQLite) refuse explicitly and keep the session. Older hosts without these capabilities keep the previous behavior.

### Claude

<table>
  <tr>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/claude-home-light.png" alt="Claude style, Code home (light)" /></td>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/claude-home-dark.png" alt="Claude style, Code home (dark)" /></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/claude-conversation-light.png" alt="Claude style, conversation view (light)" /></td>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/claude-conversation-dark.png" alt="Claude style, conversation view (dark)" /></td>
  </tr>
</table>

> Code home above, conversation view below; light on the left, dark on the right.

### DeepSeek

<table>
  <tr>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/deepseek-home-light.png" alt="DeepSeek style, Code home (light)" /></td>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/deepseek-home-dark.png" alt="DeepSeek style, Code home (dark)" /></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/deepseek-conversation-light.png" alt="DeepSeek style, conversation view (light)" /></td>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/deepseek-conversation-dark.png" alt="DeepSeek style, conversation view (dark)" /></td>
  </tr>
</table>

> Deepy the pixel whale stands on the input box across eight states:

<table>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/idle.gif" width="120" alt="Idle" /><br />Idle</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/thinking.gif" width="120" alt="Thinking" /><br />Thinking</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/typing.gif" width="120" alt="Answering and calling tools" /><br />Answering and calling tools</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/conducting.gif" width="120" alt="Conducting subagents" /><br />Conducting subagents</td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/notification.gif" width="120" alt="Waiting on you" /><br />Waiting on you</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/error.gif" width="120" alt="Failed" /><br />Failed</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/happy.gif" width="120" alt="Finished" /><br />Finished</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/sleeping.gif" width="120" alt="Asleep" /><br />Asleep</td>
  </tr>
</table>

## Local mascot packs

Import a directory or ZIP under Appearance → Mascot to pin a local character or switch by model. Packs reuse existing scenes with default action rotation, ping-pong frames, clips, a shared reference height and optional audio. The plugin bundles no third-party character artwork and executes no pack code. See [Local mascot packs](docs/MASCOT-PACKS.md) for the format and storage contract.

## Installation

Add the package name from the official Plugins page, or install from a terminal:

```
dsh-agent-style
```

```bash
dsh plugin --profile web add link:/path/to/dsh-agent-style        # local directory
dsh plugin --profile web add github:Jessicaisleep/dsh-agent-style # GitHub repository
```

Also available from the [plugin market](https://github.com/dsh-market/dsh-market) or the Skin Center of dsh-web-all. Enable one theme at a time; dsh ≥ 0.2.2-rc.3 is required (no upper version limit; verified on 0.3.0-rc.4, 0.4.0-alpha.1 and 0.4.0-rc.1), and restart DeepSeek Harness after installing.

## Fonts

> Anthropic Sans, Anthropic Serif and Anthropic Mono have no public release; this repository only offers personal-study [copies](https://github.com/Jessicaisleep/dsh-agent-style/tree/master/packages/assets/src/fonts/anthropic).

To enable them, install the `.ttf` files on your system, or copy them into `$DSH_HOME/dsh-claude-style/fonts/` and reload the page.

## Documentation

| Document | Contents |
| --- | --- |
| [Architecture](https://github.com/Jessicaisleep/dsh-agent-style/blob/master/docs/ARCHITECTURE.md) | Repository layout, engine and half boundaries, cross-module invariants |
| [Design tokens](https://github.com/Jessicaisleep/dsh-agent-style/blob/master/docs/STYLE.md) | Palette, typography, shape, motion and layer rules |
| [Architecture decisions](https://github.com/Jessicaisleep/dsh-agent-style/blob/master/docs/adr/README.md) | One page per direction: background, decision, consequences, revisiting conditions |
| [Changelog](docs/CHANGELOG.md) | Version history |
| [Contributing](https://github.com/Jessicaisleep/dsh-agent-style/blob/master/CONTRIBUTING.md) | Contribution flow and change-fragment format |

## License

Except where otherwise stated, this repository is licensed under MIT (see [LICENSE](LICENSE)).

The Sodium rendering engine is licensed under the [PolyForm Shield License 1.0.0](packages/client/src/features/sodium/LICENSE). Third-party code and asset notices are listed in [THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md).

## Acknowledgements

- Forked from [Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) (MIT); its theme engine, components and artwork are retained. The 14 agent-skin palettes, brand lockups and skin switcher are new in this fork.
- "Sodium" (钠) is named after Minecraft's [Sodium](https://github.com/CaffeineMC/sodium) rendering mod; this plugin is not affiliated with it.
- The message navigator follows SherUnlocked-4869's [dsh-plugin-msg-nav](https://github.com/SherUnlocked-4869/dsh-plugin-msg-nav) (MIT).
- The animation frames of Deepy the pixel whale come from the Deepy whale theme pack drawn by calmly-eating-bugs ([@wp3171216237](https://github.com/wp3171216237)), and ship with the plugin by the author's permission; GIFs of all 20 animations are in [docs/gifs/](https://github.com/Jessicaisleep/dsh-agent-style/tree/master/docs/gifs).
- The whale girl pixel emoji set came with issue #224.
- The enhanced animations in the conversation area are modified from [dsh-chat-ux](https://github.com/alm-allen/dsh-chat-ux) (MIT).
- Clawd is a character of Anthropic. Its frames are not covered by the MIT license (see [LICENSE](LICENSE)). This plugin is an unofficial fan work, not affiliated with or endorsed by Anthropic.

## Related projects

> Want to import your Claude Code / Codex session history into DSH and keep the conversation going? Try the author's companion plugin [Nwflower/dsh-chat-import](https://github.com/Nwflower/dsh-chat-import).

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=Jessicaisleep/dsh-agent-style&type=Date)](https://star-history.com/#Jessicaisleep/dsh-agent-style&Date)
