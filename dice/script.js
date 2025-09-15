function rolldice(){
    const num=document.getElementById("box").value;
    const dicres=document.getElementById("diceresult");
    const dicimg=document.getElementById("diceImage");
    const values=[];
    const img=[]; 
    for(let i=0;i<num;i++){
        const val=Math.floor(Math.random()*6)+1;
        values.push(val);
        img.push(`<img src="image/d${val}.jpg">`);
    }
    dicres.textContent=`dice: ${values.join(', ')}`;
    dicimg.innerHTML= img.join('');
}