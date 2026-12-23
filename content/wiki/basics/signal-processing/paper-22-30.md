{
  "title": "负下标初值求零输入项",
  "description": "武汉理工大学 2021 年 · 第九题(4a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

递推 \(r[k]+3r[k-1]+2r[k-2]=e[k]\)，\(r[-1]=0,r[-2]=1/2\)。求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>齐次解</span><span>代入负时刻</span><span>检查零号</span></div>

## 原理与推导

撤去输入后根为负一和负二，设 \(r_{zi}=A(-1)^k+B(-2)^k\)。用两拍历史列出 \(-A-B/2=0\) 与 \(A+B/4=1/2\)。

\[
r_{zi}[k]=(-1)^k-2(-2)^k,\quad k\ge0
\]

## 结论与核对

零号输出负一，直接由递推得负二乘半，也为负一。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-29/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-31/)
