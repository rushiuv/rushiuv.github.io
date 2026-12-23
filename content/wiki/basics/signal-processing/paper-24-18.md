{
  "title": "单位矩形谱的反变换",
  "description": "西安邮电大学 2021 年 · 第二题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(u(\omega+\omega_0)-u(\omega-\omega_0)\) 的时域波形，\(\omega_0>0\)。

<div class="solve-flow" aria-label="推导顺序"><span>矩形限频</span><span>对称积分</span><span>抽样函数</span></div>

## 原理与推导

只需在负截止到正截止积分复指数，虚部因奇对称抵消，得到 \(\sin(\omega_0t)/(\pi t)\)。按抽样函数归一化提取幅度。

## 结论与核对

选 B，

\[
f=\frac{\omega_0}{\pi}\mathrm{Sa}(\omega_0t).
\]

 原点高度为带宽除以 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-17/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-19/)
