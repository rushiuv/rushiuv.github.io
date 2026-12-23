{
  "title": "一对对称带通矩形的逆变换",
  "description": "陆军工程大学 2021 年 · 第三题第1小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

频谱在 \(6<|\omega|<8\) 高二，其余为零，求时域波形。

<div class="solve-flow" aria-label="推导顺序"><span>基带矩形</span><span>正负七搬移</span><span>余弦调幅</span></div>

## 原理与推导

把频谱视为宽二、高二的基带矩形分别平移至正负七。其逆变换为 \(2\sin t/(\pi t)\)，两次搬移所乘指数之和为 \(2\cos7t\)。

## 结论与核对

\[
f(t)=\frac4\pi\frac{\sin t}{t}\cos7t.
\]

 原点值 \(4/\pi\) 可由两块矩形总面积八除以 \(2\pi\) 核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-16/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-18/)
