{
  "title": "有限脉冲串与周期延拓的差异",
  "description": "西安邮电大学 2021 年 · 第二题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

图上零至一、二至三、四至五为一，其余未标重复。求单边拉氏变换。

<div class="solve-flow" aria-label="推导顺序"><span>先定是否重复</span><span>有限三项相加</span><span>无限才用几何和</span></div>

## 原理与推导

按可见三个脉冲，每份宽一给 \((1-e^{-s})/s\)，后两份各乘延迟因子。

\[
F=(1-e^{-s})(1+e^{-2s}+e^{-4s})/s.
\]

 有限时长使零处奇点可去。

## 结论与核对

按有限图无匹配选项，\(F(0)=3\)。若意指无限周期重复，几何求和得到 \(1/[s(1+e^{-s})]\)，此时才选 A。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-16/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-18/)
