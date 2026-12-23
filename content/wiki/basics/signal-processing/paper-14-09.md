{
  "title": "时间反转为何线性却非因果",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 一9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统把任意输入 \(f(t)\) 变成 \(f(-t)\)，判断性质。

<div class="solve-flow" aria-label="推导顺序"><span>检验叠加</span><span>检查负时刻</span><span>发现未来依赖</span></div>

## 原理与推导

时间反转分配到线性组合中的每个分量，因此服从叠加。取 \(t=-1\)，输出依赖于时刻 1 的输入，这在当前时刻尚未发生。平移输入与反转也不能交换。

## 结论与核对

选 B，线性非因果。输出幅度仍受同一个上界约束，所以也满足有界输入有界输出稳定。

---

昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 一9 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-08/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-10/)
