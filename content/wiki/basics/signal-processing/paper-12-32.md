{
  "title": "已知右初值怎样求零输入响应",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四2(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

设 \(y''+3y'+2y=f'+4f\)，\(f=u\)，给 \(y(0^+)=1,y'(0^+)=3\)。求零输入项。

<div class="solve-flow" aria-label="推导顺序"><span>核对冲激</span><span>还原左导数</span><span>齐次解配系数</span></div>

## 原理与推导

激励中仅有单位冲激而无冲激导数，故 \(y\) 连续，\(y'\) 跳高一。输入到来前的初值为一、二。关掉激励后写 \(Ae^{-t}+Be^{-2t}\)，有 \(A+B=1,-A-2B=2\)。

## 结论与核对

\[
y_{zi}=4e^{-t}-3e^{-2t},\quad t\ge0.
\]

 不能把已经受冲激影响的右导数三直接当作自由响应的初斜率。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 四2(1) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-31/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-33/)
