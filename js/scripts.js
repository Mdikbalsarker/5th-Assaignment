// const heartCount=parseInt(document.getElementById("heart-count").innerText)
// let totalLiked=heartCount;
// function getLikedValue(id){
//   const liked=document.getElementById(id)
//   liked.addEventListener("click",function(e){
//     e.preventDefault();
//     alert("you liked")
//     totalLiked++;
//     heartCount.innerText=totalLiked;

//   })
// }


const heartCount = document.getElementById("heart-count");
const heartCounter = parseInt(heartCount.innerText);
let totalLiked = heartCounter;

function getLikedValue(id) {
  const likedButton = document.getElementById(id);
  likedButton.addEventListener("click", function(e) {
    e.preventDefault();
    // alert("you liked");
    totalLiked++;
    heartCount.innerText = totalLiked;
  });
}
getLikedValue("999-liked")
getLikedValue("police-liked")
getLikedValue("ambulance-liked")
getLikedValue("fire-liked")
getLikedValue("women-liked")
getLikedValue("anti-corruption-liked")
getLikedValue("electricity-liked")
getLikedValue("brac-liked")
getLikedValue("railway-liked")

// const liked=document.getElementById("heart-count")
// let heartCount=parseInt(liked.innerText);
// const heart=document.getElementById("999-liked")
//   const message="you liked "+ document.getElementById("emergency-service").innerText+" " +"services"
// heart.addEventListener("click",function(e){
//   e.preventDefault();

//   alert(message)
//   heartCount++;
//   liked.innerText=heartCount;
// })
const copy=document.getElementById("copy")
let totalCopy=parseInt(copy.innerText);
function copyNumber(id){
  const copied=document.getElementById(id);
  copied.addEventListener("click", function(e)
{
  e.preventDefault();
  totalCopy++;
  copy.innerText=totalCopy;
})
}

copyNumber("emergency-copy")
copyNumber("police-helpline")
copyNumber("fire-helpline")
copyNumber("ambulance-helpline")
copyNumber("women-helpline")
copyNumber("anti-corruption-helpline")
copyNumber("railway-helpline")
copyNumber("brac-helpline")
copyNumber("electricity-helpline")






// const copy=document.getElementById("copy")
// let totalCopy=parseInt(copy.innerText);
// const copied=document.getElementById("emergency-copy")
// copied.addEventListener("click",function(e){
//   totalCopy++;
//   copy.innerText=totalCopy;
// })
const coin=document.getElementById("coin")
let totalCoin=parseInt(coin.innerText)
function call(id){
  const emergencyCall=document.getElementById(id)
  emergencyCall.addEventListener("click",function(e)
{
  e.preventDefault()

   if(totalCoin<= 0){
 alert("you don't have enough coin for make call,please contact directly")
 return;
  }
  alert("would you like to a call to for the service")
 
  totalCoin-=20;
  coin.innerText=totalCoin;

})
}

call("emergency-call")
call("police-call")
call("fire-call")
call("ambulance-call")
call("women-call")
call("anti-corruption-call")
call("railway-call")
call("brac-call")
call("electricity-call")


// const coin=document.getElementById("coin")
// let totalCoin=parseInt(coin.innerText)
// const emergencyCall=document.getElementById("emergency-call")
// emergencyCall.addEventListener("click",function(e)
// {
//   e.preventDefault()
//    if(totalCoin<= 0){
//  alert("you don't have enough coin for make call for emergency service,make direct contact")
//  return;
//   }
//   alert("would you like to a call to national emergency service")
 
//   totalCoin-=20;
//   coin.innerText=totalCoin;
// })
// const list=document.getElementById("list")
// let callList=list.innerText;

// function listUpdate(id){
//   const callListUpdate=document.getElementById(id)
//   callListUpdate.addEventListener("click",function(e){
//     e.preventDefault();
//     callList++;
//     list.innerText=callList;
//   })
// }
// listUpdate("emergency-call")
// listUpdate("police-call")
// listUpdate("fire-call")
// listUpdate("ambulance-call")
// listUpdate("women-call")
// listUpdate("anti-corruption-call")
// listUpdate("railway-call")
// listUpdate("brac-call")
// listUpdate("electricity-call")


