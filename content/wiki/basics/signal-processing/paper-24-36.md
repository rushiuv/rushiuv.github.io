{
  "title": "二阶延迟结构的系统函数",
  "description": "西安邮电大学 2021 年 · 第六题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求和点 \(v=f+5v[k-1]/6-v[k-2]/6\)，输出 \(5v[k]-v[k-1]\)。求传递函数。

<div class="solve-flow" aria-label="推导顺序"><span>反馈生成分母</span><span>前馈生成分子</span><span>消去中间量</span></div>

## 原理与推导

记 \(r=z^{-1}\)，前级递推给 \((1-5r/6+r^2/6)V=F\)，后级给 \(Y=(5-r)V\)。消去中间量。

## 结论与核对

\[
H=\frac{5-r}{(1-r/2)(1-r/3)}.
\]

 直接通路增益五，因果收敛域在半径二分之一之外。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-35/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-37/)
