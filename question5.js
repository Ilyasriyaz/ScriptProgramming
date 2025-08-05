const timeOfday = "morning";

//usig if statement
if (timeOfday === "morning") {
    console.log("Good morning user");
} else if (timeOfday === "afternoon"){
    console.log("Good afternoon user")
}else if (timeOfday === "evening"){
    console.log("Good evening user")
}else {
    console.log("Hello user")
}

//using switch statement
switch(timeOfday){
    case "morning":
        console.log("Good morning user")
        break;
    case "afternoon":
        console.log("Good afternoon user")
        break;
    case "evening":
        console.log("Good evening user")
        break;
    default:
        console.log("Hello user")        
}
