{
  "title": "低通之后的能量谱密度",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 7 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(2e^{-t}u(t)\) 通过截止角频率 \(\omega_0\)、通带增益为一的理想低通。求输出能量谱密度。

![低通之后的能量谱密度](/images/signal819/papers/paper-32-08.svg)

<div class="solve-flow" aria-label="推导顺序"><span>指数谱</span><span>乘低通窗</span><span>模平方</span><span>核对总能量</span></div>

## 原理与推导

能量谱密度按角频率变换的模平方定义。输入谱是 \(2/(1+j\omega)\)，经过系统后应乘频响，再取模平方，因此通带内保留原来的形状，阻带内直接置零。

\[
|Y|^2=\frac4{1+\omega^2}\mathbf1_{\{|\omega|<\omega_0\}}
\]

## 结论与核对

孤立的带边取值不影响总能量。若截止频率趋于无穷，积分后除以 \(2\pi\) 得 2，和原信号能量相同。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 7 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-07/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-09/)
