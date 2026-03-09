
;(
    function () {
        let numOfTries : number = 3;
        interface userType {
            userEmail:string,
            password:string
        }
        const user :userType ={
            userEmail:"mmm@gmail.com",
            password:"12345"
        }
        let YourEmail:string | null = prompt("Please enter your email");
        let YourPassword:string | null = prompt("Please enter your password");
        function returnRandomNum():number {
            let randomNum:number = Math.floor(Math.random() * 10) + 1;
            console.log(randomNum)
            return randomNum
        }
        function returnRandomperator() {
            let randomNum:number = Math.random();
            let operator:string="+";
            if ( randomNum > 0 && randomNum <= 1/4 ) {
                operator = "*"
            } else if (randomNum > 1/4 && randomNum <= 2/4) {
                operator = "+"
            } else if (randomNum > 2/4 && randomNum <= 3/4) {
                operator = "-"
            } else if (randomNum > 3/4 && randomNum <= 1) {
                operator = "/"
            }
            console.log(operator);
            return operator
        }
        function getMathProblem(num01:number , num02:number , operator:string):string {
            let mathProblem = `please enter a number ${num01} ${operator} ${num02}`;
            return mathProblem
        }
        function getResult(num01:number , num02:number , operator:string):number {
            let result = 0;
            switch (operator) {
            case "+":
                result = num01 + num02;
                break;
            case "-":
                result = num01 - num02;
                break;
            case "*":
                result = num01 * num02;
                break;
            case "/":
                result = num01 / num02;
                break;
            }
            return result
        }
        function displayProblems(numberOfProblems:number) {
            let score:number = 0;
            for (let i = 0; i < numberOfProblems; i++) {
                let num01 =returnRandomNum()
                let num02 =returnRandomNum()
                let operator = returnRandomperator()
                let result = getResult(num01 , num02 , operator)
                let enterNumber:string | null = prompt(getMathProblem(num01 , num02 , operator));
                let answer:number=0;
                 while (enterNumber === null || isNaN(parseFloat(enterNumber)) ){
                        enterNumber = prompt(getMathProblem(num01 , num02 , operator))
                 };
                if (enterNumber !== null) {
                    if (!isNaN(+enterNumber) ) {
                        answer = parseInt(enterNumber);
                        console.log(answer)
                       
                    }

                }
                if (answer === result) {
                    score++
                    console.log(score)
                }
                if (i === numberOfProblems-1) {
                    alert(`your score ${score} / ${numberOfProblems}`)
                }
            }  
            
        }
        for (let i = 1; i <= numOfTries; i++) {
            if (YourEmail === user.userEmail && YourPassword === user.password) {
                console.log(`${YourEmail} / ${YourPassword}`)
                displayProblems(5)
                break;
            }else if (i < numOfTries) {
                YourEmail = prompt("Please enter your email");
                YourPassword= prompt("Please enter your password");
                console.log("lower than 3")
            }else if (i = numOfTries) {
                window.alert("you complete your tries please refresh try again")
                console.log("greater or equal 4")
                
            }
            
        }
    }
)();

