{
  "title": "右端延迟一拍怎样进入分子",
  "description": "四川大学 2020 年 · 第六题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[n]-y[n-1]-3y[n-2]/4=x[n-1]\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>延迟映射</span><span>输出项合并</span><span>分母分解</span></div>

## 原理与推导

零状态作 Z 变换，全部历史项按拍数转为负幂。右边的输入延迟要单独保留。

\[
H=\frac{z^{-1}}{1-z^{-1}-3z^{-2}/4}
\]

## 结论与核对

分母为 \((1-1.5z^{-1})(1+0.5z^{-1})\)。仅有差分式还不能确定展开方向。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-32/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-34/)
