{
  "title": "保留初值计算零输入部分",
  "description": "中国科学院大学 2021 · 第五题第1小题(a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第1小题(a)

已知

\[
\frac{d^2r(t)}{dt^2}+3\frac{dr(t)}{dt}+2r(t)=\frac{de(t)}{dt}+3e(t)
\]

激励 \(e(t)=u(t)\)，起始状态为 \(r(0_-)=1\)，\(r'(0_-)=2\)。

（1）利用拉氏变换求零输入响应、零状态响应、完全响应。

（2）由零极点指出强迫响应、自由响应。

**本题各问**　**保留初值计算零输入部分**　·　[阶跃导数对零状态响应的作用](/wiki/basics/signal-processing/paper-29-24/)　·　[全响应怎样验算阶跃引起的跳变](/wiki/basics/signal-processing/paper-29-25/)　·　[强迫响应与零状态响应为何不同](/wiki/basics/signal-processing/paper-29-26/)

## 解题过程

**本问**　保留初值计算零输入部分

\(r''+3r'+2r=e'+3e\)，初值

\[
r(0^-)=1,r'(0^-)=2
\]

求零输入响应。

**第 1 步**　保留题给初值，把外部激励置零。求出齐次解后再用初值确定系数。若用单边拉氏变换，前两阶微分的初值项分别为

\[
\mathcal L_+\{y'\}=sY-y(0^-)
\]

\[
\mathcal L_+\{y''\}=s^2Y-sy(0^-)-y'(0^-)
\]

**第 2 步**　令外部激励为零，单边变换中二阶导数带来 \(s+2\) 的初值贡献，一阶项再带来 3。

**第 3 步**　故

\[
R_{zi}=\frac{s+5}{(s+1)(s+2)}=\frac4{s+1}-\frac3{s+2}
\]

## 作答

非负时间

\[
r_{zi}=4e^{-t}-3e^{-2t}
\]

起点是 1，导数为 \(-4+6=2\)，两个初值都满足。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-22/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-24/)
