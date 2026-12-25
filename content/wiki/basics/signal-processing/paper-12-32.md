{
  "title": "已知右初值怎样求零输入响应",
  "description": "华北电力大学 2021 · 第四题第2小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题(1)

描述某 LTI 系统的微分方程为

\[
y''(t)+3y'(t)+2y(t)=f'(t)+4f(t)
\]

求当 \(f(t)=\varepsilon(t)\)，\(y(0_+)=1\)，\(y'(0_+)=3\) 时系统的零输入响应与零状态响应。

**本题各问**　**已知右初值怎样求零输入响应**　·　[阶跃驱动二阶系统的零状态项](/wiki/basics/signal-processing/paper-12-33/)

## 解题过程

**本问**　已知右初值怎样求零输入响应

设 \(y''+3y'+2y=f'+4f\)，\(f=u\)，给

\[
y(0^+)=1,y'(0^+)=3
\]

求零输入项。

**第 1 步**　保留题给初值，把外部激励置零。求出齐次解后再用初值确定系数。若用单边拉氏变换，前两阶微分的初值项分别为

\[
\mathcal L_+\{y'\}=sY-y(0^-)
\]

\[
\mathcal L_+\{y''\}=s^2Y-sy(0^-)-y'(0^-)
\]

**第 2 步**　激励中仅有单位冲激而无冲激导数，故 \(y\) 连续，\(y'\) 跳高一。

**第 3 步**　输入到来前的初值为一、二。

**第 4 步**　关掉激励后写 \(Ae^{-t}+Be^{-2t}\)，有

\[
A+B=1,-A-2B=2
\]

## 作答

\[
y_{zi}=4e^{-t}-3e^{-2t},\quad t\ge0.
\]

 不能把已经受冲激影响的右导数三直接当作自由响应的初斜率。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-31/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-33/)
