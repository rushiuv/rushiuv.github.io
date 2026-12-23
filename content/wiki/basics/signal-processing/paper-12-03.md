{
  "title": "后向差分的线性和时不变性",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 56 页 · 原题 一3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y[n]=x[n]-x[n-1]\) 属于哪类系统。

<div class="solve-flow" aria-label="推导顺序"><span>当前样本</span><span>减上一拍</span><span>固定系数差分</span></div>

## 原理与推导

两项都是输入样本的固定线性组合，满足加权可加性。若输入移位 \(m\)，输出变成 \(x[n-m]-x[n-m-1]\)，正是原输出同样移位。

## 结论与核对

选 C，线性时不变。差分虽与前一拍有关，所需延迟始终只有固定一拍。

---

华北电力大学 2021 · 信号与系统 · 题册第 56 页 · 原题 一3 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-02/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-04/)
