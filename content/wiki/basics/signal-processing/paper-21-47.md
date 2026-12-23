{
  "title": "专硕卷的乘积采样间隔",
  "description": "天津大学 2021 年 · 第六题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(\mathrm{Sa}(1000\pi t)\) 与 \(\mathrm{Sa}(2000\pi t)\) 相乘后抽样，求最大无失真采样间隔。

<div class="solve-flow" aria-label="推导顺序"><span>两个矩形</span><span>卷积成梯形</span><span>总宽决定间隔</span></div>

## 原理与推导

两个矩形频谱的半宽分别为 \(1000\pi,2000\pi\)，相乘后频域卷积，半宽相加为 \(3000\pi\)，即 1500 Hz。采样率至少每秒三千次。

## 结论与核对

\[
T_{\max}=1/3000\ \mathrm s.
\]

 这是乘积的临界值，只取较高原带宽会低估。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-46/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-48/)
