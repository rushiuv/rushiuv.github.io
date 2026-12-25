{
  "title": "截断余弦的傅里叶变换",
  "description": "中国海洋大学 2021 · 第三题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(1)

按照题目要求计算相应的变换式。

（1）求信号

\[
x(t)=\begin{cases}\cos(\frac\pi2t),&|t|\le1\\0,&|t|>1\end{cases}
\]

 的傅里叶变换。

（2）求

\[
X(s)=\frac{s^2-s+1}{(s+1)^2}
\]

\[
-1<\operatorname{Re}\{s\}
\]

 的逆变换 \(x(t)\)。

（3）已知幂级数展开式

\[
\log(1-w)=-\sum_{i=1}^{+\infty}\frac{w^i}{i}
\]

\(|w|<1\)，求 \(X(z)=\log(1-2z)\)，\(|z|<1/2\) 的逆 z 变换。

**本题各问**　**截断余弦的傅里叶变换**　·　[同阶分式的冲激项](/wiki/basics/signal-processing/paper-28-06/)　·　[对数级数读负下标](/wiki/basics/signal-processing/paper-28-07/)

## 解题过程

**本问**　截断余弦的傅里叶变换

\(x(t)\) 在 \(|t|\le1\) 内是 \(\cos(\pi t/2)\)，其余为零。求频谱。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　宽二的矩形窗谱为 \(2\sin\omega/\omega\)。

**第 3 步**　乘余弦将频谱向正负 \(\pi/2\) 各搬一份并减半。

**第 4 步**　令 \(a=\pi/2\)，则

\[
X=\frac{\sin(\omega-a)}{\omega-a}+\frac{\sin(\omega+a)}{\omega+a}=\frac{\pi\cos\omega}{a^2-\omega^2}
\]

## 作答

原信号为实偶函数，谱也实偶。在 \(\omega=\pm a\) 处取极限一，零频值 \(4/\pi\) 等于波形面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-04/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-06/)
