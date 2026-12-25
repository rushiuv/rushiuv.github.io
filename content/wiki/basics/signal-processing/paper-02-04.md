{
  "title": "电阻反馈与单级放大器的稳定性",
  "description": "北京航空航天大学 2021 · 921 通信类专业综合 · 模拟电路 · 选择题第 4 小题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第 4 小题（2 分）

一个单管共射放大电路如果通过电阻引入负反馈，则______。

**A.** 一定会产生高频自激振荡

**B.** 有可能产生高频自激振荡

**C.** 一定不会产生高频自激振荡

## 解题过程

**第 1 步**　把中频负反馈的符号放在分母中。若要产生自激，闭环特征式需要在某一频率满足

\[
1+A(j\omega)F(j\omega)=0
\]

**第 2 步**　因此环路增益在该处需达到单位幅值并有额外的 180° 相移。纯电阻反馈网络在教材模型中没有储能元件，不增加频率相关的相移。

**第 3 步**　按单级主极点模型，附加相移为

\[
\varphi(\omega)=-\arctan(\omega/\omega_p)
\]

有限频率下相移绝对值小于 90°，达不到所需的 180°。

## 作答

按题设常用模型选 C。实际电路若有额外的寄生极点或延迟，仍需核查环路稳定性。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-03/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-05/)
