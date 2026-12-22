`timescale 1ns/1ps
module demo;
    logic clk=0, rst=1;
    logic [7:0] gpio;
    logic trap;
    always #5 clk=~clk;
    mcu dut(clk,rst,8'd3,gpio,trap);
    integer n, writes;
    initial begin
        $dumpfile("demo.vcd");
        $dumpvars(0,demo);
        repeat(2) @(negedge clk);
        rst=0;
        writes=0;
        for(n=1;n<=45;n=n+1) begin
            @(posedge clk);
            $display("%0d %h %b:%h %b:%h %b:%h %b %b %b %h",n,dut.pc,
                dut.cpu.d_valid,dut.cpu.d_pc,dut.cpu.x_valid,dut.cpu.x_pc,
                dut.cpu.w_valid,dut.cpu.w_pc,dut.cpu.stall,
                dut.cpu.x_valid && dut.cpu.taken,dut.store,gpio);
            if(dut.store && dut.addr==256) writes=writes+1;
            @(negedge clk);
            if (trap!==0) $fatal(1,"unexpected trap");
        end
        if(gpio!==18 || writes!=1 || dut.bus.mem[0]!==15) $fatal(1,"demo failed");
        $display("PASS demo RAM[0]=15 GPIO=%0d writes=%0d",gpio,writes);
        $finish;
    end
endmodule
