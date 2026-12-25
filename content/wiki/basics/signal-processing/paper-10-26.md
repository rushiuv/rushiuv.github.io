{
  "title": "延时器如何响应冲激",
  "description": "国防科技大学 2021 · 第三题第2小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(2)

试分别求出下列各式所描述的系统的单位冲激响应 \(h(t)\)，其中 \(x(t)\) 代表输入信号，\(y(t)\) 代表输出信号。

（1）

\[
y(t)=e^{-3t}\int_{-\infty}^t x(\tau)e^{3\tau}d\tau
\]

（2）\(y(t)=x(t-6)\)。

**本题各问**　[把积分核改写成卷积](/wiki/basics/signal-processing/paper-10-25/)　·　**延时器如何响应冲激**

## 解题过程

**本问**　延时器如何响应冲激

系统 \(y(t)=x(t-6)\)，求冲激响应。

**第 1 步**　两种输入输出关系都可用同一个办法识别：把输入换成位于零点的单位冲激。对积分系统，积分上限决定阶跃是否开启。对纯延迟系统，单位冲激连同作用时刻整体后移，面积保持不变。

**第 2 步**　输入单位冲激后，系统保持形状和面积，只推迟发生时刻。

**第 3 步**　将测试输入直接代入可得

\[
h(t)=\delta(t-6)
\]

再与任意输入卷积，冲激挑选 \(\tau=t-6\) 处的输入值。

## 作答

频响 \(e^{-j6\omega}\) 的模恒为一，验证延时器没有额外衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-25/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-27/)
