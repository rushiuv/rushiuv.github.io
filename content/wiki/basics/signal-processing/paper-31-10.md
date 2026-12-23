{
  "title": "冲激导数测试的频响",
  "description": "中南大学 2021 年 · 第四题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

LTI 输入 \(\delta+\delta'\) 时输出 \(2\delta-2\delta'\)，求频率响应。

<div class="solve-flow" aria-label="推导顺序"><span>变换冲激导数</span><span>输出除输入</span><span>检查幅度</span></div>

## 原理与推导

冲激谱为一，冲激导数谱为 \(j\omega\)。原输入谱在实频轴上没有零点，可以逐频率用输出除以输入。

\[
H(j\omega)=\frac{2-2j\omega}{1+j\omega}=-2+\frac4{1+j\omega}
\]

## 结论与核对

分子与分母除常数外互为共轭，故全频段幅度为二，相位随频率变化。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-09/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-11/)
