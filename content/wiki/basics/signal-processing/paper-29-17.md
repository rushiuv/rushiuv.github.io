{
  "title": "利用指数输入恢复冲激响应",
  "description": "中国科学院大学 2021 年 · 第二题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(e^{-t}u(t)\)，零状态输出 \((e^{-t}/2-e^{-2t}+2e^{3t})u(t)\)，求 \(h\)。

<div class="solve-flow" aria-label="推导顺序"><span>识别输入逆算子</span><span>输出求导</span><span>补跳变冲激</span></div>

## 原理与推导

输入的变换为 \(1/(s+1)\)，所以乘 \(s+1\) 消去输入。等价于对输出求导后加回原输出。零点跳量是 \(1/2-1+2=3/2\)，因此求导还要补冲激。

## 结论与核对

\[
h=\tfrac32\delta(t)+(e^{-2t}+8e^{3t})u(t)
\]

增长指数为正号，不能把该系统默认成稳定系统。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-16/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-18/)
