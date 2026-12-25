{
  "title": "由原递推求单位样值响应",
  "description": "南昌大学 2021 · 第16题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第16题(2)

已知

\[
\begin{aligned}&y(n)-\tfrac34y(n-1)+\tfrac18y(n-2)\\&\quad =f(n)+\tfrac23y(n-1)\end{aligned}
\]

（1）求 \(H(z)\)。（2）求单位序列响应。

**本题各问**　[输出反馈项不能移到输入分子](/wiki/basics/signal-processing/paper-16-19/)　·　**由原递推求单位样值响应**

## 解题过程

**本问**　由原递推求单位样值响应

对

\[
y[n]-(17/12)y[n-1]+y[n-2]/8=f[n]
\]

求初始静止时单位样值响应。

**第 1 步**　对初始静止的单位样值输入，先取第零和第一拍。

\[
h[0]=1,\qquad h[1]=\frac{17}{12}h[0]
\]

这两个值既可用于求两个模态的系数，也可检验分式展开时是否出现符号错误。

**第 2 步**　解二次式 \(r^2-17r/12+1/8=0\)，令

\[
a,b=(17\pm\sqrt{217})/24
\]

**第 3 步**　系统函数等于两个一阶因果系统相乘，卷积即有限几何和。

**第 4 步**

\[
h[n]=\frac{a^{n+1}-b^{n+1}}{a-b}u[n]
\]

## 作答

首两拍为一和 \(17/12\)。题面若按参考答案改为输入延迟，才会换成半衰和四分之一衰减两种模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-19/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-21/)
