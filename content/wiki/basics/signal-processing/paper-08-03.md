{
  "title": "时变系数会破坏线性吗",
  "description": "广东工业大学 2021 · 第一题第3小题(a) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第3小题(a)

差分方程

\[
y(k)-ky(k-1)+y(k-2)=f(k)
\]

 所描述的系统是否线性＿＿（填“是”或“否”），是否时不变＿＿（填“是”或“否”）。

**本题各问**　**时变系数会破坏线性吗**　·　[平移递推式时哪个系数不跟着走](/wiki/basics/signal-processing/paper-08-04/)

## 解题过程

**本问**　时变系数会破坏线性吗

零状态下

\[
y[k]-ky[k-1]+y[k-2]=f[k]
\]

 是否线性？

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　设两组输入各自满足方程。

**第 3 步**　把第一组方程乘常数 \(a\)，第二组乘 \(b\)，再逐项相加。

**第 4 步**　系数 \(k\) 对两组都一样，可以提出，得到输出 \(ay_1+by_2\) 对应输入 \(af_1+bf_2\)。

## 作答

系统线性。系数随时间变化，但没有随信号幅值变化。若指定非零固定初值，还要另行处理初始响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-02/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-04/)
