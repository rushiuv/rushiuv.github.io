{
  "title": "矩形谱的逆变换",
  "description": "福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(u(\omega+\omega_0)-u(\omega-\omega_0)\) 的傅里叶逆变换，\(\omega_0>0\)。

<div class="solve-flow" aria-label="推导顺序"><span>截取频带</span><span>正负频率配对</span><span>抽样函数</span></div>

## 原理与推导

两个阶跃之间的值为一，故只需把频带内的复指数相加。正负频率的虚部抵消。

\[
x(t)=\frac1\pi\int_0^{\omega_0}\cos(\omega t)d\omega=\frac{\sin(\omega_0t)}{\pi t}
\]

## 结论与核对

原点按极限取 \(\omega_0/\pi\)，恰等于谱面积除以 \(2\pi\)。带宽越大，首个零点越靠近原点。

---

福州大学 2021 · 信号与系统 · 题册第 37 页 · 原题 一2 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-01/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-03/)
