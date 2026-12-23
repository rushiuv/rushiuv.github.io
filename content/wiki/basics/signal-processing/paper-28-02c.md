{
  "title": "样值清零规则的叠加性",
  "description": "中国海洋大学 2021 年 · 第一题(2)（3）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统在零号输出零，其余下标原样通过，判断线性。

<div class="solve-flow" aria-label="推导顺序"><span>固定门控序列</span><span>乘法分配</span><span>叠加成立</span></div>

## 原理与推导

令 \(m[n]=1-\delta[n]\)。对加权输入先相加再门控，或各自门控再相加，使用同一乘数。

\[
m[n](ax_1[n]+bx_2[n])=ay_1[n]+by_2[n]
\]

## 结论与核对

系统线性。零号的两个单独输出都为零，叠加后仍为零，特殊下标也满足条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-02b/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-02d/)
