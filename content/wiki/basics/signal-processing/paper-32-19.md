{
  "title": "用微分实验辨识冲激响应",
  "description": "重庆邮电大学 2021 · 第15题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第15题(1)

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

**本题各问**　**用微分实验辨识冲激响应**　·　[全时间余弦经过一阶系统](/wiki/basics/signal-processing/paper-32-20/)

## 解题过程

**本问**　用微分实验辨识冲激响应

零状态 LTI 系统对 \(f=e^{-3t}u(t)\) 响应为 \(r\)，对 \(f'\) 响应为 \(-3r+e^{-t}u(t)\)，求频响。

**第 1 步**　对接通的输入求广义导数。

\[
f'(t)=-3f(t)+\delta(t)
\]

线性与零状态使新响应等于 \(-3r(t)+h(t)\)，与给定的第二次试验相减，可直接读出冲激响应。

**第 2 步**　输入导数中有一份隐藏的测试冲激。

**第 3 步**　阶跃求导后得到 \(f'=-3f+\delta\)。利用线性，输出必为 \(-3r+h\)。

**第 4 步**　与实测逐项比较，直接得到 \(h=e^{-t}u(t)\)。

**第 5 步**

\[
H(j\omega)=\int_0^\infty e^{-(1+j\omega)t}dt=\frac1{1+j\omega}
\]

## 作答

遗漏接通瞬间的跳变，就会错误地认为两次试验只相差一个倍数。这里正是跳变提供了额外信息。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-18/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-20/)
