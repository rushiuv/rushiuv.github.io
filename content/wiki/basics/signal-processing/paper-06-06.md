{
  "title": "常数偏置与时间超前",
  "description": "东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y(t)=2x(t+2)+3\) 的线性、时不变性与因果性。

<div class="solve-flow" aria-label="推导顺序"><span>零输入非零</span><span>延迟可交换</span><span>需未来样本</span></div>

## 原理与推导

输入为零仍输出三，齐次性失败。延迟输入 \(\tau\) 后得到 \(2x(t+2-\tau)+3\)，与直接延迟输出一致。计算当前输出却必须事先知道两秒后的输入。

## 结论与核对

选 D，非线性、时不变、非因果。时移方向决定这里的因果性，固定超前量并不破坏时不变性。

---

东北大学 2020 · 信号与系统 · 题册第 34 页 · 原题 二1 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-05/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-07/)
