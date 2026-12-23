{
  "title": "射频直接采样与复基带采样",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

实带通信号最高角频率 \(\omega_0+\omega_m\)，下变频后复基带为 \([-\omega_m,\omega_m]\)，比较通常奈奎斯特采样要求。

<div class="solve-flow" aria-label="推导顺序"><span>射频上限</span><span>正交下变频</span><span>基带宽度</span><span>分路采样</span></div>

## 原理与推导

直接按最高频率作低通型采样，复制间距至少为 \(2(\omega_0+\omega_m)\)。基带频谱总宽只有 \(2\omega_m\)，所以每支 I、Q 通道按 \(2\omega_m\) 的角采样频率即可达到理论边界。

## 结论与核对

每个复样本含两个实数，比较吞吐量要计两路。直接带通欠采样还需另检验谱副本不相交，不能任意降低射频采样率。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 六4 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-25/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-27/)
