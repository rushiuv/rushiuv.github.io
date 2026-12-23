{
  "title": "直流冲激加两个衰减极点",
  "description": "东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三2(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

反变换 \(6\pi\delta(\omega)+5j\omega/[(j\omega+3)(j\omega+5)]\)。

<div class="solve-flow" aria-label="推导顺序"><span>直流化为常数</span><span>两极点拆分</span><span>合成时域</span></div>

## 原理与推导

直流冲激除以 \(2\pi\) 后贡献常数三。令 \(s=j\omega\)，有理项在负三、负五两极点的留数分别是 \(-15/2,25/2\)。由于频响要求虚轴在收敛域内，取右边指数。

## 结论与核对

\[
f(t)=3+\tfrac12(25e^{-5t}-15e^{-3t})u(t).
\]

 衰减部分面积为零，符合有理项在零频的零点。注意题面系数含 \(\pi\)。

---

东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三2(2) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-15/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-17/)
