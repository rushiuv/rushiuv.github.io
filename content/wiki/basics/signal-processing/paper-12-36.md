{
  "title": "共轭成对化为余弦",
  "description": "华北电力大学 2021 · 第四题第3小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题(3)

已知周期信号 \(f(t)\) 的双边频谱如下图（a）和（b）所示。

（1）写出信号 \(f(t)\) 的指数形式的傅里叶级数。

（2）画出 \(f(t)\) 的三角形式傅里叶级数的频谱图。

（3）写出信号 \(f(t)\) 的三角形式傅里叶级数。

![题图](/images/signal819/diagrams/12-34.svg)

**本题各问**　[由双边幅相图写指数级数](/wiki/basics/signal-processing/paper-12-34/)　·　[双边谱折到单边怎样标高度](/wiki/basics/signal-processing/paper-12-35/)　·　**共轭成对化为余弦**

## 解题过程

**本问**　共轭成对化为余弦

双边谱有直流一和三对谱线，正侧为

\[
e^{j\pi/4},2j,e^{-j\pi/4}
\]

基频一，写实三角级数。

**第 1 步**　正频率系数写成 \(c_k=A_ke^{j\phi_k}\)，与其负频率共轭项相加。

\[
c_ke^{jk\omega_0t}+c_k^*e^{-jk\omega_0t}=2A_k\cos(k\omega_0t+\phi_k)
\]

纯正虚系数的相位为正半圆周率，合成后正弦项带负号。

**第 2 步**　用

\[
Ce^{jnt}+C^*e^{-jnt}=2|C|\cos(nt+\arg C)
\]

 合并。

**第 3 步**　第二对纯虚系数产生相位为 \(+\pi/2\)的余弦，也就是负正弦。

## 作答

\[
\begin{aligned}&f=1+2\cos(t+\pi/4)\\&\quad -4\sin(2t)+2\cos(3t-\pi/4).\end{aligned}
\]

 一个周期平均值应回到一。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-35/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-37/)
