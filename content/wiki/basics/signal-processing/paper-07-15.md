{
  "title": "自相关变换为功率谱",
  "description": "福州大学 2021 · 第五题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第2小题

已知

\[
\begin{aligned}f(t)={}&4\cos(700\pi t+\tfrac43\pi)\\&+8\sin(2100\pi t+\tfrac7{16}\pi)\end{aligned}
\]

求（1）\(f(t)\) 的自相关函数。（2）\(f(t)\) 的功率谱。（3）画出 \(f(t)\) 的功率谱图像。（4）\(f(t)\) 的总功率。

**本题各问**　[不同谐波的时间平均自相关](/wiki/basics/signal-processing/paper-07-14/)　·　**自相关变换为功率谱**　·　[双边功率谱如何标权重](/wiki/basics/signal-processing/paper-07-16/)　·　[两音总功率](/wiki/basics/signal-processing/paper-07-17/)

## 解题过程

**本问**　自相关变换为功率谱

求

\[
4\cos(700\pi t+4\pi/3)+8\sin(2100\pi t+7\pi/16)
\]

 的双边角频率功率谱。

**第 1 步**　按平均功率定义，把幅度模平方后取时间平均。对周期波形只需计算一个周期。

\[
P=\frac1T\int_{t_0}^{t_0+T}|x(t)|^2dt
\]

直流项直接平方，不同谐波的交叉项在整周期上相消。

**第 2 步**　自相关的两项余弦幅度为八和三十二。

**第 3 步**　由维纳–辛钦关系，功率谱即自相关的傅里叶变换。

**第 4 步**　记

\[
D_a=\delta(\omega-a)+\delta(\omega+a)
\]

则单位余弦对应 \(\pi D_a\)。

**第 5 步**

\[
P(\omega)=8\pi D_{700\pi}+32\pi D_{2100\pi}
\]

## 作答

周期功率信号不能直接对含冲激的频谱平方。谱面积除以 \(2\pi\) 应还原四十。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-14/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-16/)
