{
  "title": "调制在滤波之后的频谱",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 三(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(z=2e^{j2\pi t/5}\)。上支路与 \(h_2=e^{jt}\sin t/(\pi t)\) 卷积，下支路与 \(2h_2\) 卷积后乘 \(e^{j2t}/2\)，两路相加。求虚线框输出谱 \(F\)。

<div class="solve-flow" aria-label="推导顺序"><span>先通过原频率</span><span>下路升频二</span><span>输出两条谱线</span></div>

## 原理与推导

令 \(b=2\pi/5\)。\(H_2\) 在零到二之间为一，故频率 \(b\) 通过。下支路先滤波后乘复指数，所以还会生成 \(b+2\) 处的新谱线。

\[
F(\omega)=4\pi[\delta(\omega-b)+\delta(\omega-b-2)]
\]

## 结论与核对

若另求核 \(h_2(t)+2h_2(t)e^{j2t}/2\) 的变换，才会得到中心一和三的两块矩形。它不等于图中输出谱，调制与卷积不能任意交换。

---

华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 三(2) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-05/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-07/)
