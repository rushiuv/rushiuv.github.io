{
  "title": "丢掉一个余弦能否无失真",
  "description": "长安大学 2021 年 · 第三题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(\cos\pi t+\cos4\pi t\) 经过 \(h=\sin(2\pi t)/(\pi t)\)，是否无失真？

<div class="solve-flow" aria-label="推导顺序"><span>读取通带</span><span>保留低频</span><span>高频丢失</span></div>

## 原理与推导

理想低通的通带为 \(|\omega|<2\pi\)。第一组正负谱线在通带，第二组在外侧，输出仅余 \(\cos\pi t\)。

## 结论与核对

有失真。统一缩放和延时不能使一个原本存在的谐波单独消失。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-25/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-27/)
