{
  "title": "仅有二阶方程能否反推初始状态（条件不足）",
  "description": "中国科学院大学 2021 · 第二题第6小题 · 填空题 · 条件不全",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第6小题

**原件说明**　题面给出的条件不足，下文区分可以推出的结果与仍缺少的信息。

\[
\frac{d^2}{dt^2}r(t)+2\frac d{dt}r(t)+r(t)=e(t)
\]

系统零输入响应 \(r_{zi}(t)\)，单位冲激响应 \(h(t)\)，则 \(r(0_-)=\)（　），\(r'(0_-)=\)（　）。

## 条件核对

\(r''+2r'+r=e(t)\)。题中只提到零输入响应和冲激响应，未给它们的具体关系，要求填 \(r(0^-),r'(0^-)\)。

**第 1 步**　对齐次解求导并在零点取左极限。

\[
r'_{\rm zi}(t)=(B-A-Bt)e^{-t}
\]

\[
r_{\rm zi}(0^-)=A,\quad r'_{\rm zi}(0^-)=B-A
\]

两个待定常数需要两条独立的初始条件，仅有系统方程不能确定它们。

**第 2 步**　重根 −1 对应零输入解 \((A+Bt)e^{-t}\)，所以初值为 \(A,B-A\)。

**第 3 步**　已知方程只能确定零状态冲激响应 \(te^{-t}u(t)\)，不能决定储能所对应的任意常数。

## 作答

两空分别为 \(A\) 和 \(B-A\)，无唯一数值。汇编答案此处也留空。若另行指定零初态，才可都填零。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-15/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-17/)
