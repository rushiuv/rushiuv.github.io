{
  "title": "串联传函该选择哪个收敛环",
  "description": "福州大学 2021 · 第八题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第2小题

系统框图如图所示。

\[
y_1(t-2)=x(t)-0.4x(t-1)
\]

\[
y(t)-\tfrac13y(t-1)=y_1(t-2)
\]

求解（1）\(H_1(z)\)、\(H_2(z)\)。（2）判断系统是否为因果系统，并写出收敛域。（3）整个系统的 \(h(n)\)。

![题图](/images/signal819/diagrams/07-22.svg)

**本题各问**　[延迟的是输出时如何求第一级传函](/wiki/basics/signal-processing/paper-07-22/)　·　[第二级传函的延时在分子还是分母](/wiki/basics/signal-processing/paper-07-22b/)　·　[两级合成后还需要未来样点吗](/wiki/basics/signal-processing/paper-07-23/)　·　**串联传函该选择哪个收敛环**　·　[直通项与指数尾巴](/wiki/basics/signal-processing/paper-07-24/)

## 解题过程

**本问**　串联传函该选择哪个收敛环

串联 \(H_1=z^2-0.4z\) 与

\[
H_2=z^{-2}/(1-z^{-1}/3)
\]

第二级初始静止并向前递推，求总系统收敛域。

**第 1 步**　先看收敛域在极点的哪一侧。同一有理式的两种展开分别为

\[
\frac{1}{1-az^{-1}}=\sum_{n=0}^{\infty}a^nz^{-n},\quad |z|>|a|
\]

\[
\frac{1}{1-az^{-1}}=-\sum_{m=1}^{\infty}(z/a)^m,\quad |z|<|a|
\]

内域从一次正幂开始，首样值在负一拍。

**第 2 步**　相乘得 \((z-0.4)/(z-1/3)\)。

**第 3 步**　第一段的超前与第二段的延迟相消，只剩一个未约去的极点。

**第 4 步**　向前递推对应右边响应，等比级数公比为 \(1/(3z)\)。

**第 5 步**

\[
|z|>1/3
\]

## 作答

因果实现的收敛域包含单位圆，故稳定。若只给双边有理式而未给方向约定，内域对应另一种左边响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-23/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-24/)
