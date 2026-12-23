{
  "title": "四个极点有几种收敛域",
  "description": "长安大学 2021 年 · 第二题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统极点为 \(1,2,1+j,1-j\)，问双边拉氏变换可能有几种收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>四个点</span><span>两个实部</span><span>三个区域</span></div>

## 原理与推导

竖直收敛边界由极点实部确定。这里只出现一、二两条竖线，故分成 \(\Re s<1\)、\(1<\Re s<2\)、\(\Re s>2\)。

## 结论与核对

未额外限制因果性应为三种。只算两种会漏掉左边域；若强制因果，反而仅剩最右域。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-12/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-14/)
