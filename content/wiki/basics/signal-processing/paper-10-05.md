{
  "title": "抽样函数为何带限",
  "description": "国防科技大学 2021 · 第一题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第5小题

下列函数表示的信号中，带宽有限的信号是（　）。

**A.** \(e^{-2t}u(t)\)

**B.** \(\delta(t)\)

**C.** \(u(t)\)

**D.** \(\mathrm{Sa}(2t)\)

## 解题过程

在

\[
e^{-2t}u(t),\delta(t),u(t),\mathrm{Sa}(2t)
\]

 中找出频谱具有有限支撑的信号。

**第 1 步**　检查频带以外是否严格等于零。

\[
\mathrm{Sa}(2t)=\frac{\sin 2t}{2t}\longleftrightarrow\frac{\pi}{2}\mathbf1_{|\omega|<2}
\]

此处忽略端点取值。指数衰减谱仍有高频尾部，冲激的谱是常数，阶跃也有非零高频分量。

**第 2 步**　指数对应 \(1/(2+j\omega)\)，任意有限频率均非零。

**第 3 步**　冲激对应常数，阶跃含遍布频轴的主值项。

**第 4 步**　最后一项为 \(\sin(2t)/(2t)\)，由矩形逆变换得

\[
X(\omega)=\tfrac{\pi}{2}\,[u(\omega+2)-u(\omega-2)]
\]

## 作答

选 D，最高角频率为二。时域无限延伸也可能严格带限。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-04/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-06/)
