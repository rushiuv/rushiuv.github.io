{
  "title": "反折后只保留窗内部分",
  "description": "厦门大学 2020 年 · 第1题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(f\) 从原点直线上升到 \((2,2)\)，跳至 \((2,3)\) 后直线下降到 \((5,0)\)，八秒处另有权重三的冲激。画 \(f(4-2t)[u(t+3)-u(t-1)]\)。

![反折后只保留窗内部分](/images/signal819/papers/paper-19-01.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负二秒冲激</span><span>负半秒起坡</span><span>一秒截断</span></div>

## 原理与推导

令旧时刻 \(v=4-2t\)，窗口要求 \(-3\le t<1\)，故只保留 \(v>2\) 的一段。下降线 \(5-v\) 变成 \(1+2t\)，原八秒冲激移到负二秒且权重减半。

\[
y=(1+2t)[u(t+1/2)-u(t-1)]+\tfrac32\delta(t+2)
\]

## 结论与核对

负二秒标权重一点五，负半秒到一秒画上升斜坡，左极限到三后截断。

---

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-02/)
