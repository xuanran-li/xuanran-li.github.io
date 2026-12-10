/**
 * 槟城 · 马来西亚
 * cityStory：城市介绍；rating 可在内容块中设置（0–5 分，默认 4.5）。
 * 本城市仅保留城市文章。
 * 图片路径相对网站根目录；城市 id 请保持稳定，以保留已有详情链接。
 */
export default {
  id: "penang", city: "槟城", country: "马来西亚",
  coordinates: [5.4141, 100.3288], // 城市近似中心；替换地点时请更新坐标。
  cityStory: {
    title: "槟城",
    image: 'assets/images/tokyo.jpg', imageAlt: "东京城市示意照片，并非槟城实景",
    googleMapsQuery: "马来西亚槟城",
    excerpt: "从一段散步开始认识槟城，在这里整理自己的城市印象与旅行片段。",
    content: [{ heading: '城市笔记', paragraphs: ["原来酒吧街和背包客都在这啊 还以为自己是第一天来东南亚[Emm]", 
               "氛围同马六甲和老广没什么分别 老楼保护完好 就这样在槟城每天只散步吃饭活了四天" ] }],
  },
};
