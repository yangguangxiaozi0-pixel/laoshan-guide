# 崂山游览问答

手机端中英双语问答演示。内容来自崂山风景区公开资料。网页在浏览器查询，不调用景区接口或大模型服务。

## 当前版本

- 常规开放时间、预约购票、公共交通换乘、行李寄存和停车等游客服务。
- 页面提供按主题和游览区查询的入口。答复附官方原文、官网发布日期和资料最近核对日期。
- 遇到具体日期、实时余票、临时闭园等无法确认的问题，引导游客查官方公告、购票渠道或热线。混合问题分别处理。
- 中英文均可提问。游客可描述游览偏好、可用时长，或接着查询上一条问题中明确的单一游览区。游览工具覆盖太清、仰口与华严、九水、巨峰、二龙山的路线选择、20 个可搜索点位和 4 组餐饮特色。
- 支持偏好、可用时间、同行人及交通方式的行程建议，并列比较看点、换乘与待核事项。一次只选一处详细方案。路线分享链接只含区域、节奏和语言，用于在其他浏览器打开相同方案。
- 可下载中英并排的 HTML 离线行程卡。行程、换乘、核对清单和电话可离线查看，地图和官网链接需联网。用“如果九水关闭怎么办”可查看备选，用“今天九水开放吗”会进入官方核实入口。
- 行程是根据公开指引整理的游览顺序。地图在点击后打开高德搜索，并由游客选择匹配点位获取导航。营业、菜单、位置和交通状况由地图、商家及现场信息核实。

## 在现有 GitHub Pages 更新

在线地址为 [崂山游览问答](https://yangguangxiaozi0-pixel.github.io/laoshan-guide/)。将压缩包根目录的站点文件更新到同一仓库现用的发布分支和目录。原有 URL 可继续访问。

页面入口为 `index.html`，旧的 `faq.html` 搜索和题号链接可继续使用。发布到 GitHub Pages 时保留相对路径与 `.nojekyll`。

| 文件 | 用途 |
|---|---|
| index.html、style.css、favicon.svg | 首页、移动端样式、站点图标；HTML 内保留公告和拨号入口 |
| site-language.js、app.js | 界面语言、首页事件、答案卡、出处和日期 |
| knowledge.js、visitor-facts.js | 意图匹配、适用范围、价格、公告对象与有效期 |
| field-guide.js、topic-guide.js、faq.html | 生成的问答数据、主题浏览与搜索、旧链接兼容 |
| seasonal-hero.js、laoshan-coast*.webp | 四季封面、预览和响应式图片 |
| trip-data.js、trip-decisions.js、trip-ui.js、trip-pocket.js | 游览区与点位、路线选择、交互和离线卡 |
| qa/field-guide/ | 题库、双语文案、别名、来源及生成脚本 |
| qa/run-qa.cjs、qa/review.cjs、qa/mobile.html、qa/link-check.cjs | 全量回归、100 题验收表、真实浏览器检查、来源可达性 |

## 本地核验

在仓库根目录运行 `node qa/run-qa.cjs`。使用 Node.js 20 或以上，无需 npm install。另用 `node qa/review.cjs checks.csv` 导出 50 道中文与 50 道英文的期望要点、出处和实际答复。验收题固定在评审日期；另有上海日期跨年、公告到期边界用例。

运行 `python3 -m http.server 8080 --bind 127.0.0.1`，打开本地 `/qa/mobile.html` 后点运行，可实测两档窄屏、全部答案及禁用脚本的官方入口。运行 `node qa/link-check.cjs` 检查公开引用的 HTTP 响应，需可访问官网。HTTP 成功仅说明页面可达。

### 更新题库

在 `qa/field-guide/answers.txt` 逐行维护“题号｜状态｜来源键｜最近核对日期｜中文答复”。更新对应英文、来源、别名文件后运行 `python3 qa/field-guide/build.py`，并提交生成的 `field-guide.js`。直接在 `index.html` 引用生成结果，无上线构建步骤。修改运行时资源时同步更新文件引用版本。

在 `visitor-facts.js` 维护价目转录和闭园公告的对象、生效及截止日。过了有明确期限的公告，游客需核实近期安排。来源没有发布日期时保留空值。仅在对照官方原文后更新对应条目的核对日期。

## 设计参考

- [故宫博物院参观导览](https://www.dpm.org.cn/Visit.html)提供开放时间、票务、交通和服务入口。崂山首页把这些常办事项放在问答旁。
- [黄山风景区开放运营时间公告](https://www.huangshan.gov.cn/zwgk/public/6615714/11495801.html)分别列出景区开放、换乘和索道时段。崂山版明确常规开放答复的适用范围，将当天运行引导至官方渠道。
- [九寨沟景区票务信息](https://www.jiuzhai.com/intelligent-service/tickets)和[景区淡季游览提醒](https://www.jiuzhai.com/news/notice/11585-2026-11-19-10-30-16)把办事指引和时效公告放到各自栏目。崂山版固定展示官方公告和购票入口。

头图是 ImageGen 生成的山海插画，不作为游览区实景或导航依据。提示词为「以崂山沿海山地为灵感，画花岗岩山脊、低松、青绿色海湾和远处薄雾，使用青绿水彩和丝网印刷质感，不加文字、标志或地点标注」。

新游览资料在 `trip-data.js`。路线依据景区游览指南与交通公告，太清进阶方案依据[太清步道公告](https://qdlaoshan.cn/News-info-nid-6527.html)。点位链接使用[高德搜索 URI](https://developer.amap.com/api/uri-api/guide/search/search)。

自动检查配置位于 `.github/workflows/qa.yml`。推送或提交拉取请求时会检查题库能否重新生成，运行问答回归并检查来源链接。

## 交付复测

2026-12-05 交付版增加四个行前直达入口，更新实时通行与票种、年龄、身高的判断。新增的 100 道中英文验收问题位于 `qa/delivery-cases.txt`，与原有题组分别维护。运行 `node qa/delivery.cjs delivery.csv` 可导出逐题实际答案。浏览器打开 `qa/mobile.html?suite=delivery` 可通过首页表单复测 360px、390px 及无脚本官方入口。常规 100 题入口为 `qa/mobile.html`。

`node qa/run-qa.cjs` 同时运行原有回归、`qa/blind/run.cjs`、`qa/object-intents.cjs` 和交付用例。静态站点答复在设备本地处理。核对日期按实际核对过的条目更新；有明确期限的旧公告须查阅最新官方信息。中国大陆各运营商的访问体验需要独立实测。

信息组织参考故宫博物院参观入口和黄山旅游官方平台的开放、票务、交通及须知模块。崂山事实采用崂山及有关政府部门的公开资料。
