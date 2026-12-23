{
  "title": "交替正负输入对应哪个频点",
  "description": "中国石油大学 2021 年 · 第六题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=z^2/[(z-1/2)(z-1/4)]\)，输入全时域 \((-1)^k\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>识别交替序列</span><span>取单位圆负端</span><span>乘频响</span></div>

## 原理与推导

该序列等于 \(e^{j\pi k}\)，位于单位圆的负实轴。稳定 LTI 系统对复指数只乘对应频率的复增益。代 \(z=-1\) 得 \(1/[(-1.5)(-1.25)]=8/15\)。

## 结论与核对

\[
y[k]=\frac8{15}(-1)^k
\]

若把输入额外乘上阶跃，启动瞬态就不能省去。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-23/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-25/)
