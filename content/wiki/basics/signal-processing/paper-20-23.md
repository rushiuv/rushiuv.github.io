{
  "title": "反转伸展后再用阶跃截取",
  "description": "四川大学 2020 · 第四题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题

已知 \(x(t)\) 如图 2 所示。试画出 \(x(1-t/2)u(t-3)\) 的波形。

![题图](/images/signal819/diagrams/20-23.svg)

## 解题过程

原信号在 −3 处有面积 2 的冲激，在 −1 至 1 高 1，在 1 至 2 高 2，其余为零。画 \(x(1-t/2)u(t-3)\)。

**第 1 步**　若新波形写成 \(x(at+b)\)，原波形在 \(t_i\) 的拐点应移到

\[
t_i'=\frac{t_i-b}{a}
\]

当 \(a<0\) 时左右次序颠倒。普通函数高度不因横轴伸缩而改变，冲激面积则需按绝对尺度换算。

**第 2 步**　旧位置 \(v\) 对应新位置 \(t=2-2v\)。

**第 3 步**　冲激移动到 8，因横轴拉长两倍，面积变为 4。

**第 4 步**　低台阶移到 0 至 4，高台阶移到 −2 至 0。

**第 5 步**　最后只留第 3 秒以后。

![反转伸展后再用阶跃截取](/images/signal819/papers/paper-20-23.svg)

## 作答

\[
u(t-3)-u(t-4)+4\delta(t-8)
\]

画出 3 到 4 高 1 的矩形，再在 8 处标面积 4 的箭头。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-22/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-24/)
