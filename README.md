<div align="center">

# dsh Agent Style

**把 Claude Code、DeepSeek、WorkBuddy、豆包、百度搭子、文心一言、Coze、千问、Qoder、Trae、商汤小浣熊、ZCode、Grok、反重力 14 种智能体界面风格装进 DeepSeek Harness，一个插件、一键切换皮肤。**

> 基于 [Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) 二次开发，MIT 协议继承上游；上游更新可继续合并。

[![简体中文](https://img.shields.io/badge/lang-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-red.svg)](README.md)
[![English](https://img.shields.io/badge/lang-English-blue.svg)](README.en.md)
[![GitHub stars](https://img.shields.io/github/stars/Jessicaisleep/dsh-agent-style?style=flat&label=%E2%98%85&color=6d4aff)](https://github.com/Jessicaisleep/dsh-agent-style)
[![upstream](https://img.shields.io/badge/upstream-Nwflower%2Fdsh--claude--style-8a8a8a.svg)](https://github.com/Nwflower/dsh-claude-style)

</div>

## 预览

在插件设置的「外观 → 皮肤」中直接切换 14 套智能体皮肤（Claude Code、DeepSeek、WorkBuddy、豆包、百度搭子、文心一言、Coze、千问、Qoder、Trae、商汤小浣熊、ZCode、Grok、反重力），每套皮肤自带品牌标志、品牌色、对话气泡与语义配色，点击即同时在明暗两套外观生效；「主题风格」中的品牌切换与原来的配色方案管理仍然保留，支持自定义配色、新建、复制、重命名与删除配色方案。

### 智能体皮肤

<table>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-claude.png"><img src="docs/screenshots/skins/home-claude.png" alt="Claude Code 皮肤" /></a><br />Claude Code</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-deepseek.png"><img src="docs/screenshots/skins/home-deepseek.png" alt="DeepSeek 皮肤" /></a><br />DeepSeek</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-workbuddy.png"><img src="docs/screenshots/skins/home-workbuddy.png" alt="WorkBuddy 皮肤" /></a><br />WorkBuddy</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-doubao.png"><img src="docs/screenshots/skins/home-doubao.png" alt="豆包 皮肤" /></a><br />豆包</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-wenxin.png"><img src="docs/screenshots/skins/home-wenxin.png" alt="文心一言 皮肤" /></a><br />文心一言</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-qwen.png"><img src="docs/screenshots/skins/home-qwen.png" alt="千问 皮肤" /></a><br />千问</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-coze.png"><img src="docs/screenshots/skins/home-coze.png" alt="Coze 皮肤" /></a><br />Coze</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-trae.png"><img src="docs/screenshots/skins/home-trae.png" alt="Trae 皮肤" /></a><br />Trae</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-qoder.png"><img src="docs/screenshots/skins/home-qoder.png" alt="Qoder 皮肤" /></a><br />Qoder</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-sensenova.png"><img src="docs/screenshots/skins/home-sensenova.png" alt="商汤小浣熊 皮肤" /></a><br />商汤小浣熊</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-zcode.png"><img src="docs/screenshots/skins/home-zcode.png" alt="ZCode 皮肤" /></a><br />ZCode</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-grok.png"><img src="docs/screenshots/skins/home-grok.png" alt="Grok 皮肤" /></a><br />Grok</td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-dumate.png"><img src="docs/screenshots/skins/home-dumate.png" alt="百度搭子 皮肤" /></a><br />百度搭子</td>
    <td align="center" width="33%"><a href="docs/screenshots/skins/home-antigravity.png"><img src="docs/screenshots/skins/home-antigravity.png" alt="反重力 Antigravity 皮肤" /></a><br />反重力 Antigravity</td>
  </tr>
</table>

在提供对应原生扩展点的宿主上，首页问候标题、工作区远程执行机标记与自绘模型座位的官方团队图标优先使用宿主原生插槽；搜索结果中的插件扩展分组与自定义条目可直接打开对应分组详情。宿主支持删除预留时，已归档会话删除先持有写锁再移除存储与归档，不支持删除的存储后端（如 SQLite）会明确提示并保留会话。未声明这些能力的旧版宿主继续使用原有实现。

### Claude

<table>
  <tr>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/claude-home-light.png" alt="Claude 风格编程首页（浅色）" /></td>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/claude-home-dark.png" alt="Claude 风格编程首页（深色）" /></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/claude-conversation-light.png" alt="Claude 风格对话界面（浅色）" /></td>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/claude-conversation-dark.png" alt="Claude 风格对话界面（深色）" /></td>
  </tr>
</table>

> 编程首页（上），对话界面（下）；浅色在左，深色在右。

### DeepSeek

<table>
  <tr>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/deepseek-home-light.png" alt="DeepSeek 风格编程首页（浅色）" /></td>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/deepseek-home-dark.png" alt="DeepSeek 风格编程首页（深色）" /></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/deepseek-conversation-light.png" alt="DeepSeek 风格对话界面（浅色）" /></td>
    <td align="center" width="50%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/screenshots/deepseek-conversation-dark.png" alt="DeepSeek 风格对话界面（深色）" /></td>
  </tr>
</table>

> 输入框上沿站着像素小鲸鱼 Deepy，涵盖八种状态：

<table>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/idle.gif" width="120" alt="空闲" /><br />空闲</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/thinking.gif" width="120" alt="思考" /><br />思考</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/typing.gif" width="120" alt="写回答、调用工具" /><br />写回答、调用工具</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/conducting.gif" width="120" alt="指挥子代理" /><br />指挥子代理</td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/notification.gif" width="120" alt="等你操作" /><br />等你操作</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/error.gif" width="120" alt="失败" /><br />失败</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/happy.gif" width="120" alt="完成" /><br />完成</td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/Jessicaisleep/dsh-agent-style/master/docs/gifs/sleeping.gif" width="120" alt="睡着" /><br />睡着</td>
  </tr>
</table>

## 本地角色包

在「外观 → 吉祥物」导入目录或 ZIP，即可固定本地角色或按模型切换。角色包复用现有场景，支持默认动作轮播、往返帧、选段、统一基准身高和可选音效。插件不捆绑第三方角色素材，也不执行包内代码。制作格式与存储说明见[本地角色包](docs/MASCOT-PACKS.md)。

## 安装

在官方插件页添加包名，或通过终端安装：

```
dsh-agent-style
```

```bash
dsh plugin --profile web add link:/path/to/dsh-agent-style        # 本地目录
dsh plugin --profile web add github:Jessicaisleep/dsh-agent-style # GitHub 仓库
```

也可从[插件市场](https://github.com/dsh-market/dsh-market)或 dsh-web-all 皮肤中心安装。同一时刻只启用一个主题；需要 dsh ≥ 0.2.2-rc.3（不设版本上限，已在 0.3.0-rc.4、0.4.0-alpha.1 与 0.4.0-rc.1 上验证），安装后重启 DeepSeek Harness。

## 字体

> Anthropic Sans、Anthropic Serif 与 Anthropic Mono 未公开发行；本仓库仅提供仅供个人研究使用的[副本](https://github.com/Jessicaisleep/dsh-agent-style/tree/master/packages/assets/src/fonts/anthropic)。

启用方式二选一：安装进操作系统，或将 `.ttf` 文件复制到 `$DSH_HOME/dsh-claude-style/fonts/` 后刷新页面。

## 文档

| 文档 | 说明 |
| --- | --- |
| [架构](https://github.com/Jessicaisleep/dsh-agent-style/blob/master/docs/ARCHITECTURE.md) | 仓库结构、引擎与两半边边界、跨模块不变量 |
| [设计令牌](https://github.com/Jessicaisleep/dsh-agent-style/blob/master/docs/STYLE.md) | 配色、字体、形状、动效与层级规则 |
| [架构决策](https://github.com/Jessicaisleep/dsh-agent-style/blob/master/docs/adr/README.md) | 方向性决策记录：背景、决定、后果与重审条件 |
| [更新日志](docs/CHANGELOG.md) | 版本历史 |
| [贡献指南](https://github.com/Jessicaisleep/dsh-agent-style/blob/master/CONTRIBUTING.md) | 贡献流程与变更记录格式 |

## 许可

除特别说明，本仓库以 MIT 授权（见 [LICENSE](LICENSE)）。

钠（Sodium）渲染引擎以 [PolyForm Shield 1.0.0](packages/client/src/features/sodium/LICENSE) 授权。第三方代码与资源许可见 [THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md)。

## 鸣谢

- 本仓库基于 [Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)（MIT）二次开发，保留其全部主题引擎、组件与素材；14 套智能体皮肤的配色、品牌标志与皮肤切换行由本分支新增。
- 「钠 / Sodium」取名致敬 Minecraft 的 [Sodium](https://github.com/CaffeineMC/sodium) 渲染优化模组，本插件与它无关。
- 消息导航参考 SherUnlocked-4869 的 [dsh-plugin-msg-nav](https://github.com/SherUnlocked-4869/dsh-plugin-msg-nav)（MIT）。
- Deepy 小鲸鱼的动画帧图来自 calmly-eating-bugs（[@wp3171216237](https://github.com/wp3171216237)）绘制的主题包，经作者授权随插件发布；全部 20 个动画的 GIF 见 [docs/gifs/](https://github.com/Jessicaisleep/dsh-agent-style/tree/master/docs/gifs)。
- 鲸娘像素表情来自 issue #224。
- 对话区的增强动效改自 [dsh-chat-ux](https://github.com/alm-allen/dsh-chat-ux)（MIT）。
- Clawd 是 Anthropic 的角色形象，其帧图不在 MIT 许可范围内（见 [LICENSE](LICENSE)）。本插件是非官方爱好者作品，与 Anthropic 没有关联。

## 友链

> 想把 Claude Code / Codex 等外部代理的会话历史导入 DSH 接着聊？推荐作者的另一个插件 [Nwflower/dsh-chat-import](https://github.com/Nwflower/dsh-chat-import)。

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=Jessicaisleep/dsh-agent-style&type=Date)](https://star-history.com/#Jessicaisleep/dsh-agent-style&Date)
