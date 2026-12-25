{
  "title": "稳态响应受哪些因素影响",
  "description": "东北大学 2020 · 第二题第6小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第6小题

系统稳定响应完全取决于（　）。

**A.** 系统特性

**B.** 激励信号

**C.** 系统稳定

**D.** 以上三个都是

## 解题过程

题册写作“稳定响应”，列出系统特性、激励信号和系统稳定三个因素，如何理解选项？

**第 1 步**　将稳定系统的输出分为暂态和稳态。

**第 2 步**　对于频率为 \(\omega_0\) 的正弦输入，稳态幅值取决于输入幅值与该处增益，稳态相位取决于输入初相与系统相移。

\[
A_o=A_i|H(j\omega_0)|,\qquad\phi_o=\phi_i+\arg H(j\omega_0)
\]

初始储能影响随时间衰减的部分。

**第 3 步**　若按稳态响应理解，渐近稳定 LTI 系统的自然瞬态消失，正弦输入留下

\[
y_{ss}=A|H(j\omega)|\cos(\omega t+\arg H(j\omega)).
\]

 输入决定频率和原幅度，系统决定增益与相移。

## 作答

按汇编取 D。稳定性在这里是保证瞬态消退的前提，不能仅凭系统稳定就算出具体输出，也不能保证任意输入都趋于常数。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-10/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-12/)
