{
  "title": "直流与两种谐波的均方",
  "description": "长安大学 2021 年 · 第二题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(2-3\cos(2\pi t-\pi/3)+5\sin4\pi t\) 的平均功率。

<div class="solve-flow" aria-label="推导顺序"><span>选一秒窗口</span><span>正交消交叉</span><span>三项功率相加</span></div>

## 原理与推导

一秒正好含一整次基频和两整次二次谐波。不同频率正交，平方积分的交叉项为零；直流取平方，正弦余弦取半幅平方。

## 结论与核对

\[
P=4+9/2+25/2=21.
\]

 负号和相移不改变各自的均方。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-19/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-21/)
