{
  "title": "因果性指定两个右边指数",
  "description": "陆军工程大学 2021 年 · 第三题第3小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知因果 \(X=2z^2/(2z^2-7z+3)\)，求序列。

<div class="solve-flow" aria-label="推导顺序"><span>两根定位</span><span>配两权重</span><span>向右展开</span></div>

## 原理与推导

约去系数二后分母为 \((z-3)(z-1/2)\)。按 \(z/(z-a)\) 分解，两权重和为一，交叉项为零，解得 \(6/5,-1/5\)。因果收敛域为 \(|z|>3\)。

## 结论与核对

\[
x[n]=(\tfrac65 3^n-\tfrac15(1/2)^n)u[n].
\]

 首值一，下一拍为 \(7/2\)。增长模态不影响因果性。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-20/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-22/)
