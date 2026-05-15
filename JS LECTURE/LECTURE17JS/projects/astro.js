

const zodiacSign=[
    "Aries","Taurus","Gemini","Cancer","Leo","Virgo",
    "Libra","Scorpio", "Sagittarius","Capricorn","Aquarius","Pisces"
];
 
//size 31
const compliment=[
"You have a beautiful smile",
"Your creativity knows no bounds",
"You always light up a room",
"Your sense of humor is so good; you always make me laugh",
"You’re an inspiration to others",
"Your kindness is a balm to all who encounter it",
"You bring out the best in other people",
"You’re an exceptional problem-solver",
"Your ideas are so innovative and fresh",
"You’re an awesome friend",
"You have a great sense of humor",
"You’re an exceptional problem-solver",
"Your dance moves are so smooth, butter is jealous",
"You have the courage of your convictions",
"Your positive attitude is refreshing",
"You’re like a ray of sunshine on a really dreary day",
"You’re an exceptional problem-solver",
"Your ideas are so fresh and innovative",
"You’re an awesome friend",
"You have an amazing sense of humor",
    "You have a brilliant mind",
    "Your smile is contagious",
    "You radiate positivity",
    "Your creativity is inspiring",
    "You make people feel valued",
    "Your determination is admirable",
    "You have a heart of gold",
    "Your confidence is uplifting",
    "You spread joy wherever you go",
    "Your kindness never goes unnoticed",
    "You always bring fresh perspective"

];

//size 30
const recommendation=[ 
    "Always greet others with a genuine smile",
    "Listen more than you speak",
    "Offer help without waiting to be asked",
    "Give compliments freely and sincerely", 
    "Be patient with others’ mistakes", 
    "Share your knowledge without expecting anything in return" ,
    "Respect everyone’s time and boundaries",  
    "Send a thoughtful message to someone unexpectedly",
    "Practice gratitude daily", "Speak kindly, even in disagreement",
    "Celebrate others’ successes genuinely",
    "Offer your seat to someone in need", 
    "Hold the door open for others", 
    "You’re a natural at whatever you do!",
    "You love someone who's name start with K__?!",
    "Your energy is infectious!",
    "You’re so kind that you make everyone around you a better person",
    "I love how you can turn even the simplest situation into something fun",
    "I wish I were half of the human you are",
    "Your creativity is on another level!",
    "I love how you decorated your house. It looks like it belongs on HGTV",
   "When you get famous, I want to be the president of your fan club",   "You set such a good example for your kids",
   "You’re irreplaceable",
   "It’s too bad every boss can’t be like you",
   "I love your confidence. Can you send some of it my way?",
   "You’re so kind. Everyone instantly feels like your friend", 
   "You have such great style! I wish I had your closet",
   "You are more amazing than you realize",
   "I love that you can always find that silver lining in bad situations",
   "Talking to you always puts me in a good mood"
];

//size 20
const victimCardcompliment=[
    "You have a brilliant mind",
    "Your smile lights up the room",
    "You bring out the best in others",
    "Your creativity is inspiring",
    "You radiate positivity",
    "You have a heart of gold",
    "Your determination is admirable",
    "You make challenges look easy",
    "You are a great listener",
    "Your kindness never goes unnoticed",
    "You have an amazing sense of humor",
    "You make people feel valued",
    "Your confidence is contagious",
    "You always find solutions",
    "You are a natural leader",
    "Your energy motivates everyone",
    "You have impeccable style",
    "You spread joy wherever you go",
    "Your intelligence is remarkable",
    "You make the world brighter"
];

// size 20
const predication = [
    "You will achieve great success",
    "A new opportunity will open soon",
    "Your hard work will pay off",
    "You will inspire many people",
    "A creative idea will flourish",
    "You will master a new skill",
    "Unexpected good news is coming",
    "Your confidence will grow stronger",
    "You will solve a tough problem",
    "A rewarding journey awaits you",
    "A dream project will begin.",
    "Your efforts will be recognized.",
    "A financial gain is near.",
    "You will overcome challenges easily",
    "Your leadership will shine brightly",
    " You will meet someone influential.",
    "You will travel to new places",
    "Your wisdom will guide others",
    "You will find inner peace",
    "Your future holds endless possibilities"
];

const form = document.getElementById('astroForm');

form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const name=document.getElementById('name').value;
    const surname=document.getElementById('surname').value;
    const day= parseInt(document.getElementById('day').value);
    const month= parseInt(document.getElementById('month').value);
    const year= parseInt(document.getElementById('year').value);


    const text =`Hii ${name} ${surname}, Tour Zodiac is ${zodiacSign[month-1]}
    . ${compliment[day-1]}.${recommendation[(day*month)%30]}
    .${victimCardcompliment[year%20]}.${predication[(name.length*surname.length)%20]} `;

    document.getElementById('result').textContent=text;
});
