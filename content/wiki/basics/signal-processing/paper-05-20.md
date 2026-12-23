{
  "title": "把框图换成输出递推式",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 六2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

零状态系统 \(H(z)=z^{-2}/[1-z^{-1}-(1-k)z^{-2}]\)，写出线性差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>分母乘回</span><span>负幂变延迟</span><span>整理递推</span></div>

## 原理与推导

将分母乘回输出谱，每个负幂分别表示输出的历史样本。右侧分子乘输入谱，表示两拍之前的输入。把历史输出移到右边得到直接计算形式。

## 结论与核对

\[
y[n]=y[n-1]+(1-k)y[n-2]+x[n-2]
\]

从静止施加单位样值，头两拍为零，第三拍为 1，符合延时器数目。

---

电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 六2 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-19/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-21/)
