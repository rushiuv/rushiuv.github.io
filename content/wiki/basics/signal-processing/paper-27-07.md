{
  "title": "全通网络把余弦变成正弦",
  "description": "长安大学 2021 年 · 第一题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H=(2-j\omega)/(2+j\omega)\)，输入 \(\cos2t\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>代入角频率二</span><span>相位滞后直角</span><span>正弦输出</span></div>

## 原理与推导

只需求正频点的复增益。代二得到 \((1-j)/(1+j)=-j\)，模为一，相位为负九十度。负频点共轭，输出保持实值。

## 结论与核对

选 D，\(\cos(2t-\pi/2)=\sin2t\)。LTI 只改幅相，没有把频率翻倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-06/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-08/)
