var hello={
    say:function(name){
        console.log("hello! " + name);
    }
}
var bye={
    say:function(name){
        console.log("goodbye!" + "j" + name);
    }
}
var names=["ali", "sara", "john" , "jack", "jamess", "amara","aiman" ,"jerry"];
for(var i=0;i<names.length;i++){
    var character=names[i];
if(character[0]=="j"){
    bye.say(character);
}
else{
    hello.say(character);
}}