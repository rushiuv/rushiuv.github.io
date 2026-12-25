{
  "title": "角调制中的贝塞尔谱线",
  "description": "北京邮电大学 2021 · 第十三题第5小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第十三题第5小题

将正弦基带信号对载波信号 \(A_c\cos(\omega_ct)\) 进行调频或调相，得到角度调制信号

\[
s(t)=A_c\cos(\omega_ct+\beta\sin\omega_mt)
\]

这里 \(A_c\)、\(\omega_c\)、\(\beta\)、\(\omega_m\) 为已知常数，\(s(t)\) 可以写成

\[
s(t)=A_c\operatorname{Re}[e^{j\omega_ct}e^{j\beta\sin(\omega_mt)}]
\]

其中

\[
e^{j\beta\sin(\omega_mt)}
\]

 为周期信号，其傅里叶级数展开式为

\[
e^{j\beta\sin(\omega_mt)}=\sum_{n=-\infty}^{\infty}J_n(\beta)e^{jn\omega_mt}
\]

\(n\) 为整数，其中 \(J_n(\cdot)\) 称作第一类 \(n\) 阶贝塞尔函数，则 \(s(t)\) 的傅里叶变换为＿＿。

## 解题过程

\[
s=A_c\cos(\omega_ct+\beta\sin\omega_mt)
\]

给定

\[
e^{j\beta\sin\omega_mt}=\sum_nJ_n(\beta)e^{jn\omega_mt}
\]

实参数下求傅里叶变换。

**第 1 步**　先对载波的复表示代入题给级数。

\[
A_ce^{j\omega_ct}e^{j\beta\sin\omega_mt}=A_c\sum_nJ_n(\beta)e^{j(\omega_c+n\omega_m)t}
\]

取实部后每一项是一个余弦。化为双边谱时，每条余弦对应一对冲激。

**第 2 步**　乘载波复指数，频率逐条搬到

\[
\nu_n=\omega_c+n\omega_m
\]

**第 3 步**　贝塞尔系数为实数，取实部后每项化为余弦。

**第 4 步**　一个单位余弦对应一对面积为 \(\pi\) 的冲激。

**第 5 步**

\[
\small S(\omega)=\pi A_c\sum_{n=-\infty}^{\infty}J_n(\beta)[\delta(\omega-\nu_n)+\delta(\omega+\nu_n)]
\]

## 作答

谱线间隔由调制频率决定，权重由调制指数决定。令 \(\beta=0\) 时只剩载波一对谱线，检验归一化系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-39/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)
