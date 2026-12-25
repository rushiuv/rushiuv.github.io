{
  "title": "三个频率分别产生不同相移",
  "description": "天津大学 2021 · 第一题第10小题(2) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第一题第10小题(2)

（1）在 LTI 系统中

\[
H(j\omega)=\frac{a-j\omega}{a+j\omega}
\]

\(a>0\)，求 \(H(j\omega)\) 的模、相位，并计算该系统的单位冲激响应。

（2）当 \(a=1\) 时，输入

\[
x(t)=\cos(t/\sqrt3)+\cos t+\cos(\sqrt3t)
\]

求输出。

**本题各问**　[一阶全通的模](/wiki/basics/signal-processing/paper-21-34/)　·　[共轭相除的相位](/wiki/basics/signal-processing/paper-21-35/)　·　[全通系统的瞬时冲激](/wiki/basics/signal-processing/paper-21-36/)　·　**三个频率分别产生不同相移**

## 解题过程

**本问**　三个频率分别产生不同相移

全通

\[
H=(1-j\omega)/(1+j\omega)
\]

输入三个单位余弦，角频率依次为 \(1/\sqrt3,1,\sqrt3\)。求输出。

**第 1 步**　分子和分母互为共轭，模相等，辐角相反，故

\[
|H|=1,\quad\arg H=-2\arctan(\omega/a)
\]

求时域核时可把分子改写成 \(2a-(a+j\omega)\)，其中常数通道需要单独反演。

**第 2 步**　模恒为一，按 \(-2\arctan\omega\) 分别得到

\[
-\pi/3,-\pi/2,-2\pi/3
\]

**第 3 步**　线性叠加时每个频率保留自己的相移。

## 作答

\[
\begin{aligned}&y=\cos(t/\sqrt3-\pi/3)+\cos(t-\pi/2)\\&\quad +\cos(\sqrt3t-2\pi/3).\end{aligned}
\]

 三个角度与频率之比不相同，不能改成统一延迟。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-36/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-38/)
