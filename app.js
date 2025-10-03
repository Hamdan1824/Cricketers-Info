let players = [
    {
        img: "https://onecricketnews.akamaized.net/parth-editor/oc-dashboard/news-images-prod/1749462943083_babar%20azam.jpg?type=mq",
        name: "Babar Azam",
        age: 30,
        profession: "Cricketer",
        role: "Right Handed Batsman",
        bio: "Mohammad Babar Azam is a Pakistani international cricketer and a former captain of the Pakistan national team in all three formats of the game. A right-handed top-order batter, he captains Peshawar Zalmi in the Pakistan Super League. He remains the only captain to take Pakistan to the number 1 ODI team rankings."
    },
    {
        img: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQZzyLAOhaDpR5qCB55AViLEcHIj5mitSTmM1K8rjLU61ezIpq3i0nBzgt7w-PsAtt4Yd5LBIqMMaWyjd8",
        name: "Joe Root",
        age: 34,
        profession: "Cricketer",
        role: "Right Handed Batsman",
        bio: "Joseph Edward Root is an English international cricketer who plays for England in Tests and ODIs. He captained the Test side from 2017–2022. He plays for Yorkshire in English domestic cricket."
    },
    {
        img: "https://www.aljazeera.com/wp-content/uploads/2025/05/GettyImages-2191430694-1747034199.jpg?resize=1920%2C1327",
        name: "Virat Kohli",
        age: 36,
        profession: "Cricketer",
        role: "Right Handed Batsman",
        bio:"Virat Kohli is an Indian international cricketer and the former captain of the Indian national cricket team. He is a right-handed batsman and an occasional medium-pace bowler. He currently represents Royal Challengers Bengaluru in the IPL and Delhi in domestic cricket."
    },
    {
        img: "https://i.guim.co.uk/img/media/8bbc11933480cab90eda224189d41d661450b797/374_150_4454_2673/master/4454.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=86ffa706a28f90e4b9e15b45b5af7ff3",
        name: "AB De Villiars",
        age: 41,
        profession: "Cricketer",
        role: "Right Handed Batsman",
        bio:"Abraham Benjamin de Villiers is a South African former international cricketer. He is regarded as one of the greatest batters of his generation. de Villiers was named as the ICC ODI Player of the Year three times during his 15-year international career."
    },
    {
        img: "https://www.aljazeera.com/wp-content/uploads/2024/03/AP17169521496681-1711343317.jpg?resize=1920%2C1333",
        name: "Mohammad Amir",
        age: 33,
        profession: "Cricketer",
        role: "Left Handed Fast Medium Bowler",
        bio:"Mohammad Amir is a Pakistani cricketer who played for the Pakistan national cricket team from 2008 to 2024. He plays for Quetta Gladiators in the Pakistan Super League. He is a left-arm fast bowler and a left-handed batsman. "
    },
    {
        img: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSLv-boeioFooZ9e-HaJHiiqIAt2U9_jpEXdRT-z-aOSBFvedmFyshzXatlHJDOF0ExpJSOjEjQXcggARQ",
        name: "Mitchell Starc",
        age: 35,
        profession: "Cricketer",
        role: "Left Handed Fast Bowler",
        bio:"Mitchell Aaron Starc is an Australian international cricketer who plays for the Australian national team and New South Wales in domestic cricket. A left-arm fast bowler and a lower order left-handed batsman, he is Australia's fourth highest wicket-taker in both Test and One Day International cricket."
    },
    {
        img: "https://pbs.twimg.com/media/GPUyFr_aIAAWGfV.jpg",
        name: "Rohit Sharma",
        age: 38,
        profession: "Cricketer",
        role: "Right Handed Batsman",
        bio:"Rohit Gurunath Sharma is an Indian international cricketer and the captain of the India national team in ODIs. He is also a former captain in Tests and T20Is. He is widely regarded as one of the greatest opening batters of all time, and one of the best batsmen of his generation."
    },
    {
        img: "https://static.toiimg.com/thumb/msid-105251489,width-1280,height-720,imgsize-43766,resizemode-6,overlay-toi_sw,pt-32,y_pad-40/photo.jpg",
        name: "Kane Williamson",
        age: 35,
        profession: "Cricketer",
        role: "Right Handed Batsman",
        bio:"Kane Stuart Williamson is a New Zealand international cricketer and a former captain of the New Zealand national team. On 27 February 2023, Williamson became the all-time leading run-scorer for New Zealand in Test cricket."
    },
]
count = 0;
function cricketersData(index){
    let image = document.querySelector("#image");
    let heading = document.querySelector("#heading");
    let Age = document.querySelector(".age");
    let pro = document.querySelector("#profession");
    let Role = document.querySelector(".role");
    let Bio = document.querySelector("#bio");

    image.src = players[index].img;
    heading.textContent = players[index].name;
    Age.textContent = "Age : " + players[index].age;
    pro.textContent = "Profeesion : " + players[index].profession;
    Role.textContent = "Role : " + players[index].role;
    Bio.textContent = players[index].bio;
}

function next(){
    if(count >= players.length - 1){
        count = 0;
    }
    else{
        count++;
    }
    cricketersData(count);
}

function pre(){
    if (count<=0){
        count = players.length - 1;
    }
    else{
        count--;
    }
    cricketersData(count);
}