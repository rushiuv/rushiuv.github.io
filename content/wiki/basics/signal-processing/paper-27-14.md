{
  "title": "单周期向右复制的拉氏谱",
  "description": "长安大学 2021 年 · 第二题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知单周期片段 \(f(t)\) 仅在 \([0,T)\) 有效，变换 \(F(s)\)，求从零开始周期延拓的单边变换。

<div class="solve-flow" aria-label="推导顺序"><span>取一周期</span><span>每周期平移</span><span>等比求和</span></div>

## 原理与推导

每迟 \(T\) 复制一份带来因子 \(e^{-sT}\)。连续累加等于几何级数，要求公比模小于一。

## 结论与核对

\[
F_p(s)=\frac{F(s)}{1-e^{-sT}},\quad\Re s>0.
\]

 若原信号并非单周期截段，分子应先改为首周期积分。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-13/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-15/)
