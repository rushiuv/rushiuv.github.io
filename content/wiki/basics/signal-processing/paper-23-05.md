{
  "title": "从最高阶导数搭建积分器框图",
  "description": "西安理工大学 2020 年 · 第2题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

用框图实现 \(y''+ay'+by=f\)。

![从最高阶导数搭建积分器框图](/images/signal819/papers/paper-23-05.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入与反馈求和</span><span>积分得一阶导</span><span>再积分得输出</span><span>双路回送</span></div>

## 原理与推导

先孤立最高阶导数，得 \(y''=f-ay'-by\)。把右边作为入口加法器输出。接第一只积分器得到 \(y'\)，再接一只得到 \(y\)。从两处分别引出增益 \(-a,-b\) 回到入口。

## 结论与核对

零状态下验证得到 \(H=1/(s^2+as+b)\)。有初始条件时把 \(y'(0)\)、\(y(0)\) 分别置入两只积分器即可。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-04/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-06/)
