{
  "title": "极点相同能否决定零输入响应",
  "description": "四川大学 2020 · 第二题第2小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第2小题

如果两个离散 LTI 系统的极点完全相同，则两系统的零输入响应的函数形式也相同。

## 解题过程

判断两个离散线性时不变系统极点相同是否意味着零输入响应相同。

**第 1 步**　即便是同一个一阶系统，也可让初值分别为 1 和 2。无外加输入时将得到 \(a^n\) 和 \(2a^n\)。特征根相同，两个响应幅度不同。

**第 2 步**　极点只规定可出现的自然模式。

**第 3 步**　考虑同样的递推 \(y[n]=y[n-1]/2\)，初始值取 0 时恒为零，取 1 时却产生衰减序列。

**第 4 步**　某些初值甚至会让特定模式消失。

## 作答

不能保证。还要知道初始状态及状态如何映到输出。仅说候选特征根相同才是可支持的结论。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-11/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-13/)
