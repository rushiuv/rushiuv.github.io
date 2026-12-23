{
  "title": "仅有二阶方程能否反推初始状态（条件不足）",
  "description": "中国科学院大学 2021 年 · 第二题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r''+2r'+r=e(t)\)。已知条件只提到零输入响应和冲激响应，未给它们的具体关系，要求填 \(r(0^-),r'(0^-)\)。

<div class="solve-flow" aria-label="推导顺序"><span>解齐次方程</span><span>保留两个常数</span><span>初值尚缺</span></div>

## 原理与推导

重根 −1 对应零输入解 \((A+Bt)e^{-t}\)，所以初值为 \(A,B-A\)。已知方程只能确定零状态冲激响应 \(te^{-t}u(t)\)，不能决定储能所对应的任意常数。

## 结论与核对

两空分别为 \(A\) 和 \(B-A\)，无唯一数值。若另行指定零初态，才可都填零。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-15/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-17/)
