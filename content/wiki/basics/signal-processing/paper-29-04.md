{
  "title": "调制、微分、反向调制会留下什么",
  "description": "中国科学院大学 2021 · 第一题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第4小题

已知 \(x(t)\) 的傅里叶变换为 \(X(j\omega)\)，

\[
y(t)=e^{-jt}\frac d{dt}[x(t)e^{jt}]
\]

则 \(y(t)\) 的傅里叶变换为（　）。

**A.** \(j\omega X(j\omega)\)

**B.**

\[
j(\omega+1)X(j\omega)
\]

**C.**

\[
j(\omega-1)X(j\omega)
\]

**D.**

\[
j(\omega+1)X(j(\omega+1))
\]

## 解题过程

\[
y=e^{-jt}\frac d{dt}(xe^{jt})
\]

输入谱为 \(X(j\omega)\)，求输出谱。

**第 1 步**　微分算子与调制因子不能直接交换。

\[
e^{-jt}(xe^{jt})'=e^{-jt}(x'e^{jt}+jxe^{jt})=x'+jx
\]

分别取变换，导数对应 \(j\omega\)，另一项对应常数 \(j\)。

**第 2 步**　先对乘积求导，得到 \(x'e^{jt}+jxe^{jt}\)。

**第 3 步**　乘外面的反向复指数后留下 \(x'+jx\)。

**第 4 步**　调制虽然相消，导数作用在载波上产生的第二项不能消掉。

## 作答

选 B，

\[
Y=j(\omega+1)X(j\omega)
\]

取常量输入检验，输出为 \(j\) 倍常量而非零。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-03/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-05/)
