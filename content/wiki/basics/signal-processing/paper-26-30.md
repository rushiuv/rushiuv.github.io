{
  "title": "同一输出中怎样减去受迫部分",
  "description": "西南交通大学 2021 · 第五题第3小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第3小题

已知某 LTI 因果连续时间系统框图如图所示。当输入 \(f(t)=e^{-2t}u(t)\) 时，系统全响应为

\[
y_f(t)=(3e^{-t}-7e^{-2t}+7e^{-3t})u(t)
\]

试求解下列问题。

（1）确定框图中 \(a,b\) 的值。

（2）求系统的单位冲激响应 \(h(t)\)。

（3）求系统的零输入响应 \(y_x(t)\)。

![题图](/images/signal819/diagrams/26-28.svg)

**本题各问**　[由全响应识别反馈系数](/wiki/basics/signal-processing/paper-26-28/)　·　[同阶系统函数中的直接冲激](/wiki/basics/signal-processing/paper-26-29/)　·　**同一输出中怎样减去受迫部分**

## 解题过程

**本问**　同一输出中怎样减去受迫部分

因果系统

\[
H=(s^2+3)/[(s+1)(s+3)]
\]

输入 \(e^{-2t}u(t)\)，全响应为

\[
(3e^{-t}-7e^{-2t}+7e^{-3t})u(t)
\]

求零输入响应。

**第 1 步**　分子分母同次，先减去一倍分母，余下 \(-4s\)。

\[
H=1-\frac{4s}{(s+1)(s+3)}
\]

常数 1 反演成单位冲激。在输入通道中，这一项把原输入直接传给输出。

**第 2 步**　零状态输出谱为 \(H/(s+2)\)，三个留数依次为 2、−7、6。

**第 3 步**　时域相减时受迫项 \(e^{-2t}\) 完全抵消，只剩两个自然模式。

## 作答

\[
y_{zi}(t)=(e^{-t}+e^{-3t})u(t)
\]

初始全响应为 3，零状态直接项带来 1，余下的 2 与本式相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-29/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-31/)
