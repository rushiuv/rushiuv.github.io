{
  "title": "一拍前馈如何改变指数权重",
  "description": "西北工业大学 2020 年 · 第一题第9小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[k]-3y[k-1]/4+y[k-2]/8=f[k]+f[k-1]/3\)，求因果系统的冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>分母分解</span><span>匹配两系数</span><span>首拍复核</span></div>

## 原理与推导

令 \(q=z^{-1}\)，分母分解为 \((1-q/2)(1-q/4)\)，分子为 \(1+q/3\)。按两个一阶分式通分，比较常数项和一次项，得系数 \(10/3,-7/3\)。

\[
h[k]=[10(1/2)^k-7(1/4)^k]u[k]/3
\]

## 结论与核对

零号为一，一号为 \(13/12\)，与代入原差分式得到的 \(3/4+1/3\) 一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-09/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-10/)
