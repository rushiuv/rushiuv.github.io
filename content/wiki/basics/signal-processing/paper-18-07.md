{
  "title": "半周期相加揭示谐波类别",
  "description": "清华大学 2022 · 第一题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第7小题

以下信号中含有（　）。

**A.** 直流分量

**B.** 奇次谐波

**C.** 偶次谐波

**D.** 有限次谐波

![题图](/images/signal819/diagrams/18-07.svg)

## 解题过程

周期一，前半周期由一降到四分之三，后半周期由负四分之一升到零。判断直流、奇次、偶次和有限谐波选项。

**第 1 步**　对第 \(k\) 次谐波，平移半个周期会乘以 \((-1)^k\)。因此两段相加后的系数满足

\[
d_k=[1+(-1)^k]c_k
\]

若相加后只剩常数，所有非零偶次系数必须消失。还需单独计算直流项。

**第 2 步**　前半 \(f(t)=1-t/2\)，对应后半 \(f(t+1/2)=t/2-1/4\)。

**第 3 步**　两者和为常数 \(3/4\)，故均值 \(3/8\)。

**第 4 步**　扣除均值后半波反号，剩下只有奇次，且跳变需要无限谐波。

## 作答

按“含有”应有直流和奇次，即 A、B。汇编只取 A，忽略了先去均值再判断半波对称。非零偶次不存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-06/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-08/)
