const x= document.getElementById('display');

function appendnumber(num){
    display.value+=num;
}

function appendoperator(operator){
    const currentvalue=display.value;
    const y=currentvalue.slice(-1);
    if(y=='+' || y=='-' || y=='/' || y=='*'){
        display.value=currentvalue.slice(0,-1)+operator;
    }else{
        display.value+=operator;
    }
}

function calculatevalue(){
    const currentvalue=display.value;
    if(!currentvalue){
        return;
    }else{
        const y=currentvalue.slice(-1);
        if(y=='+' || y=='-' || y=='/' || y=='*'){
            return;
        }else{
            display.value=eval(currentvalue);
        }
    }
}