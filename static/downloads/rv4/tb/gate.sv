`timescale 1ns/1ps
module gate;
    logic clk=0, rst=1;
    wire [7:0] gpio;
    wire trap;
    mcu dut(.clk(clk),.rst(rst),.pins(8'd3),.gpio(gpio),.trap(trap));
    always #5 clk=~clk;
    initial begin
        repeat(2) @(negedge clk);
        rst=0;
        repeat(45) @(negedge clk);
        if(gpio!==18 || trap!==0) $fatal(1,"gate");
        $display("PASS netlist output %d",gpio);
        $finish;
    end
endmodule
