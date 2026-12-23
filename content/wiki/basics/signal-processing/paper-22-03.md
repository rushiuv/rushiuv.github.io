{
  "title": "压缩延迟信号再积分",
  "description": "武汉理工大学 2021 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(f\) 的频谱为 \(F(j\omega)\)，求 \(\int_{-\infty}^tf(2\tau-2)d\tau\) 的傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>时间压缩</span><span>右移一秒</span><span>乘阶跃谱</span></div>

## 原理与推导

先把被积信号写成 \(f(2(t-1))\)，其谱为 \(G=\tfrac12e^{-j\omega}F(j\omega/2)\)。从负无穷累计相当于与阶跃卷积，阶跃谱含主值项和零频冲激。

\[
Y=G\,\mathrm{PV}\frac1{j\omega}+\tfrac\pi2F(0)\delta(\omega)
\]

## 结论与核对

零频冲激的系数由被积信号总面积决定。仅写除以 \(j\omega\) 会遗漏积分常量。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-02/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-04/)
