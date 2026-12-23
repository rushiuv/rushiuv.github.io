{
  "title": "两百点离散傅里叶变换",
  "description": "清华大学 2022 年 · 第二题第5小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

以 100 Hz 采两秒得到 \(x[n]\)，写 DFT 的表达式。

<div class="solve-flow" aria-label="推导顺序"><span>两百样本</span><span>对复指数加权</span><span>两百频点</span></div>

## 原理与推导

每个频点将全部两百个样本投影到一个离散复指数上。频率序号增加一，对应基函数在窗口中多转一圈。

## 结论与核对

\[
X[k]=\sum_{n=0}^{199}x[n]e^{-j2\pi kn/200},\quad 0\le k<200.
\]

 题中上限 99 仅包含一半记录，应为 199。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-28/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-30/)
