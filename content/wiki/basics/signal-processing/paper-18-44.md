{
  "title": "下路低通保留纯虚直线",
  "description": "清华大学 2022 年 · 第五题⑤",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(a=\omega_m/2\)，正弦混频谱在 \([-a,a]\) 为 \(-j\omega/(2a)\)，通过截止 \(a\) 的单位低通后画谱。

![下路低通保留纯虚直线](/images/signal819/papers/paper-18-44.svg)

<div class="solve-flow" aria-label="推导顺序"><span>左端正虚</span><span>原点为零</span><span>右端负虚</span></div>

## 原理与推导

通带内相位幅度都保持，通带外全清零。幅度为 \(|\omega|/(2a)\)，以原点为谷底。虚部则直接从正二分之一降到负二分之一。

## 结论与核对

左右端点内侧等幅不同号。仅画 V 形幅度会丢掉相位，后续相加时必须使用复谱。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-43/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-45/)
