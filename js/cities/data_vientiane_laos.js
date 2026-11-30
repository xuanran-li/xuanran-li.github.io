/**
 * 万象 · 老挝
 * cityStory：城市介绍；rating 可在内容块中设置（0–5 分，默认 4.5）。
 * 本城市仅保留城市文章。
 * 图片路径相对网站根目录；城市 id 请保持稳定，以保留已有详情链接。
 */
export default {
  id: "vientiane", city: "万象", country: "老挝",
  coordinates: [17.9757, 102.6331], // 城市近似中心；替换地点时请更新坐标。
  cityStory: {
    title: "万象",
    image: 'assets/images/kyoto.jpg', imageAlt: "京都城市示意照片，并非万象实景",
    googleMapsQuery: "老挝万象",
    excerpt: "从一段散步开始认识万象，在这里整理自己的城市印象与旅行片段。",
    content: [{ heading: '城市笔记', paragraphs: ["这是万象的城市介绍示例。你可以在这里写初到这座城市的感受、喜欢的街区和旅行中的难忘片刻。" ] }],
  },
};
