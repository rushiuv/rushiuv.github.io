{
  "title": "由递推关系写系统函数",
  "description": "华北电力大学 2021 · 第三题第3小题(3) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第3小题(3)

简要说明线性离散系统函数 \(H(z)\) 的三种求取方法。

**本题各问**　[由单位样值响应确定系统函数](/wiki/basics/signal-processing/paper-12-24/)　·　[由输入与零状态输出求系统函数](/wiki/basics/signal-processing/paper-12-25/)　·　**由递推关系写系统函数**

## 解题过程

**本问**　由递推关系写系统函数

如何从线性常系数差分方程得到离散系统函数？

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　初始静止时，延迟 \(k\) 拍对应乘 \(z^{-k}\)。

**第 3 步**　若输出系数为 \(a_k\)，输入系数为 \(b_k\)，将同类项提取后有

\[
H=\frac{\sum_k b_kz^{-k}}{\sum_k a_kz^{-k}}.
\]

## 作答

反馈移项时要改号。因果实现还要求取最外极点以外的收敛域。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-25/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-27/)
