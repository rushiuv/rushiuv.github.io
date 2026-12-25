{
  "title": "后向差分的线性和时不变性",
  "description": "华北电力大学 2021 · 第一题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第3小题

某离散时间系统是一阶后向差分系统，即 \(y(n)=x(n)-x(n-1)\)，判断该系统是（　）。

**A.** 非线性非时变系统

**B.** 非线性时变系统

**C.** 线性非时变系统

**D.** 线性时变系统

## 解题过程

判断 \(y[n]=x[n]-x[n-1]\) 属于哪类系统。

**第 1 步**　对任意延迟 \(m\) 检查。

\[
\begin{aligned}&T[x[n-m]]=x[n-m]-x[n-m-1]\\&\quad =y[n-m]\end{aligned}
\]

再将输入替换为两序列的加权和，分配负号后各自得到原来的差分。

**第 2 步**　两项都是输入样本的固定线性组合，满足加权可加性。

**第 3 步**　若输入移位 \(m\)，输出变成 \(x[n-m]-x[n-m-1]\)，正是原输出同样移位。

## 作答

选 C，线性时不变。差分虽与前一拍有关，所需延迟始终只有固定一拍。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-02/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-04/)
