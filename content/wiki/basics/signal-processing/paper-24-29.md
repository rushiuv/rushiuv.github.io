{
  "title": "同步解调的时域输出",
  "description": "西安邮电大学 2021 年 · 第四题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f=\sin t/(\pi t)\) 连乘两次单位余弦载波 \(\cos1000t\)，再经截止一且零相位的单位低通，求时域输出。

<div class="solve-flow" aria-label="推导顺序"><span>同相乘法</span><span>取平方均值</span><span>半幅输出</span></div>

## 原理与推导

高频和频部分被低通清除，保留余弦平方的均值二分之一。基带本来限于低通内，不再受到额外损失。

## 结论与核对

\[
y(t)=\frac{\sin t}{2\pi t}.
\]

 零点极限为 \(1/(2\pi)\)。若希望完全恢复，须再乘二。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-28/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-30/)
