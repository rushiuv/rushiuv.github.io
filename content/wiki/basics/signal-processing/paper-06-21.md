{
  "title": "初速度激发的衰减振荡",
  "description": "东北大学 2020 · 第四题第1小题(2a) · 应用题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 应用题 · 第四题第1小题(2a)

已知 LTI 系统函数

\[
H(s)=\frac{s^2+s}{s^2+2s+5}
\]

且初始状态 \(y(0^-)=0\)，\(y'(0^-)=-2\)。试求下列各问。

（1）系统冲激响应 \(h(t)\)。

（2）当激励为 \(x(t)=\delta(t)\) 时，求零输入响应和全响应。

**本题各问**　[等阶传递函数的直接通路](/wiki/basics/signal-processing/paper-06-20/)　·　**初速度激发的衰减振荡**　·　[带初态的冲激全响应](/wiki/basics/signal-processing/paper-06-22/)

## 解题过程

**本问**　初速度激发的衰减振荡

系统分母为 \(s^2+2s+5\)，初值

\[
y(0^-)=0,y'(0^-)=-2
\]

求零输入响应。

**第 1 步**　保留题给初值，把外部激励置零。求出齐次解后再用初值确定系数。若用单边拉氏变换，前两阶微分的初值项分别为

\[
\mathcal L_+\{y'\}=sY-y(0^-)
\]

\[
\mathcal L_+\{y''\}=s^2Y-sy(0^-)-y'(0^-)
\]

**第 2 步**　关掉输入，特征根 \(-1\pm2j\) 给出

\[
e^{-t}(A\cos2t+B\sin2t)
\]

**第 3 步**　初值为零故 \(A=0\)。

**第 4 步**　求导后零点斜率为 \(2B=-2\)。

## 作答

\[
y_{zi}=-e^{-t}\sin2t,\quad t\ge0.
\]

 初始位移为零不表示储能为零，还要看初速度。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-20/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-22/)
