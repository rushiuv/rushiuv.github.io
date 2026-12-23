{
  "title": "冲激导数乘零点函数",
  "description": "昆明理工大学 2021 年 · 第二题第1小题",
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

[← 上一问](/wiki/basics/signal-processing/paper-14-10/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-12/)
