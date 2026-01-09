   //updating the score by using object, now the in this case the score  is null but we added the or operator so the value on the left is false then we use the right side as a default value thereby making the code simpler
        let score= JSON.parse(localStorage.getItem('score')) || {
            wins:0,
            losses:0,
            ties:0
          };
          updatescoreElement()
            
          
            //p
    
          


        //this condition is needed because we already removed the score from local Storage and therefore does not exist
        
        // if(score=== null) instead of checking if score===null we can just use !score now this condition here is a default condition
        /*if(!score){
          score= {
            wins:0,
            losses:0,
            ties:0
          };
        }*/
        
         
       
       /*gettng value out of local storage and converting the string back to the object, so instead of resetting the score backto zero
       we will use the already converted string.*/

        // console.log(JSON.parse(localStorage.getItem('score')));
         
      /*something about setinterval is that it returns anumber(id) and we can use it to stop the interval so we would save the interval id as a variable in the position of setinterval but a problem arises 
      everytime we run the function we are going to get another Id in other to save the id ffor last time we need to place the variable outside the function and undefined*/
      let isAutoPlaying = false;
      let intervalId;
      /*const autoPlay = () => {
         if(!isAutoPlaying){
            intervalId= setInterval(() =>{
              const playerMove = pickcomputerMove();
              playGame(playerMove);
            },1000);
            isAutoPlaying = true;
          }else{
            clearInterval(intervalId);
            isAutoPlaying = false;
          }
      } the rergular function is better because of 2 reasons it is easier to read and also it enables hoisting whivh means you can call the function before naming it*/
          function autoPlay(){
          if(!isAutoPlaying){
            intervalId= setInterval(() =>{
              const playerMove = pickcomputerMove();
              playGame(playerMove);
            },1000);
            isAutoPlaying = true;
          }else{
            clearInterval(intervalId);
            isAutoPlaying = false;
          }
          }


          document.querySelector('.js-rock-btn')
          .addEventListener('click', () => {
            playGame('rock');
          })

          document.querySelector('.js-paper-btn')
          .addEventListener('click',()=> {
            playGame('paper');
          } )

          document.querySelector('.js-scissors-btn')
          .addEventListener('click', () => {
            playGame('scissors');
          })


          document.body.addEventListener('keydown', (event) => {
            if(event.key === 'r'){
              playGame('rock')
            }else if(event.key === 'p'){
              playGame('paper')
            }else if( event.key === 's'){
              playGame('scissors')
            }
          });

     
          function playGame(playerMove) {
        //pasted from the button element 
        const computerMove = pickcomputerMove(); 
        
        let result = "";
          if (playerMove === 'scissors') {
            if (computerMove === 'scissors') {
              result = 'tie';
            } else if (computerMove === 'paper') {
              result = 'You win!';
            } else if (computerMove === 'rock') {
              result = 'You lose!';
            }
          } else if (playerMove === 'paper') {
            if (computerMove === 'paper') {
              result = 'tie';
            } else if (computerMove === 'rock') {
              result = 'You win!';
            } else if (computerMove === 'scissors') {
              result = 'You lose!';
            }
          } else if (playerMove === 'rock') {
            if (computerMove === 'rock') {
              result = 'tie';
            } else if (computerMove === 'paper') {
              result = 'You lose!';
            } else if (computerMove === 'scissors') {
              result = 'You win!';
            }
          }

          // Update score based on result
          if (result === 'You win!') {
            score.wins += 1;
          } else if (result === 'You lose!') {
            score.losses += 1;
          } else if (result === 'tie') {
            score.ties += 1;
          }

          // Save and update UI
          localStorage.setItem('score', JSON.stringify(score));
          updatescoreElement();
          
 
          document.querySelector('.js-result').innerHTML = result;
          document.querySelector('.js-moves').innerHTML = `you:<img src="images/${playerMove}.jpg" class="move-icon" alt="">
     
            <img src="images/${computerMove}.jpg" alt="" class="move-icon">:computer`;
        }
          
          
            
     //next we need to reset score
      
        
      function updatescoreElement(){
         document.querySelector('.js-score').innerHTML = 
          `wins:${score.wins}, losses:${score.losses},ties:${score.ties}`;
            //p
      }
      //function: functions create a scope; limits where a variable exists
      // let computerMove ='';//global variable because it no longer resides in the functions scope it  allows the variable to be accessible
      function pickcomputerMove() {
        const randomNumber = Math.random();

        //already declared computermove so you do not need to declare the decision

        let computerMove = ""; //we can access the computer move outside of the function using return
        if (randomNumber >= 0 && randomNumber < 1 / 3) {
          computerMove = "rock";
        } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
          computerMove = "paper";
        } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
          computerMove = "scissors";
        }
        //getting a value out of function uses return value, return ends the function and does not run anything after the function
        return computerMove;
      }

      //parameters: put a value into the function but a return value remoes from a function
      