{
  "title": "指数包络正弦按时间怎样分类",
  "description": "中国科学院大学 2021 年 · 第一题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定 \(f(t)=e^{-\alpha t}\sin(\beta t)\)，\(\alpha,\beta\) 为实常数，判断其时间类型。

<div class="solve-flow" aria-label="推导顺序"><span>检查自变量</span><span>实数时刻均定义</span><span>连续时间</span></div>

## 原理与推导

独立变量 \(t\) 可以取任意实数，每个实数时刻都可计算指数与正弦的乘积。包络是否增长只影响振幅和能量，不会把时间轴限制成整数点。

## 结论与核对

选 A，连续时间信号。采样才会得到离散时间表示，量化还会进一步限制幅值。

---

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-02/)
