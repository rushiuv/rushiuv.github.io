{
  "title": "半周期矩形为何只剩奇次正弦",
  "description": "广东工业大学 2021 年 · 第三题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

周期为 2，每周期前半取 1、后半取 0。求三角傅里叶级数。

<div class="solve-flow" aria-label="推导顺序"><span>算均值</span><span>积分半周期</span><span>删除偶次</span><span>相加</span></div>

## 原理与推导

基频为 \(\pi\)，平均值为 \(1/2\)。只在 0 到 1 积分，余弦项积分为零。正弦项系数为 \([1-(-1)^n]/(n\pi)\)，偶数阶抵消，奇数阶加倍。

## 结论与核对

\[
f(t)\sim\tfrac12+\sum_{m=0}^\infty\frac{2\sin[(2m+1)\pi t]}{(2m+1)\pi}
\]

在跳变处级数收敛到左右极限平均数 \(1/2\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-11/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-13/)
