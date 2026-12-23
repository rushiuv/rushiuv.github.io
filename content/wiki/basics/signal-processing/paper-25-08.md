{
  "title": "倒推两拍历史",
  "description": "西北工业大学 2020 年 · 第一题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[k]+3y[k-1]+2y[k-2]=2^ku[k]\)，\(y[0]=0,y[1]=2\)，求初始历史。

<div class="solve-flow" aria-label="推导顺序"><span>从一号倒推</span><span>得前一拍</span><span>再求前两拍</span></div>

## 原理与推导

先取一号，得 \(2+0+2y[-1]=2\)，所以 \(y[-1]=0\)。再取零号，利用已解值可得 \(2y[-2]=1\)。

\[
y[-1]=0,\qquad y[-2]=1/2
\]

## 结论与核对

先使用包含一个未知量的方程，再沿时间逆向消元。零号输入为一而非零。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-07/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-09/)
