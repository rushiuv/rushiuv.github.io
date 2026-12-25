{
  "title": "五倍时间上限与移位",
  "description": "华北电力大学 2021 · 第二题第5小题(2) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第5小题(2)

判断以下系统是否具有线性、时不变性。

\[
y(t)=\int_{-\infty}^{5t}f(\tau)d\tau
\]

＿＿。

**本题各问**　[可变上限积分的线性](/wiki/basics/signal-processing/paper-12-15/)　·　**五倍时间上限与移位**

## 解题过程

**本问**　五倍时间上限与移位

检验

\[
y(t)=\int_{-\infty}^{5t}f(v)dv
\]

 的时不变性。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　输入先延迟 \(a\)，换元后原函数的积分上限成为 \(5t-a\)。

**第 3 步**　输出先算再延迟则上限成为 \(5(t-a)\)。

**第 4 步**　当 \(a=1\)，两上限相差四。

## 作答

系统时变。选区间内非零的输入即可使两个积分不同。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-15/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-17/)
