// let mario = document.querySelector(".mario")
// let obstacle = document.querySelector(".obstacle")
// let gameOverBox = document.querySelector(".game-over")
// let button = document.querySelector("button")
// let scoreText = document.querySelector(".score")
// let gameRunning = true
// let marioX = 50
// let marioY = 0
// let obstacleX = 900
// let score = 0
// let isjumping = false


// document.addEventListener("keydown",(e)=>{
//     if(gameRunning === false){
//          return
//     }
//     if(e.key == "d" || e.key === "ArrowRight"){
//         marioX = marioX + 10
//         if(marioX > 750){
//             marioX = 750
//         }
//         mario.style.left = marioX  + "px"
//     }
//       if(e.key == "a" || e.key === "Arrowleft"){
//         marioX = marioX - 10
//         if(marioX < 0){
//             marioX = 0
//         }
//         mario.style.left = marioX  + "px"
//     }
//     if(e.key === " " ||
//        e.key === "w" ||
//        e.key === "ArrowUp"
       
//     ){
//         jump()  
//     }

// })
// function jump(){
//         if(isjumping === true){
//             return
//         }
//         isjumping = true
        
//         let jumpUp =  setInterval(() => {
//         marioY = marioY + 10
//         mario.style.bottom = marioY + "px"

//         if(marioY >= 130){
//             clearInterval(jumpUp)

//             let jumpDown = setInterval(() => {
//                 marioY = marioY - 10
//                 mario.style.bottom = marioY +   "px"
//                 if(marioY <= 0){
//                     marioY = 0
//                     mario.style.bottom = marioY + "px"
//                     clearInterval(jumpDown)
//                     isjumping = false
//                 }
//             }, 20);
//         }
//         }, 20);

//     }



// let gameLoop = setInterval(()=>{
//         if(gameRunning === false){
//             return
//         }

//         obstacleX=obstacleX - 5
//         obstacle.style.left = obstacleX + "px"
//         if(obstacleX < -50){
           
//             obstacleX = 900
//             score++
                   
            
//         }
//         scoreText.innerHTML = "Score: " + score

//         let marioBox = mario.getBoundingClientRect()
//         let obstacleBox = obstacle.getBoundingClientRect()

//         if(
//             marioBox.right > obstacleBox.left &&
//             marioBox.left < obstacleBox.right &&
//             marioBox.bottom > obstacleBox.top &&    
//             marioBox.top < obstacleBox.bottom
//         ){
//             gameOver()
//         }

//         function gameOver(){
//             gameRunning = false
//             gameOverBox.style.display = "block"
//         }

// },10 )

// button.addEventListener("click",()=>{
//     gameRunning = true
//     marioX = 50
//     marioY = 0
//     obstacleX = 900
//     score = 0
//     isjumping = false
//     mario.style.left = marioX + "px"
//     mario.style.bottom = marioY + "px"
//     obstacle.style.left = obstacleX + "px"
//     scoreText.innerHTML = "Score: " + score
//     gameOverBox.style.display = "none" 
// })



// const pizza=new Promise((resolve,reject)=>{
//     let isPizzaReady=true
//     if(isPizzaReady){
//         resolve("Pizza is ready")
//     }else{
//         reject("Pizza is not ready")
//     }
// })
//     .then((message)=>{
//         console.log(message)
//     })      
//     .catch((error)=>{
//         console.log(error)
//     })
// const p1=Promise.resolve("html")
// const p2=Promise.resolve("css")
// const p3=Promise.reject("js")
// const p4=Promise.reject("react")
// const p5=Promise.resolve("node")

// Promise.all([p1,p2,p3,p4,p5])
//     .then((result)=>{
//         console.log(result)
//     })
//     .catch((error)=>{
//         console.log(error)
//     })


// const pizza1=new Promise((resolve)=>{
//     setTimeout(()=>{
//         resolve("pizza1")
//     },1000)
// })
// const pizza2=new Promise((resolve)=>{
//     setTimeout(()=>{
//         resolve("pizza  2")
//     },2000)
// })

// Promise.race(pizza1,pizza2)
//     .then((result)=>{
//         console.log(result)
//     })
 
// const p1=Promise.reject("server 1 is down")
// const p2=new Promise((resolve)=>{
//     setTimeout(()=>{
//         resolve("server 2 is up")
//     },1000)
// })
// const p3=Promise.reject("server 3 is down")

// Promise.any([p1,p2,p3])
//     .then((result)=>{
//         console.log(result)
//     })
//     .catch((error)=>{
//         console.log(error)
//     })  

const p1=Promise.resolve("manish")
const p2=Promise.reject("sau")  
const p3=Promise.resolve("manish")

Promise.allSettled([p1,p2,p3])
    .then((result)=>{
        console.log(result)
    })
    .catch((error)=>{
        console.log(error)
    })