/**
 * 西哈努克港 · 柬埔寨
 * cityStory：城市介绍；rating 可在内容块中设置（0–5 分，默认 4.5）。
 * 本城市仅保留城市文章。
 * 图片路径相对网站根目录；城市 id 请保持稳定，以保留已有详情链接。
 */
export default {
  id: "sihanoukville", city: "西哈努克港", country: "柬埔寨",
  coordinates: [10.6275, 103.5221], // 城市近似中心；替换地点时请更新坐标。
  cityStory: {
    title: "西哈努克港",
    image: 'assets/images/copenhagen.jpg', imageAlt: "哥本哈根城市示意照片，并非西哈努克港实景",
    googleMapsQuery: "柬埔寨西哈努克港",
    excerpt: "从一段散步开始认识西哈努克港，在这里整理自己的城市印象与旅行片段。",
    content: [{ heading: '城市笔记', paragraphs: ["这是西哈努克港的城市介绍示例。你可以在这里写初到这座城市的感受、喜欢的街区和旅行中的难忘片刻。" ] }],
  },
};
