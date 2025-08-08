const coin = document.querySelector(".coin");
let result_in_html = document.querySelector(".result");
let result;
let myCoin;

function init(){
    document.querySelector("main")
    .addEventListener('click', function(event){
        if(event.target.matches("button") || event.target.matches("img.coin")){
            chooseRandomly();
            coinFlip(result);

            result_in_html.innerHTML = result;
            coin.classList.add('flipped');
            setTimeout(()=>{
                coin.classList.remove('flipped');
            }, 1000);
        }
    })
}
function chooseRandomly(){
    result = Math.random() < 0.5 ? "Heads" : "Tails";
    console.log(result);
    return result;
}
function coinFlip(result){
    myCoin = result=="Heads" ? coin.src = ("resources/heads.svg") : coin.src = ("resources/tails.svg");
    
    return myCoin;
}
init();