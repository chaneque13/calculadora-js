class Calculator{
    constructor(){
        this.currentInput = '0';
        this.previousInput = '';
        this.operation = undefined;
        this.display = document.getElementById('result');
    }

    appendNumber(number) {
        if (number === '.' && this.currentInput.includes('.')) return;
        if (this.currentInput === '0' && number != '.'){
            this.currentInput = number.toString();
        }else{
            this.currentInput += number.toString();
        }
        this.updateDisplay();

      
    }
    chooseOperation(operation) {
        if(this.currentInput == '') return;
        if(this.currentInput !== ''){
            this.compute();
        }
        this.operation = operation;
        this.previousInput = this.currentInput;
        this.currentInput = '';
        this.updateDisplay();
    }
    compute() {
        let computation;
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);

     if (isNaN(prev) || isNaN(current)) return;
     switch (this.operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            computation = prev / current;
            break;
        default:
            return;            
     }
     this.currentInput = computation.toString();
     this.operation = undefined;
     this.previousInput = '';

    }
    clear() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operation = undefined;
    }
    updateDisplay() {
        this.display.value = this.currentInput;
        
        if (this.operation != null){
            this.display.value = `${this.previousInput} ${this.operation} ${this.currentInput}`;
        }
    }

    

}
const calculator = new Calculator();

const numberButtons = document.querySelectorAll('.number');
numberButtons.forEach(button =>{
    button.addEventListener('click', () => {
        calculator.appendNumber(button.textContent);
     });
});

const operationButtons = document.querySelectorAll('.operator');
operationButtons.forEach(button => {
   button.addEventListener('click', () => {  
    calculator.chooseOperation(button.textContent);
   }); 
});

const equalsButton = document.querySelector('.equals');

equalsButton.addEventListener('click', () =>{
    calculator.compute();
    calculator.updateDisplay();
});

const clearButton = document.querySelector('.clear');
clearButton.addEventListener('click', () =>{
    calculator.clear();
    calculator.updateDisplay();
});

const decimalButton = document.querySelector('.decimal');
decimalButton.addEventListener('click', () =>{
    calculator.appendNumber(decimalButton.textContent);
})