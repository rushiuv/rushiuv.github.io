{
  "title": "理想低通的冲激响应绝对可积吗",
  "description": "西南交通大学 2021 · 第一题第2小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第2小题

以下冲激响应函数中，（　）不对应稳定 LTI 系统。

**A.** \(h(t)=\sin t\,u(t)\)

**B.** \(h(t)=t^2e^{-t}u(t)\)

**C.** \(h(t)=e^{2t}u(-t+3)\)

**D.**

\[
h(t)=\frac{2\sin t}t
\]

## 解题过程

比较 \(\sin t\,u(t)\)、\(t^2e^{-t}u(t)\)、\(e^{2t}u(3-t)\)、\(2\sin t/t\) 的有界输入有界输出稳定性。

**第 1 步**　对 D，按半周期把正半轴分段，每段用分母的最大值给出下界。

\[
\int_{k\pi}^{(k+1)\pi}\frac{2|\sin t|}{t}dt\ge\frac4{(k+1)\pi}
\]

下界之和发散，所以即使带符号积分有极限，也不满足 BIBO 条件。

**第 2 步**　第一项振幅不衰减，绝对积分发散。

**第 3 步**　中间两项分别在正方向和负方向指数衰减，绝对可积。

**第 4 步**　第四项虽有条件收敛积分，取绝对值后每半周期的贡献与谐和级数同阶。

## 作答

按 BIBO 判据 A 和 D 都不稳定。汇编只选 A，漏掉理想低通核的绝对积分发散，原单选条件有歧义。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-01/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-03/)
