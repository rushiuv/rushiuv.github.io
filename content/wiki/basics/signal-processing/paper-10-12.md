{
  "title": "求和是否读取未来输入",
  "description": "国防科技大学 2021 · 第一题第12小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第12小题

下列系统是因果系统的有（　）。

**A.** \(y(t)=t^2x(t+4)\)

**B.** \(y(t)=t^2x(3-t)\)

**C.**

\[
y(n)=\sum_{m=-10}^{10}x(n-m)
\]

**D.**

\[
y(n)=\sum_{m=-10}^n x(m)
\]

## 解题过程

比较 \(t^2x(t+4)\)、\(t^2x(3-t)\)、

\[
\sum_{m=-10}^{10}x[n-m]
\]

 和 \(\sum_{m=-10}^{n}x[m]\) 的因果性。

**第 1 步**　在 \(t=1\) 时，A 读取时刻 5，B 读取时刻 2，两式均需未来输入且乘数不为零。C 的求和包含负下标 \(m\)，使 \(n-m>n\)。最后一项只取当前或过去的样值。

**第 2 步**　第一项直接超前。

**第 3 步**　第二项在 \(t<1.5\) 时有 \(3-t>t\)，例如一秒读取两秒。第三项取 \(m=-10\) 时读到未来十拍。

**第 4 步**　最后一项按空和为零处理，只读到当前。

**第 5 步**

\[
y[n]=\sum_{m=-10}^nx[m]
\]

## 作答

选 D。判因果要检查所有时刻，只要找到一次未来读取即可排除。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-11/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-13/)
