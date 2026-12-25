{
  "title": "双边衰减奇函数的频谱",
  "description": "电子科技大学 2021 · 第二题第1小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第二题第1小题

计算信号

\[
x(t)=e^{-|t|}\operatorname{sgn}(t)
\]

 的傅里叶变换 \(X(j\omega)\)，其中

\[
\operatorname{sgn}(t)=\begin{cases}1,&t>0\\-1,&t<0\end{cases}
\]

## 解题过程

求

\[
e^{-|t|}\operatorname{sgn}(t)
\]

 的傅里叶变换。

**第 1 步**　先明确变换中的指数符号和频率单位。对普通连续时间信号，正变换写为

\[
X(j\omega)=\int_{-\infty}^{\infty}x(t)e^{-j\omega t}dt
\]

可先处理各个简单分量，再按线性关系合成。若存在周期项，需另用冲激谱表示。

**第 2 步**　在正半轴信号为 \(e^{-t}\)，负半轴为 \(-e^t\)。

**第 3 步**　分段积分后两项分别给出 \(1/(1+j\omega)\) 和 \(-1/(1-j\omega)\)。

**第 4 步**　合并时常数项抵消，虚部相加。

## 作答

\[
X(j\omega)=\frac{-2j\omega}{1+\omega^2}
\]

实奇信号对应虚奇频谱，原点为零。负半轴若写成 \(-e^{-t}\) 会发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-10/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-12/)
