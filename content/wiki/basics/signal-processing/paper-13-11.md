{
  "title": "周期缩短后系数是否减半",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 五(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

周期信号 \(x\) 有级数系数 \(a_k\)，求 \(y(t)=x(-2t)\) 相对新基频的系数 \(b_k\)。

<div class="solve-flow" aria-label="推导顺序"><span>时间压缩</span><span>基频翻倍</span><span>反转系数</span></div>

## 原理与推导

代入级数，原基函数 \(e^{jk\omega_0t}\) 变成 \(e^{-jk(2\omega_0)t}\)。新基频为两倍，正负次序对调。把求和指标由 \(k\) 改为 \(-k\)。

\[
b_k=a_{-k}
\]

## 结论与核对

系数不需要再除二。周期平均的归一化因子与积分换元产生的尺度正好抵消。

---

华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 五(2) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-10/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-12/)
