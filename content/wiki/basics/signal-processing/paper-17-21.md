{
  "title": "矩形谱和三角谱共同延迟",
  "description": "南京大学 2021 年 · 第六题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(2\sin(100\pi t)/[\pi(t-1)]+\sin^2(60\pi t)/[60\pi^2(t-1)^2]\) 的频谱，画幅相图。

![矩形谱和三角谱共同延迟](/images/signal819/papers/paper-17-21.svg)

<div class="solve-flow" aria-label="推导顺序"><span>提出一秒延迟</span><span>矩形叠三角</span><span>幅度相加</span><span>线性相位</span></div>

## 原理与推导

令 \(v=t-1\)，两正弦跨整数周期不变。第一项是高 2、半宽 \(100\pi\) 的矩形谱。第二项在时域平方，频域为两个半宽 \(60\pi\) 的矩形作卷积，归一化后高 1、半宽 \(120\pi\)。

## 结论与核对

\[
F=e^{-j\omega}[2\mathbf1_{|\omega|<100\pi}+(1-|\omega|/(120\pi))_+]
\]

幅度从中心 3 降至 \(13/6\)，在 \(100\pi\) 附近跳至 \(1/6\)，再降到零。负侧镜像，相位在非零处为 \(-\omega\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-20/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-22/)
