{
  "title": "周期冲激列的实三角级数",
  "description": "西安邮电大学 2021 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sum_n\delta(t-nT)\) 的三角形式傅里叶级数。

<div class="solve-flow" aria-label="推导顺序"><span>每周期单位面积</span><span>各指数系数相等</span><span>负正频配对</span></div>

## 原理与推导

对原点对称的一周期内只有一个冲激，指数系数 \(C_k=1/T\) 对所有整数成立。正负谐波相加成余弦，直流不翻倍。

## 结论与核对

\[
\delta_T=\frac1T+\frac2T\sum_{k=1}^\infty\cos(2\pi kt/T).
\]

 等式按广义函数理解。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-02/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-04/)
