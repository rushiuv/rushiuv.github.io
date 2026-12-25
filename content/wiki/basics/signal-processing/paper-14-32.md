{
  "title": "四个对称抽头的 FIR 频率响应",
  "description": "昆明理工大学 2021 · 第四题第6小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第6小题(1)

如下图所示系统，求（1）该系统的频率响应 \(H(e^{j\omega})\)。

（2）若该系统的输入信号为连续时间信号

\[
f(t)=1+2\cos(\omega_0t)+3\cos(2\omega_0t)
\]

 经取样得到的离散序列 \(f(k)\)，已知 \(\omega_0=200\pi\) rad/s，取样频率 \(f_s=600\) Hz，求系统的稳态输出 \(y_{ss}(k)\)。

![题图](/images/signal819/diagrams/14-32.svg)

**本题各问**　**四个对称抽头的 FIR 频率响应**　·　[三种频率通过四抽头滤波器](/wiki/basics/signal-processing/paper-14-33/)

## 解题过程

**本问**　四个对称抽头的 FIR 频率响应

输入和连续三拍延迟依次乘 1、2、2、1 后相加，求频率响应。

**第 1 步**　令 \(D\) 表示一个单位延迟。下标每减一，变换中多一个负幂。

\[
D^m x[n]=x[n-m]\longleftrightarrow z^{-m}X(z)
\]

这个变换对按双边变换书写。用单边变换处理非零历史时，要另列起始项。

**第 2 步**　每单位延迟使复指数相位减少 \(\omega\)。

**第 3 步**　逐项相加得到

\[
H=1+2e^{-j\omega}+2e^{-2j\omega}+e^{-3j\omega}
\]

关于 1.5 拍中心配对，外侧抽头形成二倍余弦，内侧形成四倍余弦。

## 作答

\[
H=e^{-1.5j\omega}[2\cos(1.5\omega)+4\cos(0.5\omega)]
\]

直流增益为 6。对称性产生线性相位，实包络变号时需另计相位跳变。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-31/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-33/)
