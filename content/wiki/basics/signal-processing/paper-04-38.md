{
  "title": "反折再共轭的 Z 变换",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 29 页 · 原题 十三3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(h[n]\) 的双边 Z 变换为 \(H(z)\)，求 \(h^*[-n]\) 的变换。

<div class="solve-flow" aria-label="推导顺序"><span>下标取反</span><span>变量取倒数</span><span>内外共轭</span></div>

## 原理与推导

把求和下标改成 \(m=-n\)，得到 \(\sum_m h^*[m]z^m\)。若把共轭移到求和符号之外，括号里面的 \(z\) 也必须先取共轭。

\[
G(z)=[H(1/z^*)]^*
\]

## 结论与核对

原收敛环 \(r_1<|z|<r_2\) 变成 \(1/r_2<|z|<1/r_1\)。在单位圆上，结果正好是原频响的复共轭。

---

北京邮电大学 2021 · 信号与系统 · 题册第 29 页 · 原题 十三3 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-37/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-39/)
