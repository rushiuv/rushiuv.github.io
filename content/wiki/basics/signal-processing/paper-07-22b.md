{
  "title": "第二级传函的延时在分子还是分母",
  "description": "福州大学 2021 年 · 第八题第1小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第二级满足 \(y[n]-y[n-1]/3=y_1[n-2]\)，求 \(H_2=Y/Y_1\)。

<div class="solve-flow" aria-label="推导顺序"><span>输入延迟两拍</span><span>一拍递归</span><span>读取本级传函</span></div>

## 原理与推导

输入进入本级之前经历两拍延迟，产生分子 \(z^{-2}\)。反馈来自前一拍输出，移到左边形成 \(1-z^{-1}/3\)。

\[
H_2(z)=\frac{z^{-2}}{1-z^{-1}/3}=\frac1{z(z-1/3)}
\]

## 结论与核对

按向前递推，首个非零冲激响应在二号样点出现，以后每拍衰减到三分之一。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-22/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-23/)
