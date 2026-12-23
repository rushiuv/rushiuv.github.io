{
  "title": "平方抽样函数的奈奎斯特率",
  "description": "清华大学 2022 年 · 第一题第12小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\mathrm{Sa}(100t)+\mathrm{Sa}^2(60t)\) 的奈奎斯特频率，\(\mathrm{Sa}(v)=\sin v/v\)。

<div class="solve-flow" aria-label="推导顺序"><span>自卷积展宽</span><span>比较上限</span><span>最高频率加倍</span></div>

## 原理与推导

第一项截止角频率为一百，第二项频谱经自卷积展宽至一百二十，叠加后取较大者。最高赫兹频率为 \(120/(2\pi)\)。

## 结论与核对

题中所指临界采样率为 \(120/\pi\) Hz。若使用“奈奎斯特频率等于采样率一半”的术语，对应 \(60/\pi\) Hz。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-11/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-13/)
