{
  "title": "正弦支路的虚谱符号",
  "description": "清华大学 2022 年 · 第五题④",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原梯形谱在 \(|\omega|\le a\) 高一，至 \(2a\) 降零。下路乘 \(\sin(at)\)，求幅相图。

<div class="solve-flow" aria-label="推导顺序"><span>两份谱相减</span><span>中心抵消</span><span>正频负虚</span></div>

## 原理与推导

正弦对应两移位副本相减再除以 \(2j\)。

\[
X_4=[X(\omega-a)-X(\omega+a)]/(2j).
\]

 在正轴右移副本较大，结果为负虚，负轴反号。

## 结论与核对

正轴幅度经 \((0,0),(a,1/2),(2a,1/2),(3a,0)\)，负侧镜像。正频相位 \(-\pi/2\)，负频 \(+\pi/2\)，零点无相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-42/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-44/)
