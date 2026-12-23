{
  "title": "连续两次乘同一载波的三块频谱",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 四1(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原谱以原点为中心、高 1、半宽 \(\omega_M\) 的三角形。信号连续两次乘 \(\cos\omega_ct\)，求低通前频谱及图形。

<div class="solve-flow" aria-label="推导顺序"><span>两次乘载波</span><span>平方降幂</span><span>中央半幅</span><span>两边四分之一</span></div>

## 原理与推导

平方余弦等于直流一半与二倍频余弦一半之和。后者再分为两个复指数，每份只占四分之一。

\[
W(\omega)=\tfrac12X(\omega)+\tfrac14[X(\omega-2\omega_c)+X(\omega+2\omega_c)]
\]

## 结论与核对

画三个等宽三角形，中心在 \(-2\omega_c,0,2\omega_c\)，峰值分别为 0.25、0.5、0.25。若谱有重合，重合部分要逐点相加。

---

广东工业大学 2021 · 信号与系统 · 题册第 41 页 · 原题 四1(1) · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-17/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-19/)
