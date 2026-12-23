{
  "title": "求和是否读取未来输入",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一12 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较 \(t^2x(t+4)\)、\(t^2x(3-t)\)、\(\sum_{m=-10}^{10}x[n-m]\) 和 \(\sum_{m=-10}^{n}x[m]\) 的因果性。

<div class="solve-flow" aria-label="推导顺序"><span>检查最大下标</span><span>排除超前项</span><span>保留累计和</span></div>

## 原理与推导

第一项直接超前。第二项在 \(t<1.5\) 时有 \(3-t>t\)，例如一秒读取两秒。第三项取 \(m=-10\) 时读到未来十拍。最后一项按空和为零处理，只读到当前。

\[
y[n]=\sum_{m=-10}^nx[m]
\]

## 结论与核对

选 D。判因果要检查所有时刻，只要找到一次未来读取即可排除。

---

国防科技大学 2021 · 信号与系统 · 题册第 48 页 · 原题 一12 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-11/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-13/)
