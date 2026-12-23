{
  "title": "环形域对应双边响应",
  "description": "武汉理工大学 2021 年 · 第七题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(2z^2-0.5z)/(z^2-1.5z+0.5)\)，求 \(0.5<|z|<1\) 时的响应。

<div class="solve-flow" aria-label="推导顺序"><span>大极点向左</span><span>小极点向右</span><span>组合双边</span></div>

## 原理与推导

部分分式为 \(3z/(z-1)-z/(z-0.5)\)。大极点一对应内侧展开，取左边负号。小极点半对应外侧展开，保留原系数负号。

\[
h[k]=-3u[-k-1]-0.5^ku[k]
\]

## 结论与核对

零号取值负一，左半轴取负三。单位圆落在边界，不能判为稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-20/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-22/)
