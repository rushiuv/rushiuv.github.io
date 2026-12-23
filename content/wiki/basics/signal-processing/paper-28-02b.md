{
  "title": "固定删除零号样值是否时不变",
  "description": "中国海洋大学 2021 年 · 第一题(2)（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(y[n]=(1-\delta[n])x[n]\)，判断时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>零号被清除</span><span>一号能通过</span><span>时移次序不交换</span></div>

## 原理与推导

令输入为 \(\delta[n]\)，先过系统得到全零，再延迟一拍仍为零。若先把输入推迟一拍，非零值移至一号，就不会被零号开关删除。

\[
T[\delta[n-1]]=\delta[n-1]\ne0
\]

## 结论与核对

系统时变。删除的是固定的零号位置，而非随着输入移动的某个特征。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-02/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-02c/)
