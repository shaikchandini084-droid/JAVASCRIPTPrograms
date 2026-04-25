        function add() {
            console.log(" ");
        }
        add();

        function add(a) {
            console.log(a);
        }
        add(10);

        function add(a, b) {
            console.log(a+b)
        }
        add(10,20)

        function add(a,b,c) {
            console.log(a+b+c);
        }
        add(10,20,30);


        function add1 (...numbers) {
            let sum = 0;
            for (let i of numbers) {
            sum += i;
            }
            console.log(sum);
        }
        add1();
        add1(10);
        add1(10,20);
    