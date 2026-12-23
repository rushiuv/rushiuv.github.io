{
  "title": "单边复指数的广义频谱",
  "description": "陆军工程大学 2021 年 · 第一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(2e^{-j3t}u(t)\) 的傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃谱</span><span>左移三</span><span>两项同时加倍</span></div>

## 原理与推导

阶跃的广义谱由直流冲激和主值项组成。乘负频率复指数向左搬移三，外部二同时乘到两部分。

\[
F=2\pi\delta(\omega+3)+2\,\mathrm{pv}\frac1{j(\omega+3)}.
\]

## 结论与核对

选 C。时间单边截断增加主值项，不能只保留无限长复指数的谱线。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-01/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-03/)
