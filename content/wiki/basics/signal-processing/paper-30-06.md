{
  "title": "延时多项式的拉普拉斯反变换",
  "description": "中国石油大学 2021 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(F(s)=(1-e^{-s})^2/s\) 的单边拉普拉斯反变换。

<div class="solve-flow" aria-label="推导顺序"><span>平方展开</span><span>识别延时</span><span>累加阶跃</span></div>

## 原理与推导

先展开平方，三项的系数是 \(1,-2,1\)。基本对 \(1/s\) 对应单位阶跃。乘 \(e^{-as}\) 使这个阶跃延迟到 \(a\)，故三个跳变分别在 0、1、2 秒发生。

## 结论与核对

\[
f=u(t)-2u(t-1)+u(t-2)
\]

头一秒为 1，第二秒为负一，此后抵消为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-05/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-07/)
