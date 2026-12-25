{
  "title": "稳定性与零点有何区别",
  "description": "华北电力大学 2021 · 第三题第4小题(2) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第4小题(2)

对于

\[
H(s)=\frac{B(s)}{A(s)}
\]

 的线性连续系统，如何简单判定该系统是否为最小相移（相位）系统还是稳定的系统？

**本题各问**　[怎样识别最小相位系统](/wiki/basics/signal-processing/paper-12-27/)　·　**稳定性与零点有何区别**

## 解题过程

**本问**　稳定性与零点有何区别

连续有理系统 \(B(s)/A(s)\) 怎样检验 BIBO 稳定？

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　在因果、真有理或等阶条件下，约分后的全部极点应满足 \(\Re p<0\)。

**第 3 步**　负实部使每个右边指数即使带有限次时间幂也绝对可积。

**第 4 步**　若不给因果条件，则看收敛域是否包含虚轴。

## 作答

右半平面零点不会单独破坏稳定，例如 \((s-1)/(s+1)\) 稳定但不是最小相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-27/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-29/)
