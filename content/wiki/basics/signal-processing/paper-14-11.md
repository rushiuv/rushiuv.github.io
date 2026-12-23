{
  "title": "冲激导数乘零点函数",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \((1-t)\frac d{dt}[e^{-(t-1)}\delta(t-1)]\) 的频谱。

<div class="solve-flow" aria-label="推导顺序"><span>先抽样</span><span>再求导</span><span>使用分布恒等式</span><span>时移变相位</span></div>

## 原理与推导

先利用冲激抽样，把中括号化成 \(\delta(t-1)\)。求导后是冲激导数。应用 \((t-a)\delta'(t-a)=-\delta(t-a)\)，外部系数恰好多一个负号。

## 结论与核对

得到 \(\delta(t-1)\)，频谱为 \(e^{-j\omega}\)。冲激导数不满足直接代入零点的简化法。

---

昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二1 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-10/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-12/)
