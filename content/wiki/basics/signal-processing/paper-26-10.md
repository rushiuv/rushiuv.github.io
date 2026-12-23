{
  "title": "负比例反转拉普拉斯收敛半平面",
  "description": "西南交通大学 2021 年 · 第一题第10小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(X(s)\) 收敛于 \(\Re s>-1\)，求 \(x(-0.5t+1)\) 对应的收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>提取负比例</span><span>换变换变量</span><span>反转不等号</span></div>

## 原理与推导

把自变量写成 \(-0.5(t-2)\)。双边变换为 \(2e^{-2s}X(-2s)\)，平移因子不影响有限频率处的收敛性。原限制变成 \(\Re(-2s)>-1\)。

## 结论与核对

选 D，\(\Re s<1/2\)。除以负数时不等号要反向。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-09/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-11/)
