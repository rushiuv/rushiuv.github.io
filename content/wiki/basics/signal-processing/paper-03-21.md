{
  "title": "延迟一秒的指数输入",
  "description": "北京交通大学 2017 年 · 第三题第1小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(y''-3y'+2y=2x'+3x\) 输入 \(e^{-3(t-1)}u(t-1)\)，求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>清零初值</span><span>三个极点展开</span><span>全部右移一秒</span></div>

## 原理与推导

将初值清零，输入的延迟产生 \(e^{-s}\)。先处理无延迟部分

\[
e^sY_{zs}=\frac{2s+3}{(s-1)(s-2)(s+3)}.
\]

 分别乘对应因子并代入极点，留数是 \(-5/4,7/5,-3/20\)。令 \(v=t-1\)，整段波形右移。

## 结论与核对

\[
y_{zs}=u(v)(-5e^v/4+7e^{2v}/5-3e^{-3v}/20).
\]

 三项起值相加为零，初始斜率为二，吻合输入导数的冲激作用。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-20/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-22/)
