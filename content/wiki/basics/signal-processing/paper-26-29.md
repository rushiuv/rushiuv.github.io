{
  "title": "同阶系统函数中的直接冲激",
  "description": "西南交通大学 2021 · 第五题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第五题第2小题

已知某 LTI 因果连续时间系统框图如图所示。当输入 \(f(t)=e^{-2t}u(t)\) 时，系统全响应为

\[
y_f(t)=(3e^{-t}-7e^{-2t}+7e^{-3t})u(t)
\]

试求解下列问题。

（1）确定框图中 \(a,b\) 的值。

（2）求系统的单位冲激响应 \(h(t)\)。

（3）求系统的零输入响应 \(y_x(t)\)。

![题图](/images/signal819/diagrams/26-28.svg)

**本题各问**　[由全响应识别反馈系数](/wiki/basics/signal-processing/paper-26-28/)　·　**同阶系统函数中的直接冲激**　·　[同一输出中怎样减去受迫部分](/wiki/basics/signal-processing/paper-26-30/)

## 解题过程

**本问**　同阶系统函数中的直接冲激

求因果系统 \(H=(s^2+3)/(s^2+4s+3)\) 的冲激响应。

**第 1 步**　分子分母同次，先减去一倍分母，余下 \(-4s\)。

\[
H=1-\frac{4s}{(s+1)(s+3)}
\]

常数 1 反演成单位冲激。在输入通道中，这一项把原输入直接传给输出。

**第 2 步**　先长除得到 \(1-4s/[(s+1)(s+3)]\)。

**第 3 步**　按留数分解，极点 −1 对应 2，极点 −3 对应 −6。

**第 4 步**　多项式部分 1 给出冲激。

## 作答

\[
h(t)=\delta(t)+(2e^{-t}-6e^{-3t})u(t)
\]

积分为 \(1+2-2=1\)。汇编展开的符号与原分式相反，应以通分结果为准。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-28/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-30/)
