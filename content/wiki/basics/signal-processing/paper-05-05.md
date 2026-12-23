{
  "title": "加权绝对和对应哪个收敛圆",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

极点在 −3 和 1.5，零点在 0.5，已知 \(\sum_n|h[n](1/2)^n|\) 有限。判断因果性与稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>权重换半径</span><span>锁定环域</span><span>检验单位圆</span></div>

## 原理与推导

双边 Z 变换使用 \(z^{-n}\)，故条件说明半径 2 的圆在收敛域内。由两条极点圆限定，唯一可能为 

\[
1.5<|z|<3
\]

它既不包含无穷远，也不包含单位圆。

## 结论与核对

选 D。冲激响应为双边序列，所以非因果。单位圆不在收敛域内，所以不满足有界输入有界输出稳定。

---

电子科技大学 2021 · 信号与系统 · 题册第 30 页 · 原题 一5 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-04/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-06/)
