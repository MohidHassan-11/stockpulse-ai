loadData();


// update every 60 seconds
setInterval(
    loadData,
    60000
);


async function loadData(){
document.getElementById("updated").innerHTML =
"Last updated: " + new Date().toLocaleTimeString();
    await loadStocks();
    await loadCrypto();

}



async function loadStocks(){

    let res = await fetch("/api/stocks");

    let data = await res.json();


    let box = document.getElementById("stocks");

    box.innerHTML = "";


    data.forEach(stock => {


        box.innerHTML += `

        <div class="card">

            <h3>${stock.name}</h3>

            <p>
            ${stock.symbol} : $${stock.price}
            </p>

            <canvas id="${stock.symbol}"></canvas>

        </div>

        `;


    });



    data.forEach(stock => {


        let canvas =
        document.getElementById(stock.symbol);


        if(canvas && stock.prices.length > 0){


            new Chart(canvas, {

                type:"line",

                data:{

                    labels:stock.dates,

                    datasets:[{

                        label:stock.symbol,

                        data:stock.prices

                    }]

                },

                options:{

                    responsive:true

                }

            });


        }


    });


}





async function loadCrypto(){


    let res =
    await fetch("/api/crypto");


    let data =
    await res.json();


    let box =
    document.getElementById("crypto");


    box.innerHTML = "";



    for(let coin in data){



        box.innerHTML += `


        <div class="card">


            <h3>${coin}</h3>


            <canvas id="${coin}"></canvas>


        </div>


        `;


    }



    for(let coin in data){


        let canvas =
        document.getElementById(coin);



        if(canvas && data[coin].prices.length > 0){


            new Chart(canvas, {


                type:"line",


                data:{


                    labels:
                    data[coin].prices.map(
                        (_,i)=>i
                    ),


                    datasets:[{

                        label:coin,

                        data:data[coin].prices

                    }]


                },


                options:{

                    responsive:true

                }


            });


        }


    }


}





async function askAI(){


    let q =
    document.getElementById("question").value;



    let res =
    await fetch("/api/ask", {


        method:"POST",


        headers:{

            "Content-Type":"application/json"

        },


        body:JSON.stringify({

            question:q

        })


    });



    let data =
    await res.json();



    document.getElementById("answer").innerHTML =
    data.answer;



}