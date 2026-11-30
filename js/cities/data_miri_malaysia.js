/**
 * 美里 · 马来西亚
 * cityStory：城市介绍；rating 可在内容块中设置（0–5 分，默认 4.5）。
 * 本城市仅保留城市文章。
 * 图片路径相对网站根目录；城市 id 请保持稳定，以保留已有详情链接。
 */
export default {
  id: "miri", city: "美里", country: "马来西亚",
  coordinates: [4.3993, 113.9918], // 城市近似中心；替换地点时请更新坐标。
  cityStory: {
    title: "美里",
    image: 'assets/images/lisbon.jpg', imageAlt: "里斯本城市示意照片，并非美里实景",
    googleMapsQuery: "马来西亚美里",
    excerpt: "从一段散步开始认识美里，在这里整理自己的城市印象与旅行片段。",
    content: [{ heading: '城市笔记', paragraphs: ["这是美里的城市介绍示例。你可以在这里写初到这座城市的感受、喜欢的街区和旅行中的难忘片刻。" ] }],
  },
};
