{
  "title": "正弦滞后九十度的符号",
  "description": "中南大学 2021 年 · 第四题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(H(j\omega)=2(1-j\omega)/(1+j\omega)\)，输入为双边 \(\sin t\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>复增益负虚</span><span>滞后九十度</span><span>负余弦</span></div>

## 原理与推导

在正频率一处，\(H(j)=-2j\)，幅度加倍、相位减去 \(\pi/2\)。负频率取共轭，保持实值。

\[
y=2\sin(t-\pi/2)=-2\cos t
\]

## 结论与核对

在零时刻输出为负二。将滞后九十度写成正余弦会反号，另一解法末步需改正。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-11/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-13/)
