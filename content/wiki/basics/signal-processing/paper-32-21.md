{
  "title": "矩形幅度与线性相位共同决定波形",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 16(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

频谱在 \(|\omega|<2\) 内幅度为 1，其余为零。带内相位为 \(-\omega/2\)。求时域信号。

![矩形幅度与线性相位共同决定波形](/images/signal819/papers/paper-32-21.svg)

<div class="solve-flow" aria-label="推导顺序"><span>矩形幅度</span><span>逆变换</span><span>读相位斜率</span><span>右移半秒</span></div>

## 原理与推导

不带相位时，逆变换是所有带内复指数的平均叠加。线性相位让每支指数的时间变量同时改为 \(v=t-1/2\)。

\[
f(t)=\frac1{2\pi}\int_{-2}^{2}e^{j\omega v}d\omega=\frac{\sin(2v)}{\pi v}
\]

## 结论与核对

这是中心在半秒处的抽样函数，中心极限为 \(2/\pi\)。带宽决定主瓣有多宽，相位的斜率决定峰落在哪里。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 16(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-20/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-22/)
