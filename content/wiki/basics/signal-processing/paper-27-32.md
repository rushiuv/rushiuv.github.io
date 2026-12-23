{
  "title": "两种不同延时的并联输出",
  "description": "长安大学 2021 年 · 第四题第2小题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(f=e^{-t}u(t)\)，上路为一秒差分再过 \(e^{-t}u(t)\)，下路积分再作两秒差分，输出上减下。求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>上路自卷积</span><span>下路累积</span><span>各自取差</span><span>相减核验</span></div>

## 原理与推导

指数自卷积为 \(q(t)=te^{-t}u(t)\)，输入积分为 \(p(t)=(1-e^{-t})u(t)\)。各支路的差分可以放到卷积后，分别用各自的延时。

## 结论与核对

\[
y=q(t)-q(t-1)-p(t)+p(t-2)
\]

末项展开后指数带负号。长期两个积分值趋于相等，输出趋零。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-31/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-33/)
