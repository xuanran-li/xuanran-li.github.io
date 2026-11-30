# 十一十一's Travel Blog

这是一个以地图为入口的个人旅行博客，用来记录去过的城市与旅行文章。它由 HTML、CSS 和 JavaScript 组成，可直接放在 GitHub Pages 上运行，没有数据库、后台或构建步骤。

当前收录 **43 个城市、43 篇文章**，所有城市均只保留 `cityStory`，饮食、膳宿和胜地记录已移除。顶部导航为 **总览 → 文章**。城市和国家/地区名称、页面提示使用中文，旅行正文可自由编辑，已有的个人文字保留。尚未替换的文字、评分、日期、坐标和照片仍是便于编辑的示例。

每座城市的数据独立放在 `js/cities/` 下，例如 `data_danang_vietnam.js`。`js/data.js` 负责导入城市文件、维护城市清单及公共配置，再统一生成页面与地图使用的文章。城市沿用原有 ID 和详情地址。

## 想修改什么，去哪里修改

| 修改内容 | 文件与定位方式 |
| --- | --- |
| 城市文件注册与基础顺序 | `js/data.js` → 顶部导入和 `cityGuides`；首页索引另外按评分排序 |
| 城市名称、国家/地区、城市中心坐标 | `js/cities/data_<城市>_<国家>.js` → `city`、`country`、`coordinates` |
| 某座城市的介绍、封面与城市评分 | 对应城市文件的 `cityStory`；可添加 `rating: 4.8` |
| 标题、摘要、正文、图片、评分、日期、谷歌地图链接 | 对应记录中的字段；见下方示例 |
| 文章分类名称与介绍 | `js/data.js` → `categories`；顶部导航文字同时在 `index.html` 中 |
| 网站名称、浏览器描述、顶部导航、页脚 | `index.html`；页面标题中的博客名还在 `js/app.js` → `siteName`、`document.title` |
| 首页 News 内容与月份 | `js/home-content.js` → `newsItems` |
| 首页下方的纯文字段落 | `js/home-content.js` → `homeText` |
| 首页主题词与《礼物》诗文 | `js/app.js` → `homeThemes`、`homePoem` |
| 文章列表布局、搜索和国家/地区筛选 | `js/app.js` → `renderCollection()`、`updateCollection()` |
| 文章详情布局与地图按钮 | `js/app.js` → `renderArticle()`、`articleMap()` |
| 颜色、字体、间距、手机布局 | `css/styles.css`；搜索对应元素的 class 名 |
| 首页地图的标记、颜色、弹窗、缩放 | `js/map.js` → `markerStyles`、`popup()`、地图适配函数 |
| 谷歌地图首页底图配置 | `js/config.js` → `mapConfig` |
| 路由、筛选、谷歌地图链接生成 | `js/utils.js` |
| 国家/地区旗帜及显示格式 | `js/utils.js` → `countryFlags`、`countryLabel()` |
| 图片文件 | `assets/images/`；来源记录在 `js/data.js` → `imageCredits` |


文章列表地址为 `#/articles`，原 `#/cities` 地址兼容显示文章列表。原 `#/food`、`#/stays`、`#/attractions`、`#/plans` 已停用。首页主题词和《礼物》诗文在 `js/app.js` 顶部集中维护，诗歌每个数组元素对应一行；`css/styles.css` 中的 `.home-intro`、`.intro-poem` 控制排版。

首页地图使用整行宽度，下方城市索引为**单列，固定按城市评分从高到低排列**；同分时保留 `cityGuides` 中的先后顺序。列表窗口最多容纳 10 行，全部 43 座城市均在列表中，可上下滚动，也可聚焦列表后使用键盘滚动。城市列表使用较小字号的紧凑行，不显示缩略图；城市下方继续显示国旗和国家/地区名。修改 `cityStory.rating` 后刷新即可更新排序；未填写时采用 `js/data.js` 中默认的 4.5 分。

文章列表按 `country` 筛选，例如选择“马来西亚”会显示全部马来西亚城市的文章；搜索词可与国家筛选叠加，“重置筛选”同时清空两项。国家选项由文章数据自动去重生成，新增国家后在 `countryFlags` 中补充对应 emoji 即可。

## 修改首页 News 与文字

打开 `js/home-content.js`。`newsItems` 每个对象对应一行 News，正文在左，月份在右并显示为灰色斜体。文件中预留两行占位内容，替换 `content` 即可；`date` 按 `YYYY-MM` 填写，页面自动显示为“2026年12月”这样的格式。

```js
export const newsItems = [
  { content: '这里填写第一条动态。', date: '2026-12' },
  { content: '这里填写第二条动态。', date: '2026-12' },
];

export const homeText = [
  '从2026年12月起，...',
];
```

News 位于首页地图之前。`homeText` 的每个字符串对应首页下方的一段纯文字；原先的精选卡片区已移除。页面也移除了装饰性小标题和页脚标语，《礼物》诗文保留。

## 最常用：替换一座城市的内容

直接打开对应的城市文件。例如，岘港使用 `js/cities/data_danang_vietnam.js`，合肥使用 `js/cities/data_hefei_china.js`，香港使用 `js/cities/data_hong_kong_china.js`。每个文件默认导出一座城市，不必去不同页面重复修改。岘港的结构如下：

```js
export default {
  id: 'da-nang',                  // 稳定的城市 ID；也用于详情页地址
  city: '岘港',
  country: '越南',
  coordinates: [16.0544, 108.2022], // 城市坐标：[纬度, 经度]
  cityStory: { /* 城市介绍；可添加 rating: 4.8 */ },
};
```

所有城市文件只保留 `id`、`city`、`country`、`coordinates`、`cityStory`，不需要添加空的饮食、膳宿或胜地区块。例如，将岘港的 `cityStory` 替换为自己的文章：

```js
cityStory: {
  title: '岘港',
  subtitle: '一个安静的午后',
  excerpt: '这里写中文摘要，会显示在卡片和详情页开头。',
  image: 'assets/images/shanghai.jpg',
  imageAlt: '城市示意配图，请替换为自己的岘港照片',
  rating: 4.8,                     // 0 到 5 的个人评分
  date: '2026-12-01',
  tags: ['城市笔记', '散步'],
  googleMapsQuery: '越南岘港',
  googleMapsUrl: '',               // 可粘贴谷歌地图分享链接，优先于搜索词
  googleMapsEmbedUrl: '',          // 可填写谷歌地图提供的嵌入地址
  content: [
    {
      heading: '城市笔记',
      paragraphs: ['这里写第一段中文正文。', '这里写第二段中文正文。'],
    },
    {
      heading: '值得记住的事',
      paragraphs: ['这里可以继续补充消费、体验或交通信息。'],
    },
  ],
  gallery: [                      // 可选：正文下方的额外图片
    {
      src: 'assets/images/shanghai.jpg',
      alt: '城市示意配图，请替换为自己的照片',
      caption: '岘港的一个午后',
    },
  ],
},
```

城市和国家/地区名称保留中文；标题、段落、摘要等旅行内容可以按自己的写作习惯编辑，也支持中英文混排。`id`、分类键和文件路径是程序标识，继续保留英文，修改显示文字无需更改它们。日期、评分、副标题等可以在 `cityStory` 内单独填写，覆盖 `js/data.js` 中的默认值。

保存文件并刷新浏览器后，首页地图、城市索引、文章列表和详情页会一起更新。它们共用由 `cityGuides` 整理出的 `entries`，通常无需修改数据转换函数。

每座城市的文章地址为 `#/journal/<城市 ID>`，例如岘港 `#/journal/da-nang`、合肥 `#/journal/hefei`。已删除的饮食、胜地和膳宿地址不再提供文章。

修改显示名称时尽量保留 `id`，以免已保存的详情链接失效。调整基础顺序只需移动 `js/data.js` 中 `cityGuides` 的对应项；首页城市索引仍优先按评分降序排列。新增城市时，复制一份城市文件并修改唯一 `id`、城市、国家/地区、坐标和内容，然后在 `js/data.js` 顶部导入文件，并将导入对象加入 `cityGuides`。文件名采用 `data_<城市英文名>_<国家英文名>.js`，多词用下划线连接，例如 `data_phnom_penh_cambodia.js`；岘港文件使用 `data_danang_vietnam.js`，其稳定 ID 仍是 `da-nang`。

修改城市清单或文章数量后，请同步更新 `tests/content.test.js` 中相应检查。

## 谷歌地图链接与小地图

每篇文章都保留 **地图定位**，返回本站首页并定位对应城市标记；另有 **在谷歌地图中打开**，在新标签页打开外部地图，并附上谷歌地图嵌入小地图预览。

- `googleMapsQuery`：用于生成地图搜索链接和默认小地图，填写城市名或更精确的位置。未填写时使用城市与国家/地区名。
- `googleMapsUrl`：可选。粘贴真实地点的谷歌地图分享链接后，外部地图按钮优先打开该链接。支持 `https://www.google.com/maps/...`、`https://maps.google.com/...`、`https://maps.app.goo.gl/...` 和旧版 `https://goo.gl/maps/...` 地址；无效链接回退到搜索词。
- `googleMapsEmbedUrl`：可选。在谷歌地图中打开真实地点，选择“分享 → 嵌入地图”，只复制 `<iframe>` 的 `src` 地址（以 `https://www.google.com/maps/embed/` 开头）到这个字段，不要粘贴整个 HTML。未填写时根据搜索词自动生成小地图。
- `coordinates`：控制本站首页标记的位置。修改外部地图链接不会自动修改这个坐标。

外部链接和默认嵌入小地图不需要配置本站 API key；小地图需要浏览器能连接谷歌地图，网络不可用时仍可使用独立的外部地图链接。它是地图预览，不是商户照片缩略图。默认小地图使用 `hl=zh-CN` 请求中文界面；手动填写的嵌入链接保留其原有设置。第三方地图自带的商标、版权署名和底图地名由地图服务控制，本站无法逐字替换。关于外部链接格式参见 [谷歌地图链接文档](https://developers.google.com/maps/documentation/urls/guide)。

当前坐标表示城市近似中心。替换为实际旅行记录时可一并更新搜索词、链接和坐标。照片是通用占位图，不是对应城市的实景证明。

## 本地运行与检查

需要 Python 3；使用 npm 快捷命令和测试时需要 Node.js。没有 npm 依赖需要安装。

```sh
npm run dev
```

浏览器打开 [http://127.0.0.1:4173](http://127.0.0.1:4173)。也可直接运行：

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

请通过 HTTP 预览，不要直接双击 `index.html`，因为页面使用 JavaScript 模块。照片与 Leaflet 代码保存在本地；地图底图、谷歌地图预览和谷歌字体需要联网。字体加载失败时会使用系统字体。

```sh
npm run check
npm test
```

检查覆盖 JavaScript 语法、43 个城市文件注册、城市名单与基础顺序、每城仅一篇文章、饮食/住宿/景点数据移除、文章结构、图片文件、文章路由与旧地址兼容、停用路由、国家筛选和地图链接。分类与地点标签保持中文，正文检查允许个人文字中的中英文混排。

## 首页地图配置

首页默认使用 Leaflet + OpenStreetMap，无需密钥。若要将首页底图换成谷歌地图，填写 `js/config.js`：

```js
export const mapConfig = {
  googleMapsApiKey: 'YOUR_BROWSER_API_KEY',
  googleMapsMapId: 'YOUR_JAVASCRIPT_MAP_ID',
  language: 'zh-CN',
};
```

在 Google Cloud 项目中启用 Maps JavaScript API、创建浏览器 API key 和 JavaScript map ID；将 key 的来源限制为自己的站点和本地预览域名，并限制可调用的 API。`DEMO_MAP_ID` 仅用于开发演示，正式使用时换成自己的 ID。谷歌地图加载失败会尝试切回 Leaflet 预览地图。

首页底图与详情页的外部谷歌地图链接是两项独立功能：不填写 API key 也可以打开详情页中的外部链接。配置说明参见 [谷歌地图 API key 文档](https://developers.google.com/maps/documentation/javascript/get-api-key) 和 [高级标记入门](https://developers.google.com/maps/documentation/javascript/advanced-markers/start)。真实密钥需要在对应域名上另行验证。

## 图片与来源

将自己的照片放入 `assets/images/`，在对应记录的 `image` 或 `gallery[].src` 填写路径，例如 `assets/images/hefei-breakfast.jpg`，同时更新 `imageAlt` / `alt`。为新图片在 `imageCredits` 中记录来源；自己的照片可以注明作者与拍摄信息。测试会检查使用的图片是否有来源记录且文件存在。

现有示例照片来自 Unsplash，原始来源链接在 `js/data.js` 的 `imageCredits` 中。它们仅用于展示版式。Leaflet 许可证保存在 `vendor/leaflet/LICENSE`；地图保留 OpenStreetMap 及其贡献者署名，使用底图时遵守其 [地图图块使用政策](https://operations.osmfoundation.org/policies/tiles/)。

## GitHub Pages

代码可直接用于 GitHub Pages，无须服务端或构建步骤。本次修改仅保存在本地项目中，未自动推送或部署。

发布时将代码提交到仓库，在仓库 Pages 设置中选择发布分支和根目录即可。项目保留 `.nojekyll`；详情与分类使用 hash 路由，因此直接打开或刷新 `https://xuanran-li.github.io/#/journal/hefei` 会先加载 `index.html`，无需额外重写规则。
