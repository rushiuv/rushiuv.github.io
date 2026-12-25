{
  "title": "平台和跳变的广义导数",
  "description": "陆军工程大学 2021 · 第四题第1小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题(1)

已知信号 \(f(t)\) 的波形如图 7 所示。

（1）画出

\[
\frac{df(t)}{dt}
\]

 的波形，并写出其对应的表达式。

（2）画出

\[
f(-\frac t2+1)
\]

 的波形。

![题图](/images/signal819/diagrams/15-22.svg)

**本题各问**　**平台和跳变的广义导数**　·　[反向拉伸分段信号](/wiki/basics/signal-processing/paper-15-23/)

## 解题过程

**本问**　平台和跳变的广义导数

波形零至一沿 \(t\) 上升，一至二保持一，二至三保持二，其余零。画导数并求式。

**第 1 步**　三个分段交界点要分别检查斜率和跳变量。零到一的斜率为 1，随后两段斜率均为零。一秒处连续，二秒处上跳 1，三秒处下跳 2。只有跳变点才在导数中产生冲激。

**第 2 步**　第一段斜率为一，两平台斜率为零。

**第 3 步**　在一处连续，只变斜率。

**第 4 步**　二处上跳一，三处下跳二，分别加对应面积的冲激。

![平台和跳变的广义导数](/images/signal819/papers/paper-15-22.svg)

## 作答

\[
f'=u(t)-u(t-1)+\delta(t-2)-2\delta(t-3).
\]

 图中单位矩形面积一与冲激总面积负一抵消。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-21/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-23/)
