"use strict";
class Account {
    accid;
    accname;
    balance;
    constructor(accid, accname, balance) {
        this.accid = accid;
        this.accname = accname;
        this.balance = balance;
    }
    displayinfo() {
        console.log(this.accid + " " + this.accname + " " + this.balance);
    }
}
const a = new Account(1, "tom", 500);
a.displayinfo();
// Q7
class Branch {
    bcode;
    bname;
    location;
    constructor(bcode, bname, location) {
        this.bcode = bcode;
        this.bname = bname;
        this.location = location;
    }
    displaybranchinfo() {
        console.log(this.bcode + " " + this.bname + " " + this.location);
    }
}
const b = new Branch(1, "HDFC", "bor");
b.displaybranchinfo();
