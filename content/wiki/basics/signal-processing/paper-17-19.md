{
  "title": "如何逐次消除延迟回声",
  "description": "南京大学 2021 · 第五题第1小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第1小题

原始信号 \(e(t)\) 在传输中变成 \(e_1(t)=e(t)+Ce(t-T)\)，其中 \(C\) 和 \(T\) 为常数，然后 \(e_1(t)\) 经过单位冲激响应为 \(h(t)\) 的因果接收系统，产生输出信号，接收系统输出需要恢复出原始信号。

（1）求合适的 \(h(t)\)。

（2）当 \(C=0.5\)，\(T=0.5\) 时，画出 \(h(t)\) 的波形。

**本题各问**　**如何逐次消除延迟回声**　·　[画出半秒间隔的反回声冲激列](/wiki/basics/signal-processing/paper-17-20/)

## 解题过程

**本问**　如何逐次消除延迟回声

传输后信号为 \(e(t)+Ce(t-T)\)，\(T>0\)。设计因果接收系统恢复 \(e(t)\)。

**第 1 步**　用 \(D_T\) 表示延迟 \(T\) 秒，原通道是 \(1+CD_T\)。先减掉第一份回声会留下二阶延迟的残差。

\[
(1+CD_T)(1-CD_T)=1-C^2D_T^2
\]

持续消除残差就得到正负交替的逆系统。

**第 2 步**　先减去接收信号的 \(C\) 倍延迟副本，原来的一次回声消失，却多出负的二次回声。

**第 3 步**　不断重复可得几何级数。

**第 4 步**

\[
h(t)=\sum_{n=0}^\infty(-C)^n\delta(t-nT)
\]

## 作答

与原通道卷积后相邻项两两抵消，只剩原点冲激。要求稳定的因果逆系统还需 \(|C|<1\)，否则这些延迟权重绝对和发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-18/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-20/)
