{
  "title": "固定延迟的叠加原理",
  "description": "清华大学 2022 · 第一题第14小题(3) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第14小题(3)

判断系统 \(y(n)=x(n-2)\) 的因果性、移位性、线性，＿＿。

**本题各问**　[两拍纯延迟的因果性](/wiki/basics/signal-processing/paper-18-14/)　·　[固定延迟与输入平移能否交换](/wiki/basics/signal-processing/paper-18-15/)　·　**固定延迟的叠加原理**

## 解题过程

**本问**　固定延迟的叠加原理

判断 \(y[n]=x[n-2]\) 是否线性。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　组合输入 \(ax+bg\) 后，取其前两拍就是 \(ax[n-2]+bg[n-2]\)。

**第 3 步**　它与分别延迟后再按相同权重组合完全相同。

## 作答

线性。移位改变样本出现的位置，不改变样本之间的加权关系。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-15/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-17/)
