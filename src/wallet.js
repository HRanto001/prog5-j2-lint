export default class Wallet {
    constructor(color, size) {
        this.color = color;
        this.size = size;
        this.moneyAmount = 0;
        this.isOpen = false;
        this.isLost = false;
    }

    addMoney(amount) {
        if (this.isLost) {
            return { success: false, error: "Wallet is lost" };
        }
        if (!this.isOpen) {
            return { success: false, error: "Wallet is closed" };
        }
        if (amount <= 0) {
            return { success: false, error: "Amount must be positive" };
        }

        this.moneyAmount += amount;
        return {
            success: true,
            newBalance: this.moneyAmount,
            message: `Added ${amount}. New balance: ${this.moneyAmount}`
        };
    }

    getMoney() {
        if (this.isLost) {
            return { success: false, error: "Wallet is lost", balance: 0 };
        }
        return { success: true, balance: this.moneyAmount };
    }

    open() {
        if (this.isLost) {
            return { success: false, error: "Wallet is lost" };
        }
        this.isOpen = true;
        return { success: true, message: "Wallet opened" };
    }

    close() {
        this.isOpen = false;
        return { success: true, message: "Wallet closed" };
    }

    lose() {
        this.isLost = true;
        this.isOpen = false;
        return { success: true, message: "Wallet marked as lost" };
    }

    find() {
        this.isLost = false;
        return { success: true, message: "Wallet found" };
    }

    checkMoney() {
        if (this.isLost) {
            return { success: false, error: "Wallet is lost", balance: null };
        }
        return { success: true, balance: this.moneyAmount };
    }

    getStatus() {
        return {
            color: this.color,
            size: this.size,
            money: this.moneyAmount,
            isOpen: this.isOpen,
            isLost: this.isLost
        };
    }
}