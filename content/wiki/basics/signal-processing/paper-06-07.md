{
  "title": "正负冲激反号的时域结果",
  "description": "东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(F(j\omega)=\delta(\omega+\omega_0)-\delta(\omega-\omega_0)\)，求反变换。

<div class="solve-flow" aria-label="推导顺序"><span>负频为正</span><span>正频为负</span><span>得负虚正弦</span></div>

## 原理与推导

负频率的冲激权重为正，正频率为负。按逆变换各自抽取指数，再用欧拉公式合并。

\[
f(t)=\frac{e^{-j\omega_0t}-e^{j\omega_0t}}{2\pi}=-\frac j\pi\sin(\omega_0t).
\]

## 结论与核对

选 C。频谱为实奇函数，时域应为纯虚奇函数，余弦项不可能保留。

---

东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二2 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-06/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-08/)
