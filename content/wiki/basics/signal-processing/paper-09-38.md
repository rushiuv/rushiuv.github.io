{
  "title": "复数混频把正带移到零频",
  "description": "广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四4(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实信号正频谱从 \(\omega_1\) 处一线性降至 \(\omega_2\) 处零，负频镜像。乘 \(e^{-j\omega_0t}\)，其中 \(\omega_0\) 为两端中点，经理想单位低通，截止 \(B=(\omega_2-\omega_1)/2\)，画输出谱。

![复数混频把正带移到零频](/images/signal819/papers/paper-09-38.svg)

<div class="solve-flow" aria-label="推导顺序"><span>中心左移</span><span>滤去负频镜像</span><span>斜线穿过零频</span></div>

## 原理与推导

复指数只做一次向左搬移，正频段变成 \([-B,B]\)，原负频段中心则在 \(-2\omega_0\)，被低通滤掉。带内为

\[
X_2(j\omega)=\frac{B-\omega}{2B}.
\]

## 结论与核对

连结 \((-B,1),(0,1/2),(B,0)\)，带外为零。谱不再共轭对称，因为复数混频后允许复信号。

---

广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四4(1) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-37/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-39/)
