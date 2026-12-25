{
  "title": "递归系统的有限长逆系统",
  "description": "华南理工大学 2021 · 第八题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第八题(3)

已知离散 LTI 因果系统的频率响应为

\[
H(e^{j\omega})=\frac1{1-\frac34e^{-j\omega}+\frac18e^{-j2\omega}}
\]

（1）求单位脉冲响应 \(h(n)\)，并判断其为有限脉冲响应 FIR 还是无限脉冲响应 IIR。

（2）已知输入 \(x(n)=(\frac14)^nu(n)\)，求系统的输出 \(y(n)\)。

（3）求题述系统逆系统的差分方程。

**本题各问**　[两个衰减模态构成的数字滤波器](/wiki/basics/signal-processing/paper-13-18/)　·　[输入极点重合后的离散输出](/wiki/basics/signal-processing/paper-13-19/)　·　**递归系统的有限长逆系统**

## 解题过程

**本问**　递归系统的有限长逆系统

原系统

\[
H(z)=1/(1-3z^{-1}/4+z^{-2}/8)
\]

求逆系统差分方程。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　串接逆系统后整体传递函数须为一，故逆函数为原分母多项式。

**第 3 步**　用 \(v\) 表示送入逆系统的序列，\(w\) 表示恢复值。

**第 4 步**

\[
w[n]=v[n]-\tfrac34v[n-1]+\tfrac18v[n-2]
\]

## 作答

只需两级输入延迟，不用输出反馈。代回原系统递推关系，可见反馈痕迹被逐项消除。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-19/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-21/)
