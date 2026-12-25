{
  "title": "可变上限积分的线性",
  "description": "华北电力大学 2021 · 第二题第5小题(1) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第5小题(1)

判断以下系统是否具有线性、时不变性。

\[
y(t)=\int_{-\infty}^{5t}f(\tau)d\tau
\]

＿＿。

**本题各问**　**可变上限积分的线性**　·　[五倍时间上限与移位](/wiki/basics/signal-processing/paper-12-16/)

## 解题过程

**本问**　可变上限积分的线性

检验

\[
y(t)=\int_{-\infty}^{5t}f(v)dv
\]

 的线性。

**第 1 步**　因积分上限只依赖时间，不依赖输入幅度，两个输入加权相加后使用同一个上限。

\[
\int_{-\infty}^{5t}(af+bg)dv=a\int_{-\infty}^{5t}f\,dv+b\int_{-\infty}^{5t}g\,dv
\]

这直接检验了齐次性和可加性。

**第 2 步**　上限依赖时钟，不随输入幅度改变，因此对任意常数 \(a,b\)，积分 \(af+bg\) 时可拆为两项，且两项积分边界完全相同。

**第 3 步**

\[
S[af+bg]=aS[f]+bS[g].
\]

## 作答

线性成立。若改成输入决定上限，通常就不能这样分拆。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-14/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-16/)
