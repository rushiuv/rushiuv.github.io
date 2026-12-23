{
  "title": "全频复指数的广义积分",
  "description": "清华大学 2022 年 · 第一题第13小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\int_{-\infty}^\infty e^{j\omega t}d\omega\)。

<div class="solve-flow" aria-label="推导顺序"><span>常数频谱</span><span>逆变换归一</span><span>时间冲激</span></div>

## 原理与推导

单位冲激的傅里叶变换为一，按角频率逆变换有 \(\delta(t)=\frac1{2\pi}\int e^{j\omega t}d\omega\)。将归一因子移项即可。

## 结论与核对

广义函数意义为 \(2\pi\delta(t)\)。普通截断积分是 \(2\sin(Wt)/t\)，不能宣称逐点极限处处存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-12/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-14/)
