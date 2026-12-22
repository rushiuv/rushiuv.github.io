# Sum 1..5, save in RAM, add the input pins and drive GPIO.
ADDI x1 x0 5
ADDI x2 x0 0
loop:
ADD x2 x2 x1
ADDI x1 x1 -1
BNE x1 x0 loop
SW x2 0 x0
LW x3 0 x0
LW x4 260 x0
ADD x5 x3 x4
SW x5 256 x0
park:
JAL x0 park
