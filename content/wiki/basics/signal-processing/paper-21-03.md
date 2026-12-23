{
  "title": "时间反转的线性",
  "description": "天津大学 2021 年 · 第一题第2小题(1a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(r(t)=e(-t)\) 的线性。

<div class="solve-flow" aria-label="推导顺序"><span>加权输入</span><span>自变量取负</span><span>仍按原权重叠加</span></div>

## 原理与推导

将 \(ae_1+be_2\) 在负时间取样，得到 \(ae_1(-t)+be_2(-t)\)。权重不变，时间替换与输入值相互独立。

## 结论与核对

线性。反转的是时间轴，不对输入做平方或取绝对值。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-02/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-04/)
