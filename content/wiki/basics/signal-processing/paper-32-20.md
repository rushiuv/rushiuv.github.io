{
  "title": "全时间余弦经过一阶系统",
  "description": "重庆邮电大学 2021 · 第15题(2) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第15题(2)

某连续 LTI 系统在零状态下，激励

\[
f(t)=e^{-3t}\varepsilon(t)
\]

 时，系统的响应为 \(r(t)\)，当激励为

\[
\frac d{dt}f(t)
\]

 时，系统响应为

\[
-3r(t)+e^{-t}\varepsilon(t)
\]

（1）求频域系统函数 \(H(j\omega)\)。

（2）当 \(f(t)=\cos(t)\) 时，求系统的响应。

**本题各问**　[用微分实验辨识冲激响应](/wiki/basics/signal-processing/paper-32-19/)　·　**全时间余弦经过一阶系统**

## 解题过程

**本问**　全时间余弦经过一阶系统

前一问得到频率响应

\[
H(j\omega)=1/(1+j\omega)
\]

若输入为全时间 \(\cos t\)，求输出。

**第 1 步**　对接通的输入求广义导数。

\[
f'(t)=-3f(t)+\delta(t)
\]

线性与零状态使新响应等于 \(-3r(t)+h(t)\)，与给定的第二次试验相减，可直接读出冲激响应。

**第 2 步**　稳定线性系统不会为全时间单频另造频率。

**第 3 步**　只需要考察正频率 1 处的复增益，负频率由共轭对称补齐。

**第 4 步**

\[
H(j)=\frac{1-j}{2}=\frac{e^{-j\pi/4}}{\sqrt2}
\]

## 作答

\[
y(t)=\cos(t-\pi/4)/\sqrt2
\]

在零点取值为一半。若题目多乘一个阶跃，零点以前的激励被拿掉，必须另算暂态。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-19/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-21/)
