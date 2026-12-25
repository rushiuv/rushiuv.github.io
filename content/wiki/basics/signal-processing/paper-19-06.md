{
  "title": "用待定系数求强迫项",
  "description": "厦门大学 2020 · 第2题(5) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第2题(5)

已知系统微分方程为

\[
y''(t)+6y'(t)+5y(t)=f'(t)+5f(t)
\]

初始状态 \(y'(0_-)=1\)、\(y(0_-)=0\)，输入信号 \(f(t)=e^{-3t}u(t)\)，用时域方法求系统的零输入响应、零状态响应、全响应、自由响应和强迫响应。

**本题各问**　[零输入时的两种衰减](/wiki/basics/signal-processing/paper-19-02/)　·　[零状态启动时的导数跳变](/wiki/basics/signal-processing/paper-19-03/)　·　[叠加初始状态与外部激励](/wiki/basics/signal-processing/paper-19-04/)　·　[自由响应为何含输入启动的模态](/wiki/basics/signal-processing/paper-19-05/)　·　**用待定系数求强迫项**

## 解题过程

**本问**　用待定系数求强迫项

\(y''+6y'+5y=f'+5f\)，输入 \(f=e^{-3t}u(t)\)，求正时间的强迫响应。

**第 1 步**　先分离初态与输入。齐次特征多项式分解为

\[
(s+1)(s+5)=s^2+6s+5
\]

零状态传函的分子为 \(s+5\)。约去公因子只能消去输入通道中的一个极点，求初态响应时仍要保留两根。

**第 2 步**　在 \(t>0\) 时右端为 \(2e^{-3t}\)。

**第 3 步**　负三并非特征根，可以直接设 \(y_p=Ce^{-3t}\)。

**第 4 步**　代入得 \((9-18+5)C=2\)。

**第 5 步**

\[
y_p=-e^{-3t}/2
\]

## 作答

系数为负并不与总输出矛盾。为满足开启时的初始条件，仍须叠加由负一和负五对应的自由项。

---

[← 上一问](/wiki/basics/signal-processing/paper-19-05/)　[全卷目录](/wiki/basics/signal-processing/paper-19/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-19-07/)
