{
  "title": "用二阶单位圆判据确定反馈参数",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 六3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H(z)=1/(z^2-z+k-1)\)，求实参数 \(k\) 的稳定范围。

<div class="solve-flow" aria-label="推导顺序"><span>求特征方程</span><span>检查正负一</span><span>限制常数项</span><span>求交集</span></div>

## 原理与推导

首一实二阶多项式 \(P\) 的根都在单位圆内，当且仅当 \(P(1)>0,P(-1)>0\) 且常数项绝对值小于 1。这里分别要求 \(k-1>0,k+1>0,|k-1|<1\)。

## 结论与核对

交集为 

\[
1<k<2
\]

下界有根 1，上界两共轭根的模都为 1，两处都不满足严格稳定。

---

电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 六3 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-20/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-22/)
