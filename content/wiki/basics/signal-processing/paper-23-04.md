{
  "title": "反向压缩后的折线与平台",
  "description": "西安理工大学 2020 · 第2题(1) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第2题(1)

（1）已知 \(f(t)\) 如图 1 所示，画出 \(f(1-2t)\)。

（2）已知描述系统的微分方程是

\[
y''(t)+ay'(t)+by(t)=f(t)
\]

画出该系统的框图。

![题图](/images/signal819/diagrams/23-04.svg)

**本题各问**　**反向压缩后的折线与平台**　·　[从最高阶导数搭建积分器框图](/wiki/basics/signal-processing/paper-23-05/)

## 解题过程

**本问**　反向压缩后的折线与平台

原信号 −2 至 0 为 2，0 至 2 从 2 线性增至 4，其余为零。画 \(f(1-2t)\)。

**第 1 步**　先检查斜段的斜率。

\[
(4-2)/(2-0)=1
\]

故原横坐标为 \(v\) 时该段高度为 \(2+v\)。新横坐标要同时满足 \(0<1-2t<2\)，除以负数时两个不等号都要反向。

**第 2 步**　旧坐标 \(v\) 对应 \(t=(1-v)/2\)。

**第 3 步**　原来的 2、0、−2 从左至右落在 −0.5、0.5、1.5。

**第 4 步**　原斜线为 \(v+2\)，所以反转后变成 \(3-2t\)。

![反向压缩后的折线与平台](/images/signal819/papers/paper-23-04.svg)

## 作答

在 −0.5 跳到 4，斜降到 \((0.5,2)\)，水平延伸到 \((1.5,2)\) 后归零。持续时间折半，幅度不变。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-03/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-05/)
