{
  "title": "拉氏终值的极点检验",
  "description": "西安邮电大学 2021 年 · 第一题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给 \(F=(s+3)/[(s+1)(s+5)]\)，按单边拉氏求长期值。

<div class="solve-flow" aria-label="推导顺序"><span>检查极点</span><span>先乘变量</span><span>取零点极限</span></div>

## 原理与推导

先查 \(sF\) 的极点，负一和负五均严格居左，终值定理适用。令 \(s\) 趋近零时，分母趋五，分子 \(s(s+3)\) 趋零。

## 结论与核对

\[
f(\infty)=\lim_{s\to0}sF(s)=0.
\]

 直接代 \(F(0)\) 得到的是时间积分，不是终值。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-06/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-08/)
