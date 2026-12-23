{
  "title": "输入含导数的一阶系统函数",
  "description": "中国科学院大学 2021 年 · 第二题第8小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y'+by=ax+cx'\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>导数换算</span><span>合并两侧</span><span>检查抵消</span></div>

## 原理与推导

零状态变换后 \((s+b)Y=(a+cs)X\)。直接相除还能分成常数和严格真分式，方便看清直接通路及动态项。

## 结论与核对

\[
H(s)=\frac{cs+a}{s+b}=c+\frac{a-bc}{s+b}
\]

若 \(a=bc\)，零状态传递退化为常数 \(c\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-17/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-19/)
