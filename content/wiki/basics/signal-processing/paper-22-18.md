{
  "title": "镜像零点让幅频曲线简化",
  "description": "武汉理工大学 2021 年 · 第五题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

画 \(H=2(s-1)/[(s+1)(s+2)]\) 的幅频特性。

![镜像零点让幅频曲线简化](/images/signal819/papers/paper-22-18.svg)

<div class="solve-flow" aria-label="推导顺序"><span>抵消相等距离</span><span>直流增益一</span><span>两侧下降</span></div>

## 原理与推导

虚轴上 \(|j\omega-1|=|j\omega+1|\)，因此零点与一个极点对模的贡献抵消，但相位仍受它们影响。

\[
|H(j\omega)|=2/\sqrt{4+\omega^2}
\]

## 结论与核对

原点高度一，正负二处为 \(1/\sqrt2\)，高频按反比衰减。作关于纵轴对称的低通曲线。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-17c/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-19/)
