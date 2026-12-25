{
  "title": "怎样消除二弧度每秒的稳态分量",
  "description": "华北电力大学 2021 · 第四题第4小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第4小题(2)

电路如图所示。

（1）写出电压转移函数

\[
H(s)=\frac{V_0(s)}{E(s)}
\]

（2）若激励信号

\[
e(t)=\cos(2t)\varepsilon(t)
\]

为使响应中不存在正弦稳态分量，求 \(LC\) 约束。

（3）若 \(R=1\,\Omega\)，\(L=1\) H，按第（2）问条件，求 \(v_0(t)\)。

![题图](/images/signal819/diagrams/12-37.svg)

**本题各问**　[并联谐振支路的分压函数](/wiki/basics/signal-processing/paper-12-37/)　·　**怎样消除二弧度每秒的稳态分量**　·　[陷波后的启动瞬态](/wiki/basics/signal-processing/paper-12-39/)

## 解题过程

**本问**　怎样消除二弧度每秒的稳态分量

并联 LC 与电阻串联，输出为电阻电压，输入 \(\cos(2t)u(t)\)。求无正弦稳态项所需的参数条件。

**第 1 步**　对输入中的每个余弦单独计算。若该频点的稳态存在，幅度乘增益，初相加系统相移。

\[
\begin{aligned}&A\cos(\omega t+\theta)\\&\quad \mapsto A|H(j\omega)|\cos(\omega t+\theta+\arg H(j\omega))\end{aligned}
\]

不同频点要分别代入，再把各路输出相加。

**第 2 步**　并联支路谐振时阻抗理想地趋于无穷，电阻电流为零。

**第 3 步**　令分子 \(s^2+1/(LC)\) 在 \(s=j2\) 为零，得到 \(-4+1/(LC)=0\)。

## 作答

\[
LC=1/4\ \mathrm{s}^2.
\]

 正电阻保证该频率处分母仍有非零虚部。消除的是稳态，启动瞬态仍然存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-37/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-39/)
