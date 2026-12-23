{
  "title": "冲激抽样是否线性",
  "description": "武汉理工大学 2021 年 · 第二题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r=\sum_{k=0}^\infty e(t)\delta(t-kT)\)，\(T>0\)，判断线性。

<div class="solve-flow" aria-label="推导顺序"><span>固定时钟</span><span>输入叠加</span><span>输出叠加</span></div>

## 原理与推导

令冲激列为 \(p\)，它在输入改变时保持不变。对两个可在采样点取值的输入，分配律给出

\[
p(ae_1+be_2)=a(pe_1)+b(pe_2)
\]

## 结论与核对

系统线性。虽然出现乘法，只有一个因子是待处理输入，另一个是固定采样时钟。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-07b/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-09/)
