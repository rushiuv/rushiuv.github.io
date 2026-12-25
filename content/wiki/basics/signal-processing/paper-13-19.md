{
  "title": "输入极点重合后的离散输出",
  "description": "华南理工大学 2021 · 第八题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第八题(2)

已知离散 LTI 因果系统的频率响应为

\[
H(e^{j\omega})=\frac1{1-\frac34e^{-j\omega}+\frac18e^{-j2\omega}}
\]

（1）求单位脉冲响应 \(h(n)\)，并判断其为有限脉冲响应 FIR 还是无限脉冲响应 IIR。

（2）已知输入 \(x(n)=(\frac14)^nu(n)\)，求系统的输出 \(y(n)\)。

（3）求题述系统逆系统的差分方程。

**本题各问**　[两个衰减模态构成的数字滤波器](/wiki/basics/signal-processing/paper-13-18/)　·　**输入极点重合后的离散输出**　·　[递归系统的有限长逆系统](/wiki/basics/signal-processing/paper-13-20/)

## 解题过程

**本问**　输入极点重合后的离散输出

因果

\[
H(z)=1/[(1-z^{-1}/2)(1-z^{-1}/4)]
\]

输入 \((1/4)^nu[n]\)，求输出。

**第 1 步**　先由根的和与积检验分母分解。

\[
1-\tfrac34z^{-1}+\tfrac18z^{-2}=(1-z^{-1}/2)(1-z^{-1}/4)
\]

两种基本模态的公比分别为二分之一与四分之一。若输入也含同极点，输出中会出现重极点。

**第 2 步**　冲激响应由两倍半衰序列减四分之一衰减序列组成。

**第 3 步**　分别与输入卷积，第一支为

\[
2(1/4)^n\sum_{k=0}^n2^k
\]

第二支每项相同，共 \(n+1\) 项。

**第 4 步**

\[
y[n]=[4(1/2)^n-(n+3)(1/4)^n]u[n]
\]

## 作答

零号为一，一号也为一。重复极点带来线性因子，单用两个指数无法表达。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-18/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-20/)
