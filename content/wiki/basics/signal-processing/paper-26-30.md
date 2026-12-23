{
  "title": "同一输出中怎样减去受迫部分",
  "description": "西南交通大学 2021 年 · 第五题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H=(s^2+3)/[(s+1)(s+3)]\)，输入 \(e^{-2t}u(t)\)，全响应为 \((3e^{-t}-7e^{-2t}+7e^{-3t})u(t)\)。求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>求零状态谱</span><span>留数展开</span><span>从全响应扣除</span></div>

## 原理与推导

零状态输出谱为 \(H/(s+2)\)，三个留数依次为 2、−7、6。时域相减时受迫项 \(e^{-2t}\) 完全抵消，只剩两个自然模式。

## 结论与核对

\[
y_{zi}(t)=(e^{-t}+e^{-3t})u(t)
\]

初始全响应为 3，零状态直接项带来 1，余下的 2 与本式相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-29/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-31/)
