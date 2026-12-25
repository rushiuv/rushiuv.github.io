{
  "title": "有限卷积的零拍位置",
  "description": "西南交通大学 2021 · 第二题第4小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第4小题

输入信号

\[
[f(n)]=\{1,\underset{\uparrow}2,4,3\}
\]

系统的单位脉冲响应

\[
h[n]=\{2,\underset{\uparrow}{-2},1\}
\]

则系统的零状态响应为

\[
\{2,\underset{\uparrow}2,5,0,-2,3\}
\]

## 解题过程

输入从 −1 拍起依次为 1、2、4、3，冲激响应从 −1 拍起为 2、−2、1。判断输出 2、2、5、0、−2、3 的第二项是否在零拍。

**第 1 步**　两个起始下标相加得到负二，因而零拍位于第三项。再直接算一遍。

\[
y[0]=1\cdot1+2(-2)+4\cdot2=5
\]

**第 2 步**　卷积起点为两个起始索引之和，即 −2。

**第 3 步**　零拍有三对样值参与，

\[
1\times1+2\times(-2)+4\times2=5
\]

**第 4 步**　这说明数列本身对了，但时间标记错位。

## 作答

判断错误，零拍是第三项 5。末拍是 \(2+1=3\)，一共六个样值。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-13/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-15/)
