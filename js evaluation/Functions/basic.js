// Q21

const calInterest=(bal,rate)=>{
    return bal*rate
}

console.log(calInterest(1000,20));
 
// Q22
const balances=[1000,3000,2000,4000];
const balanceincrease=balances.map(amt=>{
    return amt+100
});
console.log(balanceincrease);

// Q22
const values=[1000,3000,2000,4000];


filtervals=values.filter(amt=>{
    return amt>2000
});
console.log(filtervals);

// Q24

const arr=[1000,3000,2000,4000];
const interst=arr.map(amt=>{
    return amt*10
}   );
console.log(interst);

consthighvalues=arr.filter(amt=>{
    return amt>2000
});
console.log(consthighvalues);

const sum=arr.reduce((acc,amt)=>{
    return acc+amt;
},0);
console.log(sum);

// Q25
const cust=[
    {
        name:"tom",amt:5000
    },
     {
        name:"jerry",amt:3000
    },
     {
        name:"ben",amt:2000
    },
]

const findtopcust=cust.filter(c=>{
    return c.amt>2500
});
console.log(findtopcust);

// Q26

const arr1=["tom","ben","hen","jen"];
const[c1,c2,c3,c4]=arr1;
console.log(c2);

const obj=
    {
        name:"tom",branch:"borivali"
    }


const {name,branch}=obj;
console.log(name+" "+branch);


// Q27

function trancationstatus(status) {

    promise=new Promise((resolve,reject)=>{
        if(status){
            resolve("transaction completed");
        }   
        else{
            reject("transaction failed");
        }   })
}

trancationstatus(true).then((r)=>{
    console.log(r);
    
}).catch((e)=>{
    console.log(e);
})
