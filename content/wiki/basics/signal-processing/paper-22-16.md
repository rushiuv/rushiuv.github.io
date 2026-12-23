{
  "title": "由直流增益定比例",
  "description": "武汉理工大学 2021 年 · 第五题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

初始松弛系统有极点负二、负一，零点正一，\(H(0)=-1\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>读取根</span><span>代入直流</span><span>比例为二</span></div>

## 原理与推导

极点写成分母的根，零点写成分子的根，剩一个未知常数。代入零频得 \(-K/2=-1\)，故

\[
H(s)=\frac{2(s-1)}{(s+1)(s+2)}
\]

## 结论与核对

零点在右半平面意味着非最小相位，不能直接据此判断不稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-15/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-17/)
