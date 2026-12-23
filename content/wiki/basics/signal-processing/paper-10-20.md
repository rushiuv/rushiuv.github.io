{
  "title": "Z 平面旋转半周",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 二5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(X_1(z)=X(-z)\)，求 \(x_1[n]\) 与 \(x[n]\) 的关系。

<div class="solve-flow" aria-label="推导顺序"><span>替换变换变量</span><span>奇偶变号</span><span>频谱搬移半周</span></div>

## 原理与推导

把 \(-z\) 代入定义，\((-z)^{-n}=(-1)^nz^{-n}\)。偶数拍符号不变，奇数拍反号。

\[
x_1[n]=(-1)^nx[n]
\]

## 结论与核对

在单位圆上等价于频谱平移 \(\pi\)，收敛环半径保持不变。

---

国防科技大学 2021 · 信号与系统 · 题册第 49 页 · 原题 二5 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-19/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-21/)
