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
    content: [{ heading: '城市笔记', paragraphs: ["在小台湾 Miri 临时决定登上这个居民岛 岛上的建筑还停留在千禧年 时间流逝地仿佛也比大陆缓慢 全岛没有什么娱乐活动 本地人的选择是开车到沙滩边看落日 仰望灿烂星光",
              "即使在这样偏僻的岛 华人国语浓度也一点没减少 甚至还有地方商会 当地华人总会挂念地问我从哪来" ] }],
  },
};
