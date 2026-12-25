{
  "title": "有限几何级数与滑动平均滤波器",
  "description": "中国石油大学 2021 · 第八题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(2)

在对离散时间信号的处理中，常常要用到滑动平均滤波器。该滤波器的输出 \(y(k)\) 等于 \(k,k-1,\ldots,k-M+1\) 时刻输入的平均值。

（1）确定系统零状态响应 \(y(k)\) 和激励 \(f(k)\) 满足的差分方程。

（2）计算系统的系统函数 \(H(z)\)。

（3）计算 \(M=3\) 时的系统函数零极点。

（4）上述系统在实现时，对延时器和存储的要求较高。在应用中，可采用如下形式的递归系统来代替 \(y(k)=ay(k-1)+bf(k)\)。对于 \(f(k)=c\)，要求递归系统的响应和 \(M=3\) 时的滑动平均滤波器的响应相同，确定 \(a\) 和 \(b\) 之间应满足的关系。

**本题各问**　[滑动平均的窗口端点](/wiki/basics/signal-processing/paper-30-27/)　·　**有限几何级数与滑动平均滤波器**　·　[三点平均的零点与极点](/wiki/basics/signal-processing/paper-30-29/)　·　[常数输入相同能否保证滤波器等价](/wiki/basics/signal-processing/paper-30-30/)

## 解题过程

**本问**　有限几何级数与滑动平均滤波器

求由当前及先前共 \(M\) 项等权平均构成的系统函数。

**第 1 步**　等权平均的每项权重为 \(1/M\)，所以全部权重之和是 1。递推替代式若要保持同一恒定输入的稳态值，则令

\[
y[k]=y[k-1]=f[k]=1
\]

可得 \(a+b=1\)。这一条件只约束直流增益。

**第 2 步**　每个延迟 \(r\) 拍的分支给出 \(z^{-r}\)。

**第 3 步**　并联后相加并除以窗口长度，得到有限几何级数。

**第 4 步**　把整式乘 \(1-z^{-1}\)，中间项两两抵消。

## 作答

\[
H(z)=\frac1M\sum_{r=0}^{M-1}z^{-r}=\frac{1-z^{-M}}{M(1-z^{-1})}
\]

在 \(z=1\) 应回到有限和求值，直流增益为 1。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-27/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-29/)
