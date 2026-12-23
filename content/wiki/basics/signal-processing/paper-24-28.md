{
  "title": "二次混频后的输出频谱",
  "description": "西安邮电大学 2021 年 · 第四题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f=\sin t/(\pi t)\) 连乘两次 \(\cos1000t\) 后送入截止一、增益一的理想低通，求最终谱。

<div class="solve-flow" aria-label="推导顺序"><span>再次搬移</span><span>中心两份重合</span><span>滤掉高频</span></div>

## 原理与推导

用 \(\cos^2(1000t)=(1+\cos2000t)/2\)，混频带来中心高二分之一和两侧各高四分之一的矩形。低通只允许中心副本通过。

## 结论与核对

\[
Y=F/2.
\]

 即负一至一高半，其余零。两条回到中心的路径各贡献四分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-27/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-29/)
