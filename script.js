function randomInteger(min, max) 
{
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function guessNumber() 
{
    let min = parseInt(prompt("Введіть початок діапазону:", "1"));
    let max = parseInt(prompt("Введіть кінець діапазону:", "100"));
    let secret = randomInteger(min, max);
    let attempts = 0;
    let guess;
    alert("Комп’ютер загадав число! Спробуйте вгадати його")
    do
    {
        guess = parseInt(prompt("Введіть ваш варіант: "));
        attempts++;

        if (guess > secret)
        {
            alert("Загадане число менше!");
        }
        else if (guess < secret)
        {
            alert("Загадане число більше!");
        }
        else
        {
            alert("Вітаємо! Ви вгадали число " + secret + " за " + attempts + " спроб!");
        }
    
    }
    while (guess !== secret);
    let playAgain = confirm("Бажаєте зіграти ще раз?");
    if (playAgain)
    {
      guessNumber();
    }
    else
    {
      alert("Дякуємо за гру! До побачення!");
    }
}

guessNumber();