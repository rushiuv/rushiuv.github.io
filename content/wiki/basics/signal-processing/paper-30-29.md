{
  "title": "三点平均的零点与极点",
  "description": "中国石油大学 2021 · 第八题(3) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题(3)

在对离散时间信号的处理中，常常要用到滑动平均滤波器。该滤波器的输出 \(y(k)\) 等于 \(k,k-1,\ldots,k-M+1\) 时刻输入的平均值。

（1）确定系统零状态响应 \(y(k)\) 和激励 \(f(k)\) 满足的差分方程。

（2）计算系统的系统函数 \(H(z)\)。

（3）计算 \(M=3\) 时的系统函数零极点。

（4）上述系统在实现时，对延时器和存储的要求较高。在应用中，可采用如下形式的递归系统来代替 \(y(k)=ay(k-1)+bf(k)\)。对于 \(f(k)=c\)，要求递归系统的响应和 \(M=3\) 时的滑动平均滤波器的响应相同，确定 \(a\) 和 \(b\) 之间应满足的关系。

**本题各问**　[滑动平均的窗口端点](/wiki/basics/signal-processing/paper-30-27/)　·　[有限几何级数与滑动平均滤波器](/wiki/basics/signal-processing/paper-30-28/)　·　**三点平均的零点与极点**　·　[常数输入相同能否保证滤波器等价](/wiki/basics/signal-processing/paper-30-30/)

## 解题过程

**本问**　三点平均的零点与极点

求三点滑动平均

\[
y[k]=(f[k]+f[k-1]+f[k-2])/3
\]

 的零极点。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　系统函数为 \((z^2+z+1)/(3z^2)\)。

**第 3 步**　分子乘 \(z-1\) 可化为 \(z^3-1\)，因此零点是三次单位根中除 1 以外的两个。

**第 4 步**　分子常数项非零，原点的分母因子无法消去。

## 作答

\[
z_{0}=-1/2\pm j\sqrt3/2,\qquad z_p=0\ \text{二重}
\]

三个等间隔相量在零点频率上恰好合为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-28/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-30/)
