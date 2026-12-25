{
  "title": "常数输入相同能否保证滤波器等价",
  "description": "中国石油大学 2021 · 第八题(4) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(4)

在对离散时间信号的处理中，常常要用到滑动平均滤波器。该滤波器的输出 \(y(k)\) 等于 \(k,k-1,\ldots,k-M+1\) 时刻输入的平均值。

（1）确定系统零状态响应 \(y(k)\) 和激励 \(f(k)\) 满足的差分方程。

（2）计算系统的系统函数 \(H(z)\)。

（3）计算 \(M=3\) 时的系统函数零极点。

（4）上述系统在实现时，对延时器和存储的要求较高。在应用中，可采用如下形式的递归系统来代替 \(y(k)=ay(k-1)+bf(k)\)。对于 \(f(k)=c\)，要求递归系统的响应和 \(M=3\) 时的滑动平均滤波器的响应相同，确定 \(a\) 和 \(b\) 之间应满足的关系。

**本题各问**　[滑动平均的窗口端点](/wiki/basics/signal-processing/paper-30-27/)　·　[有限几何级数与滑动平均滤波器](/wiki/basics/signal-processing/paper-30-28/)　·　[三点平均的零点与极点](/wiki/basics/signal-processing/paper-30-29/)　·　**常数输入相同能否保证滤波器等价**

## 解题过程

**本问**　常数输入相同能否保证滤波器等价

用递推式 \(y[k]=ay[k-1]+bf[k]\) 替代三点滑动平均。对恒定输入 \(f[k]=c\) 要求输出相同，求参数关系。

**第 1 步**　等权平均的每项权重为 \(1/M\)，所以全部权重之和是 1。递推替代式若要保持同一恒定输入的稳态值，则令

\[
y[k]=y[k-1]=f[k]=1
\]

可得 \(a+b=1\)。这一条件只约束直流增益。

**第 2 步**　三点窗口若已装满常数，输出恒为 \(c\)。

**第 3 步**　递推器也要保持这个值，代入得到 \(c=ac+bc\)。

**第 4 步**　对任意非零常数都成立，故两个权重之和为 1。

**第 5 步**　若还要求从任意初值收敛，误差满足 \(e[k]=ae[k-1]\)，需要 \(|a|<1\)。

## 作答

\[
a+b=1
\]

这是常值保持条件。若要求零状态阶跃启动过程也一致，首拍要求 \(b=1/3\)，第二拍要求 \(a=1\)，已与常值条件冲突。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-29/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)
