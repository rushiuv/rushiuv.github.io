{
  "title": "从两次全响应分离初态",
  "description": "东北大学 2020 · 第三题第1小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题(1)

某一线性时不变系统，在相同初始状态下，若输入 \(u(t)\) 时的响应为

\[
y_1(t)=(3e^{-t}+4e^{-2t})u(t)
\]

输入为 \(2u(t)\) 时，全响应为

\[
y_2(t)=(5e^{-t}-3e^{-2t})u(t)
\]

求零输入响应和输入为 \(x_3(t)\) 时的全响应 \(y_3(t)\)，\(x_3(t)\) 的图像如下图所示。

![题图](/images/signal819/diagrams/06-13.svg)

**本题各问**　**从两次全响应分离初态**　·　[矩形输入如何复用阶跃测试](/wiki/basics/signal-processing/paper-06-14/)

## 解题过程

**本问**　从两次全响应分离初态

同一初态下，输入阶跃与两倍阶跃分别得到

\[
(3e^{-t}+4e^{-2t})u(t)
\]

 与

\[
(5e^{-t}-3e^{-2t})u(t)
\]

求零输入响应。

**第 1 步**　设相同初态产生 \(a(t)\)，单位阶跃产生的零状态响应为 \(b(t)\)。

\[
y_1=a+b,\qquad y_2=a+2b
\]

两次响应相减消去初态，第一次响应的两倍减第二次则消去外部输入。

**第 2 步**　把共同的自由响应记为 \(a\)，一次阶跃的零状态响应记为 \(g\)。

**第 3 步**　两次结果分别是 \(a+g,a+2g\)。

**第 4 步**　将前者加倍再减后者便只剩一次自由响应。

**第 5 步**

\[
a=2y_1-y_2=(e^{-t}+11e^{-2t})u(t).
\]

## 作答

初值为 12。只有零状态部分随阶跃加倍，直接把全响应加倍会多算一次储能。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-12/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-14/)
