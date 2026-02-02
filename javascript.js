const showpassword = document.querySelector("#showpassword") 
const clickButton = document.querySelector("#clickButton")
 
clickButton.addEventListener("click", passwordGenaretor)
function passwordGenaretor () {
   const enterdigite = document.querySelector("#enterdigite").value 
   let charector = "abcdefghijklnopqurstuvwxyzABCDEFGHIGKLONPQRSTUVWXYZ @#$%^&1234566789" 
    
     let storKey = "";
    for (let i = 0; i < enterdigite; i++ ) {
       let rendom = Math.round(Math.random() *charector.length) 
       let letterShow = charector[rendom] 
       
       showpassword.innerHTML =  letterShow  
       console.log(letterShow ) 
    }
   
   

}
 //?break notation example in the array 
 let arr = ["a", "b", "c"] 
 console.log(arr[0])
 console.log(arr[2]) 

 //? break notation example in the string 
 let str = "Surma" ;
 console.log(str[0]) 
 console.log(str[4]) 

 //? break notation example in the object 
 let ob = {
    name: "mahafuzer",
    age: "20",
    propation: "programmig"
 }
 console.log(ob["name"])
 console.log(ob["propation"]) 