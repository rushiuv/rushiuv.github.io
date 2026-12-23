{
  "title": "四点与三点序列线性卷积",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 二8 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个序列均从零拍开始，依次为 \([2,1,4,1]\) 和 \([3,1,2]\)，求卷积。

<div class="solve-flow" aria-label="推导顺序"><span>三倍原序列</span><span>一拍移位</span><span>二拍移位加倍</span><span>对齐相加</span></div>

## 原理与推导

把第二序列各系数看作第一序列三个副本的权重和延迟。

\[
y[n]=3x[n]+x[n-1]+2x[n-2].
\]

 例如第二拍为 \(12+1+4=17\)，第三拍为 \(3+4+2=9\)。

## 结论与核对

依次为 \([6,5,17,9,9,2]\)。长度六，元素和 48 等于两输入和的乘积。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 二8 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-18/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-20/)
