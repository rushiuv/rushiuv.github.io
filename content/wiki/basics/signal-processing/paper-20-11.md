{
  "title": "功率信号应配哪种自相关谱",
  "description": "四川大学 2020 · 第二题第1小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第1小题

对于功率信号和能量信号，其自相关函数与其能量谱均是一傅里叶变换对。

## 解题过程

判断功率信号和能量信号的自相关是否都与能量谱构成傅里叶变换对。

**第 1 步**　比较自相关在零延迟处的值。能量信号的该值是总能量，功率信号的该值是时间平均功率。两种定义中只有后者含观察时长作分母。

**第 2 步**　有限能量信号的自相关用全时间积分，频域得到 \(|X|^2\)。

**第 3 步**　非零平均功率信号的总能量通常无限，要对相关积分按观测时长归一化并取极限。

## 作答

判断错误。功率自相关对应功率谱密度，能量自相关对应能量谱密度。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-10/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-12/)
