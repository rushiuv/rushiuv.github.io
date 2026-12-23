{
  "title": "从历史样点确定齐次模态",
  "description": "中南大学 2021 年 · 第六题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[k]-4y[k-1]+3y[k-2]=0\)，历史 \(y[-1]=1,y[-2]=2\)。求零输入项。

<div class="solve-flow" aria-label="推导顺序"><span>单根展开</span><span>代入历史</span><span>校验零拍</span></div>

## 原理与推导

特征根为一与三，故 \(y=A+B3^k\)。由负一拍得 \(A+B/3=1\)，负两拍得 \(A+B/9=2\)。相减解出 \(B=-9/2\)。

\[
y_{zi}[k]=\frac52-\frac92\,3^k,\quad k\ge0
\]

## 结论与核对

零拍为负二，直接递推四减六也是负二。初始状态恰好激起增长模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-16/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-18/)
