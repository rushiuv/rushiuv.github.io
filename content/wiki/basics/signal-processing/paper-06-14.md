{
  "title": "矩形输入如何复用阶跃测试",
  "description": "东北大学 2020 · 第三题第1小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题(2)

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

**本题各问**　[从两次全响应分离初态](/wiki/basics/signal-processing/paper-06-13/)　·　**矩形输入如何复用阶跃测试**

## 解题过程

**本问**　矩形输入如何复用阶跃测试

同一初态下，阶跃与双倍阶跃的响应在非负时间分别为 \(3e^{-t}+4e^{-2t}\) 和 \(5e^{-t}-3e^{-2t}\)。求输入 \(u(t-1)-u(t-3)\) 的全响应。

**第 1 步**　设相同初态产生 \(a(t)\)，单位阶跃产生的零状态响应为 \(b(t)\)。

\[
y_1=a+b,\qquad y_2=a+2b
\]

两次响应相减消去初态，第一次响应的两倍减第二次则消去外部输入。

**第 2 步**　相减消去初态，得零状态阶跃响应

\[
g=(2e^{-t}-7e^{-2t})u(t)
\]

**第 3 步**　用第一组减去 \(g\) 得

\[
a=(e^{-t}+11e^{-2t})u(t)
\]

**第 4 步**　两条边沿分别触发一正一负的移位阶跃响应。

## 作答

\[
y_3(t)=a(t)+g(t-1)-g(t-3).
\]

 启动前只剩自由响应。汇编把第一次全响应拿去平移，混入了额外初态。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-13/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-15/)
