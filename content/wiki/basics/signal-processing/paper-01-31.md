{
  "title": "双边带调制与相干解调",
  "description": "北京工业大学 2021 · 822 信号与系统 · 分析计算证明题 · 第 24 题（15 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 分析计算证明题 · 第 24 题（15 分）

双边带抑制载波调制（DSB-SC）模型如下。图 3（a）将消息信号和载波相乘。图 3（b）将已调信号与单位幅度的同频同相本振相乘得到 \(v(t)\)，再通过低通滤波器。

\[
s(t)=c(t)m(t),\qquad c(t)=A_c\cos(\omega_ct)
\]

\[
m(t)=A_0\cos(\omega_0t),\qquad\omega_c\gg\omega_0
\]

（1）给出已调波的时域和频域特性。

（2）求相位差为零时的 \(v(t)\)。

（3）低通应滤除哪些频率成分？

![图示](/images/signal819/papers/bjut-24.svg)

## 解题过程

**第 1 步**　（1）用积化和差，记上、下边频率为 \(\omega_\pm=\omega_c\pm\omega_0\)。

\[
s(t)=\frac{A_cA_0}{2}[\cos(\omega_+t)+\cos(\omega_-t)]
\]

每个余弦对应一对冲激。采用角频率正变换不带系数的约定，得到

\[
P_\nu(\omega)=\delta(\omega-\nu)+\delta(\omega+\nu)
\]

\[
S(j\omega)=\frac{\pi A_cA_0}{2}[P_{\omega_+}(\omega)+P_{\omega_-}(\omega)]
\]

没有单独的载波谱线。

**第 2 步**　（2）乘以本振，先把余弦平方降幂。

\[
v(t)=A_cA_0\cos(\omega_0t)\cos^2(\omega_ct)
\]

\[
=\frac{A_cA_0}{2}\cos(\omega_0t)[1+\cos(2\omega_ct)]
\]

再对乘积项使用积化和差，高频项为

\[
\Omega_\pm=2\omega_c\pm\omega_0
\]

\[
v_H(t)=\frac{A_cA_0}{4}[\cos(\Omega_+t)+\cos(\Omega_-t)]
\]

**第 3 步**　（3）令截止频率介于基带与最低高频项之间。

\[
\omega_0<\omega_L<2\omega_c-\omega_0
\]

滤掉二倍载频两侧的两个分量及其负频镜像。

## 作答

单位增益低通的输出为

\[
v_o(t)=\frac{A_cA_0}{2}\cos(\omega_0t)
\]

答案册的频谱行未写出 \(\pi\)，这里与第 22 题采用同一傅里叶变换约定。

---

[← 上一题](/wiki/basics/signal-processing/paper-01-30/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一题 →](/wiki/basics/signal-processing/paper-01-34/)
