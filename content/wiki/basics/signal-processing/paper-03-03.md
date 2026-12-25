{
  "title": "采样后能否恰好回到同一相位",
  "description": "北京交通大学 2017 · 第一题第3小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第3小题

对连续周期信号抽样所得离散时间序列一定也是周期信号。（　）

## 解题过程

连续周期信号均匀采样后是否必为周期序列？

**第 1 步**　设连续周期为 \(T_0\)，采样间隔为 \(T_s\)。若要经过 \(N\) 拍正好跨过 \(m\) 个周期，则

\[
NT_s=mT_0
\]

两时间的比值若为无理数，普通单频复指数就不能满足这一条件。

**第 2 步**　取 \(x(t)=\cos(2\pi t)\)，采样间隔 \(T_s=\sqrt2\) 秒。

**第 3 步**　若存在整数周期 \(N>0\)，仅比较第零点和第 \(N\) 点就要求

\[
\sqrt2N=m,\quad m\in\mathbb Z.
\]

 这与无理性矛盾。

## 作答

错误。若采样间隔与原周期之比为有理数 \(p/q\)，走完 \(q\) 拍恰好跨过 \(p\) 个周期，此时能保证周期性。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-02/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-04/)
