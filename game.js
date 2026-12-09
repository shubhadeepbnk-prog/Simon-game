const buttonColors=["red","green","blue","yellow"];
let gamePattern=[];
let userClickedPattern=[];
let level=0;
var started=false
function audioPlay(name){
let audio=new Audio(name);
  audio.play();
}
$(".btn").on("click",function(){
let userChoosenColor=$(this).attr("id");
userClickedPattern.push(userChoosenColor);
audioPlay("sounds/"+userChoosenColor+".mp3")
animatePress(userChoosenColor);
checkAnswer(userClickedPattern.length-1);
})
$(document).keypress(function(){
  if(!started){
  $("h1").text("level"+level);
  nextSequence();
  started=true;
}}
)
function checkAnswer(currentlevel){
if(gamePattern[currentlevel]===userClickedPattern[currentlevel]){
  console.log("success");
  if(gamePattern.length==userClickedPattern.length){
setTimeout(function() {
  nextSequence();
}, 1000);
  }
}
else{
  console.log("wrong");
  audioPlay("sounds/wrong.mp3");
  $("h1").text("Game over,Press any key to restart");
  $("body").addClass("game-over");
setTimeout(function() {
  $("body").removeClass("game-over");
}, 200);
startOver();
}
}
function nextSequence(){
  userClickedPattern=[];
  level++;
  $("h1").text("level"+level);
    var randomNumber=Math.floor(Math.random()*4);
    var randomChoosenColor=buttonColors[randomNumber];
    gamePattern.push(randomChoosenColor);
    $("#"+randomChoosenColor).fadeOut(100).fadeIn(100);
  audioPlay("sounds/"+randomChoosenColor+".mp3");
  
}
function animatePress(currentcolor){
$("#"+currentcolor).addClass("pressed");
setTimeout(function() {
  $("#"+currentcolor).removeClass("pressed");
}, 100);
}
function startOver(){
  level=0;
  gamePattern=[];
 userClickedPattern=[];
  started=false
}
