{
  "title": "反射系数为零点九的幅频图",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 20(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

双抽头系统 \(H=1+0.9z^{-1}\)，画幅频特性。

![反射系数为零点九的幅频图](/images/signal819/papers/paper-32-34.svg)

<div class="solve-flow" aria-label="推导顺序"><span>同相叠加</span><span>逐渐转动</span><span>反相相减</span><span>周期重复</span></div>

## 原理与推导

频率变化时，延迟支路相对直达支路转动。将复增益与其共轭相乘，交叉项合成余弦。

\[
|H(e^{j\omega})|=\sqrt{1.81+1.8\cos\omega}
\]

在 \(0\) 到 \(\pi\) 之间余弦单调下降，幅度也随之下降。

## 结论与核对

零频同相相加为 1.9，半圈处反相相减为 0.1，未完全抵消。曲线为偶函数，每隔 \(2\pi\) 重复。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 20(2) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-33/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-35/)
