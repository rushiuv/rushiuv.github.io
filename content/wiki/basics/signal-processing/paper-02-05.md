{
  "title": "甲类与乙类推挽功放的比较",
  "description": "北京航空航天大学 2021 · 921 通信类专业综合 · 模拟电路 · 选择题第 5 小题（2 分）",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第 5 小题（2 分）

与甲类功率放大电路相比，乙类推挽方式的主要优点是______。

**A.** 不用输出端大电容

**B.** 不用输入端大电容

**C.** 效率高

**D.** 无交越失真

## 解题过程

**第 1 步**　甲类器件整个周期都导通，静态时也持续耗电。理想乙类两管各导通半个周期，静态电流接近零。

**第 2 步**　设双电源幅值为 \(V_{CC}\)，正弦输出电压和电流峰值分别为 \(V_m\) 和 \(I_m\)。每路电源提供半波电流，按一整周期取平均。

\[
I_{DC}=\frac1{2\pi}\int_0^\pi I_m\sin\theta\,d\theta=\frac{I_m}{\pi}
\]

**第 3 步**　两路供电功率相加，负载功率按有效值计算。

\[
P_{DC}=\frac{2V_{CC}I_m}{\pi},\qquad P_o=\frac{V_m I_m}{2}
\]

\[
\eta=\frac{P_o}{P_{DC}}=\frac{\pi V_m}{4V_{CC}}
\]

**第 4 步**　理想满幅时最高效率约 78.5%。是否使用电容取决于耦合方式，排除 A、B。乙类在过零换管时容易产生交越失真，排除 D。

## 作答

选 C。效率高。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-04/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-06/)
