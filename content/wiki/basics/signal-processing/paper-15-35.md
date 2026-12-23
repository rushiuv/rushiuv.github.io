{
  "title": "从目标闭环反求反馈参数",
  "description": "陆军工程大学 2021 年 · 第四题第5小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前向 \(G=s/[(s+1)(s+a)]\)，反馈 \(b/s\)，按负反馈闭环希望得到 \(s/(s^2+5s+6)\)，求参数。

<div class="solve-flow" aria-label="推导顺序"><span>闭环分母</span><span>比较一次项</span><span>比较常数</span></div>

## 原理与推导

按负反馈 \(H=G/(1+Gb/s)\)，化简后分母为 \(s^2+(a+1)s+a+b\)。比较一次项得 \(a+1=5\)，常数项给 \(a+b=6\)。

## 结论与核对

\(a=4,b=2\)。图若未标反馈符号，此结果采用配套答案的负反馈约定。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-34/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-36/)
