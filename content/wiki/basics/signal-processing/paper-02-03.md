{
  "title": "差分放大电路的设计目的",
  "description": "北京航空航天大学 2021 · 921 通信类专业综合 · 模拟电路 · 选择题第 3 小题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第 3 小题（2 分）

差分放大电路是为了______而设置的。

**A.** 稳定放大倍数

**B.** 提高输入电阻

**C.** 克服温漂

**D.** 扩展带宽

## 解题过程

**第 1 步**　设两个匹配支路的静态输出相同，温度变化使两端产生相同漂移。

\[
v_1=V_Q+\Delta V_T+v_s,\qquad v_2=V_Q+\Delta V_T-v_s
\]

**第 2 步**　取两个端点的差。

\[
v_o=v_1-v_2=2v_s
\]

相同温漂被抵消，差模信号保留下来。

**第 3 步**　A 还取决于反馈，B 取决于器件与偏置，D 取决于频率特性。三项都不能由差分相减直接推出。

## 作答

选 C。实际支路失配时还会有残余温漂。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-02/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-04/)
