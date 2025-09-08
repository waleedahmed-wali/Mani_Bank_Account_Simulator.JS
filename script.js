//create a object name account
let account={
    ownerName:"wali",
    balance:100090,
    //function to deposit cash to your account
    deposit:function(amount){
        this.balance=this.balance+amount;
        console.log(`Deposited: ${amount}. New Balance: ${this.balance}`);    
    },
    //function to widhdraw cash from you account
    widhdraw:function(amount){
        if(amount<=this.balance){
        this.balance=this.balance-amount;
        console.log(`Widhdraw :${amount},New Balance :${this.balance}`);
        }else{
        console.log(`you can't Widhdraw :${amount},Balance :${this.balance}`);
        }
    },
    //function to check belance
    checkBalance:function(){
        console.log(`Current Balance :${this.balance}`);
    }

};
//cash deposit
account.deposit(30000);
//cash widhdraw
account.widhdraw(5000);
account.widhdraw(2000);
//Belance checked
account.checkBalance();


