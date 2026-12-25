{
  "title": "阶梯滤波器截短外侧谱块",
  "description": "陆军工程大学 2021 · 第四题第3小题(C) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题(C)

信号 \(f(t)\) 经过图 9（a）所示系统时，分别画出 A、B、C 三点的频谱图。其中信号频谱 \(F(\omega)\)、系统函数 \(H_1(\omega)\) 和 \(H_2(\omega)\) 分别如图 9（b）所示。

![题图](/images/signal819/diagrams/15-28.svg)

**本题各问**　[高通先切除基带](/wiki/basics/signal-processing/paper-15-28/)　·　[乘余弦后四块谱怎样摆放](/wiki/basics/signal-processing/paper-15-29/)　·　**阶梯滤波器截短外侧谱块**

## 解题过程

**本问**　阶梯滤波器截短外侧谱块

B 点在 \(|\omega|<10\) 及 \(20<|\omega|<30\) 高半，其余零。第二滤波器在十五以内增益二，十五至二十五增益一，外侧为零。求 C 点谱。

**第 1 步**　将各个频带端点按从小到大的顺序排好，在每两个相邻端点之间分别检查信号谱与该级增益。该级增益为二分之一的频段只改变高度，不会移动边界。若输入恰为零则输出仍为零。

**第 2 步**　中心频带整段乘二。

**第 3 步**　外侧频带只有二十到二十五处于单位增益范围，超过二十五的部分被滤掉。

**第 4 步**　十到二十本来就没有输入。

![解答图](/images/signal819/diagrams/ans-15-30.svg)

## 作答

中心 \(|\omega|<10\) 高一，外侧 \(20<|\omega|<25\) 高半，其他为零。中心宽二十，每个侧块宽五。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-29/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-31/)
