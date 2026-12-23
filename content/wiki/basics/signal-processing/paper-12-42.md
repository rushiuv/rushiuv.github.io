{
  "title": "第一对零点确定采样上限",
  "description": "华北电力大学 2021 年 · 第四题第5小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

平方抽样函数谱经低通后只保留 \([-\pi,\pi]\)，单位冲激列按周期 \(T\) 抽样，求可恢复的最大周期。

<div class="solve-flow" aria-label="推导顺序"><span>半赫兹带宽</span><span>一赫兹采样</span><span>一秒间隔</span></div>

## 原理与推导

主瓣总宽 \(2\pi\) rad/s。采样引起的复制间距 \(2\pi/T\) 不应小于总宽。边缘本来为零，此处临界相接不会产生有限幅度的重叠。

## 结论与核对

\[
T_{\max}=1\ \mathrm s.
\]

 截止角频率对应半赫兹，临界采样率一赫兹。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-41/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-43/)
