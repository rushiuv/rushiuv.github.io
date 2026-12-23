{
  "title": "从一次指数测试识别系统",
  "description": "陆军工程大学 2021 年 · 第二题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(e^{-2t}u(t)\) 产生零状态响应 \((e^{-t}-e^{-4t})u(t)/3\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>变换指数</span><span>输出通分</span><span>除以输入</span></div>

## 原理与推导

输入谱为 \(1/(s+2)\)，输出谱为 \([1/(s+1)-1/(s+4)]/3\)，通分时三恰好抵消。取输出与输入比。

## 结论与核对

\[
H=\frac{s+2}{(s+1)(s+4)}.
\]

 再乘输入谱，应消去负二处因子，留下观测到的两个衰减速率。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-12/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-14/)
