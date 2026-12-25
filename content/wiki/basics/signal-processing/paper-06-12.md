{
  "title": "二阶离散系统怎样限定参数",
  "description": "东北大学 2020 · 第二题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第7小题

离散系统函数

\[
H(z)=\frac{3z+1}{2z^2-(K-1)z+1}
\]

为使系统稳定，则 \(K\) 的取值范围为（　）。

**A.** \(-2<K<4\)

**B.** \(-1<K<4\)

**C.** \(-2<K<3\)

**D.** \(-1<K<3\)

## 解题过程

给

\[
H(z)=(3z+1)/(2z^2-(K-1)z+1)
\]

按因果实现求稳定的实数 \(K\)。

**第 1 步**　将分母记为 \(P\)，首项系数为 2，常数项模为 1，先满足后一项小于前一项的要求。再代入单位圆的两个实端点。

\[
P(1)=4-K,\qquad P(-1)=K+2
\]

二者均须严格大于零，等号处不能算稳定。

**第 2 步**　分母记为 \(P\)。

**第 3 步**　二阶 Jury 判据要求尾系数绝对值小于首系数，且实轴两端代入均为正。

**第 4 步**　这里 \(1<2\)，另有

\[
P(1)=4-K>0,\quad P(-1)=K+2>0.
\]

## 作答

选 A，\(-2<K<4\)。端点分别在单位圆上产生极点。若未约定因果，须另给收敛域才能仅据极点位置断定稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-11/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-13/)
