{
  "title": "卷积与相关差在哪里",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

如何对第二条实序列作预处理，使互相关算出卷积？

<div class="solve-flow" aria-label="推导顺序"><span>模板反折</span><span>按时移对齐</span><span>逐点相乘</span><span>累加</span></div>

## 原理与推导

固定约定 \(r_{xg}[n]=\sum_k x[k]g^*[k-n]\)。相关让一条模板平移并度量重合程度。卷积则把第 \(k\) 拍的激励推到第 \(n\) 拍，响应的年龄是 \(n-k\)，恰与模板下标相反。令 \(g[m]=h^*[-m]\)，于是

\[
r_{xg}[n]=\sum_k x[k]h[n-k]
\]

## 结论与核对

实序列选 C，先反折。若模板只在第 2 拍为 1，卷积应产生两拍延迟，方向可据此检查。复序列还要处理共轭。

---

北京工业大学 2021 · 信号与系统 · 题册第 7 页 · 原题 2 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-01/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-03/)
