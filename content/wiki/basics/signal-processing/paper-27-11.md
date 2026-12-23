{
  "title": "由交替阶跃响应写差分式",
  "description": "长安大学 2021 年 · 第二题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

阶跃响应 \(g[k]=(-1/3)^ku[k]\)，求 LTI 差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃谱相除</span><span>交叉相乘</span><span>延迟还原</span></div>

## 原理与推导

阶跃输入谱为 \(1/(1-z^{-1})\)。用 \(G\) 除以它得到 \(H=(1-z^{-1})/(1+z^{-1}/3)\)。输出侧留反馈，输入侧是后向差分。

## 结论与核对

\[
y[k]+y[k-1]/3=f[k]-f[k-1].
\]

 阶跃只在首拍产生差分一，以后每拍乘负三分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-10/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-12/)
