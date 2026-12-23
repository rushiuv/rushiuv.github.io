{
  "title": "带初始储能的串联等效模型",
  "description": "陆军工程大学 2021 年 · 第四题第4小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

开关断开后只剩二伏电源、二欧电阻、一亨电感、半法电容串联，初始电流半安、电容电压一伏，求 s 域模型。

<div class="solve-flow" aria-label="推导顺序"><span>电源二除以频率变量</span><span>电阻</span><span>电感及初始源</span><span>电容及初始源</span></div>

## 原理与推导

沿电流方向，电感压降 \(sI-0.5\)，电容压降 \(2I/s+1/s\)。这等效于电感串联顺向电势半单位，电容串联反向电势 \(1/s\)。

## 结论与核对

\[
2/s=(2+s+2/s)I-0.5+1/s.
\]

 开路支路不再出现在模型中，但初始储能必须保留。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-32/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-34/)
