{
  "title": "频谱积分应读取哪个时刻",
  "description": "清华大学 2022 · 第一题第5小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第5小题

已知信号 \(f(t)\) 波形如下图所示，则

\[
\int_{-\infty}^{\infty}F(j\omega)d\omega
\]

 为（　）。

**A.** \(2\pi\)

**B.** \(4\pi\)

**C.** \(6\pi\)

**D.** \(8\pi\)

![题图](/images/signal819/diagrams/18-05.svg)

## 解题过程

三角波从 \((-1,0)\) 升到 \((1,2)\) 再降至 \((3,0)\)，求全频谱积分。

**第 1 步**　从左端点到峰值，纵坐标增加 2，横坐标也增加 2，故斜率为 1。零时刻离左端点一单位，得到 \(f(0)=1\)。频谱积分对应这个值，不对应峰值 2。

**第 2 步**　在傅里叶逆变换里令时间为零，所有相位因子都归一。

**第 3 步**　图中零时刻在上升边中点，高度为一。

**第 4 步**

\[
\int_{-\infty}^\infty F(j\omega)d\omega=2\pi f(0).
\]

## 作答

选 A，\(2\pi\)。三角形面积四给的是零频值，不能代替时域零点。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-04/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-06/)
