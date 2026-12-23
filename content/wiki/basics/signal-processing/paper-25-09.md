{
  "title": "一条前馈延迟如何改变留数",
  "description": "西北工业大学 2020 年 · 第一题第9小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[k]-3y[k-1]/4+y[k-2]/8=f[k]+f[k-1]/3\)，求因果 \(H,h\)。

<div class="solve-flow" aria-label="推导顺序"><span>两极点</span><span>前馈决定留数</span><span>合成指数</span></div>

## 原理与推导

令 \(q=z^{-1}\)。将各延迟项化为幂，得到

\[
H=\frac{1+q/3}{(1-q/2)(1-q/4)}
\]

分为两个一阶项，系数之和为一，按分子一次项匹配解出 \(10/3,-7/3\)。

## 结论与核对

\(h[k]=[10(1/2)^k-7(1/4)^k]u[k]/3\)。首拍一，下一拍 \(13/12\)，可由递推核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-08/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-10/)
