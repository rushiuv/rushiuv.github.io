{
  "title": "角调制中的贝塞尔谱线",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 29 页 · 原题 十三5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(s=A_c\cos(\omega_ct+\beta\sin\omega_mt)\)，给定 \(e^{j\beta\sin\omega_mt}=\sum_nJ_n(\beta)e^{jn\omega_mt}\)，实参数下求傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>贝塞尔展开</span><span>搬到载频</span><span>镜像谱线</span></div>

## 原理与推导

乘载波复指数，频率逐条搬到 \(\nu_n=\omega_c+n\omega_m\)。贝塞尔系数为实数，取实部后每项化为余弦。一个单位余弦对应一对面积为 \(\pi\) 的冲激。

\[
S(\omega)=\pi A_c\sum_{n=-\infty}^{\infty}J_n(\beta)[\delta(\omega-\nu_n)+\delta(\omega+\nu_n)]
\]

## 结论与核对

谱线间隔由调制频率决定，权重由调制指数决定。令 \(\beta=0\) 时只剩载波一对谱线，检验归一化系数。

---

北京邮电大学 2021 · 信号与系统 · 题册第 29 页 · 原题 十三5 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-39/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)
