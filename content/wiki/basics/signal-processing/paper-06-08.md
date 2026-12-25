{
  "title": "延迟因子和阶跃应放在哪里",
  "description": "东北大学 2020 · 第二题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第3小题

单边拉普拉斯变换

\[
F(s)=\frac{se^{-s}}{s^2+4}
\]

 对应的原函数为（　）。

**A.** \(\cos[2(t-1)u(t-1)]\)

**B.** \(\sin[2(t-1)u(t-1)]\)

**C.** \(\sin[2(t)u(t-1)]\)

**D.** \(\cos[2(t)u(t-1)]\)

## 解题过程

求单边拉氏变换 \(se^{-s}/(s^2+4)\) 的原函数。

**第 1 步**　写出未延迟的变换对，再把时间变量在余弦和阶跃中同时替换。

\[
\mathcal L\{\cos(2t)u(t)\}=\frac{s}{s^2+4}
\]

检验区间 \(0<t<1\)，正确的延迟信号必须恒为零。

**第 2 步**　去掉延迟因子，\(s/(s^2+4)\) 对应从零起振的角频率二的余弦。

**第 3 步**　延迟一秒后整段信号的启动时刻一起后移。

**第 4 步**

\[
f(t)=\cos(2(t-1))u(t-1).
\]

## 作答

汇编意向选 A，但若把阶跃放在余弦括号内，启动前会得到 \(\cos0=1\)，与延迟条件冲突。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-07/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-09/)
