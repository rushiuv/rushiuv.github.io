{
  "title": "从采样谱副本找最大周期",
  "description": "重庆邮电大学 2021 年 · 第17题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续信号频谱支集为 \([-80,80]\) Hz，端点为零。用周期为 \(T\) 的理想冲激串采样，求能恢复信号的最大周期。

<div class="solve-flow" aria-label="推导顺序"><span>原谱右端</span><span>邻谱左端</span><span>两端刚好相接</span><span>周期取倒数</span></div>

## 原理与推导

采样把整张频谱以 \(1/T\) Hz 为间距平移复制。中央谱的右边界在 80，右邻谱的左边界在 \(1/T-80\)。要求后者不小于前者。

\[
1/T-80\ge80
\]

## 结论与核对

\(T_{\max}=1/160\) 秒，即 6.25 ms。此处两端为零，理想条件允许相接。实际滤波器需要过渡带，应再缩短周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-23/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-25/)
