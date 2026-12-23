{
  "title": "较弱的三角谱尾也限制采样率",
  "description": "南京大学 2021 年 · 第六题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

某信号的幅谱由半宽 \(100\pi\) 的矩形及半宽 \(120\pi\) 的三角形相加而成。求理想采样最大时间间隔。

<div class="solve-flow" aria-label="推导顺序"><span>找最远谱尾</span><span>角频率换赫兹</span><span>加倍取倒数</span></div>

## 原理与推导

最远非零频率由较宽的三角谱决定。其角频率上限 \(120\pi\) rad/s 对应 60 Hz，频谱复制间隔至少为 120 Hz。

## 结论与核对

\[
T_{\max}=1/120\ \mathrm{s}\approx8.33\ \mathrm{ms}
\]

即使谱尾很低，精确重建也不能直接舍掉。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-21/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-23/)
