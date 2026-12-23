{
  "title": "正交支路为何在载频处翻号",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 19(2b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入谱 \(F\) 为半径 2 的上半圆，中心在零。它先通过 \(-j\operatorname{sgn}\omega\)，再乘 \(\sin4t\)，画第二支路频谱。

![正交支路为何在载频处翻号](/images/signal819/papers/paper-32-31.svg)

<div class="solve-flow" aria-label="推导顺序"><span>先分正负相位</span><span>正弦搬移</span><span>内正外负</span><span>外侧抵消</span></div>

## 原理与推导

记 \(G(v)=-j\operatorname{sgn}(v)F(v)\)。正弦使两份平移谱做差。

\[
X_2=\frac{G(\omega-4)-G(\omega+4)}{2j}
\]

正频带中只剩第一项。频率低于 4 时，局部频率为负，得到正半幅。高于 4 时则得负半幅。负侧按偶对称补齐。

## 结论与核对

靠近原点的两瓣向上，外侧两瓣向下。在 \(\pm4\) 取主值零。与上路相加时，外侧抵消而内侧加倍。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 19(2b) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-30/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-32/)
