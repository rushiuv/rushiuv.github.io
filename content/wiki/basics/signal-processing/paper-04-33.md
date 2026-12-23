{
  "title": "低通幅度与通带相位",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 28 页 · 原题 十二1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(\Omega_0>0\)，画 \(H=[u(\omega+2\Omega_0)-u(\omega-2\Omega_0)]e^{-j\omega t_0}\) 的幅频与相频图。

<div class="solve-flow" aria-label="推导顺序"><span>矩形通带</span><span>线性相位</span><span>等群延时</span></div>

## 原理与推导

两个阶跃相减划出矩形窗，复指数模恒为一。通带 \(|\omega|<2\Omega_0\) 内有

\[
|H|=1,\quad\phi=-\omega t_0
\]

相位展开后是一条经过原点、斜率为 \(-t_0\) 的直线。

## 结论与核对

阻带幅度为零，相位无定义。相位对频率求负导数为 \(t_0\)，每个通带频率受到同样延迟。

---

北京邮电大学 2021 · 信号与系统 · 题册第 28 页 · 原题 十二1 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-32/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-34/)
