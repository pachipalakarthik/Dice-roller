function rollDice(){
    const numOfdice=document.getElementById("numOfdice").value;
    const diceResult=document.getElementById("diceResult");
    const diceImage=document.getElementById("diceImage");
    const values=[];
    const images=[];

    for(let i=0;i<numOfdice;i++)
    {
        const value=Math.floor(Math.random()*6)+1;
        values.push(value);
        images.push(`<img src="Dice_images/${value}.png" alt="dice ${value}" width="80" height="80">`);

    }
    diceResult.textContent=`dices:${values.join(', ')}`;
    diceImage.innerHTML=images.join('');
}