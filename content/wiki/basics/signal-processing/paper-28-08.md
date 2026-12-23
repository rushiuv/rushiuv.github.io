{
  "title": "两把梳状谱相减剩下哪些频率",
  "description": "中国海洋大学 2021 年 · 第四题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x=h*h\)，\(h\) 为宽一的单位矩形，\(y=xp\)。\(p\) 等于间隔 \(2\pi\) 的单位冲激列减去间隔 \(\pi\) 的半权冲激列。用 \(X\) 表示 \(Y\)。

<div class="solve-flow" aria-label="推导顺序"><span>整数梳谱</span><span>减去偶线</span><span>奇数搬移</span></div>

## 原理与推导

周期冲激列的变换线距与权重都为 \(2\pi/T\)。第一组在每个整数有单位冲激，第二组在每个偶整数也有单位冲激，抵消后只剩奇整数。时域乘法对应频域卷积。

\[
Y(\omega)=\frac1{2\pi}\sum_{k\in\mathbb Z}X(\omega-2k-1)
\]

## 结论与核对

每份谱移动奇数个角频率单位。前面的 \(1/(2\pi)\) 由角频率变换约定决定。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-07/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-09/)
