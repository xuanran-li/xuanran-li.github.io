/**
 * 岘港 · 越南
 * cityStory：城市介绍；rating 可在内容块中设置（0–5 分，默认 4.5）。
 * 本城市仅保留城市文章。
 * 图片路径相对网站根目录；城市 id 请保持稳定，以保留已有详情链接。
 */
export default {
  id: "da-nang", city: "岘港", country: "越南",
  coordinates: [16.0544, 108.2022], // 城市近似中心；替换地点时请更新坐标。
  cityStory: {
    title: "岘港",
    image: 'assets/images/paris.jpg', imageAlt: "巴黎城市示意照片，并非岘港实景",
    googleMapsQuery: "越南岘港",
    excerpt: "从一段散步开始认识岘港，在这里整理自己的城市印象与旅行片段。",
    content: [{ heading: '城市笔记', paragraphs: ["这是岘港的城市介绍示例。你可以在这里写初到这座城市的感受、喜欢的街区和旅行中的难忘片刻。" ] }],
  },
};
