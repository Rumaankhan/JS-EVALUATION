// Q16

function insufficientamt(amt) {
    try {
        if(amt<5000){
            throw new Error("insuffiecient amt");
            
            
        }
        else{
            console.log("sufficient amt");
            
        }
    } catch (error) {
        console.log(error);
        
    }
}

insufficientamt(20000);

// Q17

function transactionfailed(server) {
    serverissue(server);
}

function serverissue(server){
   try {
    if (server) {
        console.log("server connected");
        
    } else {
        throw new Error("Server issue");
        
    }
    
   } catch (error) {
        console.log(error);
        
   }
}

transactionfailed(false);

// Q18

function transaction(completed) {
    try {
        if(!completed){
            throw new Error("transaction not completed");
            
            
        }
        else{
            console.log("transaction completed");
            
        }
    } catch (error) {
        console.log(error);
        
    }
    finally{
        console.log("records updated");
        
    }
}

transaction(false);

// Q19

class InvalidAccountException extends Error{
    constructor(message) {
        super(message);
        this.name = "InvalidAccountException";
    }
}

function checkacc(accexist) {
    try {
        if(accexist){
            console.log("acc valid");
            
        }
        else{
            throw new InvalidAccountException("Account doesnt exist");
            
        }
    } catch (error) {
        console.log(error.name+" "+error.message);
        
    }
}
checkacc(false);

// Q20

function exceedlimit(amt) {
    try {
        if(amt<=30000){
            throw new Error("limit exeeded");
            
            
        }
        else{
            console.log("transaction successful");
            
        }
    } catch (error) {
        console.log(error);
        
    }
}

exceedlimit(30000);