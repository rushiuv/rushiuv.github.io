{
  "title": "时间反转为何线性却非因果",
  "description": "昆明理工大学 2021 · 第一题第9小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第9小题

已知某系统的零状态响应 \(y_{zs}(t)=f(-t)\)，则可判断该系统为（　）系统。

**A.** 非线性稳定

**B.** 线性非因果

**C.** 线性时不变

**D.** 因果稳定

## 解题过程

系统把任意输入 \(f(t)\) 变成 \(f(-t)\)，判断性质。

**第 1 步**　取 \(t=-1\)，此时输出要读取 \(t=1\) 的输入，已足以否定因果性。另一方面

\[
T[af+bg](t)=af(-t)+bg(-t)
\]

满足线性叠加，不能把非因果误判为非线性。

**第 2 步**　时间反转分配到线性组合中的每个分量，因此服从叠加。

**第 3 步**　取 \(t=-1\)，输出依赖于时刻 1 的输入，这在当前时刻尚未发生。

**第 4 步**　平移输入与反转也不能交换。

## 作答

选 B，线性非因果。输出幅度仍受同一个上界约束，所以也满足有界输入有界输出稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-08/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-10/)
