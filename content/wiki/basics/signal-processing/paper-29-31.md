{
  "title": "由修正的两个零点恢复递推系数",
  "description": "中国科学院大学 2021 年 · 第七题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(q=z^{-1}\)，\(H=(1-q/6)(1-2q)/[(1-q/2)(1-q/3)]\)。求差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>展开多项式</span><span>交叉相乘</span><span>负幂变延迟</span></div>

## 原理与推导

展开分子为 \(1-13q/6+q^2/3\)，分母为 \(1-5q/6+q^2/6\)。分母乘输出，分子乘输入，每个 \(q\) 代表一拍延迟。

## 结论与核对

\[
y[n]-\tfrac56y[n-1]+\tfrac16y[n-2]=x[n]-\tfrac{13}6x[n-1]+\tfrac13x[n-2]
\]

首拍直通增益为 1，与初始输出 \(-9+10\) 相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-30/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-32/)
