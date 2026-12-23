{
  "title": "时间反折让收敛环内外互换",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 10 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定 \(x_2[n]=x_1[-n]\)，比较 \(X_2(z)\) 与 \(X_1(z)\)。

<div class="solve-flow" aria-label="推导顺序"><span>时间反折</span><span>下标换号</span><span>变量取倒数</span><span>收敛环翻转</span></div>

## 原理与推导

在双边 Z 变换里代入 \(m=-n\)。求和仍遍历所有整数，但指数的符号翻转。

\[
X_2(z)=\sum_m x_1[m]z^m=X_1(1/z)
\]

若原收敛环为 \(r<|z|<R\)，新环为 \(1/R<|z|<1/r\)。例如延迟一拍的冲激反折后提前一拍，变换从 \(z^{-1}\) 变成 \(z\)。

## 结论与核对

参考解选 C。卷面 B 写作 \(X_2(1/z)=X_1(z)\)，在对应定义域内换元即得 C，两项等价，不能据此判 B 错。

---

北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 10 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-09/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-11/)
