{
  "title": "本地振荡器带来的时变性",
  "description": "陆军工程大学 2021 · 第二题第2小题(2) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题(2)

某系统的激励 \(f(t)\) 与响应 \(y(t)\) 的关系可表示为

\[
y(t)=f^2(t)\cos100\pi t
\]

则该系统是＿＿（线性、非线性）＿＿（时变、非时变）的。

**本题各问**　[平方操作破坏哪条线性条件](/wiki/basics/signal-processing/paper-15-08/)　·　**本地振荡器带来的时变性**

## 解题过程

**本问**　本地振荡器带来的时变性

判定

\[
y=f^2(t)\cos(100\pi t)
\]

 的时不变性。

**第 1 步**　先比较加权和作用前后的结果，再对比输入先延迟与输出后延迟的结果。连续时间的两条检验式为

\[
T[ax_1+bx_2]=aT[x_1]+bT[x_2]
\]

\[
T[x(t-t_0)](t)=y(t-t_0)
\]

离散时间只需换成整数位移。两条性质需要各自证明。

**第 2 步**　取恒定输入一，移位后仍为一，输出仍为原余弦。

**第 3 步**　但输出自己延迟 \(0.01\) 秒时会多出 \(\pi\) 相移，符号相反。

## 作答

系统时变。只测试整周期延迟会误判，系统需要对所有延迟都可交换。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-08/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-10/)
