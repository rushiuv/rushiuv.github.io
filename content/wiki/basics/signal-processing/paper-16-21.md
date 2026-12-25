{
  "title": "二阶系统的零输入初值匹配",
  "description": "南昌大学 2021 · 第17题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第17题(1)

已知

\[
H(s)=\frac{s+1}{s^2+5s+6}
\]

\[
y(0_-)=y'(0_-)=1
\]

（1）求零输入 \(y_{zi}(t)\)。

（2）若输入信号 \(f(t)=5\cos t\,u(t)\)，求零状态 \(y_{zs}(t)\) 的稳定响应。

**本题各问**　**二阶系统的零输入初值匹配**　·　[用频率响应求稳态余弦](/wiki/basics/signal-processing/paper-16-22/)

## 解题过程

**本问**　二阶系统的零输入初值匹配

\(H=(s+1)/(s^2+5s+6)\)，初始

\[
y(0^-)=y'(0^-)=1
\]

求零输入响应。

**第 1 步**　保留题给初值，把外部激励置零。求出齐次解后再用初值确定系数。若用单边拉氏变换，前两阶微分的初值项分别为

\[
\mathcal L_+\{y'\}=sY-y(0^-)
\]

\[
\mathcal L_+\{y''\}=s^2Y-sy(0^-)-y'(0^-)
\]

**第 2 步**　输入置零，两个模态由分母根负二和负三决定。

**第 3 步**　设输出为 \(Ae^{-2t}+Be^{-3t}\)，由初值连续性得 \(A+B=1\) 与 \(-2A-3B=1\)。

**第 4 步**

\[
y_{zi}=4e^{-2t}-3e^{-3t},\quad t\ge0
\]

## 作答

在零时刻取值为一、斜率为一。尽管两项都衰减，负系数使合成波形初始短暂上升。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-20/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-22/)
