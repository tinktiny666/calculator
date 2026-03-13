// 计算器逻辑
class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.reset();
        this.bindEvents();
    }

    reset() {
        this.currentInput = '0';
        this.previousInput = null;
        this.operator = null;
        this.waitingForSecondOperand = false;
        this.updateDisplay();
    }

    bindEvents() {
        // 处理按钮点击
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', () => {
                const action = button.dataset.action;
                const number = button.dataset.number;

                if (number !== undefined) {
                    this.inputNumber(number);
                } else if (action) {
                    this.handleAction(action);
                }
            });
        });

        // 键盘支持
        document.addEventListener('keydown', (e) => {
            if (e.key >= '0' && e.key <= '9') {
                this.inputNumber(e.key);
            } else if (e.key === '.') {
                this.inputDecimal();
            } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
                this.handleOperator(e.key);
            } else if (e.key === 'Enter' || e.key === '=') {
                this.calculate();
            } else if (e.key === 'Backspace') {
                this.deleteLast();
            } else if (e.key === 'Escape') {
                this.clearAll();
            }
        });
    }

    inputNumber(num) {
        if (this.waitingForSecondOperand) {
            this.currentInput = num;
            this.waitingForSecondOperand = false;
        } else {
            this.currentInput = this.currentInput === '0' ? num : this.currentInput + num;
        }
        this.updateDisplay();
    }

    inputDecimal() {
        if (this.waitingForSecondOperand) {
            this.currentInput = '0.';
            this.waitingForSecondOperand = false;
        } else if (!this.currentInput.includes('.')) {
            this.currentInput = this.currentInput + '.';
        }
        this.updateDisplay();
    }

    handleAction(action) {
        switch (action) {
            case 'clear':
                this.clearAll();
                break;
            case 'delete':
                this.deleteLast();
                break;
            case 'percent':
                this.inputPercent();
                break;
            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                this.handleOperator(action);
                break;
            case 'calculate':
                this.calculate();
                break;
        }
    }

    handleOperator(op) {
        // 将运算符映射到内部表示
        const operatorMap = {
            '+': 'add',
            '-': 'subtract',
            '*': 'multiply',
            '/': 'divide',
            '×': 'multiply',
            '÷': 'divide',
            '−': 'subtract',
            '+': 'add'
        };

        const opSymbol = operatorMap[op] || op;

        if (this.operator && !this.waitingForSecondOperand) {
            this.calculate();
        }

        this.operator = opSymbol;
        this.previousInput = this.currentInput;
        this.waitingForSecondOperand = true;
    }

    inputPercent() {
        this.currentInput = (parseFloat(this.currentInput) / 100).toString();
        // 移除不必要的尾随零
        if (this.currentInput.endsWith('.0')) {
            this.currentInput = this.currentInput.slice(0, -2);
        }
        this.updateDisplay();
    }

    calculate() {
        if (!this.operator || this.waitingForSecondOperand) return;

        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        let result;

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operator) {
            case 'add':
                result = prev + current;
                break;
            case 'subtract':
                result = prev - current;
                break;
            case 'multiply':
                result = prev * current;
                break;
            case 'divide':
                result = prev / current;
                break;
            default:
                return;
        }

        // 处理浮点数精度问题
        result = Math.round(result * 1000000) / 1000000;
        this.currentInput = result.toString();
        this.operator = null;
        this.previousInput = null;
        this.waitingForSecondOperand = true;
        this.updateDisplay();
    }

    deleteLast() {
        if (this.waitingForSecondOperand) return;
        if (this.currentInput.length === 1) {
            this.currentInput = '0';
        } else {
            this.currentInput = this.currentInput.slice(0, -1);
        }
        this.updateDisplay();
    }

    clearAll() {
        this.reset();
    }

    updateDisplay() {
        // 限制显示长度防止溢出
        const displayValue = this.currentInput.length > 12 ? 
            parseFloat(this.currentInput).toExponential(5) : 
            this.currentInput;
        this.display.textContent = displayValue;
    }
}

// 初始化计算器
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});