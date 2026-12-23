{
  "title": "无穷回声的系统函数",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 8(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

回声通道的响应为 \(h(t)=\sum_{k=0}^\infty\alpha^k\delta(t-kT)\)，其中 \(0<\alpha<1\) 且 \(T>0\)。求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>单次衰减</span><span>单次延迟</span><span>重复反射</span><span>几何求和</span></div>

## 原理与推导

第一项是直达波，每多一次反射就衰减一次并延迟一个周期。拉普拉斯域里每次延迟都贡献 \(e^{-sT}\)，所以相邻两项的比值恒定。

\[
H(s)=\sum_{k=0}^\infty(\alpha e^{-sT})^k=\frac1{1-\alpha e^{-sT}}
\]

## 结论与核对

在直流处所有回声同相，相加得到 \(1/(1-\alpha)\)。若令反射趋零，只剩单位直达通道。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 8(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-08/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-10/)
