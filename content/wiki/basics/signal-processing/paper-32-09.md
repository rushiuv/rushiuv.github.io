{
  "title": "无穷回声的系统函数",
  "description": "重庆邮电大学 2021 · 第8题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第8题(1)

在长途电话通信中，由于传输线与发射机和接收机的阻抗不匹配，信号在接收端和发射端之间来回反射，这种现象的传输系统可用一个因果 LTI 系统来模拟，其单位冲激响应

\[
h(t)=\sum_{k=0}^{\infty}\alpha^k\delta(t-kT)
\]

其中，\(\alpha\) 和 \(T\) 分别是信号在接收机和发射机之间来回反射的传输衰减和传播时间，且 \(0<\alpha<1\)。求系统函数 \(H(s)\) 和收敛域。

**本题各问**　**无穷回声的系统函数**　·　[无穷回声的收敛半平面](/wiki/basics/signal-processing/paper-32-10/)

## 解题过程

**本问**　无穷回声的系统函数

回声通道的响应为

\[
h(t)=\sum_{k=0}^\infty\alpha^k\delta(t-kT)
\]

其中 \(0<\alpha<1\) 且 \(T>0\)。求系统函数。

**第 1 步**　将第 \(k\) 次回声写成延迟 \(kT\)、幅度为 \(\alpha^k\) 的冲激。

\[
H(s)=\sum_{k=0}^{\infty}(\alpha e^{-sT})^k
\]

有闭式的条件是公比的模小于 1。幅度衰减与时间延迟必须同时保留在公比内。

**第 2 步**　第一项是直达波，每多一次反射就衰减一次并延迟一个周期。

**第 3 步**　拉普拉斯域里每次延迟都贡献 \(e^{-sT}\)，所以相邻两项的比值恒定。

**第 4 步**

\[
H(s)=\sum_{k=0}^\infty(\alpha e^{-sT})^k=\frac1{1-\alpha e^{-sT}}
\]

## 作答

在直流处所有回声同相，相加得到 \(1/(1-\alpha)\)。若令反射趋零，只剩单位直达通道。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-08/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-10/)
