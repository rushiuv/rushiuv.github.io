{
  "title": "输入也含二阶导数时的系统函数",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四5(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(y''+2y'+2y=-3f''-3f'-3f\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>清空状态</span><span>导数变幂次</span><span>相除</span></div>

## 原理与推导

零状态下每次微分对应乘 \(s\)。把输出导数合并在左，输入合并在右，再取二者之比。

\[
H(s)=-3\frac{s^2+s+1}{s^2+2s+2}
\]

## 结论与核对

分子分母同阶，高频极限为 −3，说明有直接通路。因果收敛域为 \(\Re s>-1\)。

---

昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四5(1) · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-28/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-30/)
