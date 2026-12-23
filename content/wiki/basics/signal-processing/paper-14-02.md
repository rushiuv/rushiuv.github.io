{
  "title": "复指数为什么是线性时不变系统的特征函数",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 65 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入为 \(e^{j\omega t}\)，系统频率响应存在，求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>延迟指数</span><span>提出原信号</span><span>识别频率响应</span></div>

## 原理与推导

在卷积中输入被延迟 \(\tau\) 后只多出因子 \(e^{-j\omega\tau}\)。提取与积分变量无关的原信号，余下积分就是冲激响应的傅里叶变换。

## 结论与核对

选 A，

\[
y(t)=H(j\omega)e^{j\omega t}
\]

单个频率不被搬移，系统只改变幅度和相位。

---

昆明理工大学 2021 · 信号与系统 · 题册第 65 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-01/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-03/)
