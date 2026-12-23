{
  "title": "希尔伯特核的频率响应",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 四1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统冲激响应为主值 \(1/(\pi t)\)，求 \(H(j\omega)\)。

<div class="solve-flow" aria-label="推导顺序"><span>主值配对</span><span>消去余弦</span><span>保留符号</span></div>

## 原理与推导

将正负时间配对，余弦项为奇函数抵消，正弦项给 \(-2j\int_0^\infty\sin(\omega t)/(\pi t)\,dt\)。狄利克雷积分随频率符号取正负半个圆周率。

## 结论与核对

\[
H(j\omega)=-j\operatorname{sgn}\omega
\]

正频率滞后 90°，负频率超前 90°，直流按零处理。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 四1 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-13/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-15/)
