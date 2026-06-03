const db=require("./db");
function insert(acc_id,acc_name,balance_amt){
    const acc=[acc_id,acc_name,balance_amt];
    db.query(("insert into account(acc_id,acc_name,balance_amt) values(?)"),[acc],(err)=>{
        if(err){
            console.log(err);
        }else{
            console.log("Data inserted successfully");
        }
    })
}

insert(1,"TOM",5000);

function update(acc_id,balance_amt){
    const acc=[balance_amt,acc_id];
    db.query(("update account set balance_amt=? where acc_id=?"),acc,(err)=>{
        if(err){
            console.log(err);
        }else{
            console.log("Data Updated successfully");
        }
    })
}

// update(1,15000);

function deleted(acc_id){
    
    db.query(("delete from account where acc_id=?"),acc_id,(err)=>{
        if(err){
            console.log(err);
        }else{
            console.log("Data deleted successfully");
        }
    })
}

// deleted(1);

function show(){
    
    db.query(("select * from account"),(result,err)=>{
        if(err){
            console.log(err);
        }else{
            console.log(result);
        }
    })
}

show();

