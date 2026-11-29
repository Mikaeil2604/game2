let choices=["rock","paper","scissors"];
        let userScore=0;
        let computerScore=0;
        let result=document.getElementById("result");
        let choicesText=document.getElementById("choices");
        let scoreText=document.getElementById("score");
        let roundText=document.getElementById("round");
        let rounds=0;
        let maxRounds=5
        function play(user){
            if(rounds>=maxRounds){
                result.innerHTML="بازی تمام شد! شروع دوباره رو بزن";
                return;
            }
            let computer=choices[Math.floor(Math.random()*choices.length)];
            rounds++;
            roundText.innerHTML="دور: "+rounds+"از"+maxRounds;
            choicesText.innerHTML="انتخاب تو: "+user+ "| انتخاب کامپیوتر: "+computer;
            if(user==computer){
                result.innerHTML="!مساوی شد";
            }
            else if(user=="rock" && computer=="scissors" || user=="paper"&& computer=="rock"|| user=="scissors"&& computer=="paper"){
                userScore++;
                result.innerHTML="!تو برنده شدی 🌹";
            }
            else{
                computerScore++;
                result.innerHTML="! کامپیوتر برنده شد 🤖";
            }
            scoreText.innerHTML="امتیاز تو: "+userScore+ "| امتیاز کامپیوتر: "+ computerScore;
            if(rounds==maxRounds){
                if(userScore>computerScore){
                    result.innerHTML="! تو برنده نهایی شدی 🌺"
                }
                else if(computerScore>userScore){
                    result.innerHTML="! کامپیوتر برنده نهایی شد 🤖";
                }
                else{
                    result.innerHTML="! بازی مساوی شد ❤️"
                }
            }
        }
        function resetgame(){
            userScore=0;
            computerScore=0;
            rounds=0;
            result.innerHTML="";
            choicesText.innerHTML="";
            scoreText.innerHTML="امتیاز تو: 0 | امتیاز کامپیوتر:0  ";
            roundText.innerHTML="دور از: 0";
        }