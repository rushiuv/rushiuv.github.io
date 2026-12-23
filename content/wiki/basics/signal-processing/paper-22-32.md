{
  "title": "叠加后首拍是否符合原方程",
  "description": "武汉理工大学 2021 年 · 第九题(4c)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r[k]+3r[k-1]+2r[k-2]=k(-2)^ku[k]\)，历史值 \(r[-1]=0,r[-2]=1/2\)，求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>初始项</span><span>加启动响应</span><span>核对驱动值</span></div>

## 原理与推导

将齐次初值项 \((-1)^k-2(-2)^k\) 加到零状态项 \((k^2-k+2)(-2)^k-2(-1)^k\) 上，合并两种指数。

\[
r[k]=(k^2-k)(-2)^k-(-1)^k,\quad k\ge0
\]

## 结论与核对

零号负一，一号为一。代入一号方程得 \(1-3=-2\)，恰等于实际输入。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-31/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-33/)
