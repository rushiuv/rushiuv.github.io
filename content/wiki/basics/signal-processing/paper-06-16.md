{
  "title": "直流冲激加两个衰减极点",
  "description": "东北大学 2020 · 第三题第2小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(2)

（1）计算函数 \(F(\omega)=1/\omega^2\) 对应的傅里叶逆变换。

（2）计算函数

\[
F(\omega)=6\pi\delta(\omega)+\frac{5j\omega}{(j\omega+3)(j\omega+5)}
\]

 对应的傅里叶逆变换。

**本题各问**　[发散频谱怎样理解逆变换](/wiki/basics/signal-processing/paper-06-15/)　·　**直流冲激加两个衰减极点**

## 解题过程

**本问**　直流冲激加两个衰减极点

反变换

\[
6\pi\delta(\omega)+5j\omega/[(j\omega+3)(j\omega+5)]
\]

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　直流冲激除以 \(2\pi\) 后贡献常数三。

**第 3 步**　令 \(s=j\omega\)，有理项在负三、负五两极点的留数分别是 \(-15/2,25/2\)。

**第 4 步**　由于频响要求虚轴在收敛域内，取右边指数。

## 作答

\[
f(t)=3+\tfrac12(25e^{-5t}-15e^{-3t})u(t).
\]

 衰减部分面积为零，符合有理项在零频的零点。注意题面系数含 \(\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-15/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-17/)
