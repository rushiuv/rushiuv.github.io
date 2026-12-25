{
  "title": "双边功率谱如何标权重",
  "description": "福州大学 2021 · 第五题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第3小题

已知

\[
\begin{aligned}f(t)={}&4\cos(700\pi t+\tfrac43\pi)\\&+8\sin(2100\pi t+\tfrac7{16}\pi)\end{aligned}
\]

求（1）\(f(t)\) 的自相关函数。（2）\(f(t)\) 的功率谱。（3）画出 \(f(t)\) 的功率谱图像。（4）\(f(t)\) 的总功率。

**本题各问**　[不同谐波的时间平均自相关](/wiki/basics/signal-processing/paper-07-14/)　·　[自相关变换为功率谱](/wiki/basics/signal-processing/paper-07-15/)　·　**双边功率谱如何标权重**　·　[两音总功率](/wiki/basics/signal-processing/paper-07-17/)

## 解题过程

**本问**　双边功率谱如何标权重

画

\[
4\cos(700\pi t+4\pi/3)+8\sin(2100\pi t+7\pi/16)
\]

 的双边角频率功率谱。

**第 1 步**　按平均功率定义，把幅度模平方后取时间平均。对周期波形只需计算一个周期。

\[
P=\frac1T\int_{t_0}^{t_0+T}|x(t)|^2dt
\]

直流项直接平方，不同谐波的交叉项在整周期上相消。

**第 2 步**　每个实正弦的平均功率为幅度平方的一半，再均分给正负两边。

**第 3 步**　角频率谱的面积要除以 \(2\pi\) 才是功率，故每根箭头的权重是 \(\pi A^2/2\)。

**第 4 步**

\[
P_{\pm700\pi}:8\pi,\qquad P_{\pm2100\pi}:32\pi
\]

![解答图](/images/signal819/diagrams/ans-07-16.svg)

## 作答

四根向上箭头，从左到右外高、内低、内低、外高。原点没有冲激，外侧的面积是内侧四倍。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-15/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-17/)
