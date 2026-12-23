{
  "title": "周期延拓后如何从原谱读取级数系数",
  "description": "中国科学院大学 2021 年 · 第六题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

有限长梯形 \(f_0\) 长度 \(T\)，每隔 \(T_1>T\) 重复叠加得到 \(f\)。求其指数级数系数和 \(F_0\) 的关系。

<div class="solve-flow" aria-label="推导顺序"><span>取完整一周期</span><span>还原单波形积分</span><span>除以周期</span></div>

## 原理与推导

一周期内只有一份完整波形。把级数系数的一周期积分延伸到实轴，并以单个 \(f_0\) 代替周期函数，积分就是原傅里叶变换在谐波频率的值。

## 结论与核对

\[
a_n=\frac1{T_1}F_0(j2\pi n/T_1)
\]

别漏掉周期倒数。检查 \(a_0\) 应为面积除以周期，而不是总面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-27/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-29/)
