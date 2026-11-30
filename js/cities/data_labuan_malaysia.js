/**
 * 纳闽 · 马来西亚
 * cityStory：城市介绍；rating 可在内容块中设置（0–5 分，默认 4.5）。
 * 本城市仅保留城市文章。
 * 图片路径相对网站根目录；城市 id 请保持稳定，以保留已有详情链接。
 */
export default {
  id: "labuan", city: "纳闽", country: "马来西亚",
  coordinates: [5.2831, 115.2308], // 城市近似中心；替换地点时请更新坐标。
  cityStory: {
    title: "纳闽",
    image: 'assets/images/copenhagen.jpg', imageAlt: "哥本哈根城市示意照片，并非纳闽实景",
    googleMapsQuery: "马来西亚纳闽",
    excerpt: "从一段散步开始认识纳闽，在这里整理自己的城市印象与旅行片段。",
    content: [{ heading: '城市笔记', paragraphs: ["这是纳闽的城市介绍示例。你可以在这里写初到这座城市的感受、喜欢的街区和旅行中的难忘片刻。" ] }],
  },
};
