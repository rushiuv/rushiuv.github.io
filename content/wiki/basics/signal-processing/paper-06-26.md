{
  "title": "补齐原点零点和收敛域",
  "description": "东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四3(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=(1+z^{-1}/3)/[(1-z^{-1}/2)(1-z^{-1}/4)]\)，求零极点分布与收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>负三分之一零点</span><span>原点零点</span><span>四分之一极点</span><span>二分之一极点</span></div>

## 原理与推导

同乘 \(z^2\)，使分子分母成为普通多项式。

\[
H=\frac{z(z+1/3)}{(z-1/2)(z-1/4)}.
\]

 在实轴负三分之一和原点画空圈，正四分之一和二分之一画叉。

## 结论与核对

收敛域是半径二分之一圆的外侧，不含边界，包含单位圆。原点的零点来自前馈阶数比反馈少一。

---

东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四3(3) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-25/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-27/)
