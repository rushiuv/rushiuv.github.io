{
  "title": "冲激压缩后为何多出一个系数",
  "description": "北京航空航天大学 2021 · 第五题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第1小题

计算积分

\[
\int_{-\infty}^{3}(3t^2+2t+1)\delta\left(\frac12t-1\right)\,dt
\]

## 解题过程

求积分

\[
\int_{-\infty}^{3}(3t^2+2t+1)\delta(t/2-1)\,dt
\]

**第 1 步**　先将冲激写成单位斜率的形式。若根落在积分区间内部，抽取公式为

\[
\int g(t)\delta(at-b)\,dt=\frac{g(b/a)}{|a|}
\]

若根在区间外，该项为零。端点要按题目的阶跃约定另判。

**第 2 步**　冲激的自变量在 \(t=2\) 处过零，零点位于积分区间内部。

**第 3 步**　令 \(v=t/2-1\)，则 \(dt=2\,dv\)。

**第 4 步**　冲激按面积抽取函数值，横轴放宽一倍后，作用在积分上的权重也随之加倍。

**第 5 步**　由此有

\[
\delta(t/2-1)=2\delta(t-2)
\]

## 作答

代入得到 \(2(12+4+1)=34\)。若只得到 17，漏掉了换元时的微分因子。上限改成小于 2 的数，结果就会变成零。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-18/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-20/)
