{
  "title": "零极点图能划出几种收敛域",
  "description": "国防科技大学 2021 · 第三题第4小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第4小题(1)

某连续时间线性时不变系统的零极点图如图所示。

（1）指出该系统所有可能的收敛域。

（2）对（1）中所有可能的收敛域，分别判断系统是否稳定或因果。

![题图](/images/signal819/diagrams/10-29.svg)

**本题各问**　**零极点图能划出几种收敛域**　·　[根据收敛域分别判断因果与稳定](/wiki/basics/signal-processing/paper-10-30/)

## 解题过程

**本问**　零极点图能划出几种收敛域

连续 LTI 系统极点为 \(-1\pm2j,3\)，零点为 \(-3,2\)。列出所有可能收敛域。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　双边拉普拉斯变换的指数衰减只由 \(s\) 的实部决定。

**第 3 步**　两个共轭极点落在同一竖线上，故只有两条边界，零点不再分割区域。

**第 4 步**　令 \(\sigma=\Re s\)。

**第 5 步**

\[
\sigma<-1,\qquad -1<\sigma<3,\qquad \sigma>3
\]

## 作答

三者互斥，代表不同时间支撑的冲激响应。不能把边界极点纳入收敛域。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-28/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-30/)
