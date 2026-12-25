{
  "title": "环形域对应双边响应",
  "description": "武汉理工大学 2021 · 第七题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第七题(2)

已知

\[
H(z)=\frac{2z^2-0.5z}{z^2-1.5z+0.5}
\]

试求其所有可能的 \(h(k)\)。

**本题各问**　[单位圆外部展开](/wiki/basics/signal-processing/paper-22-20/)　·　**环形域对应双边响应**　·　[内圆对应左边响应](/wiki/basics/signal-processing/paper-22-22/)

## 解题过程

**本问**　环形域对应双边响应

\[
H=(2z^2-0.5z)/(z^2-1.5z+0.5)
\]

求 \(0.5<|z|<1\) 时的响应。

**第 1 步**　令 \(q=z^{-1}\)。设两项分母依次为 \(1-q\) 和 \(1-q/2\)。比较分子系数得到

\[
A+B=2,\quad A/2+B=1/2
\]

解得

\[
A=3,B=-1
\]

收敛环决定每项向左还是向右展开。

**第 2 步**　部分分式为 \(3z/(z-1)-z/(z-0.5)\)。

**第 3 步**　大极点一对应内侧展开，取左边负号。

**第 4 步**　小极点半对应外侧展开，保留原系数负号。

**第 5 步**

\[
h[k]=-3u[-k-1]-0.5^ku[k]
\]

## 作答

零号取值负一，左半轴取负三。单位圆落在边界，不能判为稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-20/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-22/)
