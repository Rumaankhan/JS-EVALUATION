class Account {
    accid:Number;
    accname:String;
    balance:Number;
    constructor(accid:Number,accname:String,balance:Number) {
        this.accid=accid;
        this.accname=accname;
        this.balance=balance;
    }
    displayinfo():void{
        console.log(this.accid+" "+this.accname+" "+this.balance);
        
}
}

const a= new Account(1,"tom",500);
a.displayinfo();

// Q7

class Branch {
    bcode:Number;
    bname:String;
    location:String;
    constructor( bcode:Number,
    bname:String,
    location:String) {
        this.bcode=bcode;
        this.bname=bname;
        this.location=location;
    }
    displaybranchinfo():void{
        console.log(this.bcode+" "+this.bname+" "+this.location);
        
}
}

const b= new Branch(1,"HDFC","bor");
b.displaybranchinfo();