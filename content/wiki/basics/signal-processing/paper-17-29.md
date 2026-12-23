{
  "title": "如何把两个外侧半谱拼回基带",
  "description": "南京大学 2021 年 · 第九题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

调制载频为 \(3\omega_m\)，只保留正负载频外侧的半谱，各高为原谱的一半。怎样由此恢复原信号？

<div class="solve-flow" aria-label="推导顺序"><span>相干混频</span><span>拼回两半</span><span>低通</span><span>放大四倍</span></div>

## 原理与推导

再乘同相同频余弦。正侧外半谱左移至正基带，负侧外半谱右移至负基带，拼成原谱的四分之一。另两份搬移到二倍载频以外。

## 结论与核对

接增益 4 的低通，截止角频率取 \(\omega_m<\omega_L<2\omega_c\)，例如 \(2\omega_m\)。相位需同步，否则正负半谱会发生不同旋转。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-28/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-30/)
