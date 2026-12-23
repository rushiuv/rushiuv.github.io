{
  "title": "载波将直流箭头搬到哪里",
  "description": "西南交通大学 2021 年 · 第四题(c)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(Y_1\) 为中心高 1、半宽 40 的三角形再加面积 \(2\pi\) 的直流冲激。令 \(y_2=y_1\cos40t\)，画幅度谱。

![载波将直流箭头搬到哪里](/images/signal819/papers/paper-26-24.svg)

<div class="solve-flow" aria-label="推导顺序"><span>余弦分解</span><span>两份搬移</span><span>峰高和面积分别折半</span></div>

## 原理与推导

余弦乘法把整份频谱分成左右平移 40 的两份，权重各半。三角谱和冲激一起移动，前者峰值减半，后者面积减半。

## 结论与核对

\[
Y_2=[Y_1(\omega-40)+Y_1(\omega+40)]/2
\]

在 \(\pm40\) 各有高 0.5 的三角形与面积 \(\pi\) 的箭头，三角形在原点相接。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-23/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-25/)
