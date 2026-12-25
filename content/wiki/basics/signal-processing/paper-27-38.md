{
  "title": "从总初值扣除受迫响应的初始斜率",
  "description": "长安大学 2021 · 第四题第5小题(2a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第5小题(2a)

已知某 LTI 系统函数 \(H(s)\) 有如下关系

\[
H(s)=\frac{s+4}{s^2+5s+6}
\]

（1）画出该系统信号流图。

（2）当

\[
f(t)=e^{-t}\varepsilon(t)
\]

\[
y(0_+)=y'(0_+)=2
\]

 时，求系统的零输入响应和零状态响应。

**本题各问**　[从积分器反馈环消去状态](/wiki/basics/signal-processing/paper-27-37/)　·　**从总初值扣除受迫响应的初始斜率**　·　[零状态响应中的三种指数](/wiki/basics/signal-processing/paper-27-39/)

## 解题过程

**本问**　从总初值扣除受迫响应的初始斜率

已知 \(H=(s+4)/[(s+2)(s+3)]\)，输入 \(e^{-t}u(t)\)，总响应

\[
y(0^+)=y'(0^+)=2
\]

求零输入响应。

**第 1 步**　保留题给初值，把外部激励置零。求出齐次解后再用初值确定系数。若用单边拉氏变换，前两阶微分的初值项分别为

\[
\mathcal L_+\{y'\}=sY-y(0^-)
\]

\[
\mathcal L_+\{y''\}=s^2Y-sy(0^-)-y'(0^-)
\]

**第 2 步**　零状态部分的变换是 \(H/(s+1)\)，初值为零，初斜率由

\[
\lim_{s\to\infty}s^2H/(s+1)=1
\]

 得到。

**第 3 步**　故自由项 \(Ae^{-2t}+Be^{-3t}\) 的初值为 2、斜率为 1。

**第 4 步**　解

\[
A+B=2,-2A-3B=1
\]

## 作答

\[
y_{zi}=7e^{-2t}-5e^{-3t},\quad t\ge0
\]

把总斜率直接给自由项会多算输入贡献。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-37/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-39/)
